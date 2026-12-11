class StoryEngine{
	constructor(){
		this.currentChapterIndex=0;
		this.currentActIndex=0;
		this.framesState=[];
		this.isActSolved=false;
		this.unlockedActs=new Set(['act3_1']);
		this.unlockedMinigames=new Set();
		this.actSessions={};
		this.listeners={};
		this.loadProgress();
		this.initAct();
	}
	on(event,cb){
		if(!this.listeners[event]) this.listeners[event]=[];
		this.listeners[event].push(cb);
	}
	off(event,cb){
		if(!this.listeners[event]) return;
		this.listeners[event]=this.listeners[event].filter(fn=>fn!==cb);
	}
	emit(event,data){
		if(this.listeners[event]) this.listeners[event].forEach(cb=>cb(data));
	}
	getCurrentChapter(){
		return CHAPTERS_DATA[this.currentChapterIndex]||CHAPTERS_DATA[0];
	}
	getCurrentAct(){
		const ch=this.getCurrentChapter();
		return ch.acts[this.currentActIndex]||ch.acts[0];
	}
	getActState(){
		return {frames:this.framesState,isSolved:this.isActSolved};
	}
	initAct(){
		const act=this.getCurrentAct();
		if(this.actSessions[act.id]){
			this.framesState=JSON.parse(JSON.stringify(this.actSessions[act.id]));
		}else{
			this.framesState=Array.from({length:act.framesCount},()=>({setting:null,elements:[],characters:[],items:[],result:null,isCorrect:false,gasLabSolved:false,gasLabFired:false,xraySolved:false,xrayFired:false,darkroomSolved:false,darkroomFired:false}));
		}
		this.isActSolved=false;
		this.emit('actLoaded',act);
		this.evaluateAll();
	}
	setSetting(frameIdx,settingId){
		if(!this.framesState[frameIdx]) return;
		this.framesState[frameIdx].setting=settingId;
		this.evaluateAll();
	}
	addElement(frameIdx,cardId){
		if(!this.framesState[frameIdx]) return;
		const frame=this.framesState[frameIdx];
		const card=STORY_CARDS[cardId];
		if(!card) return;
		if(card.type==='setting'){
			this.setSetting(frameIdx,cardId);
			return;
		}
		if(frame.elements.includes(cardId)) return;
		if(frame.elements.length>=4){
			frame.elements.shift();
		}
		frame.elements.push(cardId);
		this.syncElements(frame);
		this.evaluateAll();
	}
	removeElement(frameIdx,cardId){
		if(!this.framesState[frameIdx]) return;
		const frame=this.framesState[frameIdx];
		frame.elements=frame.elements.filter(id=>id!==cardId);
		this.syncElements(frame);
		this.evaluateAll();
	}
	syncElements(frame){
		frame.characters=frame.elements.filter(id=>STORY_CARDS[id]?.type==='character');
		frame.items=frame.elements.filter(id=>STORY_CARDS[id]?.type==='item');
	}
	clearFrame(frameIdx){
		if(!this.framesState[frameIdx]) return;
		this.framesState[frameIdx]={setting:null,elements:[],characters:[],items:[],result:null,isCorrect:false,gasLabSolved:false,gasLabFired:false,xraySolved:false,xrayFired:false,darkroomSolved:false,darkroomFired:false};
		this.evaluateAll();
	}
	resetAct(){
		const act=this.getCurrentAct();
		delete this.actSessions[act.id];
		this.framesState=Array.from({length:act.framesCount},()=>({setting:null,elements:[],characters:[],items:[],result:null,isCorrect:false,gasLabSolved:false,gasLabFired:false,xraySolved:false,xrayFired:false,darkroomSolved:false,darkroomFired:false}));
		this.isActSolved=false;
		this.evaluateAll();
		this.emit('actReset',act);
	}
	autoSolveNearestFrame(){
		const act=this.getCurrentAct();
		const idx=this.framesState.findIndex(f=>!f.isCorrect);
		if(idx===-1) return null;
		const rule=act.frames[idx];
		if(!rule||!rule.solution) return null;
		const frame=this.framesState[idx];
		frame.setting=rule.solution.setting;
		frame.elements=[...(rule.solution.characters||[]),...(rule.solution.items||[])];

		// User requirement: "dù có bấm hint thì mini game vẫn hiện lên và phải chơi xong thì mới qua được panel"
		if(rule.triggerGasLab){
			frame.gasLabSolved=false;
			frame.gasLabFired=false;
			this.syncElements(frame);
			this.evaluateAll();
			this.emit('frameAutoSolved',{frameIndex:idx});
			setTimeout(()=>{
				if(window.minigameCtrl) window.minigameCtrl.openGasMaze();
			},350);
			return idx;
		}
		if(rule.triggerXrayDial){
			frame.xraySolved=false;
			frame.xrayFired=false;
			this.syncElements(frame);
			this.evaluateAll();
			this.emit('frameAutoSolved',{frameIndex:idx});
			setTimeout(()=>{
				if(window.minigameCtrl) window.minigameCtrl.openXrayFocus();
			},350);
			return idx;
		}
		if(rule.triggerDarkroom){
			frame.darkroomSolved=false;
			frame.darkroomFired=false;
			this.syncElements(frame);
			this.evaluateAll();
			this.emit('frameAutoSolved',{frameIndex:idx});
			setTimeout(()=>{
				if(window.minigameCtrl) window.minigameCtrl.openDarkroom();
			},350);
			return idx;
		}

		this.syncElements(frame);
		this.evaluateAll();
		this.emit('frameAutoSolved',{frameIndex:idx});
		return idx;
	}
	evaluateFrame(frameIdx){
		const act=this.getCurrentAct();
		const frame=this.framesState[frameIdx];
		const s=frame.setting;
		const chars=frame.characters;
		const items=frame.items;
		frame.result=null;
		frame.isCorrect=false;
		if(!s&&chars.length===0&&items.length===0) return;
		if(act.fails){
			for(let i=0;i<act.fails.length;++i){
				const f=act.fails[i];
				if(f.check(s,chars,items,frameIdx,this.framesState)){
					frame.result={type:'fail',text:f.text,anim:f.anim||null,animScale:f.animScale||null,animOffsetX:f.animOffsetX||null,animStyle:f.animStyle||null,sound:f.sound||'fail_thud',showQuestion:true};
					return;
				}
			}
		}
		const targetRule=act.frames[frameIdx];
		if(targetRule){
			if(!s){
				frame.isCorrect=false;
				return;
			}
			const isExactMatch=targetRule.check(s,chars,items,frame);
			if(isExactMatch){
				if(frameIdx>0&&!this.framesState[frameIdx-1].isCorrect){
					const curName=targetRule.shortOutcome||targetRule.title.trim().replace(/\.$/,'');
					const prevName=act.frames[frameIdx-1]?.shortOutcome||act.frames[frameIdx-1]?.title.trim().replace(/\.$/,'')||'the previous step';
					frame.result={type:'causality_blocked',text:`${curName} cannot happen before ${prevName} happens.`,anim:null,sound:null,showQuestion:false};
					frame.isCorrect=false;
					return;
				}
				frame.result={type:'success',text:targetRule.title,anim:targetRule.anim||null,animScale:targetRule.animScale||null,animOffsetX:targetRule.animOffsetX||null,animStyle:targetRule.animStyle||null,extraHtml:targetRule.extraHtml||null,sound:targetRule.sound||null,showQuestion:false};
				frame.isCorrect=true;
				this.saveProgress();
				return;
			}
			if(targetRule.triggerGasLab&&!frame.gasLabSolved){
				const isComponentsReady=(s==='bcura_lab'&&chars.length===1&&chars[0]==='rosalind'&&items.length===2&&items.includes('coal_sample')&&items.includes('helium_cylinder'));
				if(isComponentsReady){
					if(frameIdx>0&&!this.framesState[frameIdx-1].isCorrect){
						const curName=targetRule.shortOutcome||targetRule.title.trim().replace(/\.$/,'');
						const prevName=act.frames[frameIdx-1]?.shortOutcome||act.frames[frameIdx-1]?.title.trim().replace(/\.$/,'')||'the previous step';
						frame.result={type:'causality_blocked',text:`${curName} cannot happen before ${prevName} happens.`,anim:null,sound:null,showQuestion:false};
						frame.isCorrect=false;
						return;
					}
					if(!frame.gasLabFired){
						frame.gasLabFired=true;
						frame.result={type:'gas_lab_prompt',text:'Rosalind discovers tiny pores inside coal. "Let\'s perform the helium gas experiment!"',showQuestion:false};
						this.emit('gasLabTriggered',{frameIndex:frameIdx});
						return;
					}else{
						frame.result={type:'gas_lab_prompt',text:'Complete the helium gas experiment to verify active micropores!',showQuestion:false};
						return;
					}
				}
			}
			if(targetRule.triggerXrayDial&&!frame.xraySolved){
				const isComponentsReady=(s==='paris_lab'&&chars.length===1&&chars[0]==='rosalind'&&items.includes('xray_beam')&&items.includes('amorphous_carbon')&&items.includes('film'));
				if(isComponentsReady){
					if(frameIdx>0&&!this.framesState[frameIdx-1].isCorrect){
						const curName=targetRule.shortOutcome||targetRule.title.trim().replace(/\.$/,'');
						const prevName=act.frames[frameIdx-1]?.shortOutcome||act.frames[frameIdx-1]?.title.trim().replace(/\.$/,'')||'the previous step';
						frame.result={type:'causality_blocked',text:`${curName} cannot happen before ${prevName} happens.`,anim:null,sound:null,showQuestion:false};
						frame.isCorrect=false;
						return;
					}
					if(!frame.xrayFired){
						frame.xrayFired=true;
						frame.result={type:'xray_dial_prompt',text:'Rosalind aligns the X-ray collimator. "Let\'s calibrate the beam angle to 180°!"',showQuestion:false};
						this.emit('xrayDialTriggered',{frameIndex:frameIdx});
						return;
					}else{
						frame.result={type:'xray_dial_prompt',text:'Calibrate the rotary collimator to 180° to resolve sharp diffraction spots!',showQuestion:false};
						return;
					}
				}
			}
			if(targetRule.triggerDarkroom&&!frame.darkroomSolved){
				const isComponentsReady=(s==='darkroom'&&chars.includes('raymond_gosling')&&(items.includes('film')||items.includes('photo_51')));
				if(isComponentsReady){
					if(frameIdx>0&&!this.framesState[frameIdx-1].isCorrect){
						const curName=targetRule.shortOutcome||targetRule.title.trim().replace(/\.$/,'');
						const prevName=act.frames[frameIdx-1]?.shortOutcome||act.frames[frameIdx-1]?.title.trim().replace(/\.$/,'')||'the previous step';
						frame.result={type:'causality_blocked',text:`${curName} cannot happen before ${prevName} happens.`,anim:null,sound:null,showQuestion:false};
						frame.isCorrect=false;
						return;
					}
					if(!frame.darkroomFired){
						frame.darkroomFired=true;
						frame.result={type:'darkroom_prompt',text:'Gosling prepares the developer tray. "Let\'s agitate the chemical bath to develop Photograph 51!"',showQuestion:false};
						this.emit('darkroomTriggered',{frameIndex:frameIdx});
						return;
					}else{
						frame.result={type:'darkroom_prompt',text:'Agitate the developer tray to develop Photograph 51!',showQuestion:false};
						return;
					}
				}
			}
		}
		for(let i=0;i<act.frames.length;++i){
			const r=act.frames[i];
			if(s&&r.check(s,chars,items,frame)){
				frame.result={type:'match_other',text:r.title,anim:r.anim||null,animScale:r.animScale||null,animOffsetX:r.animOffsetX||null,animStyle:r.animStyle||null,extraHtml:r.extraHtml||null,sound:r.sound||null,showQuestion:false};
				return;
			}
		}
		const parts=[];
		if(chars.length>0) parts.push(chars.map(c=>STORY_CARDS[c]?.name||c).join(' and '));
		if(items.length>0) parts.push(items.map(it=>STORY_CARDS[it]?.name||it).join(', '));
		if(s) parts.push(`at ${STORY_CARDS[s]?.name||s}`);
		frame.result={type:'neutral',text:parts.length>0?parts.join(' ')+'.':'...',showQuestion:chars.length>0};
	}
	evaluateAll(){
		const act=this.getCurrentAct();
		let allCorrect=true;
		for(let i=0;i<this.framesState.length;++i){
			this.evaluateFrame(i);
			if(!this.framesState[i].isCorrect) allCorrect=false;
		}
		const wasSolved=this.isActSolved;
		this.isActSolved=allCorrect;
		if(!wasSolved&&allCorrect){
			this.unlockedActs.add(act.id);
			this.unlockNextAct();
			this.saveProgress();
			this.emit('actSolved',act);
		}
		this.emit('stateUpdated',{frames:this.framesState,isSolved:this.isActSolved});
	}
	unlockNextAct(){
		const ch=this.getCurrentChapter();
		if(this.currentActIndex+1<ch.acts.length){
			this.unlockedActs.add(ch.acts[this.currentActIndex+1].id);
		}else if(this.currentChapterIndex+1<CHAPTERS_DATA.length){
			const nextCh=CHAPTERS_DATA[this.currentChapterIndex+1];
			if(nextCh.acts.length>0) this.unlockedActs.add(nextCh.acts[0].id);
		}
	}
	goToAct(chIdx,actIdx,showIntro=true){
		if(chIdx>=0&&chIdx<CHAPTERS_DATA.length){
			const ch=CHAPTERS_DATA[chIdx];
			if(actIdx>=0&&actIdx<ch.acts.length){
				const prevAct=this.getCurrentAct();
				const prevChIdx=this.currentChapterIndex;
				if(prevAct&&this.framesState&&this.framesState.length>0){
					this.actSessions[prevAct.id]=JSON.parse(JSON.stringify(this.framesState));
				}
				this.currentChapterIndex=chIdx;
				this.currentActIndex=actIdx;
				this.initAct();
				const curAct=this.getCurrentAct();
				if(showIntro&&window.cutsceneCtrl&&document.getElementById('bookCoverScreen')?.classList.contains('hidden')){
					if(chIdx!==prevChIdx && actIdx===0 && ch.openingCutscene){
						window.cutsceneCtrl.playChapterIntro(ch,()=>{
							window.cutsceneCtrl.playActIntro(curAct);
						});
					}else{
						window.cutsceneCtrl.playActIntro(curAct);
					}
				}
			}
		}
	}
	nextAct(){
		if(!this.isActSolved) return;
		const ch=this.getCurrentChapter();
		if(this.currentActIndex+1<ch.acts.length){
			this.goToAct(this.currentChapterIndex,this.currentActIndex+1);
		}else if(this.currentChapterIndex+1<CHAPTERS_DATA.length){
			this.goToAct(this.currentChapterIndex+1,0);
		}else{
			if(window.cutsceneCtrl){
				window.cutsceneCtrl.playGraphicCutscene(3,()=>{
					window.cutsceneCtrl.playGraphicCutscene(4);
				});
			}
		}
	}
	prevAct(){
		if(this.currentActIndex>0){
			this.goToAct(this.currentChapterIndex,this.currentActIndex-1);
		}else if(this.currentChapterIndex>0){
			const prevCh=CHAPTERS_DATA[this.currentChapterIndex-1];
			this.goToAct(this.currentChapterIndex-1,prevCh.acts.length-1);
		}
	}
	saveProgress(){
		try{
			const data={unlocked:Array.from(this.unlockedActs),minigames:Array.from(this.unlockedMinigames)};
			localStorage.setItem('fakestoryteller_progress',JSON.stringify(data));
		}catch(e){}
	}
	loadProgress(){
		try{
			const raw=localStorage.getItem('fakestoryteller_progress');
			if(raw){
				const data=JSON.parse(raw);
				if(data.unlocked){
					const valid=data.unlocked.filter(id=>id!=='act1_1');
					this.unlockedActs=new Set(valid.length>0?valid:['act3_1']);
				}
				if(data.minigames) this.unlockedMinigames=new Set(data.minigames);
			}
		}catch(e){}
	}
}
window.storyEngine=new StoryEngine();
