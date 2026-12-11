class CutsceneController{
	constructor(){
		this.container=null;
		this.typingInterval=null;
		this.currentKeyHandler=null;
		this.currentMsgHandler=null;
	}
	init(containerEl){
		this.container=containerEl;
	}
	close(){
		if(this.typingInterval) clearInterval(this.typingInterval);
		if(this.currentKeyHandler){
			document.removeEventListener('keydown',this.currentKeyHandler);
			this.currentKeyHandler=null;
		}
		if(this.currentMsgHandler){
			window.removeEventListener('message',this.currentMsgHandler);
			this.currentMsgHandler=null;
		}
		window.reveal=null;
		if(this.container){
			this.container.classList.add('hidden');
			this.container.innerHTML='';
		}
		const coverEl=document.getElementById('bookCoverScreen');
		if(coverEl) coverEl.classList.add('hidden');
	}
	playTutorial(onComplete){
		if(!this.container) return;
		this.container.classList.remove('hidden');
		const text="Welcome to this game\nYou’ll help tell the story of Rosalind Franklin.\n\nEach act is made up of comic panels. Your job is to bring the story to life by choosing the right places, people, and objects.\n\nDrag the cards into a panel, or select a panel and click the cards you’d like to add. You can use the same card in more than one panel.\n\nIf you want to remove something, just double-click it. And if you ever feel stuck, use the Hint button for help.\n\nOnce every panel is complete, the next part of Rosalind’s story will open!";
		this.renderCutscene({
			title:"Tutorial",
			subtitle:"How to Play Storyteller",
			image:"assets/images/characters/rosalindfranklin.png",
			narration:text,
			sound:'projector_loop',
			btnText:'Continue →',
			onComplete:()=>{
				this.close();
				if(onComplete) onComplete();
			}
		});
	}
	playChapterIntro(chapter,onComplete){
		if(!this.container){
			if(onComplete) onComplete();
			return;
		}
		if(window.CUTSCENE_DATA){
			if(chapter.id==='ch3'){
				this.playGraphicCutscene(1,onComplete);
				return;
			}else if(chapter.id==='ch4'){
				this.playGraphicCutscene(2,onComplete);
				return;
			}
		}
		if(!chapter.openingCutscene){
			if(onComplete) onComplete();
			return;
		}
		this.container.classList.remove('hidden');
		const cut=chapter.openingCutscene;
		this.renderCutscene({
			title:cut.title,
			subtitle:cut.subtitle||'',
			image:cut.image||null,
			narration:cut.narration,
			sound:cut.sound||'projector_loop',
			btnText:'Enter Chapter →',
			onComplete:()=>{
				this.close();
				if(onComplete) onComplete();
			}
		});
	}
	playGraphicCutscene(num,onComplete){
		if(!this.container){
			if(onComplete) onComplete();
			return;
		}
		if(num===3||num===4){
			if(this.typingInterval) clearInterval(this.typingInterval);
			if(this.currentKeyHandler){
				document.removeEventListener('keydown',this.currentKeyHandler);
				this.currentKeyHandler=null;
			}
			if(this.currentMsgHandler){
				window.removeEventListener('message',this.currentMsgHandler);
				this.currentMsgHandler=null;
			}
			this.container.classList.remove('hidden');

			const isC3=(num===3);
			const title=isC3
				?'Cutscene 3: What Photo 51 Revealed · End of Chapter 4'
				:'Cutscene 4: The Girl Behind Her · Grand Finale';
			const iframeSrc=isC3?'Cutscene 3/index.html':'Cutscene 4/index.html';

			this.container.innerHTML=`
				<div class="modal-card graphic-cutscene-modal cutscene-iframe-modal">
					<div class="graphic-cutscene-container">
						<div class="graphic-cutscene-header">
							<h3 class="graphic-cutscene-title">${title}</h3>
							<div style="display:flex;gap:8px;align-items:center;">
								${isC3?`<button class="primary-btn" id="stageNextCutsceneBtn" style="padding:4px 10px;font-size:0.8rem;">Go to Finale (Cutscene 4) ▶</button>`:''}
								<button class="secondary-btn" id="stageSkipBtn" style="padding:4px 10px;font-size:0.8rem;">${isC3?'Skip Cutscene ⏭':'Return to Storybook ✕'}</button>
							</div>
						</div>
						<div class="cutscene-iframe-wrapper">
							<iframe id="cutsceneIframe" src="${iframeSrc}" class="cutscene-iframe" title="${title}" allow="autoplay"></iframe>
						</div>
						<div class="stage-hint" style="margin-top:4px;">Space to play/pause. Arrow keys to navigate scenes. Click glowing hotspots to interact.</div>
					</div>
				</div>
			`;

			const cleanup=()=>{
				if(this.currentKeyHandler){
					document.removeEventListener('keydown',this.currentKeyHandler);
					this.currentKeyHandler=null;
				}
				if(this.currentMsgHandler){
					window.removeEventListener('message',this.currentMsgHandler);
					this.currentMsgHandler=null;
				}
			};

			const finish=()=>{
				cleanup();
				this.close();
				if(onComplete) onComplete();
			};

			const skipBtn=document.getElementById('stageSkipBtn');
			if(skipBtn) skipBtn.onclick=(e)=>{e.stopPropagation();finish();};

			const nextCsBtn=document.getElementById('stageNextCutsceneBtn');
			if(nextCsBtn){
				nextCsBtn.onclick=(e)=>{
					e.stopPropagation();
					cleanup();
					this.playGraphicCutscene(4,onComplete);
				};
			}

			this.currentMsgHandler=(e)=>{
				if(!e.data||typeof e.data!=='object') return;
				if(e.data.type==='cutscene:next'){
					if(isC3){
						cleanup();
						this.playGraphicCutscene(4,onComplete);
					}else{
						finish();
					}
				}else if(e.data.type==='cutscene:end'){
					// End reached inside cutscene
				}
			};
			window.addEventListener('message',this.currentMsgHandler);

			this.currentKeyHandler=(e)=>{
				if(e.key==='Escape'){
					finish();
				}
			};
			document.addEventListener('keydown',this.currentKeyHandler);
			return;
		}

		const data=window.CUTSCENE_DATA;
		if(!data||!data.SETS||!data.SETS[num]){
			if(onComplete) onComplete();
			return;
		}
		if(this.typingInterval) clearInterval(this.typingInterval);
		if(this.currentKeyHandler){
			document.removeEventListener('keydown',this.currentKeyHandler);
			this.currentKeyHandler=null;
		}
		this.container.classList.remove('hidden');
		const panels=data.SETS[num];
		let curIdx=0;
		let doneGate=false;
		const total=panels.length;
		const cutsceneTitle=num===1?'Cutscene 1: The Blueprint of Life & The Forgotten Pioneer':'Cutscene 2: Transition · Paris to King’s College London';

		this.container.innerHTML=`
			<div class="modal-card graphic-cutscene-modal">
				<div class="graphic-cutscene-container">
					<div class="graphic-cutscene-header">
						<h3 class="graphic-cutscene-title">${cutsceneTitle}</h3>
						<button class="secondary-btn" id="stageSkipBtn" style="padding:4px 10px;font-size:0.8rem;">Skip Cutscene ⏭</button>
					</div>
					<div id="stage"></div>
					<div id="stageCaption" class="stage-caption-box"></div>
					<div class="stage-nav">
						<button class="secondary-btn" id="stagePrevBtn">◀ Back</button>
						<div class="dots" id="stageDots"></div>
						<button class="primary-btn" id="stageNextBtn">Next ▶</button>
					</div>
					<div class="stage-hint">Click the scene or use ◀ / ▶ keys to advance. Complete interactive clues to proceed.</div>
				</div>
			</div>
		`;

		const stageEl=document.getElementById('stage');
		const stageCaptionEl=document.getElementById('stageCaption');
		const dotsEl=document.getElementById('stageDots');
		const prevBtn=document.getElementById('stagePrevBtn');
		const nextBtn=document.getElementById('stageNextBtn');
		const skipBtn=document.getElementById('stageSkipBtn');

		const cleanup=()=>{
			if(this.currentKeyHandler){
				document.removeEventListener('keydown',this.currentKeyHandler);
				this.currentKeyHandler=null;
			}
			window.reveal=null;
		};

		const finish=()=>{
			cleanup();
			this.close();
			if(onComplete) onComplete();
		};

		const renderPanel=()=>{
			doneGate=false;
			const p=panels[curIdx];
			stageEl.innerHTML=`
				<div class="sc" id="sc">
					${p.h}
					<div class="num">${curIdx+1}/${total}</div>
				</div>
			`;
			if(p.nocap){
				stageCaptionEl.style.display='none';
			}else{
				stageCaptionEl.style.display='flex';
				stageCaptionEl.textContent=p.t;
				stageCaptionEl.style.background='#f3ecd6';
			}
			dotsEl.innerHTML=panels.map((_,k)=>`<i class="${k===curIdx?'on':''}"></i>`).join('');
			if(curIdx===total-1){
				nextBtn.textContent='Enter Story →';
			}else{
				nextBtn.textContent='Next ▶';
			}
			prevBtn.disabled=(curIdx===0);
		};

		window.reveal=e=>{
			if(e&&e.stopPropagation) e.stopPropagation();
			doneGate=true;
			if(window.audioMgr) window.audioMgr.playSFX('button_click');
			const scEl=document.getElementById('sc');
			if(scEl) scEl.classList.add('rv');
			const mistEl=document.getElementById('mist');
			if(mistEl) mistEl.style.opacity='1';
			if(stageCaptionEl){
				stageCaptionEl.textContent=(num===1)?'Rosalind Franklin — The brilliant physical chemist who captured the iconic Photograph 51!':'Warm Paris fades into misty London.';
			}
		};

		const go=step=>{
			if(step>0){
				if(panels[curIdx].gate&&!doneGate){
					if(window.audioMgr) window.audioMgr.playSFX('fail_thud');
					if(stageCaptionEl){
						stageCaptionEl.style.background='#e9c46a';
						setTimeout(()=>{if(stageCaptionEl) stageCaptionEl.style.background='#f3ecd6';},350);
					}
					return;
				}
				if(curIdx>=total-1){
					finish();
					return;
				}
				curIdx++;
				if(window.audioMgr) window.audioMgr.playSFX('card_pickup');
				renderPanel();
			}else if(step<0){
				if(curIdx>0){
					curIdx--;
					if(window.audioMgr) window.audioMgr.playSFX('button_click');
					renderPanel();
				}
			}
		};

		stageEl.onclick=e=>{
			if(e.target.closest('.clk')) return;
			go(1);
		};

		prevBtn.onclick=e=>{e.stopPropagation();go(-1);};
		nextBtn.onclick=e=>{e.stopPropagation();go(1);};
		skipBtn.onclick=e=>{e.stopPropagation();finish();};

		this.currentKeyHandler=e=>{
			if(e.key==='ArrowRight'||e.key===' '||e.key==='Enter'){
				e.preventDefault();
				go(1);
			}else if(e.key==='ArrowLeft'){
				e.preventDefault();
				go(-1);
			}else if(e.key==='Escape'){
				finish();
			}
		};
		document.addEventListener('keydown',this.currentKeyHandler);

		renderPanel();
	}
	playActIntro(act,onComplete){
		if(!this.container) return;
		this.container.classList.remove('hidden');
		const intro=act.fullIntroText||act.introText||`Welcome to Act ${act.actNumber}: ${act.title}.`;
		this.renderCutscene({
			title:`Act ${act.actNumber}: ${act.title}`,
			subtitle:act.goal||'',
			image:null,
			narration:intro,
			sound:'projector_loop',
			btnText:'Start Act →',
			onComplete:()=>{
				this.close();
				if(onComplete) onComplete();
			}
		});
	}
	playEnding(onComplete){
		if(!this.container){
			if(onComplete) onComplete();
			return;
		}
		this.playGraphicCutscene(3,()=>{
			this.playGraphicCutscene(4,()=>{
				if(window.audioMgr){
					window.audioMgr.playSFX('applause');
				}
				if(onComplete) onComplete();
			});
		});
	}
	renderCutscene(opts){
		if(this.typingInterval) clearInterval(this.typingInterval);
		this.container.innerHTML=`
			<div class="modal-card cutscene-card">
				<div class="film-grain"></div>
				<div class="cutscene-header">
					<h2>${opts.title}</h2>
					<h4>${opts.subtitle||''}</h4>
				</div>
				<div class="cutscene-content">
					${opts.image?`<img src="${opts.image}" class="cutscene-portrait" alt="Visual">`:''}
					<div class="narration-box" id="cutsceneText"></div>
				</div>
				<div class="cutscene-footer">
					<button class="primary-btn" id="skipCutsceneBtn">${opts.btnText||'Start Act →'}</button>
				</div>
			</div>
		`;
		const targetEl=document.getElementById('cutsceneText');
		const fullText=opts.narration;
		let charIdx=0;
		this.typingInterval=setInterval(()=>{
			if(charIdx<fullText.length){
				targetEl.textContent+=fullText[charIdx];
				++charIdx;
			}else{
				clearInterval(this.typingInterval);
			}
		},16);
		const contentBox=this.container.querySelector('.cutscene-content');
		if(contentBox){
			contentBox.onclick=()=>{
				charIdx=fullText.length;
				targetEl.textContent=fullText;
				clearInterval(this.typingInterval);
			};
		}
		const btn=document.getElementById('skipCutsceneBtn');
		btn.onclick=()=>{
			if(window.audioMgr) window.audioMgr.playSFX('button_click');
			clearInterval(this.typingInterval);
			if(opts.onComplete) opts.onComplete();
		};
	}
}
window.cutsceneCtrl=new CutsceneController();
