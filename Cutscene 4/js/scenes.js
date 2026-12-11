const FLOOR=548;
const SIL=(k,w)=>PX.sil(k,w);
const SCENES=[
{tag:'1958',bg:'basement_lab',fx:'sepia(.55) brightness(.6)',dark:true,pan:[1,1.07],
 props:[{html:'<div style="width:300px;height:520px;background:linear-gradient(#fff6d8aa,#fff6d800);clip-path:polygon(32% 0,68% 0,100% 100%,0 100%)"></div>',x:640,y:0,ay:0,anim:'fade',delay:600},
  {html:PX.coat(120),x:420,y:130,ay:0,anim:'fade',delay:900},{html:PX.photo51(190),x:890,y:300,ay:-50,rot:-3,anim:'pop',delay:1200},
  {html:PX.chair(120),x:640,y:FLOOR,anim:'fade',delay:900}],
 who:'Narrator',text:"Rosalind kept studying viruses at Birkbeck College. In 1958, she passed away at just 37 years old.",lead:900,hold:3200},
{tag:'1962 · Stockholm',bg:'lecture',fx:'brightness(.42) saturate(.8)',pan:[1,1.06],
 sprites:[{k:'watson',x:640,y:FLOOR,s:.8,sil:true,anim:'inU',delay:400,idle:false},{k:'crick',x:820,y:FLOOR,s:.8,sil:true,anim:'inU',delay:700,idle:false},{k:'wilkins',x:1000,y:FLOOR,s:.8,sil:true,anim:'inU',delay:1000,idle:false}],
 props:[{html:'<div style="width:260px;height:520px;background:linear-gradient(#fff6d8aa,#fff6d800);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)"></div>',x:330,y:0,ay:0,anim:'fade',delay:1800},
  {html:PX.chair(150),x:330,y:FLOOR,anim:'fade',delay:1800},...[640,820,1000].map((x,i)=>({html:PX.medal(),x:x,y:440,ay:-50,z:900,anim:'pop',delay:2600+i*300}))],
 who:'Narrator',text:"Four years later, three men received the Nobel Prize for the double helix. Prizes are not given after death, and her name was missing from the story.",hold:3000},
{tag:'A textbook',bg:'cambridge',fx:'blur(3px) brightness(.4)',pan:[1.02,1.07],
 props:[{html:`<div class="paper" style="position:relative;width:900px;height:430px;display:grid;grid-template-columns:1fr 1fr;gap:26px;padding:20px 30px">
   <div><div class="lbl" style="font-weight:700;font-size:28px;line-height:1.1">HOW DNA WAS DISCOVERED</div><div class="lbl" style="color:#7a4a33;margin:6px 0 12px">by J. Watson &amp; F. Crick</div><div class="bars"><i></i><i class="m"></i><i class="s"></i><i></i><i class="m"></i><i></i><i class="s"></i><i class="m"></i><i></i><i class="m"></i></div></div>
   <div><div style="display:flex;gap:16px;align-items:center">${PX.helix(70,150)}<div class="bars" style="flex:1"><i></i><i class="m"></i><i class="s"></i><i class="m"></i><i></i></div></div><div class="bars"><i class="m"></i><i></i><i class="s"></i></div></div>
   <div id="cred" style="position:absolute;right:30px;bottom:26px;width:380px;height:92px;border:4px dashed #B86B4A;padding:8px 12px;font-size:22px;color:#a0663f;display:flex;align-items:center;line-height:1.15">Photo credit: ______</div></div>`,x:640,y:75,ax:-50,ay:0,anim:'pop',delay:300}],
 who:'Narrator',text:"Many textbooks told the story with just two names. Click the page to write hers back in.",
 act:{hint:'Click the empty credit line',after:2200,spots:[{x:680,y:387,w:380,h:92,label:'Empty credit line',
  on:(c)=>{const e=document.getElementById('cred');if(e){e.style.border='4px solid #5A7F5A';e.style.color='#2f5b2f';e.style.background='#fff6dc';e.textContent='Photo 51: Rosalind Franklin & Raymond Gosling'}}}]},
 afterText:"Her work was there all along.",hold:2400},
{tag:'Behind every discovery',bg:'basement_lab',fx:'blur(2px) brightness(.5)',pan:[1,1.06],
 props:[...[[9,0],[7,900],[5,1800],[3,2700],[0,3600]].map(([b,d],i)=>({html:`<div style="position:relative;${i==4?'filter:drop-shadow(0 0 16px #E5C67A)':''}"><div style="filter:blur(${b}px)">${i==4?PX.photo51(180):PX.formA(180)}</div><div style="position:absolute;left:0;right:0;bottom:-58px;text-align:center;font-size:44px;font-weight:700;color:${i==4?'#9ccf8a':'#d9776a'};text-shadow:3px 3px 0 #241d1a">${i==4?'✓':'✗'}</div><div class="lbl" style="text-align:center;color:#F5EAD0;margin-top:6px;font-size:20px;position:absolute;top:-34px;left:0;right:0">TRY ${i+1}</div></div>`,x:190+i*225,y:300,ax:-50,ay:-50,anim:'pop',delay:d+400}))],
 who:'Narrator',text:"Science is not a sudden flash of genius. It is trying, failing, and trying again.",hold:3000},
{tag:"She wasn't alone",bg:'lecture',fx:'brightness(.4) saturate(.8)',pan:[1,1.06],
 sprites:[{k:'rosalind',x:640,y:FLOOR,s:1.1,anim:'inU',delay:300}],
 props:[{html:'<div style="width:320px;height:520px;background:linear-gradient(#e8f5e099,#e8f5e000);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%)"></div>',x:640,y:0,ay:0,anim:'fade'},
  ...[['bun',250],['bob',440],['braid',840],['curls',1030]].map(([k,x],i)=>({html:`<div id="sil${i}" style="filter:drop-shadow(0 0 8px rgba(229,198,122,.35))">${SIL(k,140)}</div>`,x:x,y:FLOOR,anim:'fade',delay:1600+i*500}))],
 who:'Narrator',text:"Rosalind was one of many brilliant women in science who never got the credit they deserved.",
 act:{hint:'Click a silhouette',need:1,after:2800,spots:[250,440,840,1030].map((x,i)=>({x:x-70,y:FLOOR-234,w:140,h:234,label:'Silhouette '+(i+1),
  on:(c)=>{const s=document.getElementById('sil'+i);if(s)s.style.filter='drop-shadow(0 0 16px #E5C67A)';c.add({html:'Coming soon',cls:'note',x:x,y:FLOOR-250,ay:-100,z:70})}}))},
 afterText:"Their stories are waiting.",hold:2400},
{bg:'lecture',fx:'brightness(.3) saturate(.7)',noCaption:true,pan:[1,1.04],lead:200,hold:1000,text:'',
 onEnter(c){const d=document.createElement('div');d.className='card';d.dataset.keep='1';d.style.background='rgba(27,23,20,.78)';d.style.paddingBottom='60px';
  d.innerHTML=`${PX.logo(190)}<h2 class="logo" style="color:#F5EAD0;font-size:68px;letter-spacing:.12em">ROSALIND</h2><p class="logo" style="font-style:italic;font-size:34px;color:#E5C67A">The Girl Behind Her</p><p style="color:#cdbb97">To be continued…</p><div style="display:flex;gap:14px;margin-top:8px;flex-wrap:wrap;justify-content:center"><button class="btn" id="nextstory">Play the next story</button><button class="cbtn" id="again" style="font-size:22px">Watch again</button></div>`;
  c.stage.appendChild(d);
  d.querySelector('#nextstory').onclick=()=>{window.dispatchEvent(new CustomEvent('cutscene:next'));try{parent!==window&&parent.postMessage({type:'cutscene:next',id:'cutscene4'},'*')}catch(e){}if(!d.querySelector('.note')){const n=document.createElement('div');n.className='note';n.textContent='Coming soon';n.style.cssText+=';left:50%;bottom:90px;transform:translateX(-50%)';d.appendChild(n)}};
  d.querySelector('#again').onclick=()=>window.__cs.go(0)}}
];
