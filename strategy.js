// 한판각 오리지널 전략 컬렉션. 각 판의 문제는 동일하며, 선택 결과로 승점을 비교한다.
const Strategy=(()=>{
const titles=['격자 봉쇄전','타깃 서밋','트리플 픽','룬 전술','카드 리스크','섀도 라인','코드 스캔','스펙트럼 균형','큐브 라인','양면 덱','선로 복원','무게 중심'];
const rules=[
 '5×5 격자에서 장애물을 지나지 않는 가로 또는 세로 3칸을 선택해요. 칸의 점수 합계가 최대가 되도록 찾아보세요.',
 '여섯 장 중 세 장을 골라 목표 합계에 최대한 가까워지세요. 목표를 넘으면 오차가 두 배로 계산돼요.',
 '공개된 다섯 장 중 두 장을 선택하세요. 매 라운드 합, 차이, 곱 중 지정된 방식으로 목표값에 가장 가까운 조합이 승리합니다.',
 '룬을 한 번 움직여 가장 가치가 높은 적을 잡으세요. 직선 룬은 가로·세로, 대각 룬은 대각선, 도약 룬은 장기 말의 ㄴ자 이동을 사용해요. 다른 말은 통과할 수 없어요(도약 제외).',
 '다섯 카드 중 하나를 선택합니다. 위험 카드는 점수의 두 배를 얻거나 0점이 되고, 안전 카드는 표시된 점수가 보장돼요. 위험 카드의 성공 조건은 각 라운드 공개됩니다.',
 '잠깐 공개되는 격자를 기억하세요. 빈칸 하나에 돌을 놓아 가로·세로·대각선으로 네 돌을 이어 보세요.',
 '각 단서를 만족하는 3자리 코드를 찾아요. 후보 중 단서를 모두 충족한 코드는 하나뿐입니다.',
 '여섯 토큰에서 세 개를 골라 왼쪽 칸에 넣으세요. 나머지는 오른쪽이 됩니다. 양쪽 숫자 합이 가장 비슷한 선택이 이겨요.',
 '세 층의 3×3 큐브에서 빈칸을 선택해 같은 자리에 세로로 세 돌을 이으세요.',
 '카드마다 앞면과 뒷면이 있어요. 카드 한 장과 뒤집을 면을 선택해 공개된 목표 숫자에 최대한 가까워지세요.',
 '입구에서 출구까지 이어지는 선로의 빈칸을 보고, 이웃 두 방향을 연결하는 적절한 부품을 고르세요.',
 '고정된 왼쪽 추의 토크를 계산하고, 오른쪽에 추 하나를 지정된 거리에 놓아 수평에 가까워지세요. 토크는 무게×거리예요.'
];
const range=n=>Array.from({length:n},(_,i)=>i);
const total=a=>a.reduce((n,x)=>n+x,0);
const comb=(n,k,valid=a=>true)=>{let out=[];function walk(a,start){if(a.length===k){if(valid(a))out.push(a);return}for(let i=start;i<n;i++)walk([...a,i],i+1)}walk([],0);return out};
function make(k,rng,round){
 const n=(lo,hi)=>lo+rng(hi-lo+1);
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rng(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const opts=(values,score,meta={})=>({values,score,sets:values.map((_,i)=>[i]),size:values.length,cols:values.length,need:1,...meta});
 const combos=(values,need,score,meta={})=>({values,score,sets:comb(values.length,need),need,cols:values.length,...meta});
 if(k===0){
  let values=range(25).map(()=>rng(7)===0?'×':n(1,9));
  const lines=()=>comb(25,3,a=>a.every(i=>values[i]!=='×')&&((a[1]===a[0]+1&&a[2]===a[1]+1&&Math.floor(a[0]/5)===Math.floor(a[2]/5))||(a[1]===a[0]+5&&a[2]===a[1]+5)));
  if(!lines().length)values.splice(0,3,3,4,5);
  return {values,need:3,cols:5,sets:lines(),score:a=>total(a.map(i=>values[i])),prompt:'연속된 3칸의 최대 합',type:'grid'};
 }
 if(k===1){let values=range(6).map(()=>n(1,9)),goal=n(11,22);return combos(values,3,a=>{let d=total(a.map(i=>values[i]))-goal;return Math.max(0,30-Math.abs(d)*(d>0?2:1))},{cols:3,prompt:'목표 합계 '+goal,type:'cards'})}
 if(k===2){let values=range(5).map(()=>n(2,12)),op=['합','차이','곱'][(round-1)%3],goal=op==='합'?n(8,22):op==='차이'?n(2,9):n(12,75);return combos(values,2,a=>{let [x,y]=a.map(i=>values[i]),v=op==='합'?x+y:op==='차이'?Math.abs(x-y):x*y;return Math.max(0,80-Math.abs(v-goal))},{prompt:op+'의 목표 '+goal,type:'cards',cols:5})}
 if(k===3){
  let center=12,kind=['직선','대각','도약'][rng(3)],val=range(25).map(()=>''),legal=[];
  const can=j=>{let dx=Math.abs(j%5-2),dy=Math.abs(Math.floor(j/5)-2);return kind==='직선'?(dx===0||dy===0)&&dx+dy>0:kind==='대각'?dx===dy&&dx>0:dx*dy===2};
  val[center]='◆'; const places=shuffle(range(25).filter(i=>i!==center));
  for(let j of places.slice(0,11))val[j]=n(1,9);
  for(let j of range(25).filter(can)){
   if(!val[j])continue;
   let dx=j%5-2,dy=Math.floor(j/5)-2,steps=Math.max(Math.abs(dx),Math.abs(dy));
   if(kind!=='도약'&&range(steps-1).some(i=>val[center+(Math.sign(dx)+5*Math.sign(dy))*(i+1)]!==''))continue;
   legal.push([j])
  }
  if(!legal.length){let j=range(25).find(i=>can(i)&&Math.max(Math.abs(i%5-2),Math.abs(Math.floor(i/5)-2))===(kind==='도약'?2:1));val[j]=5;legal=[[j]]}
  return {values:val,need:1,cols:5,sets:legal,score:a=>Number(val[a[0]]),prompt:kind+' 룬 ◆ — 잡을 적 선택',type:'grid'};
 }
 if(k===4){
  let values=range(5).map(()=>n(2,9)),clue=n(3,6),dice=n(1,6),expected=values.map((v,i)=>i<3?v:v*2*(7-clue)/6);
  return opts(values.map((v,i)=>i<3?String(v)+' · 안전':String(v)+' · 위험'),a=>a[0]<3?values[a[0]]:dice>=clue?values[a[0]]*2:0,{expected:a=>expected[a[0]],prompt:'주사위 '+clue+' 이상이면 위험 카드 ×2',type:'cards',cols:3,reveal:'주사위 결과 '+dice})
 }
 if(k===5){
  let values=range(36).map(()=>rng(6)===0?'○':''),dir=[[0,1],[1,0],[1,1],[1,-1]][rng(4)],starts=range(36).filter(i=>{let y=Math.floor(i/6),x=i%6;return y+3*dir[0]<6&&x+3*dir[1]>=0&&x+3*dir[1]<6});
  let start=starts[rng(starts.length)],line=range(4).map(i=>start+i*(dir[0]*6+dir[1])),missing=line[rng(4)];
  line.forEach(i=>values[i]=i===missing?'':'●');
  let best=a=>{let j=a[0];if(values[j])return 0;const b=values.slice();b[j]='●';for(let [dy,dx] of [[0,1],[1,0],[1,1],[1,-1]]){let count=1;for(let s of [-1,1])for(let d=1;d<4;d++){let y=Math.floor(j/6)+s*d*dy,x=j%6+s*d*dx;if(y<0||y>5||x<0||x>5||b[y*6+x]!=='●')break;count++}if(count>=4)return 10}return 0};
  return {values,need:1,cols:6,sets:range(36).filter(i=>!values[i]).map(i=>[i]),score:best,prompt:'네 돌을 이을 빈칸 기억하기',type:'grid',hide:true};
 }
 if(k===6){
  let code=range(3).map(()=>n(1,9)),sum=total(code),diff=code[0]-code[2],mid=code[1],pool=[code.join('')];
  while(pool.length<6){let x=range(3).map(()=>n(1,9)).join('');if(!pool.includes(x))pool.push(x)}
  let values=shuffle(pool);return opts(values,a=>values[a[0]]===code.join('')?10:0,{cols:3,prompt:'합 '+sum+' · 첫째−셋째 '+diff+' · 가운데 '+mid,type:'cards'});
 }
 if(k===7){let values=range(6).map(()=>n(1,12)),sum=total(values);return combos(values,3,a=>24-Math.abs(2*total(a.map(i=>values[i]))-sum),{cols:3,prompt:'왼쪽에 넣을 세 토큰 선택 · 전체 '+sum,type:'spectrum'})}
 if(k===8){
  let target=rng(9),missing=rng(3)*9+target,values=range(27).map(()=>rng(8)===0?'○':'');
  for(let i of range(27).filter(i=>i%9===target))values[i]=i===missing?'':'●';
  let sets=range(27).filter(i=>!values[i]).map(i=>[i]);
  return {values,need:1,cols:3,sets,score:a=>{let j=a[0];return range(3).every(l=>l*9+j%9===j||values[l*9+j%9]==='●')?10:0},prompt:'같은 위치로 세 층 연결',type:'cube'};
 }
 if(k===9){
  let values=range(8).map(()=>n(1,18)),goal=n(5,15);
  return opts(values.map((v,i)=>(Math.floor(i/2)+1)+'번 '+(i%2?'뒤':'앞')+' · '+v),a=>20-Math.abs(values[a[0]]-goal),{cols:2,prompt:'목표 '+goal+' · 카드의 앞/뒤 선택',type:'cards'});
 }
 if(k===10){
  let joints=['━','┃','┗','┛','┏','┓'],answer=rng(6),pairs=[['좌','우'],['상','하'],['상','우'],['상','좌'],['하','우'],['하','좌']];
  const [a,b]=pairs[answer];
  return opts(joints,a=>a[0]===answer?10:0,{cols:3,prompt:'입구 '+a+' ↔ 출구 '+b+' 연결',type:'rail',rail:pairs[answer]});
 }
 let left=n(2,8),distance=n(2,5),goal=left*distance,weights=range(6).map(()=>n(1,8)),positions=range(6).map(()=>n(1,5));
 return opts(weights.map((w,i)=>w+'kg × '+positions[i]),a=>40-Math.abs(goal-weights[a[0]]*positions[a[0]]),{cols:3,prompt:'왼쪽 '+left+'kg × '+distance+'칸 — 오른쪽 추 선택',type:'balance'});
}
function rndFor(seed){return n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}}
const art=titles.map((_,k)=>{
 const c=document.createElement('canvas');c.width=600;c.height=320;const x=c.getContext('2d');
 const gradient=x.createLinearGradient(0,0,600,320);gradient.addColorStop(0,'#153d3e');gradient.addColorStop(1,'#101b31');x.fillStyle=gradient;x.fillRect(0,0,600,320);
 x.strokeStyle='#60ead533';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.arc(300,160,90+i*38,0,Math.PI*2);x.stroke()}
 const model=make(k,rndFor(9443+k*151),1);
 const grid=['grid','cube'].includes(model.type);let vals=model.values,cols=grid?model.cols:Math.min(4,vals.length),sz=grid?Math.min(46,220/Math.ceil(vals.length/cols)):76;
 if(model.type==='cube'){vals=vals.slice(0,9);sz=63}
 const rows=Math.ceil(vals.length/cols);
 x.font='bold '+(grid?24:30)+'px Arial';x.textAlign='center';x.textBaseline='middle';
 vals.forEach((v,i)=>{let px=300-cols*sz/2+(i%cols)*sz+3,py=160-rows*sz/2+Math.floor(i/cols)*sz+3;
 x.fillStyle=i%5===0?'#62e5c8':'#20323d';x.beginPath();x.roundRect(px,py,sz-6,sz-6,8);x.fill();x.strokeStyle='#84f3da55';x.stroke();x.fillStyle=i%5===0?'#12212c':'#e8fff9';let t=String(v).split(' · ').at(-1);if(t.length>5)t=t.slice(0,5);x.fillText(t,px+(sz-6)/2,py+(sz-6)/2,sz-12)
 });
 return c.toDataURL('image/png')
});
async function run(k,box){
 const serial=gen,live=!!room,totalRounds=5,seedValue=live?parseInt(room.slice(0,8),16):rnd(0xffffffff),rng=rndFor(seedValue);
 let wins=[0,0],history=[],turn=0,closed=false,selected=[],puzzle;
 box.classList.add('strategy');box.innerHTML='<div class="strat-zone"></div><details><summary>게임 방법</summary><p>'+rules[k]+'</p></details>';
 const zone=box.querySelector('.strat-zone');
 function nextRound(){
  if(serial!==gen||closed)return;
  turn++;selected=[];puzzle=make(k,rng,turn);render();
  if(puzzle.hide){
   zone.querySelectorAll('.strat-cell').forEach(b=>b.disabled=true);
   zone.querySelector('.strat-prompt').textContent='돌의 위치를 기억하세요! (3초)';
   setTimeout(()=>{if(serial===gen&&!closed&&turn===history.length+1){zone.querySelectorAll('.strat-cell').forEach(b=>{b.textContent='?';b.disabled=false});zone.querySelector('.strat-prompt').textContent=puzzle.prompt}},3000)
  }
 }
 const top=()=>'<div class="strat-score"><span>나 <b>'+wins[0]+'</b></span><small>ROUND '+turn+' / '+totalRounds+'</small><span>'+(live?'친구':'AI')+' <b>'+wins[1]+'</b></span></div>';
 const log=()=>history.length?'<div class="strat-log">'+history.map((v,j)=>'<span>'+ (j+1)+'R · '+v+'</span>').join('')+'</div>':'';
 function render(){
  const p=puzzle;
  const cells=p.values.map((v,i)=>'<button class="strat-cell" data-cell="'+i+'" '+(p.hide?'aria-label="'+(i+1)+'번 칸"':'')+'>'+esc(v)+'</button>');
  const grid=arr=>'<div class="strat-grid '+p.type+'" style="--cols:'+p.cols+'">'+arr.join('')+'</div>';
  let field=p.type==='cube'?'<div class="strat-layers">'+[0,1,2].map(l=>'<div><small>'+(l+1)+'층</small>'+grid(cells.slice(9*l,9*l+9))+'</div>').join('')+'</div>':grid(cells);
  if(p.type==='balance')field='<div class="strat-beam">◀━━━━━▲━━━━━▶</div>'+field;
  if(p.type==='rail')field='<div class="strat-rail"><span>'+p.rail[0]+'</span><b>?</b><span>'+p.rail[1]+'</span></div>'+field;
  zone.innerHTML=top()+'<h2 class="strat-prompt">'+p.prompt+'</h2>'+field+'<p class="strat-status" aria-live="polite">선택 '+selected.length+' / '+p.need+'</p><button class="strat-lock" disabled>선택 확정</button>'+log();
  zone.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{if(closed||b.disabled)return;const i=+b.dataset.cell;
   if(selected.includes(i))selected=selected.filter(v=>v!==i);else if(p.need===1)selected=[i];else if(selected.length<p.need)selected.push(i);else return;
   impact('pick',0,selected.length);zone.querySelectorAll('[data-cell]').forEach(e=>{e.classList.toggle('selected',selected.includes(+e.dataset.cell));e.setAttribute('aria-pressed',selected.includes(+e.dataset.cell))});
   const valid=p.sets.some(a=>a.length===selected.length&&a.every(j=>selected.includes(j)));
   zone.querySelector('.strat-status').textContent=selected.length===p.need&&!valid?'규칙에 맞는 칸을 다시 선택하세요.':'선택 '+selected.length+' / '+p.need;
   zone.querySelector('.strat-lock').disabled=!valid;
  });
  zone.querySelector('.strat-lock').onclick=settle
 }
 function ai(p){const pool=p.sets.slice().sort((a,b)=>(p.expected||p.score)(b)-(p.expected||p.score)(a));let cap=difficulty===2?Math.max(1,Math.ceil(pool.length*.06)):difficulty===1?Math.max(1,Math.ceil(pool.length*.3)):pool.length;return pool[rnd(cap)]}
 async function settle(){
  const p=puzzle,a=selected.slice(),current=turn;if(!p.sets.some(v=>v.length===a.length&&v.every(i=>a.includes(i)))||closed)return;
  closed=true;zone.querySelectorAll('button').forEach(b=>b.disabled=true);impact('lock');
  let b;
  if(live){zone.querySelector('.strat-status').textContent='친구 선택을 기다리는 중…';let key='strat'+k+'_'+current+'_',rows=await api(room,key+me,a);
   while(serial===gen&&!rows.some(row=>row[0]===key+(1-me))){await wait(750);rows=await api(room)}
   if(serial!==gen)return;
   b=rows.find(row=>row[0]===key+(1-me))?.[1];
   if(!Array.isArray(b)||!p.sets.some(v=>v.length===b.length&&v.every(i=>b.includes(i)))){zone.querySelector('.strat-status').textContent='상대 선택 오류 · 경기 종료';complete(box,'경기 오류',true);return}
  }else{await wait(500);b=ai(p)}
  if(serial!==gen)return;
  let x=p.score(a),y=p.score(b),d=Math.sign(x-y);if(d)wins[d>0?0:1]++;
  zone.querySelectorAll('[data-cell]').forEach(el=>{let i=+el.dataset.cell;el.textContent=p.values[i];if(b.includes(i))el.classList.add('opponent')});
  history.push((d===0?'무승부':d>0?'승리':'패배')+' · '+x+' : '+y);
  zone.querySelector('.strat-score').outerHTML=top();zone.querySelector('.strat-status').textContent=(p.reveal?p.reveal+' · ':'')+'나 '+x+'점 / '+(live?'친구':'AI')+' '+y+'점';
  const lock=zone.querySelector('.strat-lock');
  if(current===totalRounds){let msg=wins[0]===wins[1]?'무승부':wins[0]>wins[1]?'승리!':(live?'친구 승리':'AI 승리');if(wins[0]>wins[1])recordVictory();lock.remove();zone.insertAdjacentHTML('beforeend','<h2 class="strat-finish">'+msg+' · '+wins[0]+' : '+wins[1]+'</h2>');complete(box,msg+' · '+wins[0]+' : '+wins[1],true)}
  else{lock.textContent='다음 라운드';lock.onclick=()=>{closed=false;nextRound()};setTimeout(()=>{if(serial===gen)lock.disabled=false},1200)}
 }
 nextRound()
}
return {titles,rules,art,run,make,rndFor}
})();
