function PointMatch(box){
 const N=15, board=Array(225).fill(0),dirs=[1,15,16,14],hist=[],bank=[10,10],self=room?me:0,peer=1-self,online=!!room;
 const sum=a=>a.reduce((s,x)=>s+x,0);
 const runs=len=>board.flatMap((_,i)=>dirs.map(d=>Array.from({length:len},(_,j)=>i+d*j)).filter(a=>a.at(-1)<225&&Math.abs(a.at(-1)%15-i%15)<len));
 const triples=runs(3),lines=runs(5),enemy=online?nicks[peer]:botLabel();
 let choices,pts=[],phase='pick',bid,other,r=1,owner=0,until,hard=difficulty===2,win=[],result='',clock;
 const left=()=>bank[self]-sum(bid),carry=x=>Math.floor(x/2);
 const btn=(id,t,on=true,c='')=>`<button data-p="${id}" class="${c}" ${on?'':'disabled'}>${t}</button>`;
 const orb=p=>`<i class="orb s${p}"></i>`;
 box.className='panel point pointStudio';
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
  c.lineCap='round';c.strokeStyle='#60efd3';c.shadowColor='#60efd3';c.shadowBlur=9;c.lineWidth=5;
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
 // Hard mode only. Evaluate the final board after all three bids resolve.
 function runAt(i,d,color){
  let count=1;
  for(const step of [d,-d]){
   for(let j=i+step;j>=0&&j<225&&Math.abs(j%15-(j-step)%15)<=1&&board[j]===color;j+=step)count++;
  }
  return count;
 }
 function outcome(cells,mask){
  cells.forEach((p,j)=>board[p]=(mask>>j&1)?2:1);
  let human=false,cpu=false,pressure=0;
  for(const p of cells)for(const d of dirs){
   const color=board[p],n=runAt(p,d,color);
   if(n===5){if(color===1)human=true;else cpu=true}
   pressure+=(color===2?1:-1)*([0,0,1,6,23,0,0][n]||0);
  }
  cells.forEach(p=>board[p]=0);
  return {human,cpu,pressure};
 }
 function longTrap(cells){
  const d=cells[1]-cells[0];
  return (runAt(cells[0],d,1)===5||runAt(cells[2],d,1)===5)&&!outcome(cells,0).human;
 }
 function hardPick(w){
  // When the CPU nominates the three cells, ties go to the human.
  // Prefer a guaranteed exact five if our bank can cover the opponent's maximum.
  const traps=choices.filter(longTrap);
  const value=a=>sum(a.map(i=>w[i]));
  const best=list=>list.reduce((a,b)=>value(a)>value(b)?a:b);
  const wins=choices.filter(a=>a.some((p,j)=>w[p]>=270&&dirs.some(d=>runAt(p,d,2)===5)&&
   [0,1,2,3,4,5,6,7].every(mask=>!(mask>>j&1)||outcome(a,mask).cpu)));
  if(wins.length&&bank[peer]>bank[self])return best(wins);
  if(traps.length)return best(traps);
  if(wins.length)return best(wins);
  return best(choices);
 }
 function hardBids(){
  if(owner===peer&&longTrap(pts))return [1,1,1];
  const budget=bank[peer],humanBank=bank[self],values=pts.map(weight);
  const states=Array.from({length:8},(_,m)=>outcome(pts,m));
  const stake=values.map(v=>Math.pow(v,.78)),likely=[];
  // Reuse only revealed bids, adjusted to today's available points.
  for(const h of hist.slice(0,8)){
   const portion=h.bid.map(x=>(x-1)/Math.max(1,sum(h.bid)-3));
   const available=Math.max(0,humanBank-3-Math.min(h.add*2,humanBank-3));
   const guess=portion.map(x=>1+Math.floor(x*available));
   likely.push(guess);
   if(hist.length>=3)likely.push(guess);
  }
  for(let t=0;t<44;t++){
   const a=[1,1,1],mix=t%4?stake:[1,1,1];
   for(let k=3;k<humanBank-(t%5===0?2:0);k++){
    const q=Math.random()*sum(mix);a[q<mix[0]?0:q<mix[0]+mix[1]?1:2]++;
   }
   likely.push(a);
  }
  for(let i=0;i<3;i++){
   const a=[1,1,1];a[i]=humanBank-2;likely.push(a,a);
  }
  let best=-Infinity,answer;
  const utility=states.map(({human,cpu,pressure},mask)=>{
   if(cpu||human)return cpu&&human?0:cpu?100000:-110000;
   return pressure+sum(values.map((v,j)=>(mask>>j&1?1:-1)*Math.min(55,Math.sqrt(v)*2)));
  });
  for(let a=1;a<=budget-2;a++)for(let b=1;b<=budget-a-1;b++)for(let c=1;c<=budget-a-b;c++){
   const bet=[a,b,c];let score=0;
   for(const h of likely){
    let mask=0;
    for(let k=0;k<3;k++)if(bet[k]>h[k]||(bet[k]===h[k]&&owner===self))mask|=1<<k;
    score+=utility[mask];
   }
   score=score/likely.length+carry(budget-a-b-c)*3.5+Math.random()*.22;
   if(score>best){best=score;answer=bet}
  }
  return answer;
 }
 function robot(){
  if(hard){other=hardBids();return}
  const scores=pts.map(i=>Math.pow(weight(i),tier(.06,.45,.78))*(.6+Math.random()));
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
  else transition('think',1.6);
 }
 const matchRoom=room,matchGen=gen;
 let pending=null,inFlight=false,pollTimer,version='',failures=0;
 const live=()=>box.isConnected&&gen===matchGen&&!result;
 function schedule(delay){
  clearTimeout(pollTimer);
  if(live())pollTimer=setTimeout(poll,delay)
 }
 function sendMove(action,value){
  pending={action,value:[...value],round:r};phase='wait';draw();schedule(0)
 }
 async function poll(){
  if(!live()||inFlight)return;
  const job=pending;
  inFlight=true;
  try{
   const state=await memberRequest('table',{room:matchRoom,seat:self,key:pointKey,action:'poll',value:[],...job});
   if(!live())return;
   failures=0;
   if(state.upgrade){clearInterval(clock);result='version';box.innerHTML=txt('두 사람 모두 새로고침한 뒤 새 방에서 시작해 주세요.');return}
   if(state.waiting){schedule(1000);return}
   if(pending!==job){schedule(0);return}
   pending=null;
   applyState(state);
   schedule(Math.max(100,Math.min(950,state.ms+20)))
  }catch{
   if(!live())return;
   failures++;
   schedule(1100)
  }finally{inFlight=false}
 }
 function applyState(s){
  until=Date.now()+s.ms;
  const stamp=s.r+'-'+s.phase+'-'+s.mine.length;
  if(version===stamp&&!pending&&phase!=='wait')return;
  if(version===stamp&&phase==='wait'&&(s.phase==='pick'&&owner!==self||s.phase==='bet'&&s.mine.length))return;
  version=stamp;
  r=s.r;owner=(r-1)%2;pts=s.pts;bank[self]=s.bank;win=s.win;
  while(hist.length<s.hist.length){
   const h=s.hist[hist.length],n=hist.length+1;
   h.pts.forEach((i,j)=>board[i]=h.marks[j]);
   hist.unshift({...h,bid:h.bets[self],other:h.bets[peer],owner:(n-1)%2,add:s.bank-10,r:n});
   h.marks.forEach((m,j)=>impact('stone',j*.155,m))
  }
  if(s.phase==='over')return finish(!win.length?'무승부':new Set(win.map(a=>board[a[0]])).size>1?'동시 오목 · 무승부':board[win[0][0]]===self+1?'승리했어요!':'패배했어요');
  phase=s.phase;
  if(phase==='pick'){
   choices=triples.filter(a=>a.every(i=>!board[i]));
   if(owner!==self)phase='wait'
  }
  if(phase==='bet'){
   if(s.mine.length){bid=s.mine;phase='wait'}
   else bid=pts.map(()=>Math.floor(bank[self]/3))
  }
  draw()
 }
 function confirm(){
  pts.sort((a,b)=>a-b);
  if(online)return sendMove('pick',pts);
  bet()
 }
 function bet(){
  pts.sort((a,b)=>a-b);
  bid=pts.map(()=>Math.floor(bank[self]/3));robot();transition('bet')
 }
 function submit(){
  if(left()<0||bid.some(x=>!Number.isInteger(x)||x<1))return;
  if(online)return sendMove('bet',bid);
  reveal()
 }
 function exactFive(a){
  const d=a[1]-a[0],c=board[a[0]];
  const extendsLine=(i,j)=>Math.abs(i%15-j%15)<=1&&board[j]===c;
  return c&&a.every(i=>board[i]===c)&&!extendsLine(a[0],a[0]-d)&&!extendsLine(a[4],a[4]+d)
 }
 function reveal(){
  const marks=pts.map((i,j)=>board[i]=1+(bid[j]===other[j]?1-owner:bid[j]>other[j]?self:peer));
  const add=carry(left());bank[self]=10+add;bank[peer]=10+carry(bank[peer]-sum(other));
  hist.unshift({pts,marks,bid,other,owner,add,r});
  win=lines.filter(exactFive);
  marks.forEach((m,j)=>impact("stone",j*.155,m));
  if(win.length)return finish(new Set(win.map(a=>board[a[0]])).size>1?'동시 오목 · 무승부':board[win[0][0]]===self+1?'승리했어요!':'패배했어요');
  transition('result',3)
 }
 function finish(t){
  if(t==='승리했어요!')recordVictory();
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
  el.textContent=failures?'재연결 중':online&&ms<=0?'판정 중':'';el.hidden=!el.textContent;
  box.querySelector('.meter i').style.width=Math.max(0,ms/(phase==='think'?16:phase==='result'?30:900))+'%';
  if(online||ms>0||phase==='wait')return;
  if(phase==='result'){r++;start()}
  else if(phase==='bet'){bid=[1,1,1];while(left()>0)bid[rnd(3)]++;submit()}
  else if(phase==='pick'){const options=choices.filter(a=>pts.every(i=>a.includes(i)));pts=[...options[rnd(options.length)]];confirm()}
  else if(phase==='think'){
   const w=board.map((x,i)=>x?0:weight(i));
   pts=hard?hardPick(w):choices.map(a=>[a,sum(a.map(i=>w[i]))+Math.random()*tier(140,15,3)]).sort((a,b)=>b[1]-a[1])[0][0];bet()
  }
 }
 function draw(){
  const valid=new Set(phase==='pick'?choices.filter(a=>pts.every(i=>a.includes(i))).flat():[]);
  const h=hist[0],action={pick:'세 점을 고르세요',think:enemy+' 선택 중',bet:'포인트를 나눠 거세요',result:'라운드 결과',wait:'친구를 기다리는 중',over:result}[phase];
  let control='';
  if(phase==='pick')control=`<div class="spread">세 점 선택 <b>${pts.length} / 3</b></div><div class="pointStepDots">${[0,1,2].map(i=>`<i class="${i<pts.length?'filled':''}">${i+1}</i>`).join('')}</div>가로, 세로, 대각선으로 이어지는 빈 세 점을 차례로 눌러요.<div class="flex">${btn('clear','다시')}${btn('ok','세 점 확정',pts.length===3,'hot')}</div>`;
  if(phase==='bet')control=`<div class="spread">베팅 ${sum(bid)}P · 남음 ${left()}P <b>이월 +${carry(left())}P</b></div><div class="chips">${Array.from({length:bank[self]},(_,i)=>`<i class="${i<sum(bid)?'used':i<sum(bid)+carry(left())?'saved':''}"></i>`).join('')}</div>${bid.map((x,j)=>`<div class="betrow"><small>${j+1}번</small>${btn('-'+j,'−',x>1)}<strong>${x}</strong>${btn('+'+j,'+',left()>0)}${btn('a'+j,'전부',left()>0)}</div>`).join('')}<div class="flex">${btn('min','1·1·1')}${btn('even','균등')}${btn('send','베팅 확정',true,'hot')}</div>점마다 최소 1P · 남은 점수의 절반을 이월해요. 소수점은 버려요.`;
  if(phase==='result')control='잠시 후 다음 라운드가 시작돼요.';
  if(phase==='over')control=btn('show','결과 보기',true,'hot');
  if(phase==='think'||phase==='wait')control=action+'…';
  box.innerHTML=`<div class="ptable"><div class="pointPhase spread"><div><small class="roundTag">ROUND ${String(r).padStart(2,'0')}</small><div class="phead">${action}</div></div><strong class="timer">${result?'종료':''}</strong></div>
  <div class="meter"><i></i></div><div class="sides">${[self,peer].map(p=>`<span class="${owner===p?'active':''}">${orb(p+1)}<span class="pointIdentity"><b>${p===self?playerLabel():enemy}</b><small>${p===owner?'선공 · 위치 선택':'후공'}</small></span><strong class="pointBalance">${p===self?bank[p]+' P':'비공개'}</strong></span>`).join('')}</div>
  <div class="pboard">${board.map((x,i)=>{let j=pts.indexOf(i);return `<button aria-label="${i%15+1}열 ${1+Math.floor(i/15)}행" data-p="${i}" class="${j>=0&&!x?'sel':valid.has(i)&&pts.length?'hint':[48,56,112,168,176].includes(i)?'star':''}" ${valid.has(i)?'':'disabled'}>${x?orb(x):j>=0?j+1:''}</button>`}).join('')}
  <svg viewBox="0 0 150 150">${win.map(a=>`<line x1="${a[0]%15*10+5}" y1="${Math.floor(a[0]/15)*10+5}" x2="${a[4]%15*10+5}" y2="${Math.floor(a[4]/15)*10+5}"/>`).join('')}</svg></div></div>
  <div class="rail"><div class="pointAction">${control}</div>
  ${h?`<div><div class="spread">R${h.r} 결과${h.auto?.[self]?' · 자동 베팅':''} <b>이월 +${h.add}P</b></div><div class="marks">${h.pts.map((i,j)=>`<span>${j+1}번${orb(h.marks[j])}${h.bid[j]}P</span>`).join('')}</div></div>`:''}
  <div class="log">라운드 기록 · 내 베팅${result?' / 상대 베팅':''}${hist.map(a=>`<div class="spread">R${a.r} ${a.owner===self?playerLabel():enemy}<span>${a.marks.map(orb).join('')}</span>${a.bid.join('·')}${result?' / '+a.other.join('·'):''}</div>`).join('')}</div>
  <details><summary>게임 방법</summary>선택권은 번갈아 가져요. 각 점은 높은 베팅이 가져가며 동점은 그 라운드의 후공이 가져가요. 매번 기본 10P에 이월분을 더해요. 90초가 지나면 남은 선택이나 베팅을 무작위로 정해요. 위에서 아래로, 같은 줄은 왼쪽부터 번호가 붙어요. 정확히 다섯 돌을 이으면 승리해요. 6목 이상은 무효예요. 동시에 완성하면 무승부예요.</details>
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
  if(online&&Date.now()>=until)return;
  if(phase==='pick'){
   if(v==='clear')pts=[];
   else if(v==='ok'&&pts.length===3)return confirm();
   else if(!isNaN(+v))pts=pts.includes(+v)?pts.filter(i=>i!==+v):[...pts,+v].sort((a,b)=>a-b)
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
 if(online){phase='wait';until=Date.now();draw();poll()}else start();
 clock=setInterval(tick,150)
}
