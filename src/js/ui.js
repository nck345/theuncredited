class UIController{
	constructor(){
		this.selectedCardId=null;
		this.activeFilter='all';
		this.dismissedAnims=new Set();
		this.dismissedSpeech=new Set();
		this.initListeners();
	}
	initListeners(){
		window.storyEngine.on('actLoaded',act=>this.renderAct(act));
		window.storyEngine.on('stateUpdated',data=>this.updateFramesState(data));
		window.storyEngine.on('actSolved',act=>this.onActSolved(act));
		window.storyEngine.on('actReset',act=>this.renderAct(act));
		window.storyEngine.on('gasLabTriggered',data=>this.onGasLabTriggered(data));
		window.storyEngine.on('xrayDialTriggered',data=>this.onXrayDialTriggered(data));
		window.storyEngine.on('darkroomTriggered',data=>this.onDarkroomTriggered(data));
		window.storyEngine.on('frameAutoSolved',data=>this.onFrameAutoSolved(data));
	}
	renderAct(act){
		this.dismissedAnims.clear();
		this.dismissedSpeech.clear();
		const titleEl=document.getElementById('actTitle');
		const goalEl=document.getElementById('actGoal');
		const stampEl=document.getElementById('solvedStamp');
		const chNameEl=document.getElementById('chapterName');
		if(titleEl) titleEl.textContent=`Act ${act.actNumber}: ${act.title}`;
		if(goalEl) goalEl.textContent=act.hint||act.summaryHint||act.goal;
		if(chNameEl) chNameEl.textContent=window.storyEngine.getCurrentChapter().title;
		if(stampEl) stampEl.classList.remove('visible');
		this.renderFrames(act.framesCount);
		this.renderTray(act.availableCards);
		this.updateNavigation();
		this.updateMinigamesHub();
	}
	updateMinigamesHub(){
		const wrap=document.getElementById('minigamesHubWrap');
		const countEl=document.getElementById('mgUnlockedCount');
		const dropdown=document.getElementById('minigamesDropdown');
		if(!wrap||!countEl||!dropdown) return;
		const unlocked=window.storyEngine.unlockedMinigames;
		if(!unlocked||unlocked.size===0){
			wrap.style.display='none';
			dropdown.classList.add('hidden');
			return;
		}
		wrap.style.display='inline-block';
		countEl.textContent=unlocked.size;
		dropdown.innerHTML='';
		if(unlocked.has('gas_lab')){
			const b=document.createElement('button');
			b.className='mg-drop-item';
			b.textContent='⚗️ BCURA Gas Micropore Flow';
			b.onclick=()=>{
				dropdown.classList.add('hidden');
				if(window.minigameCtrl) window.minigameCtrl.openGasMaze({isManual:true});
			};
			dropdown.appendChild(b);
		}
		if(unlocked.has('xray_dial')){
			const b=document.createElement('button');
			b.className='mg-drop-item';
			b.textContent='🎯 X-Ray Collimator Dial';
			b.onclick=()=>{
				dropdown.classList.add('hidden');
				if(window.minigameCtrl) window.minigameCtrl.openXrayFocus({isManual:true});
			};
			dropdown.appendChild(b);
		}
		if(unlocked.has('darkroom')){
			const b=document.createElement('button');
			b.className='mg-drop-item';
			b.textContent='📷 Photo 51 Darkroom';
			b.onclick=()=>{
				dropdown.classList.add('hidden');
				if(window.minigameCtrl) window.minigameCtrl.openDarkroom({isManual:true});
			};
			dropdown.appendChild(b);
		}
	}
	renderFrames(count){
		const container=document.getElementById('panelsRow');
		if(!container) return;
		container.innerHTML='';
		for(let i=0;i<count;++i){
			const frameEl=document.createElement('div');
			frameEl.className='comic-frame';
			frameEl.dataset.frameIndex=i;
			frameEl.innerHTML=`
				<div class="frame-index-badge">${i+1}</div>
				<button class="frame-clear-btn" title="Clear Frame">&times;</button>
				<div class="frame-canvas" data-frame-index="${i}">
					<div class="frame-bg"></div>
					<div class="frame-elements-row"></div>
					<div class="frame-reaction-overlay"></div>
					<div class="rosalind-speech hidden" id="speech_${i}">
						<img src="assets/images/characters/rosalindfranklin.png" alt="Rosalind" class="speech-avatar">
						<span>Rosalind: "Let's perform the experiment!"</span>
					</div>
				</div>
				<div class="frame-caption">Drag and drop setting, characters or items here...</div>
			`;
			this.attachFrameEvents(frameEl,i);
			container.appendChild(frameEl);
		}
	}
	attachFrameEvents(frameEl,frameIdx){
		const canvas=frameEl.querySelector('.frame-canvas');
		const clearBtn=frameEl.querySelector('.frame-clear-btn');
		clearBtn.onclick=e=>{
			e.stopPropagation();
			this.dismissedAnims.delete(frameIdx);
			this.dismissedSpeech.delete(frameIdx);
			window.storyEngine.clearFrame(frameIdx);
			if(window.audioMgr) window.audioMgr.playSFX('button_click');
		};
		canvas.ondragover=e=>{e.preventDefault();canvas.classList.add('drag-over');};
		canvas.ondragleave=()=>{canvas.classList.remove('drag-over');};
		canvas.ondrop=e=>{
			e.preventDefault();
			canvas.classList.remove('drag-over');
			const cardId=e.dataTransfer.getData('text/plain');
			this.dismissedAnims.delete(frameIdx);
			this.dismissedSpeech.delete(frameIdx);
			this.placeCardInFrame(cardId,frameIdx);
		};
		canvas.onclick=e=>{
			if(this.selectedCardId){
				this.dismissedAnims.delete(frameIdx);
				this.dismissedSpeech.delete(frameIdx);
				this.placeCardInFrame(this.selectedCardId,frameIdx);
				this.deselectCard();
			}else{
				const curFrame=window.storyEngine.framesState[frameIdx];
				if(curFrame&&curFrame.setting&&!e.target.closest('.placed-entity-sprite')&&!e.target.closest('.anim-reaction')){
					this.dismissedAnims.delete(frameIdx);
					this.dismissedSpeech.delete(frameIdx);
					window.storyEngine.setSetting(frameIdx,null);
					if(window.audioMgr) window.audioMgr.playSFX('button_click');
				}
			}
		};
	}
	placeCardInFrame(cardId,frameIdx){
		const card=STORY_CARDS[cardId];
		if(!card) return;
		const curAct=window.storyEngine.getCurrentAct();
		if(curAct&&curAct.id==='act4_1'&&frameIdx===2){
			if(cardId==='rosalind_chemist'||cardId==='rosalind'){
				this.showRejectBounce(frameIdx,"King's College Senior Common Room is strictly male-only! Women researchers are barred from entering.");
				window.storyEngine.rosalindRejectedInCommonRoom=true;
				if(window.audioMgr) window.audioMgr.playSFX('fail_thud');
				return;
			}
		}
		this.dismissedAnims.delete(frameIdx);
		this.dismissedSpeech.delete(frameIdx);
		if(card.type==='setting'){
			window.storyEngine.setSetting(frameIdx,card.id);
		}else{
			window.storyEngine.addElement(frameIdx,card.id);
		}
		if(window.audioMgr) window.audioMgr.playSFX('paper_slide');
	}
	setFilter(type){
		this.activeFilter=type;
		const act=window.storyEngine.getCurrentAct();
		if(act) this.renderTray(act.availableCards);
		document.querySelectorAll('.filter-tab').forEach(b=>{
			b.classList.toggle('active',b.dataset.filter===type);
		});
	}
	renderTray(cardIds){
		const tray=document.getElementById('cardsTray');
		if(!tray) return;
		tray.innerHTML='';
		const curAct=window.storyEngine.getCurrentAct();
		const framesState=window.storyEngine.framesState;
		const filteredIds=cardIds.filter(id=>{
			const card=STORY_CARDS[id];
			if(!card) return false;
			if(curAct&&curAct.id==='act4_2'){
				if(id==='form_a'&&!framesState[1]?.isCorrect) return false;
				if(id==='form_b'&&!framesState[2]?.isCorrect) return false;
			}
			if(curAct&&curAct.id==='act4_3'){
				if(id==='photo_51'&&!framesState[2]?.darkroomSolved) return false;
			}
			if(this.activeFilter==='all') return true;
			return card.type===this.activeFilter;
		});
		filteredIds.forEach(id=>{
			const card=STORY_CARDS[id];
			const el=document.createElement('div');
			el.className=`story-card card-${card.type}`;
			el.dataset.cardId=card.id;
			el.draggable=true;
			el.innerHTML=`
				<div class="card-thumb">
					<img src="${card.image}" alt="${card.name}" loading="lazy">
				</div>
				<span class="card-title">${card.name}</span>
			`;
			el.title=card.desc||card.name;
			el.ondragstart=e=>{
				e.dataTransfer.setData('text/plain',card.id);
				el.classList.add('dragging');
				if(window.audioMgr) window.audioMgr.playSFX('card_pickup');
			};
			el.ondragend=()=>{el.classList.remove('dragging');};
			el.onclick=()=>{
				if(this.selectedCardId===card.id){
					this.deselectCard();
				}else{
					this.selectCard(card.id,el);
				}
			};
			tray.appendChild(el);
		});
	}
	selectCard(cardId,cardEl){
		this.deselectCard();
		this.selectedCardId=cardId;
		cardEl.classList.add('selected');
		if(window.audioMgr) window.audioMgr.playSFX('card_pickup');
	}
	deselectCard(){
		this.selectedCardId=null;
		const prev=document.querySelector('.story-card.selected');
		if(prev) prev.classList.remove('selected');
	}
	updateFramesState(data){
		const frames=data.frames;
		const frameEls=document.querySelectorAll('.comic-frame');
		frames.forEach((f,idx)=>{
			const frameEl=frameEls[idx];
			if(!frameEl) return;
			const bgEl=frameEl.querySelector('.frame-bg');
			const elementsRow=frameEl.querySelector('.frame-elements-row');
			const overlayEl=frameEl.querySelector('.frame-reaction-overlay');
			const captionEl=frameEl.querySelector('.frame-caption');
			if(f.setting){
				const sc=STORY_CARDS[f.setting];
				bgEl.style.backgroundImage=`url("${sc.image}")`;
				bgEl.style.opacity='1';
				bgEl.title=`Click to remove background: ${sc.name}`;
				bgEl.style.cursor='pointer';
			}else{
				bgEl.style.backgroundImage='none';
				bgEl.style.opacity='0';
				bgEl.title='';
				bgEl.style.cursor='default';
			}
			bgEl.onclick=e=>{
				if(!this.selectedCardId&&f.setting){
					e.stopPropagation();
					this.dismissedAnims.delete(idx);
					this.dismissedSpeech.delete(idx);
					window.storyEngine.setSetting(idx,null);
					if(window.audioMgr) window.audioMgr.playSFX('button_click');
				}
			};
			elementsRow.innerHTML='';
			overlayEl.innerHTML='';
			frameEl.classList.remove('state-success','state-fail');
			const hasActionAnim=Boolean(f.result&&f.result.anim&&f.setting);
			const isDismissed=this.dismissedAnims.has(idx);

			if(hasActionAnim&&!isDismissed){
				elementsRow.style.display='none';
				elementsRow.innerHTML='';
				overlayEl.style.display='flex';
				const isVideo=/\.(webm|mp4)$/i.test(f.result.anim);
				const transforms=[];
				if(f.result.animScale) transforms.push(`scale(${f.result.animScale})`);
				if(f.result.animOffsetX) transforms.push(`translateX(${f.result.animOffsetX})`);
				const scaleStyle=(transforms.length?`transform:${transforms.join(' ')};transform-origin:bottom center;`:'')+(f.result.animStyle||'');
				overlayEl.innerHTML=(isVideo
					? `<video src="${f.result.anim}" class="anim-reaction" style="${scaleStyle}" autoplay loop muted playsinline></video>`
					: `<img src="${f.result.anim}" class="anim-reaction" style="${scaleStyle}" alt="Action Animation">`)+(f.result.extraHtml||'');
				if(isVideo){
					const vid=overlayEl.querySelector('video');
					if(vid) vid.play().catch(()=>{});
				}
				overlayEl.title='Double-click to view & remove characters, items, or background';

				let lastClickTime=0;
				const triggerDismiss=e=>{
					if(e){
						e.preventDefault();
						e.stopPropagation();
					}
					this.dismissedAnims.add(idx);
					if(window.audioMgr) window.audioMgr.playSFX('paper_slide');
					this.updateFramesState(window.storyEngine.getActState());
				};

				overlayEl.ondblclick=triggerDismiss;
				overlayEl.onclick=e=>{
					e.stopPropagation();
					const now=Date.now();
					if(now-lastClickTime<450){
						lastClickTime=0;
						triggerDismiss(e);
					}else{
						lastClickTime=now;
					}
				};
			}else{
				overlayEl.innerHTML='';
				overlayEl.onclick=null;
				overlayEl.ondblclick=null;
				overlayEl.style.display='none';
				elementsRow.style.display='flex';

				elementsRow.onclick=e=>{
					if(e.target===elementsRow){
						if(this.selectedCardId){
							this.dismissedAnims.delete(idx);
							this.dismissedSpeech.delete(idx);
							this.placeCardInFrame(this.selectedCardId,idx);
							this.deselectCard();
						}else if(f.setting){
							this.dismissedAnims.delete(idx);
							this.dismissedSpeech.delete(idx);
							window.storyEngine.setSetting(idx,null);
							if(window.audioMgr) window.audioMgr.playSFX('button_click');
						}
					}
				};

				f.elements.forEach(elId=>{
					const card=STORY_CARDS[elId];
					if(!card) return;
					const spriteNode=document.createElement('div');
					spriteNode.className=`placed-entity-sprite entity-${card.type} item-${card.id}`;
					spriteNode.title=`Click to remove ${card.name}`;
					spriteNode.innerHTML=`<img src="${card.image}" alt="${card.name}">`;
					if(card.type==='character'&&f.result&&f.result.showQuestion){
						const qBadge=document.createElement('div');
						qBadge.className='char-question-mark';
						qBadge.textContent='?';
						spriteNode.appendChild(qBadge);
					}
					spriteNode.onclick=e=>{
						e.stopPropagation();
						this.dismissedAnims.delete(idx);
						this.dismissedSpeech.delete(idx);
						window.storyEngine.removeElement(idx,elId);
						if(window.audioMgr) window.audioMgr.playSFX('button_click');
					};
					elementsRow.appendChild(spriteNode);
				});
			}
			const speechEl=document.getElementById(`speech_${idx}`);
			const activeAct=window.storyEngine.getCurrentAct();
			const activeRule=(activeAct&&activeAct.frames)?activeAct.frames[idx]:null;
			if(speechEl){
				if(f.isCorrect&&activeRule&&activeRule.dialogue&&!this.dismissedSpeech.has(idx)){
					speechEl.innerHTML=`
						<img src="${activeRule.dialogue.avatar}" alt="${activeRule.dialogue.speaker}" class="speech-avatar">
						<span><strong>${activeRule.dialogue.speaker}:</strong> "${activeRule.dialogue.text}"</span>
					`;
					speechEl.classList.remove('hidden');
					speechEl.onclick=e=>{
						e.stopPropagation();
						this.dismissedSpeech.add(idx);
						speechEl.classList.add('hidden');
					};
				}else{
					speechEl.classList.add('hidden');
				}
			}
			if(f.result){
				captionEl.textContent=f.result.text;
				const len=f.result.text.length;
				if(len>110){
					captionEl.style.fontSize='0.56rem';
					captionEl.style.lineHeight='1.18';
				}else if(len>80){
					captionEl.style.fontSize='0.60rem';
					captionEl.style.lineHeight='1.22';
				}else{
					captionEl.style.fontSize='0.65rem';
					captionEl.style.lineHeight='1.26';
				}
				if(f.result.type==='fail'){
					frameEl.classList.add('state-fail');
					if(f.result.sound&&window.audioMgr) window.audioMgr.playSFX(f.result.sound);
				}else if(f.result.type==='success'){
					frameEl.classList.add('state-success');
				}
			}else{
				captionEl.style.fontSize='0.65rem';
				captionEl.style.lineHeight='1.26';
				captionEl.textContent='Drag and drop setting, characters or items here...';
			}
		});
		const curAct=window.storyEngine.getCurrentAct();
		if(curAct&&(curAct.id==='act4_2'||curAct.id==='act4_3')){
			this.renderTray(curAct.availableCards);
		}
		const nextBtn=document.getElementById('nextActBtn');
		if(nextBtn){
			nextBtn.disabled=!data.isSolved;
			if(data.isSolved){
				nextBtn.classList.add('ready');
			}else{
				nextBtn.classList.remove('ready');
			}
		}
		this.updateMinigamesHub();
	}
	onGasLabTriggered(data){
		const speech=document.getElementById(`speech_${data.frameIndex}`);
		if(speech){
			speech.innerHTML=`
				<img src="assets/images/characters/rosalindfranklin.png" alt="Rosalind" class="speech-avatar">
				<span><strong>Rosalind:</strong> "Let's perform the experiment!"</span>
			`;
			speech.classList.remove('hidden');
			if(window.audioMgr) window.audioMgr.playSFX('focus_lock');
			setTimeout(()=>{
				speech.classList.add('hidden');
				if(window.minigameCtrl) window.minigameCtrl.openGasMaze();
			},1200);
		}else{
			if(window.minigameCtrl) window.minigameCtrl.openGasMaze();
		}
	}
	onXrayDialTriggered(data){
		if(window.audioMgr) window.audioMgr.playSFX('focus_lock');
		setTimeout(()=>{
			if(window.minigameCtrl) window.minigameCtrl.openXrayFocus();
		},600);
	}
	onDarkroomTriggered(data){
		if(window.audioMgr) window.audioMgr.playSFX('camera_shutter');
		setTimeout(()=>{
			if(window.minigameCtrl) window.minigameCtrl.openDarkroom();
		},600);
	}
	onFrameAutoSolved(data){
		const frameEls=document.querySelectorAll('.comic-frame');
		const target=frameEls[data.frameIndex];
		if(target){
			target.classList.add('auto-solved-flash');
			setTimeout(()=>target.classList.remove('auto-solved-flash'),900);
		}
		if(window.audioMgr){
			window.audioMgr.playSFX('paper_slide');
			window.audioMgr.playSFX('goal_success');
		}
	}
	onActSolved(act){
		const stamp=document.getElementById('solvedStamp');
		if(stamp) stamp.classList.add('visible');
		if(window.audioMgr){
			window.audioMgr.playSFX('goal_success');
			window.audioMgr.playSFX('chime');
		}
		const ch=window.storyEngine.getCurrentChapter();
		const isLastActInCh=window.storyEngine.currentActIndex===ch.acts.length-1;
		const isLastChapter=window.storyEngine.currentChapterIndex===CHAPTERS_DATA.length-1;
		if(isLastActInCh&&isLastChapter){
			setTimeout(()=>window.cutsceneCtrl.playEnding(),1400);
		}
	}
	updateNavigation(){
		const prevBtn=document.getElementById('prevActBtn');
		const nextBtn=document.getElementById('nextActBtn');
		const chIdx=window.storyEngine.currentChapterIndex;
		const actIdx=window.storyEngine.currentActIndex;
		if(prevBtn) prevBtn.disabled=(chIdx===0&&actIdx===0);
		if(nextBtn) nextBtn.disabled=!window.storyEngine.isActSolved;
		this.renderTableOfContents();
	}
	renderTableOfContents(){
		const menu=document.getElementById('tocMenu');
		if(!menu) return;
		menu.innerHTML='';
		CHAPTERS_DATA.forEach((ch,cIdx)=>{
			const group=document.createElement('div');
			group.className='toc-group';
			group.innerHTML=`<h4>${ch.title}</h4>`;
			const cutsceneNum=(cIdx===0?1:(cIdx===1?2:null));
			if(cutsceneNum&&window.CUTSCENE_DATA){
				const csBtn=document.createElement('button');
				csBtn.className='toc-item';
				csBtn.style.color='#e9c46a';
				csBtn.style.fontWeight='bold';
				csBtn.innerHTML=`<span>🎬 Cutscene ${cutsceneNum}: ${cutsceneNum===1?'The Blueprint of Life & Rosalind Franklin':'Paris → London'}</span> ▶`;
				csBtn.onclick=()=>{
					document.getElementById('tocModal')?.classList.add('hidden');
					window.cutsceneCtrl.playGraphicCutscene(cutsceneNum);
				};
				group.appendChild(csBtn);
			}
			ch.acts.forEach((act,aIdx)=>{
				const isUnlocked=window.storyEngine.unlockedActs.has(act.id);
				const isCurrent=cIdx===window.storyEngine.currentChapterIndex&&aIdx===window.storyEngine.currentActIndex;
				const item=document.createElement('button');
				item.className=`toc-item ${isCurrent?'current':''} ${!isUnlocked?'locked':''}`;
				item.disabled=!isUnlocked;
				item.innerHTML=`<span>Act ${act.actNumber}: ${act.title}</span> ${!isUnlocked?'🔒':'✓'}`;
				item.onclick=()=>{
					window.storyEngine.goToAct(cIdx,aIdx);
					document.getElementById('tocModal')?.classList.add('hidden');
				};
				group.appendChild(item);
			});
			if(cIdx===1){
				const cs3Btn=document.createElement('button');
				cs3Btn.className='toc-item';
				cs3Btn.style.color='#e9c46a';
				cs3Btn.style.fontWeight='bold';
				cs3Btn.innerHTML=`<span>🎬 Cutscene 3: What Photo 51 Revealed (End of Ch. 4)</span> ▶`;
				cs3Btn.onclick=()=>{
					document.getElementById('tocModal')?.classList.add('hidden');
					window.cutsceneCtrl.playGraphicCutscene(3);
				};
				group.appendChild(cs3Btn);
			}
			menu.appendChild(group);
		});

		const epilogueGroup=document.createElement('div');
		epilogueGroup.className='toc-group';
		epilogueGroup.innerHTML=`<h4>Epilogue &amp; Legacy</h4>`;
		const cs4Btn=document.createElement('button');
		cs4Btn.className='toc-item';
		cs4Btn.style.color='#e9c46a';
		cs4Btn.style.fontWeight='bold';
		cs4Btn.innerHTML=`<span>🎬 Cutscene 4: The Girl Behind Her (Grand Finale)</span> ▶`;
		cs4Btn.onclick=()=>{
			document.getElementById('tocModal')?.classList.add('hidden');
			window.cutsceneCtrl.playGraphicCutscene(4);
		};
		epilogueGroup.appendChild(cs4Btn);
		menu.appendChild(epilogueGroup);
	}
	showDiscoveryPopup(cardId,title,desc){
		const layer=document.getElementById('modalLayer');
		if(!layer) return;
		const card=STORY_CARDS[cardId];
		const imgUrl=card?card.image:'assets/images/items/Form B.png';
		layer.innerHTML=`
			<div class="modal-card discovery-modal-card">
				<div class="discovery-badge">🌟 CRITICAL SCIENTIFIC DISCOVERY 🌟</div>
				<h2 class="discovery-title">${title}</h2>
				<div class="discovery-img-wrap">
					<img src="${imgUrl}" alt="${title}" class="discovery-img">
					<div class="discovery-glow"></div>
				</div>
				<p class="discovery-desc">${desc}</p>
				<button class="primary-btn discovery-continue-btn" id="discoveryCloseBtn">Examine Evidence &amp; Continue 🔬</button>
			</div>
		`;
		layer.classList.remove('hidden');
		if(window.audioMgr) window.audioMgr.playSFX('goal_success');
		const closeBtn=document.getElementById('discoveryCloseBtn');
		if(closeBtn){
			closeBtn.onclick=()=>{
				layer.classList.add('hidden');
				layer.innerHTML='';
				const curAct=window.storyEngine.getCurrentAct();
				if(curAct) this.renderTray(curAct.availableCards);
			};
		}
	}
	showRejectBounce(frameIdx,msg){
		const frameEls=document.querySelectorAll('.comic-frame');
		const frameEl=frameEls[frameIdx];
		if(!frameEl) return;
		frameEl.classList.remove('frame-bounce-reject');
		void frameEl.offsetWidth;
		frameEl.classList.add('frame-bounce-reject');
		let bubble=frameEl.querySelector('.reject-speech-bubble');
		if(!bubble){
			bubble=document.createElement('div');
			bubble.className='reject-speech-bubble';
			frameEl.appendChild(bubble);
		}
		bubble.textContent=msg;
		bubble.style.display='block';
		setTimeout(()=>{
			frameEl.classList.remove('frame-bounce-reject');
		},600);
		setTimeout(()=>{
			if(bubble) bubble.style.display='none';
		},3200);
	}
}
window.uiCtrl=new UIController();
