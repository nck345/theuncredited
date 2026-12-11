(function(){
const $=s=>document.querySelector(s);
const stage=$('#stage'),frame=$('#frame'),cam=$('#cam'),bgL=$('#bg'),propsL=$('#props'),spL=$('#sprites'),fxL=$('#fx'),
  capWho=$('#who'),capTxt=$('#text'),hint=$('#hint'),tagEl=$('#tag'),countEl=$('#count'),fade=$('#fade'),dim=$('#dim'),dots=$('#dots'),pauseBtn=$('#pause');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let idx=0,tok=0,paused=false,fast=false,camAnim=null,started=false;
function fit(){const s=frame.clientWidth/1280;stage.style.transform=`scale(${s})`}
new ResizeObserver(fit).observe(frame);fit();
function sleep(ms){return new Promise(res=>{let t=0;const iv=setInterval(()=>{if(paused)return;t+=fast?200:40;if(t>=ms){clearInterval(iv);res()}},40)})}
function setPaused(p){paused=p;stage.classList.toggle('paused',p);pauseBtn.textContent=p?'Play':'Pause';pauseBtn.setAttribute('aria-pressed',p);if(camAnim){p?camAnim.pause():camAnim.play()}}
function mkDots(){dots.innerHTML='';SCENES.forEach(()=>dots.appendChild(document.createElement('i')))}
function updDots(){[...dots.children].forEach((d,i)=>{d.className=i<idx?'on':i===idx?'cur':''});countEl.textContent=`${CUT.label} · ${idx+1}/${SCENES.length}`}
async function type(text,my){capTxt.textContent='';for(let i=1;i<=text.length;i++){if(my!==tok)return;capTxt.textContent=text.slice(0,i);await sleep(reduce?2:24)}}
function addProp(p){const d=document.createElement('div');d.className='prop '+(p.cls||'');d.style.cssText=`position:absolute;left:${p.x}px;top:${p.y}px;transform:translate(${p.ax??-50}%,${p.ay??-100}%) ${p.rot?`rotate(${p.rot}deg)`:''} ${p.s?`scale(${p.s})`:''};`;if(p.z)d.style.zIndex=p.z;const w=document.createElement('div');w.style.cssText='position:relative';if(p.anim){w.style.animationDelay=(p.delay||0)+'ms';w.classList.add('a-'+p.anim)}w.innerHTML=p.html;d.appendChild(w);if(p.id)d.id=p.id;propsL.appendChild(d);return d}
function addSprite(s){const sz=SIZES[s.k];const d=document.createElement('div');d.className='sp'+(s.sil?' sil':'');d.style.cssText=`left:${s.x}px;top:${s.y}px;width:${sz[0]}px;height:${sz[1]}px;transform:translate(-50%,-100%) scale(${(s.s||1)*(s.flip?-1:1)},${s.s||1});z-index:${Math.round(s.y)}`;
  const inner=document.createElement('div');inner.className=s.anim?'a-'+s.anim:'';if(s.anim)inner.style.animationDelay=(s.delay||0)+'ms';
  const img=document.createElement('img');img.src=A[s.k];img.alt=s.alt||s.k;img.className=s.idle===false?'':'idle';img.style.animationDelay=(Math.random()*600|0)+'ms';
  inner.appendChild(img);d.appendChild(inner);if(s.id)d.id=s.id;spL.appendChild(d);return d}
function interact(sc,my){return new Promise(res=>{const a=sc.act;let hits=0,done=false;const made=[];
  hint.textContent=a.hint;hint.hidden=false;
  const finish=()=>{if(done)return;done=true;hint.hidden=true;made.forEach(m=>m.remove());res()};
  a.spots.forEach((sp,i)=>{const b=document.createElement('button');b.className='hot';b.setAttribute('aria-label',sp.label||a.hint);b.style.cssText=`left:${sp.x}px;top:${sp.y}px;width:${sp.w}px;height:${sp.h}px`;
    b.onclick=()=>{if(my!==tok)return;b.style.animation='none';b.style.borderStyle='solid';b.disabled=true;hits++;sp.on&&sp.on({props:propsL,stage,add:addProp,type:(t)=>type(t,my),my});hint.hidden=true;if(hits>=(a.need||1))setTimeout(finish,a.after||2200)};
    propsL.appendChild(b);made.push(b);if(i===0)setTimeout(()=>b.focus({preventScroll:true}),50)});
  setTimeout(()=>{if(!done&&my===tok){if(hits===0)made[0]&&made[0].click();else finish()}},a.auto||15000)})}
async function play(i){
  idx=i;const my=++tok;const sc=SCENES[i];fast=false;updDots();
  fade.classList.add('on');await sleep(380);if(my!==tok)return;
  bgL.innerHTML='';propsL.innerHTML='';spL.innerHTML='';fxL.innerHTML='';hint.hidden=true;
  capWho.textContent=sc.who||'Narrator';stage.classList.toggle('nocap',!!sc.noCaption);capTxt.textContent='';tagEl.textContent=sc.tag||'';tagEl.hidden=!sc.tag;
  const img=document.createElement('img');img.src=BG[sc.bg];img.alt='';img.style.filter=sc.fx||'none';bgL.appendChild(img);
  dim.style.transition='none';dim.style.opacity=sc.dark?1:0;
  (sc.sprites||[]).forEach(addSprite);(sc.props||[]).forEach(addProp);
  if(camAnim)camAnim.cancel();
  const pan=sc.pan||[1,1.06];
  if(!reduce)camAnim=cam.animate([{transform:`scale(${pan[0]})`},{transform:`scale(${pan[1]})`}],{duration:sc.panMs||12000,fill:'forwards',easing:'linear'});
  if(paused&&camAnim)camAnim.pause();
  fade.classList.remove('on');
  if(sc.dark){await sleep(500);dim.style.transition='opacity 1.6s linear';dim.style.opacity=0}
  if(my!==tok)return;
  if(sc.onEnter)sc.onEnter({add:addProp,props:propsL,stage,sleep,my,tok:()=>tok,fx:fxL});
  await sleep(sc.lead||500);if(my!==tok)return;
  await type(sc.text,my);if(my!==tok)return;
  if(sc.act){await interact(sc,my);if(my!==tok)return}
  if(sc.afterText){capWho.textContent=sc.afterWho||capWho.textContent;await type(sc.afterText,my);if(my!==tok)return}
  await sleep(sc.hold||2000);if(my!==tok)return;
  if(i<SCENES.length-1)play(i+1);else finish();
}
function finish(){window.dispatchEvent(new CustomEvent('cutscene:end',{detail:{id:CUT.id}}));try{parent!==window&&parent.postMessage({type:'cutscene:end',id:CUT.id},'*')}catch(e){}
  if(CUT.noEnd)return;
  stage.querySelectorAll('.card').forEach(x=>{if(x.id!=='titlecard')x.remove()});
  const c=document.createElement('div');c.className='card';c.style.zIndex=60;
  c.innerHTML=`<div class="star">★</div><h2>${CUT.endLine}</h2><p>${CUT.endSub||''}</p><div style="display:flex;gap:14px;margin-top:10px;flex-wrap:wrap;justify-content:center"><button class="btn" id="again">Watch again</button><button class="btn" id="nextCs" style="background:#5A7F5A;border-color:#241d1a;color:#F5EAD0">Continue to Finale (Cutscene 4) →</button></div>`;stage.appendChild(c);
  c.querySelector('#again').onclick=()=>{c.remove();play(0)};
  const nextBtn=c.querySelector('#nextCs');
  if(nextBtn){
    nextBtn.onclick=()=>{
      try{parent!==window&&parent.postMessage({type:'cutscene:next',id:CUT.id},'*')}catch(e){}
    };
  }}
function start(){started=true;const t=$('#titlecard');t&&t.remove();mkDots();play(0)}
function go(i){if(!started)return;i=Math.max(0,Math.min(SCENES.length-1,i));stage.querySelectorAll('.card').forEach(c=>{if(c.id!=='titlecard'&&c.dataset.keep!=='1')c.remove()});play(i)}
$('#next').onclick=()=>go(idx+1);$('#prev').onclick=()=>go(idx-1);$('#replay').onclick=()=>go(0);
pauseBtn.onclick=()=>setPaused(!paused);
stage.addEventListener('click',e=>{if(!e.target.closest('.hot,.btn,.cbtn'))fast=true});
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('.hot')&&(e.key==='Enter'||e.key===' '))return;
  if(e.key===' '){e.preventDefault();if(!started)start();else setPaused(!paused)}else if(e.key==='ArrowRight')go(idx+1);else if(e.key==='ArrowLeft')go(idx-1);else if(e.key==='r'||e.key==='R')go(0)});
window.__cs={start,go,get idx(){return idx}};
$('#startbtn').onclick=start;
})();
