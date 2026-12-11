class TutorialController{
	constructor(){
		this.host=null;
		this.isActive=false;
		this.unsubState=null;
	}
	init(hostEl){
		this.host=hostEl;
	}
	start(){
		if(!this.host) this.host=document.getElementById('tutorialHost');
		if(!this.host) return;

		const curAct=window.storyEngine.getCurrentAct();
		if(!curAct||curAct.id!=='act3_1'){
			window.storyEngine.goToAct(0,0,false);
		}
		if(window.uiCtrl) window.uiCtrl.setFilter('all');

		this.isActive=true;
		this.renderBanner();

		if(this.unsubState) this.unsubState();
		const onStateUpdated=()=>{
			if(!this.isActive) return;
			// If player double-clicked to dismiss an animation, give feedback
			if(window.uiCtrl&&window.uiCtrl.dismissedAnims&&window.uiCtrl.dismissedAnims.size>0){
				const msgEl=document.getElementById('tutMsg');
				if(msgEl){
					msgEl.innerHTML='<span style="color:#10b981;font-weight:bold;">Great job! You removed the animation. Have fun playing!</span>';
					setTimeout(()=>this.finish(),1800);
				}
			}
		};
		window.storyEngine.on('stateUpdated',onStateUpdated);
		this.unsubState=()=>{
			window.storyEngine.off('stateUpdated',onStateUpdated);
		};
	}
	renderBanner(){
		if(!this.host) return;
		this.host.innerHTML=`
			<div class="interactive-tutorial-banner" id="tutorialBanner">
				<div class="tut-badge">🎓 HOW TO PLAY</div>
				<div class="tut-body">
					<div class="tut-msg" id="tutMsg" style="font-size:0.75rem;line-height:1.35;color:#e6dfd5;">
						<span>🖱️ <strong style="color:#e9c46a;">Double click the animation to remove it!</strong></span>
						<span style="margin-left:8px;">👆 Click any placed person, item, or background to remove it.</span>
						<span style="display:block;color:#94a3b8;font-size:0.7rem;margin-top:2px;">(Maximum 4 characters + items in a panel • Use Hint button if stuck)</span>
					</div>
				</div>
				<button class="primary-btn" id="tutCloseBtn" style="padding:6px 14px;font-size:0.75rem;font-weight:bold;cursor:pointer;white-space:nowrap;background:#e9c46a;color:#241d1a;border:none;border-radius:4px;">Got it, Let's Play! ✕</button>
			</div>
		`;
		const closeBtn=document.getElementById('tutCloseBtn');
		if(closeBtn){
			closeBtn.onclick=()=>{
				if(window.audioMgr) window.audioMgr.playSFX('button_click');
				this.finish();
			};
		}
	}
	openGuideModal(){
		const modalLayer=document.getElementById('modalLayer');
		if(!modalLayer) return;
		modalLayer.classList.remove('hidden');
		modalLayer.innerHTML=`
			<div class="modal-card" style="max-width:560px;">
				<div class="modal-header">
					<h3>🎓 How to Play: Rosalind Franklin's Story</h3>
					<button class="close-btn" id="guideClose">&times;</button>
				</div>
				<div style="font-family:'KoPub Batang',serif;font-size:0.9rem;line-height:1.65;color:#231f20;padding:10px 6px;">
					<p style="margin-bottom:12px;"><strong style="color:#8b1e1e;font-size:1rem;">Welcome to this game</strong><br>
					You’ll help tell the story of Rosalind Franklin.</p>
					
					<p style="margin-bottom:12px;">Each act is made up of comic panels. Your job is to bring the story to life by choosing the right places, people, and objects.</p>
					
					<p style="margin-bottom:12px;">
						Drag the cards into a panel, or select a panel and click the cards you’d like to add. You can use the same card in more than one panel.<br>
						If you want to remove something, just double-click it. And if you ever feel stuck, use the <strong style="color:#8b1e1e;">💡 Hint</strong> button for help.<br>
						<span style="color:#5a4332;font-size:0.8rem;">(Click any placed card/background directly to remove • Maximum 4 characters + items per panel)</span>
					</p>
					
					<p style="color:#1b633e;font-weight:bold;">Once every panel is complete, the next part of Rosalind’s story will open!</p>
				</div>
				<div style="text-align:right;margin-top:10px;">
					<button class="primary-btn" id="guideStartBtn" style="padding:8px 22px;">Start Playing</button>
				</div>
			</div>
		`;
		const closeBtn=document.getElementById('guideClose');
		const startBtn=document.getElementById('guideStartBtn');
		const close=()=>{
			modalLayer.classList.add('hidden');
			modalLayer.innerHTML='';
			if(window.audioMgr) window.audioMgr.playSFX('button_click');
		};
		if(closeBtn) closeBtn.onclick=close;
		if(startBtn) startBtn.onclick=close;
	}
	finish(){
		this.isActive=false;
		if(this.unsubState){
			this.unsubState();
			this.unsubState=null;
		}
		if(this.host) this.host.innerHTML='';
	}
}
window.tutorialCtrl=new TutorialController();
