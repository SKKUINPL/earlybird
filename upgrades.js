const Upgrades=(()=>{
 const games=new Set([29,31,37,38,42,43,44,46,47,48,49,51,53]);
 const T=(ko,en)=>lang==='en'?en:ko;
 const ui=(name,body)=>show('<section class="upgrade '+name+'">'+body+'</section>');
 const action=(x,label,cls='')=>'<button type="button" class="'+cls+'" data-command="'+x+'">'+label+'</button>';
 const root=()=>panel().querySelector('.upgrade');
 const result=(a,b)=>finish(a,b);
 function recap(html){panel().querySelector('.choices')?.insertAdjacentHTML('beforebegin','<section class="upRecap">'+html+'</section>')}
 function selection(html,ms=0,fallback=null){
  show(html);const el=panel(),serial=gen;
  return new Promise(resolve=>{let timer;const done=v=>{clearTimeout(timer);el.onclick=null;if(serial===gen)resolve(v)};el.onclick=e=>{let b=e.target.closest('[data-command]');if(b&&!b.disabled){impact('pick');done(b.dataset.command)}};if(ms)timer=setTimeout(()=>done(fallback),ms)})
 }
 async function exchange(i,fn,cpu,pass=true){
  if(bot)return i===1?cpu():fn();
  if(room){
   let v=null;if(me===i)v=await fn();
   let out=await sync(v,true);return out[i]
  }
  if(pass)await next(title(who(i)+' 차례'),'준비');
  return fn()
 }
 async function pair(fn,cpu){
  if(bot)return [await fn(0),await cpu()];
  if(room)return sync(await fn(me),true);
  return [await exchange(0,()=>fn(0),()=>0),await exchange(1,()=>fn(1),()=>0)]
 }
 function label(p){return esc(String(nicks[p]).replace(/&amp;/g,'&'))}
 const header=(s,sub='')=>'<header class="upHeader"><strong>'+s+'</strong><small>'+sub+'</small></header>';
 function highlight(message,word){
  if(!word)return esc(message);
  const needle=word.toLocaleLowerCase(),text=message.toLocaleLowerCase();let out='',p=0,k;
  while((k=text.indexOf(needle,p))!==-1){out+=esc(message.slice(p,k))+'<mark>'+esc(message.slice(k,k+word.length))+'</mark>';p=k+word.length}
  return out+esc(message.slice(p))
 }
 async function words(){
  const log=[],mines=await pair(()=>input(title('상대가 말하면 터지는 단어'),'비밀 단어'),()=>pick(['여행','주말','바다','친구','커피','게임']));
  const prompts=['오늘 어떤 일이 있었어?','요즘 가장 즐겨 하는 건 뭐야?','쉬는 날에 어디에 가고 싶어?','어떤 음식이 생각나?','최근 재미있었던 이야기를 해 줘.','좋아하는 계절은 뭐야?','어릴 때 기억나는 일이 있어?'];
  const transcript=(reveal=false)=>'<div class="mineChat">'+log.map(({i,s,hit})=>'<div class="mineBubble p'+i+'"><small>'+label(i)+'</small><p data-no-localize>'+highlight(s,reveal&&hit?mines[1-i]:'')+'</p></div>').join('')+'</div>';
  for(let j=0;;j++){
   const i=j%2;
   if(room&&me!==i)ui('mine',header('상대 차례','대화 '+(j+1))+transcript()+'<p>상대가 입력 중…</p>');
   const s=await exchange(i,()=>{const pending=input('<section class="upgrade mine">'+header('나의 지뢰: '+esc(mines[i]),'대화 '+(j+1))+transcript()+'</section>'+title('대화를 이어가세요'),'메시지');let chat=panel().querySelector('.mineChat');if(chat)chat.scrollTop=chat.scrollHeight;return pending},()=>pick(prompts)+' '+pick(['나는 여행을 좋아해.','오늘은 집에서 쉬었어.','친구랑 게임을 한 적 있어.','커피를 마시고 싶어.','주말에는 바다에 가고 싶어.']));
   if(s==null)return;
   const hit=s.toLocaleLowerCase().includes(mines[1-i].toLocaleLowerCase());
   log.push({i,s,hit});impact(hit?'poison':'tap');
   if(hit){result(winner(1-i),'지뢰 단어: '+esc(mines[1-i]));recap('<h3>전체 대화 기록 · '+log.length+'문장</h3><p>'+label(0)+'의 지뢰: '+esc(mines[0])+'　·　'+label(1)+'의 지뢰: '+esc(mines[1])+'</p>'+transcript(true));return}
  }
 }
 async function shot(){
  let ammo=[1,1],guards=[2,2],history=[],pts=[0,0];
  const choices=['공격','방어','장전'];
  for(let r=1;r<=12;r++){
   let draw=i=>selection('<section class="upgrade gun">'+header('ROUND '+r+' / 12','탄약 '+ammo[i]+' · 방어권 '+guards[i])+'<div class="duelScene"><i class="rival cowboy"><b></b><span></span></i><div class="crosshair">⊕</div><div class="myGun">▰</div></div><div class="upActions">'+[0,1,2].map(x=>action(x,choices[x]+(x===1?' '+guards[i]+'회':''),(!ammo[i]&&x===0||!guards[i]&&x===1)?'unavailable':'')).join('')+'</div><p>방어는 총 2번. 공격은 탄약 1개를 소모합니다.</p></section>',15000,'2').then(x=>{x=+x;return x===0&&!ammo[i]||x===1&&!guards[i]?2:x});
   let a=await pair(draw,()=>pick([2,...(ammo[1]?[0,0]:[]),...(guards[1]?[1]:[])]));
   for(let i=0;i<2;i++){if(a[i]===0)ammo[i]--;if(a[i]===1)guards[i]--;if(a[i]===2)ammo[i]++}
   let w=a.includes(0)&&a.includes(2)?a.indexOf(0):-1;
   history.push(a);impact(a.includes(0)?'poison':a.includes(1)?'lock':'card');
   ui('gun',header('ROUND '+r,'탄약 '+ammo.join(' : '))+'<div class="duelScene '+(a.includes(0)?'flash':'')+'"><i class="rival cowboy"><b></b><span></span></i><div class="crosshair">⊕</div><div class="myGun">▰</div></div><h2>'+a.map(x=>choices[x]).join('　/　')+'</h2>');
   await wait(750);
   if(w>=0)return result(winner(w),'공격 성공');
   if(r===12){pts=ammo;return result(pts,'12턴 종료 · 남은 탄약으로 승부')}
  }
 }
 async function keypad(s,adding=false){
  const maxTime=adding?6000:Math.min(18000,Math.max(5000,s.length*900));
  ui('memory',header(adding?'숫자 하나 추가':'기억한 숫자를 입력하세요',adding?'1자리':s.length+'자리')+'<div class="bombFace"><span class="lamp"></span><output id="memTime"></output><div id="memDigits">—</div></div><div class="keypad">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>action(k,k)).join('')+'</div>');
  return new Promise(resolve=>{let value='',start=now(),el=root(),done=false;
   const end=v=>{if(done)return;done=true;clearInterval(timer);el.onclick=null;resolve(v)};
   const timer=setInterval(()=>{if(!el.isConnected){clearInterval(timer);return}let left=Math.max(0,maxTime-now()+start);el.querySelector('#memTime').textContent=(left/1000).toFixed(1);if(!left)end(null)},50);
   el.onclick=e=>{let k=e.target.closest('[data-command]')?.dataset.command;if(!k)return;impact('coinTick');if(k==='⌫')value=value.slice(0,-1);else if(k==='✓'){if(value.length===(adding?1:s.length))end(value);return}else if(value.length<(adding?1:s.length))value+=k;el.querySelector('#memDigits').textContent=value||'—';if(adding&&value.length===1)end(value)}
  })
 }
 async function memory(){
  let s='';
  for(let j=0;j<40;j++){let i=j%2;
   if(room&&me!==i)ui('memory',header('상대의 기억력 확인 중',s.length+'자리')+'<div class="bombFace"><span class="lamp"></span>•••</div>');
   let v=await exchange(i,async()=>{if(s&&await keypad(s)!==s)return null;return keypad('',true)},()=>j>4+difficulty*5&&Math.random()<.42?null:String(rnd(10)));
   if(v===null)return result(winner(1-i),'정답 '+s);s+=v;impact('drop');
   ui('memory',header('기억하세요',s.length+'자리')+'<div class="bombFace revealDigits">'+esc(s)+'</div>');await wait(Math.min(3200,1300+s.length*90))
  }
  return result([0,0],'40자리 완성')
 }
 async function line(){
  await next(title('100% 직전에 멈추세요'),'도전 시작');
  ui('line',header('LIMIT','100% 이상은 0점')+'<div class="limitTrack"><i></i><b></b><span>100%</span></div><output class="lineValue">0%</output>'+action('stop','정지','primary'));let start=now(),el=root(),stop=false,x=0;el.onclick=()=>stop=true;
  while(!stop&&x<100){x=(now()-start)/24;el.querySelector('i').style.width=Math.min(x,100)+'%';el.querySelector('.lineValue').textContent=x.toFixed(1)+'%';await wait(12)}
  impact(x>=100?'poison':'lock');return x>=100?0:Math.min(9999,Math.round(x*100))
 }
 async function reverse(){
  let seq=A(12).map(()=>random(4)),keys=['↑','→','↓','←'];
  let a=await pair(async()=>{let start=now(),pen=0;for(let j=0;j<seq.length;j++){let x=await selection('<section class="upgrade reverse">'+header('반대 방향을 선택하세요',(j+1)+' / '+seq.length)+'<div class="arrowStage">'+keys[seq[j]]+'</div><div class="arrowKeys">'+keys.map((k,i)=>action(i,k)).join('')+'</div></section>',3000,'-1');if(+x!==(seq[j]+2)%4)pen+=1000}return Math.round(now()-start)+pen},()=>4800+rnd(3000)+(2-difficulty)*1400);
  return result(compare(a,true),'시간 + 오답 벌점 '+a.join(' / ')+' ms')
 }
 async function eyes(){
  const specs=A(5).map((_,j)=>({k:random(7),moves:A(10+j*3).map(()=>[random(7),random(7),random(3)])}));
  let a=await pair(async()=>{let points=0;for(let j=0;j<specs.length;j++){
   const {k,moves}=specs[j];ui('eyes',header('표적을 눈으로 따라가세요',(j+1)+' / 5')+'<div class="eyeField">'+A(7).map((n)=>'<button class="eyeBall '+(n===k?'target':'')+'" style="left:'+(12+n%4*25)+'%;top:'+(n<4?25:75)+'%">'+(n+1)+'</button>').join('')+'</div>');
   const balls=[...root().querySelectorAll('.eyeBall')],pos=balls.map((_,n)=>[12+n%4*25,n<4?25:75]);await wait(900);balls.forEach(b=>{b.classList.remove('target');b.textContent=''});
   function cross(i,h,fl,ms){let a=pos[i],b=pos[h],sign=fl===1?-1:1;balls[i].animate([{left:a[0]+'%',top:a[1]+'%'},{left:(a[0]+b[0])/2+'%',top:Math.min(86,Math.max(14,(a[1]+b[1])/2+sign*29))+'%'},{left:b[0]+'%',top:b[1]+'%'}],{duration:ms,easing:'ease-in-out'});balls[i].style.left=b[0]+'%';balls[i].style.top=b[1]+'%'}
   for(const [u,v,f] of moves){let w=u===v?(v+1)%7:v,ms=360-j*25;cross(u,w,f,ms);cross(w,u,1-f,ms);if(f===2){let z=(w+1)%7;if(z!==u){ // feint independent returning arc
      let p=pos[z];balls[z].animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-50%) translateY(24px)'},{transform:'translate(-50%,-50%)'}],ms)
    }}[pos[u],pos[w]]=[pos[w],pos[u]];await wait(ms+10)}
   let chosen=await new Promise(resolve=>{balls.forEach((b,i)=>b.onclick=()=>resolve(i));root().querySelector('header strong').textContent='원래 민트색 공을 선택하세요'});points+=+(chosen===k);impact(chosen===k?'glass':'poison');balls[k].classList.add('target');await wait(600)
  }return points},()=>Math.min(5,Math.max(0,difficulty+1+rnd(3))));
  return result(a,'5개 표적 추적')
 }
 let drumBuffer=null,drumLoad=null,drumVoices=[];
 function warmDrum(){
  if(drumLoad)return drumLoad;
  try{audio??=new AudioContext();drumLoad=fetch('rhythm-drum.mp3?v=1').then(r=>{if(!r.ok)throw Error('drum audio');return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).then(b=>{drumBuffer=b}).catch(()=>{});return drumLoad}catch{return Promise.resolve()}
 }
 function drumSound(){
  if(!sound)return;
  try{if(drumBuffer&&audio){audio.resume();let s=audio.createBufferSource(),g=audio.createGain();s.buffer=drumBuffer;g.gain.value=.83;s.connect(g);g.connect(audio.destination);s.start();return}
   let v=drumVoices.find(x=>x.paused||x.ended);if(!v){v=new Audio('rhythm-drum.mp3?v=1');v.volume=.8;drumVoices.push(v)}v.currentTime=0;v.play().catch(()=>{});
  }catch{}
 }
 function rhythmStage(caption,listening=false){
  let hint=listening?T('다섯 번의 타격을 듣고 기억하세요','Listen to all five beats'):T('북을 5번 두드리세요','Strike the drum five times');
  return '<div class="rhythmStage"><div class="rhythmGuide"><div><strong>'+caption+'</strong><small>'+hint+'</small></div><div class="rhythmCount" aria-live="polite"><b>0</b><span>/ 5</span></div></div><div class="rhythmBeats" aria-hidden="true">'+A(5).map((_,i)=>'<span><i></i><b>'+ (i+1) +'</b></span>').join('')+'</div><div class="rhythmPlayfield"><div class="rhythmHalo" aria-hidden="true"></div><button type="button" class="rhythmHit" '+(listening?'disabled ':'')+'aria-label="'+T('북 두드리기','Strike drum')+'"><img class="rhythmInstrument" src="rhythm-drum.webp?v=1" alt="'+T('가죽막 나무 북','Wooden hide drum')+'" draggable="false"><span class="rhythmRipple" aria-hidden="true"></span></button></div><p class="rhythmHint">'+(listening?T('상대의 리듬이 재생되는 중','Playing the opponent’s rhythm'):T('북의 어느 부분을 눌러도 연주할 수 있어요','Tap anywhere on the drum to play'))+'</p></div>'
 }
 function drumStrike(scene,count){
  drumSound();scene.querySelector('.rhythmCount b').textContent=count;
  scene.querySelectorAll('.rhythmBeats>span').forEach((x,j)=>x.classList.toggle('played',j<count));
  let hit=scene.querySelector('.rhythmHit');hit.classList.remove('struck');void hit.offsetWidth;hit.classList.add('struck');
 }
 async function rhythm(){
  warmDrum();const session=gen;
  async function pattern(caption){
   ui('rhythm',rhythmStage(caption));let scene=root(),times=[],b=scene.querySelector('.rhythmHit');
   return new Promise(resolve=>{const tap=()=>{if(gen!==session||times.length>=5)return;times.push(now());drumStrike(scene,times.length);if(times.length===5){b.onpointerdown=null;b.onclick=null;b.disabled=true;resolve(times.slice(1).map((x,j)=>Math.round(x-times[j])))}};b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();tap()};b.onclick=e=>{if(e.detail===0)tap()}})
  }
  let original=await pair(()=>pattern(T('내 리듬 만들기','Create your rhythm')),()=>A(4).map(()=>300+rnd(650)));
  let errors=await pair(async i=>{ui('rhythm',rhythmStage(T('상대 리듬 듣기','Listen to the opponent'),true));let scene=root();await wait(600);let count=0;for(let t of [0,...original[1-i]]){await wait(t);if(gen!==session)return 0;drumStrike(scene,++count)}await wait(500);let a=await pattern(T('같은 리듬으로 연주하세요','Play the same rhythm'));return sum(a.map((x,j)=>Math.abs(x-original[1-i][j])))},()=>150+rnd(800));
  return result(compare(errors,true),'총 박자 오차 '+errors.join(' / ')+'ms')
 }
 function board(n,render){return '<div class="upGrid" style="--n:'+n+'">'+A(n*n).map(i=>action(i,render(i))).join('')+'</div>'}
 async function land(){
  let owned=[[0],[35]];
  for(let j=0;j<70;j++){let i=j%2,valid=A(36).filter(x=>!owned.flat().includes(x)&&owned[i].some(y=>dist(x,y,6)===1));if(!valid.length){if(owned.flat().length===36||!A(36).some(x=>!owned.flat().includes(x)&&owned[1-i].some(y=>dist(x,y,6)===1)))break;continue}
   const draw=()=>'<section class="upgrade land">'+header(label(i)+' 차례',owned.map(x=>x.length).join(' : '))+board(6,k=>'<i class="landTile '+(owned[0].includes(k)?'side0':owned[1].includes(k)?'side1':valid.includes(k)?'available':'')+'">'+(valid.includes(k)?'+':'')+'</i>')+'</section>';
   if(room&&me!==i)show(draw());let v=await exchange(i,async()=>{for(;;){let x=+await selection(draw());if(valid.includes(x))return x}},()=>pick(valid),false);owned[i].push(v);impact('drop')
  }return result(owned.map(x=>x.length),'점령한 영역')
 }
 function path(s,w){let q=[s],seen=new Set(q);for(let x of q){if(x===35)return true;for(let i of A(36))if(dist(x,i,6)===1&&!w.includes(i)&&!seen.has(i)){seen.add(i);q.push(i)}}return false}
 async function maze(){
  let steps=[0,0];
  for(let attacker=0;attacker<2;attacker++){
   const defender=1-attacker;let p=0,walls=[],stock=[4,4],turns=0,obstacles=new Map();
   const view=(caption,valid=[],kind=0)=>'<section class="upgrade maze">'+header(caption,'이동 '+turns+' · 기둥 '+stock[0]+' / 버스 '+stock[1])+board(6,k=>'<i class="mazeTile '+(walls.includes(k)?'blocked':k===p?'runner':valid.includes(k)?'available':'')+'">'+(k===p?'🚶':k===35?'🏁':walls.includes(k)?(obstacles.get(k)||'▦'):'')+'</i>')+'</section>';
   const options=()=>{let a=[];for(let k of A(36))for(let shape=0;shape<3;shape++){let cells=shape===0?[k]:shape===1&&k%6!==5?[k,k+1]:shape===2&&k<30?[k,k+6]:[];if(cells.length&&stock[shape?1:0]&&cells.every(x=>x!==p&&x!==35&&!walls.includes(x))&&path(p,walls.concat(cells)))a.push({k,shape,cells})}return a};
   for(;p!==35&&turns<60;){let valid=A(36).filter(k=>dist(k,p,6)===1&&!walls.includes(k));if(room&&me!==attacker)show(view('공격자 이동 중',valid));
    p=await exchange(attacker,async()=>{for(;;){let k=+await selection(view('출구를 향해 이동하세요',valid));if(valid.includes(k))return k}},()=>{let q=[[p,-1]],seen=new Set([p]);for(let [x,first] of q){if(x===35)return first;for(let k of A(36))if(dist(x,k,6)===1&&!walls.includes(k)&&!seen.has(k)){seen.add(k);q.push([k,first<0?k:first])}}return valid[0]},false);turns++;impact('tap');if(p===35)break;
    let opts=options();if(!opts.length)continue;if(room&&me!==defender)show(view('방어자 장애물 설치 중'));
    let move=await exchange(defender,async()=>{let shape=0;for(;;){let a=opts.filter(o=>o.shape===shape),v=await selection(view('장애물 설치 또는 패스',a.map(o=>o.k)).replace('</section>','<div class="upActions">'+action('p','기둥')+action('h','가로 버스')+action('v','세로 버스')+action('skip','패스','primary')+'</div></section>'));if(v==='skip')return null;if(['p','h','v'].includes(v)){shape=['p','h','v'].indexOf(v);continue}let o=a.find(o=>o.k===+v);if(o)return o}},()=>Math.random()<.65?pick(opts):null,false);
    if(move){walls.push(...move.cells);move.cells.forEach((c,j)=>obstacles.set(c,move.shape?(j?'▬':'🚌'):'▦'));stock[move.shape?1:0]--;impact('stone')}
   }steps[attacker]=p===35?turns:61;await next(title(label(attacker)+' · '+(p===35?turns+'번 이동해 탈출':'탈출 실패'))+txt(attacker===0?'공격과 방어 역할을 교대합니다.':'두 플레이어 기록을 비교합니다.'),attacker===0?'역할 교대':'결과')
  }return result(compare(steps,true),'이동 횟수 '+steps.join(' / '))
 }
 async function western(){
  let a=await pair(async()=>{await next(title('결투 · 신호 전에는 발사하지 마세요'),'준비');
   ui('western',header('HIGH NOON','상대보다 먼저 반응하세요')+'<div class="westScene"><div class="sun"></div><div class="rival cowboy"><b></b><span></span></div><div class="dust"></div><div class="myGun">▰</div><div class="signal">대기</div></div>'+action('shoot','발사','primary'));
   let start=null,el=root();return new Promise(resolve=>{let timer=setTimeout(()=>{start=now();el.querySelector('.signal').textContent='DRAW!';el.classList.add('ready');impact('glass')},1500+rnd(3000));el.querySelector('button').onpointerdown=()=>{clearTimeout(timer);impact('poison');el.classList.add('flash');let v=start==null?99999:Math.round(now()-start);setTimeout(()=>resolve(v),320)}})
  },()=>320+rnd(350)-difficulty*60);return result(compare(a,true),a.map(x=>x===99999?'부정 출발':x+' ms').join(' / '))
 }
 async function bridge(){
  let a=await pair(async()=>{let x=50,v=.04,start=now();ui('bridge',header('흔들리는 다리','15초 버티기')+'<div class="bridgeScene"><div class="bridgeDeck"><span>🚶</span></div></div><div class="upActions">'+action('left','◀ 왼쪽')+action('right','오른쪽 ▶')+'</div>');let el=root();el.querySelectorAll('button').forEach((b,j)=>b.onpointerdown=e=>{e.preventDefault();v+=j?.9:-.9;impact('tap')});while(x>0&&x<100&&now()-start<15000){el.querySelector('.bridgeDeck').style.transform='rotate('+((x-50)*.7)+'deg)';el.querySelector('.bridgeDeck span').style.left=x+'%';v+=(x-50)*.001+Math.sin((now()-start)/470)*.035;x+=v;await wait(23)}return Math.min(15000,Math.round(now()-start))},()=>3000+difficulty*3700+rnd(2400));return result(a,'버틴 시간 '+a.map(x=>(x/1000).toFixed(2)+'초').join(' / '))
 }
 async function bomb(){
  let remaining=12000+random(6000),i=random(2),r=0;
  while(remaining>0){let delay=250+140*r,limit=remaining;
   const view=()=>header('남은 시간','PASS '+r)+'<div class="bombTimer">'+(remaining/1000).toFixed(1)+'</div><div class="bombTable"><div>'+label(0)+'</div><div class="bombIcon '+(i?'right':'left')+'">💣</div><div>'+label(1)+'</div></div>'+action('pass','폭탄 넘기기','primary');
   if(!root()?.classList.contains('bomb'))ui('bomb',view());let el=root(),start=now();el.querySelector('header small').textContent='PASS '+r;el.querySelector('.bombIcon').className='bombIcon '+(i?'right':'left');el.querySelector('button').disabled=!!room&&me!==i||bot&&i===1;let ticker=setInterval(()=>{if(!el.isConnected){clearInterval(ticker);return}el.querySelector('.bombTimer').textContent=(Math.max(0,limit-now()+start)/1000).toFixed(1)},50);
   let t=await exchange(i,()=>new Promise(resolve=>{let b=el.querySelector('button');b.disabled=true;let timer=setTimeout(()=>resolve(limit),limit);setTimeout(()=>{if(el.isConnected)b.disabled=false},delay);b.onclick=()=>{clearTimeout(timer);b.disabled=true;impact('drop');resolve(Math.min(limit,Math.max(delay,now()-start)))}}),async()=>{let t=Math.min(limit,delay+300+rnd(450));await wait(t);return t},false);
   clearInterval(ticker);remaining-=t;if(remaining>0){i=1-i;r++;impact('tap')}
  }impact('poison');return result(winner(1-i),'폭탄이 '+label(i)+' 손에서 터졌어요.')
 }
 async function tug(){
  const duration=12000,pts=[0,0];let startAt=Date.now()+1500;
  if(room){let ready=await sync(Date.now()+2500,true);startAt=Math.max(...ready)}
  ui('tugGame',header('12초 줄다리기','양쪽에서 당기세요')+'<div class="tugTime">준비</div><div class="tugScene"><div class="ropeTeam"><span class="puller left"><i class="personHead"></i><i class="personBody"></i><i class="personArm"></i><i class="personLeg"></i></span><i class="rope"></i><span class="puller right"><i class="personHead"></i><i class="personBody"></i><i class="personArm"></i><i class="personLeg"></i></span><b>🚩</b></div></div><div class="tugScore">0 : 0</div><div class="upActions">'+action(0,'1P 당기기')+action(1,'2P 당기기')+'</div>');
  const el=root(),buttons=[...el.querySelectorAll('button')],paint=()=>{el.querySelector('.tugScore').textContent=pts.join(' : ');el.querySelector('.ropeTeam').style.transform='translateX('+Math.max(-28,Math.min(28,(pts[1]-pts[0])*1.6))+'%)'};
  let hit=i=>{if(Date.now()<startAt||Date.now()>=startAt+duration||room&&i!==me||bot&&i===1)return;pts[i]++;paint();impact('coinTick')};
  buttons.forEach((b,i)=>{b.disabled=!!room&&me!==i||bot&&i===1;b.onpointerdown=e=>{e.preventDefault();hit(i)}});
  let handler=e=>{if(!e.repeat&&['KeyA','KeyL'].includes(e.code))hit(+(e.code==='KeyL'))};window.addEventListener('keydown',handler);
  let serial=gen,slot=0,busy=false;
  if(room){let tick=async()=>{if(busy||gen!==serial||!el.isConnected)return;busy=true;try{let rows=await api(room+'-tug','t'+me+'_'+slot++,pts[me]);let vals=rows.filter(r=>r[0].startsWith('t'+(1-me)+'_'));if(vals.length)pts[1-me]=Math.max(...vals.map(r=>r[1]));paint()}finally{busy=false}};let id=setInterval(tick,450);setTimeout(()=>clearInterval(id),duration+3500)}
  while(Date.now()<startAt+duration){let left=startAt+duration-Date.now();el.querySelector('.tugTime').textContent=Date.now()<startAt?'준비':(left/1000).toFixed(1)+'초';if(bot&&Date.now()>=startAt&&Math.random()<.15+difficulty*.06){pts[1]++;paint()}await wait(45)}
  window.removeEventListener('keydown',handler);let final=room?await sync(pts[me],true):pts;return result(final,'12초 줄다리기')
 }
 function huntStatus(i,role,r,pulse){
  const threat=pulse<=1?'critical':pulse<=4?'near':'far';
  const status=pulse<=1?T('접촉 경보','Contact alert'):pulse<=4?T('근접 신호','Close signal'):T('원거리 신호','Distant signal');
  return '<div class="huntHud '+threat+'" data-no-localize>'
   +'<div class="huntHudTop"><span class="huntRole '+(i===role?'hunter':'runnerRole')+'"><i></i>'+ (i===role?T('추격자','Pursuer'):T('도망자','Runner'))+'</span><span class="huntRound">'+T('턴','TURN')+' <b>'+String(r+1).padStart(2,'0')+'</b><span> / 12</span></span></div>'
   +'<div class="huntMetrics"><div class="huntMetric huntDistance"><div class="huntReadout"><span class="huntLabel">'+T('상대 거리 신호','Distance signal')+'</span><strong>'+pulse+'<small>'+T('칸',' tiles')+'</small></strong><span class="huntSignal"><i></i>'+status+'</span></div><div class="huntRadarShell" aria-hidden="true"><div class="radarPulse" style="--speed:'+(0.5+pulse*.12)+'s"></div><i class="huntRadarCenter"></i></div></div>'
   +'<div class="huntMetric huntTime"><div class="huntLabel">'+T('남은 턴','Turns left')+'</div><strong>'+(12-r)+'<small>'+T('턴',' turns')+'</small></strong><div class="huntBars" aria-hidden="true">'+A(12).map(n=>'<i'+(n<12-r?' class="on"':'')+'></i>').join('')+'</div></div></div></div>';
 }
 async function hunt(){
  let walls=[9,10,11,15,19,22,26,29,33,37,38,39],pts=[0,0];
  for(let role=0;role<2;role++){let p=[0,48],radar=true,decoy=true,fake=-1;
   for(let r=0;r<12;r++){let moves=await pair(async i=>{
    let enemy=fake>=0&&i===role?fake:p[1-i],pulse=dist(p[i],enemy,7),scan=false,ghost=-1;let valid=A(49).filter(k=>dist(k,p[i],7)<=1&&!walls.includes(k));
    if(pulse<10){tone(140,.12);await wait(90+pulse*45);tone(140,.12)}
    for(;;){let v=await selection('<section class="upgrade hunt">'+huntStatus(i,role,r,pulse)+board(7,k=>'<i class="huntTile '+(walls.includes(k)?'blocked':k===p[i]?'runner':valid.includes(k)?'available':'')+'">'+(k===p[i]?'●':k===p[1-i]&&(scan||pulse===1)?'◉':walls.includes(k)?'▦':'')+'</i>')+'<div class="upActions">'+(i===role&&radar&&!scan?action('scan','탐색 1회'):i!==role&&decoy&&ghost<0?action('ghost','가짜 발소리'):'')+'</div><p>추격자는 12턴 안에 상대 한 칸 이내로 접근하세요. 거리 신호와 박동만 보이고, 탐색과 가짜 발소리는 한 번씩 사용할 수 있어요.</p></section>');
    if(v==='scan'){scan=true;impact('glass');continue}if(v==='ghost'){ghost=pick(A(49).filter(x=>!walls.includes(x)));continue}if(valid.includes(+v))return [+v,scan,ghost]}
   },()=>cpuMove(p,walls,role,true));if(moves[role][1])radar=false;fake=moves[1-role][2];if(fake>=0)decoy=false;p=moves.map(x=>x[0]);impact('tap');if(dist(p[role],p[1-role],7)<=1){pts[role]+=12-r;break}}
   await next(title('추격 종료')+txt(score(pts)),role===0?'역할 교대':'결과')
  }return result(pts,'추격 성적')
 }
 const run=id=>({29:bomb,31:shot,37:western,38:tug,42:bridge,43:eyes,44:rhythm,46:reverse,47:memory,48:land,49:maze,51:words,53:hunt}[id])();
 return {games,run,line,recap,highlight,path}
})();
