const tier=(a,b,c)=>[a,b,c][difficulty];
const fluctuate=(a,b,c,noise=.22)=>Math.round(tier(a,b,c)*(1+noise*(2*Math.random()-1)));
const sampleCells=(n,k)=>{let a=A(n);return A(k).map(()=>a.splice(rnd(a.length),1)[0])};
let guesses=[],ammo=1,previousChoice=0;
function opponent(mine){
 const j=botStep++;
 switch(g){
 case 25:return sampleCells(12,2);
 case 26:case 32:{
  const v=j===4?botCash:Math.min(botCash,Math.max(0,Math.round(botCash/(5-j)*(tier(.5,.8,.95)+Math.random()*tier(1.5,.6,.45)))));
  botCash-=v;return v
 }
 case 27:{
  if(j)return rnd(3);
  const opt=pick([['문어의 심장은 세 개다','달에는 대기가 지구만큼 많다','금성의 하루는 1년보다 길다'],['상어는 뼈 대신 연골이 있다','펭귄은 북극에서만 산다','고래는 허파로 호흡한다'],['수성은 태양과 가장 가깝다','화성의 위성은 하나다','목성은 가장 큰 행성이다']]);
  const bag=sampleCells(3,3);return [bag.map(i=>opt[i]),bag.indexOf(1)]
 }
 case 28:case 36:{let v=Math.random()<tier(.08,.26,.48)?1:previousChoice;previousChoice=mine;return v}
 case 30:return j?difficulty===2?[22,57,82]:sampleCells(100,3):rnd(100);
 case 31:{let v=ammo?(Math.random()<tier(.25,.49,.64)?0:pick([1,2])):pick([1,2,2]);ammo+=v-1;return v}
 case 33:return j&&guesses.length&&difficulty?pick(guesses):String(100+rnd(900));
 case 34:{if(!j)return sampleCells(25,3);let x=rnd(5);return A(5).map(y=>y*5+(x=Math.max(0,Math.min(4,x+rnd(3)-1))))}
 case 35:return A(10).map(i=>{
   const history=mine.slice(0,i),likely=history.length?+(sum(history.map(x=>x[0]))>history.length/2):rnd(2);
   return [rnd(2),Math.random()<tier(.05,.4,.87)?likely:rnd(2)]
  });
 case 37:return fluctuate(510,325,220);
 case 38:return fluctuate(16,29,44);
 case 39:return fluctuate(680,305,108,.65);
 case 40:return Math.min(100,fluctuate(59,80,94,.09));
 case 42:return Math.min(15000,fluctuate(3100,7300,12900));
 case 43:return A(3).filter(()=>Math.random()<tier(.35,.63,.92)).length;
 case 44:return j?fluctuate(680,320,147):A(4).map(()=>260+rnd(tier(140,400,660)));
 case 45:return Math.min(99.9,fluctuate(77,90,97,.045));
 case 46:return fluctuate(6900,4400,2750);
 case 49:{if(j)return fluctuate(9700,5200,3000);let walls=[];for(const x of sampleCells(36,36))if(x&&x!==35&&walls.length<tier(3,6,8)&&reach([...walls,x]))walls.push(x);return walls}
 case 51:return pick(['여행','오늘','바다','친구','커피','게임']);
 case 54:case 55:return j?(Math.random()<tier(.44,.77,.95)?fluctuate(4700,2600,1250):999999):rnd(16);
 case 56:return tier(9,6,3)+rnd(3)
 }
 throw Error('이 모드에는 전용 상대가 필요합니다.')
}
function cpuCard(hands){
 const options=A(16).map(n=>[n%4,Math.floor(n/4)]);
 const value=([a,b])=>Math.abs(30-sum(hands[1])+hands[1][a]-hands[0][b]);
 return Math.random()<tier(.15,.55,.95)?options.sort((a,b)=>value(a)-value(b))[0]:pick(options)
}
function cpuMove(p,walls,h,hunt){
 let opts=A(49).filter(x=>!walls.includes(x)&&dist(x,p[1],7)<=1);
 if(Math.random()<tier(.2,.55,.82))opts.sort((a,b)=>(!hunt||h===1?1:-1)*(dist(a,p[0],7)-dist(b,p[0],7)));
 else opts=[pick(opts)];
 return [opts[0],false,-1]
}
function botTrail(){
 let x=50,y=50,tx=50,ty=50;
 return A(160).map(i=>{
  if(i%tier(24,15,10)===0){tx=8+rnd(84);ty=10+rnd(80)}
  let speed=tier(2,3,5);
  x+=Math.max(-speed,Math.min(speed,tx-x));y+=Math.max(-speed,Math.min(speed,ty-y));return [x,y]
 })
}
async function artDuel(){
 const deck=[['집','M40 95L180 15L320 95M68 80V202H292V80M150 200V130H210V200'],['나무','M156 200V130Q30 143 98 62Q111 12 165 38Q234 -8 257 66Q308 154 202 130V200Z'],['안경','M145 100Q180 66 215 100M42 88L12 33M318 88L348 33M145 100A52 52 0 1 1 41 100A52 52 0 1 1 145 100M319 100A52 52 0 1 1 215 100A52 52 0 1 1 319 100'],['물고기','M87 105Q185 -20 325 105Q185 230 87 105L27 162V48ZM260 90h3'],['우산','M32 115Q180 -72 328 115H32M180 115V187Q155 223 134 182'],['별','M180 10L220 78H302L239 129L259 210L180 164L101 210L121 129L58 78H140Z']];
 let a=0,b=0;
 for(const j of sampleCells(deck.length,4)){
  const idx=sampleCells(deck.length,deck.length),start=now();
  const v=await choose('<svg viewBox="0 0 360 220" width="280"><path d="'+deck[j][1]+'" fill="none" stroke="#66f3da" stroke-width="6"/></svg>'+title('그림 맞히기 · AI보다 빨리!'),idx.map(x=>deck[x][0]));
  const t=fluctuate(6000,3700,2100);
  if(idx[v]===j&&now()-start<t)a++;else b++;
  await next(title(deck[j][0]) + txt(botLabel()+' 기록 '+t+'ms · '+a+' 대 '+b))
 }
 finish([a,b])
}
async function practiceSolo(){
 let a=0,b=0;
 const round=()=>title(names[g])+txt(botLabel()+' · '+a+' : '+b);
 if([3,15,20,21].includes(g)){
  for(let j=0;j<3;j++){
   const label={3:'신호가 바뀌면 딱 한 번 눌러요',15:'정확한 양만큼 먹이 주기',20:'목표에 맞춰 돌 키우기',21:'목표 층에서 멈추기'}[g];
   const target=20+rnd(60);
   if(g===3){
    const early=await choose(round()+txt(label),['기다리기'],0,1000+rnd(2300)),start=now();
    if(early===-1)await choose(title('지금!'),['누르기']);
    if(early<0&&now()-start<fluctuate(550,355,240))a++;else b++
   }else{
    let x=0;show(round()+txt(label+' · '+target)+'<progress max="100"></progress>'+btn('시작','big primary'));
    let stop=false;$('.big').onclick=()=>stop=true;
    while(!stop&&x<100){$('progress').value=x;$('.big').textContent='멈추기 · '+x++;await wait(55)}
    let err=Math.abs(target-x+1),cpu=rnd(tier(12,7,4));if(err<cpu)a++;else if(err>cpu)b++;
    await next(title('오차 '+err+' · AI 오차 '+cpu))
   }
  }
 }else if([14,16,24].includes(g)){
  let taken=[];
  for(let j=0;j<5;j++){
   let pos;do{pos=await grid(round()+txt('겹치지 않는 가장 작은 칸이 승리해요.'),5,i=>taken.includes(i)?'×':i+1)}while(taken.includes(pos));
   const free=A(25).filter(x=>!taken.includes(x)),cpu=free[rnd(Math.min(free.length,tier(12,7,4)))];
   taken.push(pos,cpu);if(pos<cpu)a++;if(pos>cpu)b++;await next(title(playerLabel()+' '+(pos+1)+' · '+botLabel()+' '+(cpu+1)))
  }
 }else if([17,22].includes(g)){return artDuel()}
 else if(g===8||g===23){
  for(let i=0;i<5;i++){
   const opts=sampleCells(3,3),n=10+rnd(90);
   const guess=await choose(round()+txt('거짓 문장을 찾아요.'),opts.map(j=>[n+'은 '+(n%2?'홀수':'짝수')+'다',n+'에 3을 더하면 '+(n+4)+'다',n+'의 두 배는 '+(2*n)+'다'][j]));
   a+=+(opts[guess]===1);b+=+(Math.random()<tier(.4,.7,.92));await next(title('거짓 문장 · '+(opts.indexOf(1)+1)+'번'))
  }
 }else{
  const list=shuffle(qs).slice(0,7);
  for(const opts of list){
   const crowd=A(11).map(()=>rnd(2)),major=+(sum(crowd)>5),answer=g===7?1-major:major;
   const x=await choose(round()+txt('모의 투표 11표 · '+(g===7?'소수':'다수')+' 의견을 예상해요.'),opts);
   const y=Math.random()<tier(.34,.54,.74)?answer:1-answer;
   a+=+(x===answer);b+=+(y===answer);
   await next(title(opts[0]+' '+(11-sum(crowd))+'표 · '+opts[1]+' '+sum(crowd)+'표')+txt('AI 선택 · '+opts[y]))
  }
 }
 finish([a,b])
}
