(() => {
  const host = document.querySelector('#daily-trivia');
  const cards = document.createElement('div'); cards.className = 'play-cards';
  cards.innerHTML = `<button class="play-card kick-card" data-game="kick"><svg viewBox="0 0 200 180" aria-hidden="true">
<defs><linearGradient id="fc-turf" x2=".3" y2="1"><stop stop-color="#517e61"/><stop offset="1" stop-color="#213e33"/></linearGradient><linearGradient id="fc-shirt" x2="1" y2="1"><stop stop-color="#ef6551"/><stop offset=".6" stop-color="#cb3833"/><stop offset="1" stop-color="#8f242c"/></linearGradient><pattern id="fc-net" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0V9" fill="none" stroke="#e6e4cd" stroke-width=".8" opacity=".6"/></pattern></defs>
<rect x="2" y="4" width="196" height="172" rx="18" fill="url(#fc-turf)"/>
<path d="M25 176L82 49H110L77 176M130 176L140 49H166L182 176" fill="#c1d7a4" opacity=".06"/>
<path d="M6 157L45 67H176L194 157ZM30 108H183M57 67L48 86H176L173 67" fill="none" stroke="#d7e1b5" stroke-width="1.4" opacity=".4"/>
<ellipse cx="91" cy="152" rx="48" ry="8" fill="#142b25" opacity=".55"/>
<!-- Recessed net and side supports give the goal depth. -->
<path d="M99 28H178L191 82H113Z" fill="#213b32" opacity=".8"/>
<path d="M99 28H178L191 82H113Z" fill="url(#fc-net)"/>
<path d="M99 28L113 43H188M178 28L188 43V82H191M113 43V82" fill="none" stroke="#b0c2ad" stroke-width="2"/>
<path d="M99 82V28H178V82" fill="none" stroke="#fff2d7" stroke-width="4" stroke-linejoin="round"/>
<path d="M101 29H176" stroke="#fffaf0" stroke-width="1"/>
<!-- Rear-view number seven approaching the goal. -->
<g transform="translate(27 22) scale(.86)"><g stroke-linecap="round" stroke-linejoin="round">
<path d="M40 96L36 119L29 143M60 97Q65 109 64 120L69 143" stroke="#bd815c" stroke-width="12" fill="none"/>
<path d="M34 125L29 143M65 127L69 143" stroke="#f2e9d3" stroke-width="12" fill="none"/>
<path d="M24 141L35 144L34 151H16Q12 147 24 141Z M64 141L74 141L85 148Q88 152 82 152H64Z" fill="#172825" stroke="#101b19" stroke-width="1.5"/>
<path d="M34 45L21 63L11 58M66 45L78 56L88 43" stroke="#d49a72" stroke-width="10" fill="none"/>
<!-- Sleeves follow exactly the same arm centreline and overlap the skin. -->
<path d="M34 45L27 55M66 45L73 51" stroke="#d43d39" stroke-width="14" fill="none"/>

<path d="M35 83L30 103L45 108L50 93L55 108L71 103L65 83Z" fill="#213332"/>
<path d="M34 89L32 100M66 89L69 100" stroke="#f5e6cb" stroke-width="2"/>
<path d="M42 35Q50 39 58 35L68 42L64 65L66 86Q50 91 34 86L36 65L32 42Z" fill="#d43d39"/>
<path d="M36 47L38 77L35 85M64 47L62 77L65 85" fill="none" stroke="#14282a" stroke-opacity=".18" stroke-width="3"/>
<path d="M43 29V38Q50 42 57 38V29" fill="#bf8059"/>
<path d="M42 37Q50 43 58 37" stroke="#f2dfbe" stroke-width="2.5" fill="none"/>
<path d="M38 17Q39 5 51 6Q63 7 63 18L61 28Q56 36 49 34Q40 32 38 23Z" fill="#d49a72"/>
<path d="M38 18Q35 8 41 4Q47 0 53 3Q62 2 64 13L60 20L58 15Q50 18 42 15L40 21Z" fill="#302721"/>

<path d="M43 53H57L47 76" fill="none" stroke="#fff1d6" stroke-width="4.5"/>
<path d="M39 83L45 84M56 84L61 83" stroke="#f3dcc0" stroke-width="1.5"/>
</g></g>
<ellipse cx="143" cy="150" rx="16" ry="4" fill="#132b24" opacity=".6"/>
<g><circle cx="143" cy="138" r="13" fill="#fff0d1" stroke="#ddcfaf" stroke-width="1"/><path d="M143 131L150 136L147 144H139L136 136Z M133 130L135 135L131 140 M151 128L151 133L155 135 M136 148L138 145 M151 147L148 144" fill="#303b33" stroke="#303b33" stroke-width="1.4"/><path d="M136 136L132 132M150 136L153 132M143 131V126" stroke="#827d66" stroke-width=".8"/></g>
</svg><span><span class="card-label">A little extra time</span><strong>Free Kick Club</strong><p>Five shots. Make them count.</p><span class="card-action">Play a round ↗</span><span class="card-stat" id="kick-best-card">Personal best: 0 / 5</span></span></button>
  <button class="play-card rabbit-card" data-game="rabbit"><svg viewBox="0 0 160 150" aria-hidden="true"><circle cx="78" cy="73" r="60" fill="#bc6237"/><ellipse cx="78" cy="119" rx="57" ry="18" fill="#48291f"/><g class="rabbit-ear"><ellipse cx="63" cy="57" rx="12" ry="35" fill="#f2dfbc" transform="rotate(-15 63 57)"/><ellipse cx="63" cy="56" rx="5" ry="25" fill="#dc9677" transform="rotate(-15 63 56)"/></g><ellipse cx="91" cy="55" rx="12" ry="35" fill="#f2dfbc" transform="rotate(12 91 55)"/><ellipse cx="91" cy="55" rx="5" ry="25" fill="#dc9677" transform="rotate(12 91 55)"/><ellipse cx="78" cy="96" rx="30" ry="27" fill="#f2dfbc"/><circle cx="67" cy="92" r="3" fill="#35241f"/><circle cx="88" cy="92" r="3" fill="#35241f"/><path d="M74 101H82L78 105Z" fill="#ab583f"/><ellipse cx="53" cy="117" rx="12" ry="6" fill="#f2dfbc"/><ellipse cx="104" cy="117" rx="12" ry="6" fill="#f2dfbc"/><g stroke="#f3c569" stroke-width="3" fill="none"><circle cx="132" cy="44" r="16"/><path d="M132 44V33M132 44L140 48M127 23H137"/></g><text x="20" y="53" fill="#f3c569" font-size="27" font-family="Georgia">?</text></svg><span><span class="card-label">Your daily detour</span><strong>Daily Rabbit Hole</strong><p>Three questions. How deep can you go?</p><span class="card-action" id="rabbit-action">Today’s challenge ↗</span><span class="card-stat" id="rabbit-stat">Total: 0 points</span></span></button>`;
  host.before(cards);
  const rabbit = document.createElement('dialog'); rabbit.className='game-dialog'; rabbit.id='rabbit-dialog';rabbit.setAttribute('aria-labelledby','rabbit-heading');
  rabbit.innerHTML='<header><h2 id="rabbit-heading">Daily Rabbit Hole</h2><button class="game-close" aria-label="Close trivia">×</button></header>';
  document.body.append(rabbit);rabbit.append(host);
  const kick = document.createElement('dialog');kick.className='game-dialog';kick.setAttribute('aria-labelledby','kick-heading');
  kick.innerHTML=`<header><h2 id="kick-heading">Free Kick Club</h2><button class="game-close" aria-label="Close football game">×</button></header><div class="game-score"><span id="kick-score">Shot 1 / 5 · Goals 0</span><span id="kick-best">Best 0 / 5</span></div><canvas width="600" height="400" tabindex="0" aria-label="Free kick pitch. Drag to aim and release to shoot. Or use left and right arrow keys to aim and Space to shoot."></canvas><div class="game-controls"><button id="aim-left" aria-label="Aim left">←</button><button id="shoot">Shoot</button><button id="aim-right" aria-label="Aim right">→</button><button id="replay" hidden>Play again</button></div><p id="kick-result" role="status">Keeper looks confident. Let’s fix that.</p><p class="game-hint">Drag across the pitch to aim, release to shoot. Keyboard: ← → and Space. Avoid the moving wall. The keeper speeds up after every goal.</p><p class="game-storage" id="kick-storage">Personal best saved in this browser.</p>`;
  document.body.append(kick);
  let opener;
  for(const dialog of [rabbit,kick]){
    dialog.querySelector('.game-close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>{document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(c=>document.body.append(c));opener?.focus();});
  }
  cards.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    opener=button;const dialog=button.dataset.game==='kick'?kick:rabbit;
    document.querySelectorAll('.cursor-dot,.cursor-ring').forEach(c=>dialog.append(c));dialog.showModal();
    if(dialog===kick){last=performance.now();cancelAnimationFrame(animationFrame);animationFrame=requestAnimationFrame(frame);kick.querySelector('canvas').focus();}
    else window.dispatchEvent(new Event('rabbit-open'));
  });
  const dateIST=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
  function updateRabbit(){
    const data=window.rabbitScores?.()||{days:{}};const days=Object.values(data.days);const today=data.days[dateIST()];
    const total=days.reduce((s,d)=>s+d.results.reduce((n,r)=>n+r.points,0),0);const done=today?.results.length===3;
    const seconds=Math.ceil((86400000-(Date.now()+19800000)%86400000)/1000);
    const countdown=[Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
    document.querySelector('#rabbit-action').textContent=done?'Back tomorrow · '+countdown:'Today’s challenge ↗';
    document.querySelector('#rabbit-stat').textContent='Total: '+total+' points · '+(today?.results.length||0)+'/3 today';
  }
  setInterval(updateRabbit,1000);updateRabbit();
  const canvas=kick.querySelector('canvas'),ctx=canvas.getContext('2d');let best=0;
  try{best=Math.max(0,Math.min(5,Number(localStorage.getItem('portfolio-free-kick-best'))||0));}catch{}
  let goals=0,shots=0,aim=300,phase='aim',elapsed=0,keeper=300,ball={x:300,y:338},last=0,flight=null,dragging=false,animationFrame=0;
  const result=kick.querySelector('#kick-result');
  const sprites={};
  for(const name of ['striker','defender','keeper']){const img=new Image();img.onload=()=>{if(!kick.open)draw();};img.src='Images/football/'+name+'.svg';sprites[name]=img;}
  let keeperPhase=0;
  const keeperSpeed=()=>2.2+goals*.45;
  const wallPositions=()=>[266+Math.sin(elapsed*2.1)*9,311+Math.sin(elapsed*2.1+.6)*9];
  const wallJump=()=>phase==='flight'?Math.sin(Math.min(flight.time/.7,1)*Math.PI)*12:Math.max(0,Math.sin(elapsed*2.8))*2;
  function scores(){kick.querySelector('#kick-score').textContent=(shots===5?'Full time':'Shot '+(shots+1)+' / 5')+' · Goals '+goals+' · Keeper '+(1+goals*.2).toFixed(1)+'×';for(const id of ['kick-best','kick-best-card'])document.getElementById(id).textContent='Best: '+best+' / 5';}
  function controls(){for(const id of ['shoot','aim-left','aim-right'])kick.querySelector('#'+id).disabled=phase!=='aim';kick.querySelector('#replay').hidden=phase!=='over';}
  function shoot(){if(phase!=='aim')return;phase='flight';flight={x:aim,start:keeper,time:0,wallChecked:false,blocked:false};controls();}
  function settle(){
    shots++;const inGoal=flight.x>161&&flight.x<439,save=Math.abs(flight.x-keeper)<34;
    const goal=inGoal&&!save&&!flight.blocked;if(goal)goals++;
    const lines=goal?['Top corner energy. Recruiters, take notes.','Keeper has requested a career break.','That one deserves a slow-motion replay.']:!inGoal?['Somewhere, a parked car is nervous.','The goal was the white rectangle, by the way.']:['Saved. The keeper would like this on LinkedIn.','Denied. Even the net looked disappointed.'];
    result.textContent=flight.blocked?'Blocked! The wall has finally earned its wages.':lines[(shots-1)%lines.length];
    if(goals>best){best=goals;try{localStorage.setItem('portfolio-free-kick-best',String(best));}catch{kick.querySelector('#kick-storage').textContent='Storage unavailable. Best lasts for this visit only.';}}
    phase='result';flight.time=0;scores();controls();
  }
  function circle(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
  function player(name,x,feet,height,tilt=0){
    const width=height*100/160;
    ctx.fillStyle='#142c2855';ctx.beginPath();ctx.ellipse(x,feet+2,width*.34,5,0,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.translate(x,feet);ctx.rotate(tilt);
    const img=sprites[name];
    if(img?.complete&&img.naturalWidth)ctx.drawImage(img,-width/2,-height,width,height);
    else {ctx.fillStyle=name==='keeper'?'#e8ae44':name==='striker'?'#c83936':'#52778b';ctx.fillRect(-width/4,-height*.75,width/2,height*.5);circle(0,-height*.85,width*.16,'#d49c74');}
    ctx.restore();
  }
  function draw(){
    const sky=ctx.createLinearGradient(0,0,0,180);sky.addColorStop(0,'#243c3d');sky.addColorStop(1,'#728779');ctx.fillStyle=sky;ctx.fillRect(0,0,600,400);
    ctx.fillStyle='#253e36';ctx.fillRect(0,100,600,65);
    for(let x=4;x<600;x+=14){circle(x,115+Math.sin(x)*5,2,'#d4c69a66');circle(x,135+Math.cos(x)*4,2,'#d4c69a44');}
    ctx.fillStyle='#39634b';ctx.fillRect(0,165,600,235);
    for(let i=0;i<6;i++){const y=165+235*(i/6)**1.8,next=165+235*((i+1)/6)**1.8;ctx.fillStyle=i%2?'#ffffff04':'#00000009';ctx.fillRect(0,y,600,next-y);}
    ctx.strokeStyle='#ece6c588';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(130,180);ctx.lineTo(20,320);ctx.lineTo(580,320);ctx.lineTo(470,180);ctx.moveTo(210,182);ctx.lineTo(170,225);ctx.lineTo(430,225);ctx.lineTo(390,182);ctx.stroke();
    ctx.beginPath();ctx.ellipse(300,320,95,25,0,0,Math.PI);ctx.stroke();
    ctx.fillStyle='#172d2588';ctx.fillRect(155,59,290,126);
    ctx.strokeStyle='#eee4c43d';ctx.lineWidth=1;
    for(let x=155;x<=445;x+=14){ctx.beginPath();ctx.moveTo(x,59);ctx.lineTo(x,185);ctx.stroke();}
    for(let y=59;y<186;y+=14){ctx.beginPath();ctx.moveTo(155,y);ctx.lineTo(445,y);ctx.stroke();}
    ctx.strokeStyle='#f3e5c6';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(155,186);ctx.lineTo(155,59);ctx.lineTo(445,59);ctx.lineTo(445,186);ctx.stroke();
    const dive=phase==='flight'?Math.max(-.35,Math.min(.35,(keeper-flight.start)/120)):Math.sin(keeperPhase)*.045;
    player('keeper',keeper,188,102,dive);
    const jump=wallJump();wallPositions().forEach((x,i)=>player('defender',x,249-jump,102,Math.sin(elapsed*2+i)*.025));
    player('striker',231,370,144,phase==='flight'?-.12:0);
    if(phase==='aim'){ctx.setLineDash([5,8]);ctx.strokeStyle='#f1d389b0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(300,338);ctx.quadraticCurveTo((300+aim)/2,192,aim,130);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle='#f4d18a';ctx.beginPath();ctx.arc(aim,130,9,0,Math.PI*2);ctx.stroke();}
    const t=phase==='flight'?Math.min(flight.time/.7,1):phase==='result'?1:0,r=11-t*5;
    circle(ball.x+3,ball.y+10,r,'#0003');circle(ball.x,ball.y,r,'#f5ebd3');circle(ball.x,ball.y,r*.38,'#302c28');
  }
  function frame(now){if(!kick.open)return;const dt=Math.min((now-last)/1000,.04);last=now;elapsed+=dt;
    if(phase==='aim'){keeperPhase+=dt*keeperSpeed();keeper=300+Math.sin(keeperPhase)*105;}
    if(phase==='flight'){
      flight.time+=dt;const t=Math.min(flight.time/.7,1);
      const reaction=Math.max(.12,.30-goals*.035);
      if(flight.time>reaction){const target=Math.max(177,Math.min(423,flight.x)),step=(78+goals*24)*dt;keeper+=Math.sign(target-keeper)*Math.min(Math.abs(target-keeper),step);}
      ball.x=300+(flight.x-300)*t;ball.y=338+(130-338)*t-Math.sin(t*Math.PI)*22;
      if(t>=.45&&!flight.wallChecked){flight.wallChecked=true;const collisionX=300+(flight.x-300)*.45;flight.blocked=wallPositions().some(x=>Math.abs(collisionX-x)<19);if(flight.blocked){ball.x=collisionX;ball.y=223-wallJump();settle();}}
      if(t===1&&phase==='flight')settle();
    }
    else if(phase==='result'){flight.time+=dt;if(flight.time>1.4){phase=shots===5?'over':'aim';ball={x:300,y:338};if(phase==='over')result.textContent+=' Full time: '+goals+'/5. Fancy another round?';controls();}}
    draw();animationFrame=requestAnimationFrame(frame);
  }
  function pointerAim(e){const r=canvas.getBoundingClientRect();aim=Math.max(120,Math.min(480,(e.clientX-r.left)/r.width*600));}
  canvas.onpointerdown=e=>{if(phase!=='aim')return;dragging=true;canvas.setPointerCapture(e.pointerId);pointerAim(e);};canvas.onpointermove=e=>{if(dragging)pointerAim(e);};canvas.onpointerup=e=>{if(dragging){pointerAim(e);dragging=false;shoot();}};canvas.onpointercancel=()=>dragging=false;
  canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key)){e.preventDefault();if(phase!=='aim')return;if(e.key==='ArrowLeft')aim=Math.max(120,aim-12);else if(e.key==='ArrowRight')aim=Math.min(480,aim+12);else shoot();}};
  kick.querySelector('#shoot').onclick=shoot;kick.querySelector('#aim-left').onclick=()=>aim=Math.max(120,aim-18);kick.querySelector('#aim-right').onclick=()=>aim=Math.min(480,aim+18);
  kick.querySelector('#replay').onclick=()=>{goals=shots=0;keeperPhase=0;keeper=300;aim=300;phase='aim';ball={x:300,y:338};result.textContent='Fresh legs. Five more chances.';scores();controls();};kick.addEventListener('close',()=>{dragging=false;cancelAnimationFrame(animationFrame);});scores();controls();draw();
})();
