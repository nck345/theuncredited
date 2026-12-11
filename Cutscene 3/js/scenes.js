const FLOOR=548;
const SCENES=[
{tag:"1952 · King's College London",bg:'basement_lab',dark:true,pan:[1,1.07],
 sprites:[{k:'rosalind',x:300,y:FLOOR,s:.95,anim:'inL',delay:900,id:'rosa'},{k:'gosling',x:480,y:FLOOR,s:.95,anim:'inL',delay:1200}],
 props:[{html:PX.photo51(270),x:910,y:250,ay:-50,anim:'pop',delay:1400,id:'p51',z:5}],
 who:'Narrator',text:"1952. In a basement lab, Rosalind and Raymond held the clearest picture of DNA ever taken.",lead:900,
 act:{hint:'Click the X in Photo 51',after:2600,spots:[{x:775,y:115,w:270,h:270,label:'The X in Photo 51',
  on:(c)=>{c.add({html:'That X shape means DNA is a twisting spiral.',cls:'note',x:910,y:100,ay:-100,z:60})}}]},hold:1800},
{tag:'Months of work',bg:'basement_lab',fx:'blur(2px) brightness(.5)',pan:[1.02,1.08],
 sprites:[{k:'rosalind',x:1180,y:FLOOR+10,s:.6,anim:'inR',delay:500}],
 props:[
  {html:`<div class="paper" style="position:relative;width:880px;height:400px;display:grid;grid-template-columns:1fr 1fr;gap:30px;padding:16px 30px;transform:rotate(-1deg)">
   <div><div class="lbl" style="font-weight:700;font-size:26px">Form A · dry air</div><div style="display:flex;justify-content:center;margin:8px 0">${PX.formA(190)}</div><div class="bars"><i class="m"></i><i></i><i class="s"></i></div></div>
   <div><div class="lbl" style="font-weight:700;font-size:26px">Form B · wet air</div><div style="display:flex;justify-content:center;margin:8px 0">${PX.photo51(190)}</div><div class="bars"><i class="m"></i><i></i><i class="s"></i></div></div></div>`,x:700,y:80,ax:-50,ay:0,anim:'pop',delay:300},
  {html:[0,1,2].map(i=>`<div style="position:relative;transform:rotate(${(i-1)*9}deg)">${PX.formA(110,4+i*2)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:56px;color:#d9776a;text-shadow:3px 3px 0 #241d1a">✗</div></div>`).join(''),x:190,y:300,ax:-50,ay:-50,cls:'',anim:'fade',delay:1600}
 ],who:'Narrator',text:"Two forms of DNA. Months of blurry failures. Every one of them taught her something.",hold:2400},
{tag:'Without her permission',bg:'basement_lab',pan:[1,1.06],
 sprites:[{k:'wilkins',x:560,y:FLOOR,s:.95,anim:'inL',delay:400},{k:'watson',x:930,y:FLOOR,s:.95,anim:'inR',delay:1400}],
 props:[{html:PX.chair(110),x:300,y:FLOOR,anim:'fade'},{html:'<div style="font-size:72px;color:#E5C67A;text-shadow:4px 4px 0 #241d1a;font-weight:700">!</div>',x:300,y:300,ay:-50,anim:'pop',delay:2200},
  {html:'<svg width="320" height="60" viewBox="0 0 320 60"><path d="M10 50 Q160 -20 310 50" fill="none" stroke="#E5C67A" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/></svg>',x:765,y:430,ay:-50,anim:'fade',delay:2000}],
 onEnter(c){const p=c.add({html:PX.photo51(84),x:630,y:440,ay:-50,z:60});p.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-50%) translate(150px,-80px) rotate(8deg)'},{transform:'translate(-50%,-50%) translate(300px,0)'}],{duration:2800,delay:2200,fill:'both',easing:'steps(14,end)'})},
 who:'Narrator',text:"In January 1953, Maurice Wilkins showed Photo 51 to James Watson without Rosalind's knowledge or permission.",hold:2800},
{tag:'Winter 1952 · Meticulous Mathematics',bg:'basement_lab',fx:'blur(1px) brightness(.65)',pan:[1.01,1.06],
 sprites:[{k:'rosalind',x:380,y:FLOOR,s:.95,anim:'inL',delay:400}],
 props:[{html:`<div class="paper" style="position:relative;width:680px;height:240px;padding:16px 24px;border:3px solid #b9a27a;background:#fff8eb">
   <div style="font-size:24px;font-weight:700;color:#241d1a;border-bottom:2px solid #5A7F5A;padding-bottom:4px">Franklin Experimental Notebook · King's College</div>
   <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:18px;color:#332924">
     <div><b>Repeat period:</b> 34 Å<br><b>Diameter:</b> 20 Å<br><b>Bases/turn:</b> 10</div>
     <div><b>Symmetry:</b> Monoclinic C2<br><b>Backbone:</b> Phosphates outside<br><b>Water:</b> Hydrated cylinder</div>
   </div>
 </div>`,x:760,y:250,ay:-50,anim:'pop',delay:600}],
 who:'Narrator',text:"Meanwhile, Rosalind calculated the exact geometry: a 34 Å pitch, 10 bases per turn, and outer phosphates.",hold:3000},
{tag:'Train to Cambridge',bg:'cambridge',fx:'sepia(.2) brightness(.75)',pan:[1,1.05],
 sprites:[{k:'watson',x:640,y:FLOOR,s:1.0,anim:'inR',delay:400}],
 props:[{html:'<div class="paper" style="position:relative;width:580px;height:140px;padding:14px;border:3px dashed #B86B4A;font-style:italic;font-size:22px;color:#241d1a;background:#fffef8">"The instant I saw the picture my mouth fell open and my pulse began to race." — J. Watson</div>',x:640,y:220,ay:-50,anim:'pop',delay:800}],
 who:'Narrator',text:"Armed with the visual evidence from Photo 51, Watson raced back to Cambridge to resume model-building.",hold:2800},
{tag:'1953 · Cavendish Lab, Cambridge',bg:'cambridge',pan:[1,1.06],
 sprites:[{k:'perutz',x:420,y:FLOOR,s:.95,anim:'inL',delay:300},{k:'crick',x:760,y:FLOOR,s:.95,anim:'inR',delay:600}],
 props:[{html:PX.helix(70,170),x:1080,y:FLOOR-20,anim:'fade',delay:2800},
  {html:`<div style="display:flex;gap:8px;align-items:center"><div style="font-size:66px;color:#5A7F5A;text-shadow:3px 3px 0 #241d1a;font-weight:700">↑</div><div style="font-size:66px;color:#B86B4A;text-shadow:3px 3px 0 #241d1a;font-weight:700">↓</div></div><div class="lbl" style="background:#F5EAD0;color:#241d1a;border:3px solid #241d1a;padding:2px 8px;font-size:20px">opposite directions</div>`,x:1080,y:260,ay:-50,anim:'pop',delay:4200}],
 onEnter(c){const p=c.add({html:'<div class="paper" style="position:relative;width:78px;height:96px;padding:8px"><div class="bars"><i></i><i class="m"></i><i class="s"></i><i></i></div></div>',x:480,y:420,ay:-50,z:60});p.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-50%) translate(150px,-40px)'},{transform:'translate(-50%,-50%) translate(240px,0)'}],{duration:2200,delay:1600,fill:'both',easing:'steps(12,end)'})},
 who:'Narrator',text:"At Cambridge, Max Perutz passed her report to Francis Crick. Her numbers showed the two DNA strands run in opposite directions.",hold:2800},
{tag:'Nature · 25 April 1953',bg:'cambridge',fx:'blur(3px) brightness(.4)',pan:[1.02,1.07],
 props:[{html:`<div class="paper" style="position:relative;width:980px;height:410px;padding:14px 26px">
  <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:4px solid #241d1a;padding-bottom:6px"><div style="font-size:46px;font-weight:700;letter-spacing:.1em">NATURE</div><div class="lbl">25 April 1953</div></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:16px">
   ${[['WATSON & CRICK',0],['WILKINS, STOKES & WILSON',900],['FRANKLIN & GOSLING',1800]].map(([n,d],i)=>`<div class="a-pop ${i==2?'gold-glow':''}" style="animation-delay:${600+d}ms;border:3px solid #b9a27a;padding:10px 12px;height:290px;background:${i==2?'#fff6dc':'transparent'}"><div class="lbl" style="font-weight:700;font-size:21px;min-height:50px">${n}</div><div class="bars"><i></i><i class="m"></i><i class="s"></i><i></i><i class="m"></i><i></i><i class="s"></i><i class="m"></i></div></div>`).join('')}
  </div></div>`,x:640,y:290,ay:-50,anim:'fade'},
  {html:'<div class="lbl" style="background:#E5C67A;color:#241d1a;border:4px solid #241d1a;padding:4px 14px;font-size:28px">HERS</div>',x:1000,y:150,ay:-50,anim:'pop',delay:3200}],
 who:'Narrator',text:"April 1953. The journal Nature printed three papers on DNA. One of them was Rosalind and Raymond's.",hold:2600},
{tag:'Rosalind',bg:'cambridge',fx:'sepia(.25) saturate(1.1)',pan:[1,1.06],
 sprites:[{k:'rosalind',x:520,y:FLOOR,s:1.05,anim:'inL',delay:300},{k:'watson',x:1020,y:FLOOR,s:.8,anim:'inR',delay:700},{k:'crick',x:1150,y:FLOOR,s:.8,anim:'inR',delay:900}],
 props:[{html:PX.helix(130,310),x:790,y:FLOOR,anim:'pop',delay:600},{html:PX.suitcase(170),x:300,y:FLOOR+6,anim:'fade',delay:400}],
 who:'Rosalind',text:"We all stand on each other's shoulders.",hold:3000},
{tag:'Moving on',bg:'cambridge',fx:'sepia(.35) saturate(1.2) brightness(1.05)',pan:[1.04,1],
 sprites:[{k:'rosalind',x:560,y:FLOOR,s:1,id:'rosa',idle:true}],
 props:[{html:PX.door(190,310),x:1130,y:FLOOR,anim:'fade',delay:300},{html:PX.suitcase(150),x:330,y:FLOOR+6}],
 onEnter(c){const r=c.stage.querySelector('#rosa');r&&r.animate([{left:'560px',opacity:1},{left:'1070px',opacity:1,offset:.85},{left:'1100px',opacity:0}],{duration:3600,delay:1800,fill:'both',easing:'steps(18,end)'})},
 who:'Narrator',text:"She packed her bags and moved on to study viruses at Birkbeck College.",hold:5200}
];
