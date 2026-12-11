class AudioManager{
	constructor(){
		this.bgm=null;
		this.bgmName='';
		this.isMuted=false;
		this.bgmVolume=0.18;
		this.sfxVolume=0.22;
		this.audioContext=null;
		this.fadeInterval=null;
		this.initAudioMap();
	}
	initAudioMap(){
		const sfxList={
			paper_slide:'assets/audio/sfx/sfx_ui_paper_slide.mp3',
			card_pickup:'assets/audio/sfx/sfx_ui_button_click.mp3',
			button_click:'assets/audio/sfx/sfx_ui_button_click.mp3',
			goal_success:'assets/audio/sfx/sfx_ui_goal_success.mp3',
			chime:'assets/audio/sfx/Chime_sparkle.mp3',
			fail_thud:'assets/audio/sfx/fail thud.mp3',
			wood_thud:'assets/audio/sfx/Wood_thud.mp3',
			act_transition:'assets/audio/sfx/sfx_ui_act_transition.mp3',
			bomb_explosion:'assets/audio/sfx/sfx_bomb_explosion_distant.wav',
			train_whistle:'assets/audio/sfx/Train_whistle.mp3',
			pencil_writing:'assets/audio/sfx/Pencil_writing.mp3',
			xray_machine:'assets/audio/sfx/Xray_machine-2.mp3',
			bubbling:'assets/audio/sfx/Bubbling_liquid.mp3',
			model_collapse:'assets/audio/sfx/Model_collapse.mp3',
			wire_collapse:'assets/audio/sfx/sfx_wire_model_collapse.wav',
			camera_shutter:'assets/audio/sfx/Soft_camera_shutter.mp3',
			rotary_notch:'assets/audio/sfx/sfx_mini_rotary_notch.mp3',
			focus_lock:'assets/audio/sfx/sfx_mini_focus_lock_ding.mp3',
			applause:'assets/audio/sfx/Applause.mp3',
			projector_loop:'assets/audio/sfx/Film_projector_loop.mp3',
			children_laugh:'assets/audio/sfx/Childeren_laugh.mp3',
			heart_monitor:'assets/audio/sfx/Heart_monitor_slow.mp3',
			rocket:'assets/audio/sfx/Rocket_launch.mp3'
		};
		// BGM disabled per user request; SFX kept active.
		this.sfxPaths=sfxList;
		this.bgmPaths={};
	}
	ensureContext(){
		if(!this.audioContext){
			const AudioContextClass=window.AudioContext||window.webkitAudioContext;
			if(AudioContextClass){
				this.audioContext=new AudioContextClass();
			}
		}
		if(this.audioContext&&this.audioContext.state==='suspended'){
			this.audioContext.resume().catch(()=>{});
		}
	}
	playSFX(name){
		if(this.isMuted) return;
		this.ensureContext();
		const path=this.sfxPaths[name];
		if(!path){
			this.playSynthesizedSFX(name);
			return;
		}
		try{
			const audio=new Audio(path);
			let vol=this.sfxVolume;
			if(name==='fail_thud'||name==='wood_thud'){
				vol*=0.22;
			}else if(name==='bomb_explosion'||name==='model_collapse'||name==='wire_collapse'){
				vol*=0.12;
			}else if(name==='button_click'||name==='card_pickup'||name==='paper_slide'){
				vol*=0.35;
			}else if(name==='goal_success'||name==='chime'){
				vol*=0.35;
			}
			audio.volume=Math.max(0.01, Math.min(1, vol));
			audio.play().catch(()=>{
				this.playSynthesizedSFX(name);
			});
		}catch(e){
			this.playSynthesizedSFX(name);
		}
	}
	playSynthesizedSFX(name){
		if(this.isMuted||!this.audioContext) return;
		try{
			const ctx=this.audioContext;
			const now=ctx.currentTime;
			const filter=ctx.createBiquadFilter();
			filter.type='lowpass';
			filter.frequency.setValueAtTime(1800,now);
			filter.connect(ctx.destination);

			if(name==='button_click'||name==='card_pickup'||name==='paper_slide'){
				const osc=ctx.createOscillator();
				const gain=ctx.createGain();
				osc.type='triangle';
				osc.frequency.setValueAtTime(280,now);
				osc.frequency.exponentialRampToValueAtTime(130,now+0.04);
				gain.gain.setValueAtTime(0.04*this.sfxVolume,now);
				gain.gain.exponentialRampToValueAtTime(0.001,now+0.04);
				osc.connect(gain);
				gain.connect(filter);
				osc.start(now);
				osc.stop(now+0.05);
			}else if(name==='goal_success'||name==='chime'){
				const freqs=[523.25, 659.25, 783.99, 987.77];
				freqs.forEach((f,idx)=>{
					const osc=ctx.createOscillator();
					const gain=ctx.createGain();
					osc.type='sine';
					osc.frequency.setValueAtTime(f,now+idx*0.08);
					gain.gain.setValueAtTime(0.05*this.sfxVolume,now+idx*0.08);
					gain.gain.exponentialRampToValueAtTime(0.001,now+idx*0.08+0.5);
					osc.connect(gain);
					gain.connect(filter);
					osc.start(now+idx*0.08);
					osc.stop(now+idx*0.08+0.55);
				});
			}else if(name==='fail_thud'){
				const osc=ctx.createOscillator();
				const gain=ctx.createGain();
				osc.type='sine';
				osc.frequency.setValueAtTime(220,now);
				osc.frequency.exponentialRampToValueAtTime(261.63,now+0.15);
				gain.gain.setValueAtTime(0.03*this.sfxVolume,now);
				gain.gain.exponentialRampToValueAtTime(0.001,now+0.25);
				osc.connect(gain);
				gain.connect(filter);
				osc.start(now);
				osc.stop(now+0.26);
			}
		}catch(e){}
	}
	playBGM(name){
		// BGM disabled: ensure no background music plays while keeping SFX intact.
		this.stopBGM();
	}
	stopBGM(){
		if(this.fadeInterval){
			clearInterval(this.fadeInterval);
			this.fadeInterval=null;
		}
		if(this.bgm){
			this.bgm.pause();
			this.bgm=null;
			this.bgmName='';
		}
	}
	toggleMute(){
		this.isMuted=!this.isMuted;
		if(this.bgm) this.bgm.volume=this.isMuted?0:this.bgmVolume;
		return this.isMuted;
	}
	setBGMVolume(vol){
		this.bgmVolume=Math.max(0,Math.min(1,vol));
		if(this.bgm&&!this.isMuted) this.bgm.volume=this.bgmVolume;
	}
	setSFXVolume(vol){
		this.sfxVolume=Math.max(0,Math.min(1,vol));
	}
}
window.audioMgr=new AudioManager();
