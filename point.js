function PointMatch(box){
 const N=15, board=Array(225).fill(0),dirs=[1,15,16,14],hist=[],bank=[10,10],self=room?me:0,peer=1-self,online=!!room;
 const coord=i=>'ABCDEFGHIJKLMNO'[i%N]+(15-Math.floor(i/N)),sum=a=>a.reduce((s,x)=>s+x,0);
 const runs=len=>board.flatMap((_,i)=>dirs.map(d=>Array.from({length:len},(_,j)=>i+d*j)).filter(a=>a.at(-1)<225&&Math.abs(a.at(-1)%15-i%15)<len));
 const triples=runs(3),lines=runs(5),enemy=online?'친구':'AI';
 let choices,pts=[],phase='pick',bid,other,r=1,owner=0,until,hard=false,win=[],result='',clock;
 const left=()=>bank[self]-sum(bid),carry=x=>Math.floor(x/2);
 const btn=(id,t,on=true,c='')=>`<button data-p="${id}" class="${c}" ${on?'':'disabled'}>${t}</button>`;
 const orb=p=>`<i class="orb s${p}"></i>`;
 box.className='panel point';
 box.saveBoard=c=>{
  c.save();c.translate(290,26);
  const x=i=>i%15*30,y=i=>Math.floor(i/15)*30;
  c.lineWidth=1;c.strokeStyle='#505567';
  for(let j=0;j<15;j++){
   c.beginPath();c.moveTo(0,j*30);c.lineTo(420,j*30);c.moveTo(j*30,0);c.lineTo(j*30,420);c.stroke()
  }
  board.forEach((p,i)=>{
   if(!p)return;
   let fill=c.createRadialGradient(x(i)-4,y(i)-6,1,x(i),y(i),14);
   fill.addColorStop(0,p===1?'#656f88':'white');fill.addColorStop(1,p===1?'#070914':'#b1bddd');
   c.fillStyle=fill;c.beginPath();c.arc(x(i),y(i),13,0,2*Math.PI);c.fill();c.stroke()
  });
  c.lineCap='round';c.strokeStyle='#ff6895';c.shadowColor='#ff4b85';c.shadowBlur=9;c.lineWidth=5;
  win.forEach(a=>{c.beginPath();c.moveTo(x(a[0]),y(a[0]));c.lineTo(x(a[4]),y(a[4]));c.stroke()});
  c.restore()
 };
 function weight(i){
  let w=1;
  for(const line of lines)if(line.includes(i)){
   let n=line.filter(j=>board[j]===1).length,m=line.filter(j=>board[j]===2).length;
   if(!n||!m)w+= [0,1,5,26,270][Math.max(n,m)];
  }
  return w;
 }
 function robot(){
  const scores=pts.map(i=>Math.pow(weight(i),hard?.78:.45)*(.6+Math.random()));
  other=[1,1,1];
  for(let k=3;k<bank[peer]-1;k++){
   let q=Math.random()*sum(scores);other[q<scores[0]?0:q<scores[0]+scores[1]?1:2]++;
  }
  if(Math.random()<.75)other[scores.indexOf(Math.max(...scores))]++;
 }
 function transition(p,t=90){phase=p;until=Date.now()+1000*t;draw();tick()}
 function start(){
  choices=triples.filter(a=>a.every(i=>!board[i]));
  if(!choices.length)return finish('무승부');
  owner=(r-1)%2;pts=[];
  if(owner===self)transition('pick');
  else if(online){transition('wait');receive('p',v=>Array.isArray(v)&&v.length===3&&new Set(v).size===3&&choices.some(a=>v.every(i=>a.includes(i))),v=>{pts=v;bet()})}
  else transition('think',1.6);
 }
 async function receive(key,valid,then,value){
  const k='om'+r+key,slot=key==='p'?k:k+peer;
  let rows=await api(room,value?k+self:undefined,value,false);
  while(box.isConnected){
   const entry=rows.find(x=>x[0]===slot);
   if(entry){if(!valid(entry[1]))return finish('상대 입력 오류');then(entry[1]);return}
   await wait(750);rows=await api(room)
  }
 }
 async function confirm(){
  if(online){transition('wait');await api(room,'om'+r+'p',pts);if(!box.isConnected)return}
  bet()
 }
 function bet(){
  bid=pts.map(()=>Math.floor(bank[self]/3));if(!online)robot();transition('bet')
 }
 function submit(){
  if(left()<0||bid.some(x=>!Number.isInteger(x)||x<1))return;
  if(!online)return reveal();
  transition('wait');
  receive('b',v=>Array.isArray(v)&&v.length===3&&v.every(x=>Number.isInteger(x)&&x>=1)&&sum(v)<=bank[peer],v=>{other=v;reveal()},bid)
 }
 function reveal(){
  const marks=pts.map((i,j)=>board[i]=1+(bid[j]===other[j]?owner:bid[j]>other[j]?self:peer));
  const add=carry(left());bank[self]=10+add;bank[peer]=10+carry(bank[peer]-sum(other));
  hist.unshift({pts,marks,bid,other,owner,add,r});
  win=lines.filter(a=>board[a[0]]&&a.every(i=>board[i]===board[a[0]]));
  marks.forEach((m,j)=>impact("stone",j*.155,m));
  if(win.length)return finish(new Set(win.map(a=>board[a[0]])).size>1?'동시 오목 · 무승부':board[win[0][0]]===self+1?'승리했어요!':'패배했어요');
  transition('result',3)
 }
 function finish(t){
  pts=[];
  result=t;phase='over';clearInterval(clock);draw();complete(box,t+' · '+r+'라운드',true)
 }
 let pausedAt=0;
 function tick(){
  if(!box.isConnected||result){clearInterval(clock);return}
  if(!online&&document.querySelector('dialog.account[open]')){pausedAt ||= Date.now();return}
  if(pausedAt){until+=Date.now()-pausedAt;pausedAt=0}
  let ms=until-Date.now(),sec=Math.max(0,Math.ceil(ms/1000));
  const el=box.querySelector('.timer');
  el.textContent=phase==='wait'?'대기 중':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
  box.querySelector('.meter i').style.width=Math.max(0,ms/(phase==='think'?16:phase==='result'?30:900))+'%';
  if(ms>0||phase==='wait')return;
  if(phase==='result'){r++;start()}
  else if(phase==='bet')submit();
  else if(phase==='pick'){pts=choices.find(a=>pts.every(i=>a.includes(i)));confirm()}
  else if(phase==='think'){
   const w=board.map((x,i)=>x?0:weight(i));
   pts=choices.map(a=>[a,sum(a.map(i=>w[i]))+Math.random()*(hard?3:15)]).sort((a,b)=>b[1]-a[1])[0][0];bet()
  }
 }
 function draw(){
  const valid=new Set(phase==='pick'?choices.filter(a=>pts.every(i=>a.includes(i))).flat():[]);
  const h=hist[0],action={pick:'세 점을 고르세요',think:'AI가 세 점을 고르는 중',bet:'포인트를 나눠 거세요',result:'라운드 결과',wait:'친구를 기다리는 중',over:result}[phase];
  let control='';
  if(phase==='pick')control=`<div class="spread">세 점 선택 <b>${pts.length} / 3</b></div>가로, 세로, 대각선으로 이어지는 빈 세 점을 차례로 눌러요.<div class="flex">${btn('clear','다시')}${btn('ok','세 점 확정',pts.length===3,'hot')}</div>`;
  if(phase==='bet')control=`<div class="spread">베팅 ${sum(bid)}P · 남음 ${left()}P <b>이월 +${carry(left())}P</b></div><div class="chips">${Array.from({length:bank[self]},(_,i)=>`<i class="${i<sum(bid)?'used':i<sum(bid)+carry(left())?'saved':''}"></i>`).join('')}</div>${bid.map((x,j)=>`<div class="betrow"><small>${j+1} · ${coord(pts[j])}</small>${btn('-'+j,'−',x>1)}<strong>${x}</strong>${btn('+'+j,'+',left()>0)}${btn('a'+j,'전부',left()>0)}</div>`).join('')}<div class="flex">${btn('min','1·1·1')}${btn('even','균등')}${btn('send','베팅 확정',true,'hot')}</div>점마다 최소 1P · 남은 점수의 절반을 이월해요. 소수점은 버려요.`;
  if(phase==='result')control='잠시 후 다음 라운드가 시작돼요.';
  if(phase==='over')control=btn('show','결과 보기',true,'hot');
  if(phase==='think'||phase==='wait')control=action+'…';
  box.innerHTML=`<div class="ptable"><div class="spread"><div><small>ROUND ${String(r).padStart(2,'0')}</small><div class="phead">${action}</div></div><strong class="timer">${result?'종료':''}</strong></div>
  <div class="meter"><i></i></div><div class="sides">${[self,peer].map(p=>`<span class="${owner===p?'active':''}">${orb(p+1)} ${p===self?'나':enemy} ${p===owner?'· 선택':''}<small>${p===self?bank[p]+' P':'비공개'}</small></span>`).join('')}</div>
  <div class="pboard">${board.map((x,i)=>{let j=pts.indexOf(i);return `<button aria-label="${coord(i)}" data-p="${i}" class="${j>=0&&!x?'sel':valid.has(i)&&pts.length?'hint':[48,56,112,168,176].includes(i)?'star':''}" ${valid.has(i)?'':'disabled'}>${x?orb(x):j>=0?phase==='pick'?'✓':j+1:''}</button>`}).join('')}
  <svg viewBox="0 0 150 150">${win.map(a=>`<line x1="${a[0]%15*10+5}" y1="${Math.floor(a[0]/15)*10+5}" x2="${a[4]%15*10+5}" y2="${Math.floor(a[4]/15)*10+5}"/>`).join('')}</svg></div></div>
  <div class="rail"><div>${control}</div>
  ${h?`<div><div class="spread">R${h.r} 결과 <b>이월 +${h.add}P</b></div><div class="marks">${h.pts.map((i,j)=>`<span>${coord(i)}${orb(h.marks[j])}${h.bid[j]}P</span>`).join('')}</div></div>`:''}
  ${!online&&!result?`<div class="flex">AI 난이도 ${btn('normal','보통',true,hard?'':'hot')}${btn('hard','어려움',true,hard?'hot':'')}</div>`:''}
  <div class="log">라운드 기록 · 내 베팅${result?' / 상대 베팅':''}${hist.map(a=>`<div class="spread">R${a.r} ${a.owner===self?'나':enemy}<span>${a.marks.map(orb).join('')}</span>${a.bid.join('·')}${result?' / '+a.other.join('·'):''}</div>`).join('')}</div>
  <details><summary>게임 방법</summary>선택권은 번갈아 가져요. 각 점은 높은 베팅이 가져가며 동점은 선택한 쪽이 얻어요. 매번 기본 10P에 이월분을 더해요. 90초가 지나면 자동 확정돼요. 다섯 돌 이상을 이으면 승리해요. 동시에 완성하면 무승부예요.</details>
  ${!result&&!online?btn('quit','기권'):''}</div>`;
  if(h&&(phase==='result'||phase==='over'&&win.length)){
   h.pts.forEach((i,j)=>{
    const stone=box.querySelector('[data-p="'+i+'"] .orb');
    if(stone){stone.style.animationDelay=(j*.155)+'s';stone.classList.add('landing')}
   })
  }
 }
 box.onclick=e=>{
  const b=e.target.closest('[data-p]');if(!b||b.disabled)return;
  const v=b.dataset.p,j=+v[1];
  const picking=phase==='pick'&&!isNaN(+v)&&!pts.includes(+v);
  if(v==='ok'||v==='send')impact('lock');
  else if(picking)impact('pick',0,pts.length);
  else impact('tap');
  if(v==='show')return showResult(box,result+' · '+r+'라운드');
  if(v==='quit')return finish('기권했어요');
  if(v==='hard'||v==='normal')hard=v==='hard';
  else if(phase==='pick'){
   if(v==='clear')pts=[];
   else if(v==='ok'&&pts.length===3)return confirm();
   else if(!isNaN(+v))pts=pts.includes(+v)?pts.filter(i=>i!==+v):[...pts,+v]
  }else if(phase==='bet'){
   if(v==='send')return submit();
   if(v==='min')bid=[1,1,1];
   if(v==='even')bid=bid.map((_,i)=>Math.floor((bank[self]+i)/3));
   if(v[0]==='-'&&bid[j]>1)bid[j]--;
   if(v[0]==='+'&&left())bid[j]++;
   if(v[0]==='a')bid[j]+=left()
  }
  draw();tick();
  if(picking)box.querySelector('[data-p="'+v+'"]')?.classList.add('picked')
 };
 clock=setInterval(tick,150);start()
}
