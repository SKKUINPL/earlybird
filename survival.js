const Survival=(()=>{
const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((x,y)=>x+y,0),last=a=>a.at(-1),map=(a,f)=>a.map(f).join(''),row=h=>'<div class="svr">'+h+'</div>',btn=(i,s,c='',style='')=>'<button class="'+c+'" data-sv="'+i+'" style="'+style+'">'+s+'</button>',badge=(n,c='')=>'<b class="svcard '+c+'">'+n+'</b>';
const data=[
['그라데이션','Gradation','7개를 오름차순으로 배치하세요. 합은 30 이하, 같은 숫자는 두 번까지. 색만 보고 더 큰 수로 이기세요.','Sort seven cubes, total ≤30, at most two of each. Only the shade shows before the reveal. High wins.'],
['무거운 13','Heavy 13','7명이 카드와 칩을 냅니다. 무지개 먼저, 그다음 큰 수부터 놓아요. 13 이상이면 기존 돌 개수만큼 벌점! 14라운드 최저 벌점이 이겨요. 친구전은 두 명과 AI 다섯 명이에요.','Seven seats. Rainbows go first, then heavy rocks. Reach 13 and take one penalty per old rock. Lowest after 14 rounds wins. Friend mode adds five bots.'],
['초이스 홀덤','Choice Hold’em','1~5가 네 장씩. 첫 베팅 후 선이 한 장만 앞면으로 보여 주면 후가 고릅니다. 두 번째 베팅 후 포카드, 풀하우스, 스트레이트, 트리플, 투페어, 원페어 순으로 겨뤄요.','Four copies of 1–5. Bet, offer one card face up and one down, then pick and bet again. Quads beat full house, straight, trips, two pair and pair.'],
['러시아장기','Russian Chess','말을 놓거나 맨 위 내 말을 옮겨 한 줄을 만드세요. 더 작은 말만 덮을 수 있어요. 동시에 완성되면 상대가 이겨요.','Place or move a visible piece over a smaller one or into a gap. Make three in a row. Simultaneous lines favor your opponent.'],
['인디언 포커','Indian Poker','내 카드는 숨겨져요. 1~10 두 장씩, 선은 1칩 이상 올려야 해요. 10을 들고 폴드하면 10칩을 더 잃어요.','See only the rival card. Two copies of 1–10. Open with at least one chip. Folding a 10 costs ten extra.'],
['블라인드 오목','Blind Gomoku','돌을 놓으면 10가지 색 중 하나가 무작위로 정해져요. 내 돌의 위치를 기억하고 다섯 개 이상 이으세요. 대국이 끝나면 선공은 흑돌, 후공은 백돌로 드러나요.','Each stone gets one of ten random colors. Remember your moves and connect five or more. Only at the end does the first side turn black and the second white.'],
['3층 오목','Three-Level Gomoku','처음 1·2·2·1개는 중앙과 내 돌 옆을 피해요. 이후 빈칸에 놓거나 이웃한 같거나 낮은 더미로 이동해요. 정확히 오목, 3층 다섯 곳 또는 연결된 3층 세 곳으로 승리. 한 판으로 승부가 결정돼요.','Open 1–2–2–1 away from center and your neighbors. Place or move to adjacent equal or lower stacks. Exact five, five towers or three connected towers. One game decides the match.'],
['양면포커','Double Poker','앞뒤 홀짝이 달라요. 양면은 두 배를 걸고 두 숫자 모두 상대보다 커야 이겨요. 양면 승리 시 추가 10칩을 받아요.','Opposite parity on each face. Both costs double and must win on both sides for ten bonus chips.'],
['모노레일','Monorail','한 줄로 붙은 철로 1~3장을 기존 타일 옆에 놓아 모든 철로가 한 고리가 되면 승리! 불가능 선언을 받으면 남은 타일로 완성해야 해요.','Place 1–3 consecutive tiles in one line touching the board. Close a single loop through all tiles. Answer a challenge by proving a solution.'],
['금은동','Gold Silver Bronze','금 3g, 은 2g, 동 1g. 선은 3~12g, 후는 ±2g. 무게만 공개한 뒤 베팅하고 금, 은, 동 개수 순으로 비교해요. 최종 칩이 많으면 승리!','Gold 3g, silver 2g, bronze 1g. Open at 3–12g, follow within 2g. Bet on visible weights. Compare gold, then silver, then bronze counts. Most chips wins.']
,['스나이퍼 홀덤','Sniper Hold’em','공유 카드 4장과 내 카드 2장으로 겨뤄요. 두 차례 베팅 뒤 숫자와 족보를 맞히면 해당 패 모두가 최하위로 내려갑니다. 전원이 맞으면 팟을 나눠요.','Two betting rounds, four shared cards and two private cards. Name a rank and number to knock out every matching hand. Split the pot if all are hit.']
];
function cover(k){
let body='',mint='#68f5d5',gold='#ffcd71',blue='#91a7ff',ink='#14213b';
function dot(x,y,r,c,t=''){body+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#ffffff66" stroke-width="2"/>';if(t)label(x,y,t,ink,r)}
function label(x,y,t,c,size){body+='<text x="'+x+'" y="'+(y+size*.34)+'" text-anchor="middle" font-family="Arial" font-weight="900" fill="'+c+'" font-size="'+size+'">'+t+'</text>'}
function rect(x,y,w,h,c){body+='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="8" fill="'+c+'" stroke="#ffffff55" stroke-width="2"/>'}
if(k===0){['#21232c','#555965','#aaacb5','#fff','#aaacb5','#555965','#21232c'].forEach((c,i)=>{let x=48+i*44;rect(x,85,38,57,c);body+='<ellipse cx="'+x+'" cy="61" rx="16" ry="5" fill="#151720"/>';rect(x,90,24,24,'#28b77b');label(x,90,[0,1,2,3,7,8,9][i],'white',17)})}
else if(k===10){[9,6,5,7].forEach((v,i)=>{rect(114+i*44,66,40,54,mint);label(114+i*44,66,v,ink,27)});label(180,123,"⌖","#ff695e",82)}else if(k===0)seq(7).forEach(i=>{rect(69+i*37,86,32,61,['#111524','#62687a','#adb2c5','#fff'][3-Math.abs(i-3)]);label(69+i*37,88,'0123789'[i],Math.abs(i-3)>1?mint:ink,22)})
else if(k===1)seq(3).forEach(i=>{rect(113+i*67,83,58,98,['#b24153','#197568','#445aa3'][i]);label(113+i*67,55,[11,12,9][i],'white',24);[6,5,1].slice(0,i===1?3:2).forEach((v,j)=>dot(113+i*67,118-j*20,10,gold,i===2?v-1:v))})
else if([2,4,7].includes(k)) (k===2?['2','5','?']:k===4?['?','8']:['9','?']).forEach((v,i,a)=>{body+='<g transform="translate('+(180+(i-(a.length-1)/2)*72)+' 85) rotate('+((i-(a.length-1)/2)*14)+')">';rect(0,0,75,101,v==='?'?'#41447c':i?mint:'#fff6da');label(0,0,v,v==='?'?mint:ink,50);body+='</g>'})
else if(k===9){body+='<path d="M66 56L281 79M180 68V135M135 135H225M94 59L72 105H116ZM262 77L240 122H284Z" fill="none" stroke="'+gold+'" stroke-width="5"/>';dot(94,90,14,gold);dot(252,109,10,'silver');dot(273,109,10,'peru')}
else if(k===8){body+='<rect x="93" y="35" width="174" height="102" rx="25" fill="none" stroke="'+mint+'" stroke-width="18" stroke-dasharray="22 3"/>';label(180,85,'↻',gold,50)}
else {const n=k===3?3:5;seq(n*n).forEach(i=>{let x=180+(i%n-(n-1)/2)*(k===3?43:28),y=84+(Math.floor(i/n)-(n-1)/2)*(k===3?43:26);if(k===6)x+=(y-84)*.45;rect(x,y,k===3?40:25,k===3?40:23,ink);if(i%(n+1)===0||[2,7,11,13,17].includes(i))dot(x,y,k===3?11+i%7:11,i%(n+1)===0?mint:i%2?blue:gold,k===5?'?':k===6?'3':'')})}
return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 170">'+body+'</svg>')
}
data.forEach(([name,en,desc],k)=>{Arena.titles[19+k]=name;Arena.rules[19+k]=desc;Arena.art[19+k]=cover(k)})
Arena.rules[5]='짝수는 흑, 홀수는 백. 0~8을 한 번씩 내세요. 큰 수가 이기고 다음 선이 됩니다. 상대 숫자는 마지막에 공개돼요.'
const t=(ko,en)=>lang==='en'?en:ko;
async function run(id){
 const self=room?me:0,opp=1-self,serial=gen,lv=room?1:difficulty;
 seed=room?parseInt(room.slice(-8),16):rnd(1e9);
 let step=0,log=[],head='',body='';
 const who=p=>p===self?playerLabel():room?nicks[p]:botLabel()+ (p>1?' · '+String.fromCharCode(64+p):''),vs=a=>who(self)+' '+a[self]+'　·　'+who(opp)+' '+a[opp];
 // Original numeric playing cards. Suits are decorative and never affect a result.
 function cardFace(v,kind='ind',shade=0){
 const hidden=v===null,black=kind==='bw'&&shade===0,suit=kind==='bw'?(black?'♠':'♣'):(v%2?'♥':'♠');
 const type=kind==='bw'?(black?'onyx':'ivory'):(hidden?'ruby':'paper'+(suit==='♥'?' red':''));
 const desc=hidden?(kind==='bw'?(black?t('흑색 카드','Black card'):t('백색 카드','White card')):t('비공개 카드','Hidden card')):String(v);
 if(hidden)return '<span class="playcard '+type+' covered" aria-label="'+desc+'"><span class="backline"><b>'+(kind==='bw'?(black?'♠':'♣'):'◆')+'</b></span></span>';
 const corner='<span class="corner"><b>'+v+'</b><i>'+suit+'</i></span>';
 const layouts=[[],[4],[1,7],[1,4,7],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8],[0,2,3,5,6,8,10],[0,2,3,5,6,8,10,11],[0,2,6,8,9,12,13,14,4],[0,2,6,8,9,12,13,14,10,11]];
 const spots=[[20,14],[50,14],[80,14],[20,50],[50,50],[80,50],[20,86],[50,86],[80,86],[20,38],[50,32],[50,68],[80,38],[20,62],[80,62]];
 const pips=v===0?'<span class="zeroSeal">0</span>':kind==='bw'?'<span class="monoRank">'+v+'<i>'+suit+'</i></span>':'<span class="pipfield">'+map(layouts[v]||[],i=>'<i style="left:'+spots[i][0]+'%;top:'+spots[i][1]+'%">'+suit+'</i>')+'</span>';
 return '<span class="playcard '+type+(v===0?' zero':'')+'" aria-label="'+desc+'">'+corner+pips+corner.replace('class="corner"','class="corner lower"')+'</span>'
 }
 const chipStack=(n,style='gold')=>'<span class="chipStack '+style+'" aria-hidden="true">'+map(seq(Math.min(5,Math.max(1,Math.ceil(n/5)))),i=>'<i></i>')+'</span>';
 let pokerAside;
 function draw(msg='',actions=''){
 if(id===87&&pokerAside){
 show('<div class="sv duo poker"><section>'+body+'<div class="actionTray"><h3>'+msg+'</h3>'+actions+'</div></section>'+pokerAside()+'</div>');return
 }
 show('<section class="sv game'+id+'"><strong>'+head+'</strong>'+body+'<h3>'+msg+' <small id="svtime"></small></h3>'+actions+'<div class="svlog">'+map(log.slice(-14).reverse(),s=>'<div>'+s+'</div>')+'</div></section>')
 }
 function wager(max,call=0,unit=1){
 if(!max)return '';
 if(max<=5)return map(seq(max),i=>btn(i+1,'↑ '+(call+i+1)*unit));
 return '<div class="svbet"><input aria-label="'+t('올릴 칩','Raise by')+'" type="range" min="1" max="'+max+'" step="1" value="1" data-unit="'+unit+'" data-call="'+call+'">'+btn(1,t('베팅 ','Bet ')+(call+1)*unit,'primary svraise')+btn(max,t('올인 ','All in ')+(call+max)*unit)+'</div>'
 }
 async function input(msg,actions,ms=0,def=-1){
 draw(msg,actions);
 return new Promise(resolve=>{
 let done=false,timer,until=Date.now()+ms;
 function submit(v){if(done||gen!==serial)return;done=true;clearInterval(timer);resolve(v)}
 panel().querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>submit(+b.dataset.sv));
 const slider=panel().querySelector?.('.svbet input');
 if(slider)slider.oninput=()=>{const button=panel().querySelector('.svraise');button.dataset.sv=slider.value;button.textContent=t('베팅 ','Bet ')+(+slider.dataset.call+Number(slider.value))*Number(slider.dataset.unit)};
 if(ms){const tick=()=>{if(gen!==serial)return clearInterval(timer);let left=Math.ceil((until-Date.now())/1000);if(left<=0)submit(def);else if($('#svtime'))timeFill($('#svtime'),(until-Date.now())/(id===77?300000:id===80?10000:ms))};timer=setInterval(tick,200);tick()}
 })
 }
 async function turn(p,local,ai){
 let key='sv'+id+'_'+step++;
 if(p===self){let v=await local();if(room){draw('…');await api(room,key,v)}return v}
 draw(who(p)+t(' 선택 중…',' is thinking…'));
 if(!room||p>1){await wait(330);return ai()}
 while(gen===serial){let r=(await waitForMove(key)).find(a=>a[0]===key);if(r)return r[1];await wait(650)}
 return new Promise(()=>{})
 }
 async function both(local,ai){
 if(!room)return [await local(),ai()];
 let v=await local(),key='sv'+id+'_'+step+++'_';draw(t('상대 선택 대기 중','Waiting for opponent'));await api(room,key+self,v);
 while(gen===serial){let r=(await waitForMove(key+opp)).find(a=>a[0]===key+opp);if(r)return self?[r[1],v]:[v,r[1]];await wait(650)}
 return new Promise(()=>{})
 }
 async function review(msg){impact('lock');while(await input(msg,row(btn(9999,t('계속','Continue'),'primary')))!==9999){}}
 async function done(w,detail=''){if(gen!==serial)return;if(w===self)recordVictory();end(w<0?t('무승부','Draw'):w===self?t('승리했어요!','You win!'):t('패배했어요','You lost'),detail)}
 const result=a=>a[0]===a[1]?-1:+(a[1]>a[0]),rand=a=>a[random(a.length)];

if(id===77||id===63){
 const grad=id===77,N=grad?7:9,shade=i=>grad?3-Math.abs(i-3):i%2*3,col=i=>'sv'+shade(i);
 let first=random(2),sets=[];
 const cube=v=>'<b class="jade">'+v+'</b>',cup=(v,c)=>grad?'<span class="vessel tone'+c+'">'+(v==null?'':cube(v))+'<i class="cupBand"></i></span>':badge(v,c);
 const rack=s=>'<div class="rack">'+s+'</div>',off=s=>'<button disabled>'+s+'</button>';
 function build(a,s){if(a.length===7){if(s===30)sets.push(a);return}for(let v=last(a)||0;v<=9&&v+s<=30;v++)if(a.at(-2)!==v)build([...a,v],s+v)}
 if(grad)build([],0);
 async function setup(){
 let a=[],until=Date.now()+300000;
 for(;;){
 const total=sum(a),ready=a.length===7;
 body='<div class="gradLabel"><b>'+t('배치할 컵','Arrange cups')+'</b><span>'+a.length+' / 7</span></div>'+rack(map(seq(7),i=>i<a.length?btn(30+i,cup(a[i],col(i)),'holder'):cup(null,col(i))))+
 '<div class="meter">'+t('합계 ','Total ')+total+' / 30 <span>'+a.length+' / 7</span></div><div class="charge"><div style="width:'+total/30*100+'%"></div></div>';
 const possible=n=>{const next=[...a,n];for(let v=0;next.length<7;v++)if(next.filter(x=>x===v).length<2){next.push(v);v--}return sum(next)<=30};
 const bank='<div class="gradLabel"><b>'+t('숫자 큐브','Number cubes')+'</b><span>'+t('각 숫자 2개','Two per number')+'</span></div><div class="bank">'+map(seq(20),i=>{let n=i%10;return ready||!possible(n)||a.filter(x=>x===n).length>Math.floor(i/10)?off(cube(n)):btn(n,cube(n))})+'</div>';
 let x=await input(t('숫자를 누르면 자동 정렬돼요 · 컵을 눌러 빼기','Tap to sort · tap a cup to remove'),bank+row(btn(14,t('비우기','Clear'))+btn(15,t('무작위','Shuffle'))+(ready?btn(16,t('배치 확정','Confirm'),'primary'):off(t('배치 확정','Confirm')))),Math.max(1,until-Date.now()));
 if(x<0)return pick(sets);if(x===16&&ready)return a;
 if(x===15)a=pick(sets).slice();else if(x===14)a=[];else if(x>=30)a.splice(x-30,1);else a.push(x);
 a.sort((x,y)=>x-y);impact('glass')
 }}





 for(let match=1;match<=5;match++){
 head=grad?'<span class="gradRound">'+t('배치 단계','Setup')+'</span> <span class="gradSet">'+t('세트 ','Set ')+match+'</span>':'SET '+match;log=[];
 let hands=grad?await both(setup,()=>rand(lv===2?sets.filter(a=>a[4]>=7):sets)):[seq(N),seq(N)],left=[seq(N),seq(N)],points=[0,0],hist=[];
 for(let r=1;r<=N;r++){
 const play=[],start=first;

 const gradScore=()=>'<span class="gradScore"><span class="gradScoreSide"><small>'+who(self)+'</small><b>'+points[self]+'</b></span><span class="gradRound">ROUND '+r+' / '+N+'</span><span class="gradScoreSide"><small>'+who(opp)+'</small><b>'+points[opp]+'</b></span></span>';
 head=grad?gradScore():'R'+r+' / '+N+'　'+vs(points);
 function stage(sel,reveal=false){
 // Opponent inventory exposes only aggregate shade counts, never actual cup positions.
 const usedCounts=[0,0,0,0];hist.forEach(h=>usedCounts[h.shades[opp]]++);
 const initialCounts=[2,2,2,1],shadeNames=[t('검은색','Black'),t('진한 회색','Dark gray'),t('연한 회색','Light gray'),t('흰색','White')];
 const counts=(spent)=>map(seq(4),c=>{const n=spent?usedCounts[c]:initialCounts[c]-usedCounts[c];return '<div class="gradCountRow'+(n===0?' gradCountEmpty':'')+'"><span class="gradCountCup" aria-hidden="true">'+cup(null,'sv'+c)+'</span><span class="gradCountName">'+shadeNames[c]+'</span><strong class="gradQuantity" aria-label="'+n+'">× '+n+'</strong></div>'});
 const inventory='<div class="vault gradVault"><div class="gradLabel"><b>'+who(opp)+t(' · 컵 현황',' · cup inventory')+'</b><span>7 '+t('개','cups')+'</span></div><div class="gradCountGrid"><section class="gradCountPanel gradCountRemaining"><div class="gradCountHeader"><b>'+t('남은 컵','Remaining')+'</b><span>'+left[opp].length+' / 7</span></div>'+counts(false)+'</section><section class="gradCountPanel gradCountUsed"><div class="gradCountHeader"><b>'+t('사용한 컵','Used')+'</b><span>'+hist.length+' / 7</span></div>'+counts(true)+'</section></div></div>';
 const duel=[self,opp].map(q=>{let i=q===self?sel:play[q];let outcome=reveal?(hands[self][sel]===hands[opp][play[opp]]?t('무승부','Tie'):hands[q][i]>hands[1-q][play[1-q]]?t('득점 +1','Point +1'):t('패배','Loss')):i==null?t('선택 대기','Waiting'):q===self?t('선택한 컵','Selected'):t('색만 공개','Shade only');
 return '<div class="gradSeat '+(q===self?'gradSeatOwn':'gradSeatOpponent')+'"><span class="gradSeatName">'+who(q)+(q===start?' <small>'+t('선공','Lead')+'</small>':'')+'</span>'+(i==null?'<span class="mystery">?</span>':cup(q===self||reveal?hands[q][i]:null,col(i)))+'<span class="gradSeatStatus">'+outcome+'</span></div>'});
 return inventory+'<div class="showdown '+(reveal?'gradRevealed':'')+'">'+duel.join('<strong class="gradVersus">VS</strong>')+'</div>' 
 }
 const hand=(sel,active)=>'<div class="gradInventory"><div class="gradLabel"><b>'+who(self)+t(' · 내 컵',' · cups')+'</b><span>'+left[self].length+' / 7</span></div>'+rack(map(seq(7),i=>{let view=cup(hands[self][i],col(i));return !left[self].includes(i)?'<span class="spent">'+view+'</span>':active?btn(i,view,'holder'+(sel===i?' raised':'')).replace('<button','<button aria-label="'+t('컵 ','Cup ')+(i+1)+' · '+hands[self][i]+'"'):view}))+'</div>';
 function bwStage(sel,settled=false,winner=-1,ending=false){
 const enemy=left[opp].map(shade).sort();
 const mini=map(enemy,c=>cardFace(null,'bw',c));
 const central=map([self,opp],q=>{
 const i=q===self?sel:play[q],known=q===self||ending;
 return '<div class="cardSeat"><div class="seatLabel">'+who(q)+(q===start?' <small>'+t('선공','Lead')+'</small>':'')+'</div>'+
 (i==null?'<div class="cardSlot">?</div>':cardFace(known?hands[q][i]:null,'bw',shade(i)))+
 '<span class="seatStatus">'+(settled?(winner<0?t('무승부','Tie'):winner===q?t('승리 +1','Win +1'):t('패배','Loss')):i==null?t('선택 대기','Waiting'):q===opp?t('색만 공개','Shade only'):t('내 카드','My card'))+'</span></div>'
 });
 return '<div class="bwReserve"><span>'+who(self)+' · '+left[self].length+'</span><span>'+who(opp)+' · '+t('남은 카드 ','Cards left ')+enemy.length+'</span><div class="miniCards">'+mini+'</div></div>'+
 '<div class="duelFelt '+(settled?'revealHand':'')+'">'+central.replace('</div><div class="cardSeat">','</div><div class="duelVs">VS</div><div class="cardSeat">')+'</div>'
 }
 function bwHand(sel,active){
 return '<div class="bwHand"><div class="handLabel">'+t('내 카드','My cards')+' <span>'+left[self].length+' / 9</span></div><div class="cardFan">'+map(seq(9),i=>{
 const used=!left[self].includes(i),card=cardFace(hands[self][i],'bw',shade(i));
 return used?'<span class="usedCard">'+card+'</span>':active?btn(i,card,'cardPick'+(sel===i?' selected':'')).replace('<button','<button aria-label="'+i+'"'):card
 })+'</div></div>'
 }
 async function bwChoose(p){
 let sel=null;
 for(;;){
 body=bwStage(sel);
 let x=await input(p===start?t('선공 · 낼 카드를 고르세요','Lead · choose a card'):t('후공 · 상대 카드 색을 보고 고르세요','Respond to the rival shade'),bwHand(sel,true)+row(sel==null?off(t('카드 제출','Submit card')):btn(99,sel+t(' 카드 제출',' · Submit'),'primary')));
 if(x===99&&sel!=null){body=bwStage(sel)+bwHand(sel,false);impact('tap');return sel}
 sel=x;impact('pick')
 }}
 for(let p of [start,1-start]){
 async function chooseCup(){
 let sel=null;
 for(;;){
 body=stage(sel);
 let x=await input(p===start?t('선공 · 컵을 선택하세요','Lead · choose a cup'):t('후공 · 상대 컵 색을 보고 고르세요','Respond to the shade'),hand(sel,true)+row(sel==null?off(t('컵 제출','Submit')):btn(99,hands[self][sel]+t(' 제출',' · Submit'),'primary')));
 if(x===99&&sel!=null){body=stage(sel)+hand(sel,false);return sel}
 sel=x;impact('glass')
 }}
 if(grad)body=stage(play[self])+hand(play[self],false);else body=bwStage(play[self])+bwHand(play[self],false);
 play[p]=await turn(p,()=>grad?chooseCup():bwChoose(p),()=>{
 if(!lv||p===start||lv===1&&random(3)===0)return rand(left[p]);
 let c=shade(play[0]),pool=grad?sets.filter(a=>hist.every(h=>a.some((v,j)=>shade(j)===h.c&&v===h.n))).flatMap(a=>a.filter((v,j)=>shade(j)===c&&!hist.some(h=>h.c===c&&h.n===v))):seq(9).filter(i=>shade(i)===c&&!hist.some(h=>!h.d&&h.b===i));
 let value=i=>sum(pool.map(v=>Math.sign(hands[p][i]-v)))/Math.max(pool.length,1)-hands[p][i]*.115;
 return left[p].slice().sort((a,b)=>value(b)-value(a))[0]})
 }
 let val=play.map((i,p)=>hands[p][i]),w=result(val);if(w>=0){first=w;points[w]++}if(grad)impact('glass');
 hist.push({shades:play.map(shade),c:shade(play[0]),n:val[0],b:val[1],d:val[0]-val[1],val});
 left.forEach((a,p)=>a.splice(a.indexOf(play[p]),1));
 let ending=Math.abs(points[0]-points[1])>N-r||r===N;
 log.push('R'+r+'　'+val[self]+' '+(w<0?'=':w===self?'>':'<')+' '+(grad?val[opp]:shade(play[opp])?'○':'●'));
 if(ending&&!grad)log=hist.map((h,i)=>'R'+(i+1)+'　'+vs(h.val));
 head=grad?gradScore():vs(points);body=grad?stage(play[self],true)+hand(null,false):bwStage(play[self],true,w,ending)+bwHand(null,false);
 await review(w<0?t('비겼어요','Tie'):who(w)+t(' 득점',' scores'));
 if(ending)break
 }
 if(!grad||result(points)>=0||match===5)return done(result(points),vs(points))
 }}
if(id===78){
 let lanes=[[],[],[]],lead=random(7),pts=seq(7).fill(0),recent=pts.slice(),cards,chips,stamp=0;
 const colors=['🔴','🟢','🔵','🌈'],rank=()=>seq(7).sort((a,b)=>pts[a]-pts[b]||recent[a]-recent[b]),risk=(c,v)=>sum(lanes[c])+v>=13?100+lanes[c].length*10:sum(lanes[c]);
 for(let r=1;r<=14;r++){
 if(r%7===1){cards=seq(7).map(()=>seq(7));chips=seq(7).map(()=>[0,0,1,1,2,2,3])}
 function paint(){head='R'+r+' / 14　★ '+who(lead);body=row(map(lanes,(a,i)=>'<div class="svlane">'+colors[i]+' <b>'+sum(a)+'/13</b><p>'+a.join(' · ')+'</p></div>'))+row(map(rank(),p=>'<small>'+who(p)+' −'+pts[p]+'</small>'))}
 paint();
 function cpu(p){let options=cards[p].flatMap(v=>chips[p].map(c=>[v,c]));if(!lv||lv===1&&random(2))return rand(options);
 return options.map(a=>[a,(a[1]===3?8:risk(a[1],a[0]))-a[0]+random(lv===2?7:9)]).sort((a,b)=>a[1]-b[1])[0][0]}
 let plays=await both(async()=>{let v=await input(t('바위 무게','Rock weight'),row(map(cards[self],i=>btn(i,i))));return [v,await input('+'+v+t(' · 칩 선택',' · Pick a chip'),row(map(chips[self],i=>btn(i,colors[i]))))]},()=>cpu(1));
 for(let i=2;i<7;i++)plays.push(cpu(i));
 plays.forEach(([v,c],p)=>{cards[p].splice(cards[p].indexOf(v),1);chips[p].splice(chips[p].indexOf(c),1)});
 let q=seq(7).sort((a,b)=>(plays[b][1]===3)-(plays[a][1]===3)||plays[b][0]-plays[a][0]||(a-lead+7)%7-(b-lead+7)%7),passes=[];
 log=[];while(q.length||passes.length){
 let pass=!!q.length,p=pass?q.shift():passes.pop(),[v,c]=plays[p],opts=c===3?[0,1,2]:[c];paint();body+=row(map([p,...q,...passes.slice().reverse()],i=>'<small>'+who(i)+colors[plays[i][1]]+plays[i][0]+'</small>'));
 let lane=await turn(p,()=>input(t('배치','Place')+' +'+v,row(map(opts,i=>btn(i,colors[i]+' '+(sum(lanes[i])+v)))+(pass?btn(3,t('패스','Pass')):''))),()=>{let i=lv?opts.sort((a,b)=>risk(a,v)-risk(b,v))[0]:rand(opts);return pass&&lv&&risk(i,v)>=100?3:i});
 if(lane===3){passes.push(p);log.push(who(p)+' ↷');continue}
 let a=lanes[lane],pen=sum(a)+v>=13?a.length:0;
 if(pen){a.length=0;pts[p]+=pen;recent[p]=++stamp;lead=p}
 a.push(v);log.push(who(p)+' '+colors[lane]+' +'+v+(pen?'　−'+pen+'P':''))
 }
 paint();await review('R'+r+' · '+t('벌점','Penalties')+' '+pts[self])
 }return done(rank()[0],rank().map((p,i)=>(i+1)+'. '+who(p)+' −'+pts[p]).join(' · '))
}

if([80,82,83].includes(id)){
 const cup=id===80,blind=id===82,hex=id===83,size=cup?3:15,colors=['#ff6279','#ff9a42','#ffde52','#63e698','#53baff','#ab86ff','#ff85ca','#19e4e1','#aecf31','#4954e9'];
 let coords=[];for(let y=hex?-5:0;y<(hex?6:size);y++)for(let x=hex?-5:0;x<(hex?6:size);x++)if(!hex||Math.abs(x+y)<=5)coords.push([x,y]);
 const ix=new Map(coords.map(([x,y],i)=>[x+100*y,i])),ids=seq(coords.length),neighbor=(i,d)=>ix.get(coords[i][0]+100*coords[i][1]+d),dirs=hex?[1,100,99]:[1,100,99,101],near=ids.map(i=>[1,-1,100,-100,99,-99].map(d=>neighbor(i,d)).filter(x=>x!=null));
 let chooser=random(2),timed=1;const black=0;

 if(cup&&!room)timed=await input(t('한 수 제한 시간','Turn clock'),row(btn(1,'10s')+btn(0,'OFF')));
 body="";let start=blind?black:hex?await turn(chooser,()=>input(t('순서 선택','Pick order'),row(btn(self,t('선공','First'))+btn(opp,t('후공','Second')))),()=>chooser):random(2);
 let B=ids.map(()=>[]),stock=[[0,2,2,2],[0,2,2,2]],moves=[],color=-1,w=-1,line=[],skip=0;
 const top=i=>B[i]?.at(-1),owner=i=>top(i)?.p,height=i=>B[i].length,opening=()=>hex&&moves.length<6;
 function legal(p){
 let a=[];for(let i of ids){
 if(blind){if(!height(i))a.push([-1,i,1]);continue}
 if(cup){for(let z=1;z<=3;z++)if(stock[p][z]&&z>(top(i)?.z||0))a.push([-z,i,z])}
 else if(!height(i)&&stock[p][1]&&(!opening()||i!==45&&!near[i].some(j=>owner(j)===p)))a.push([-1,i,1]);
 if(!opening()&&owner(i)===p)for(let j of cup?ids:near[i])if(j!==i&&(cup?(top(j)?.z||0)<top(i).z:height(j)<3&&height(j)<=height(i)))a.push([i,j,top(i).z])
 }return a}
 if(hex)stock=[[0,25],[0,25]];
 function apply([i,j,z],p){if(i<0){if(!blind)stock[p][z]--;B[j].push({p,z,color})}else B[j].push(B[i].pop())}
 function undo([i,j,z],p){let a=B[j].pop();if(i>=0)B[i].push(a);else if(!blind)stock[p][z]++}
 function win(p){
 let towers=[];for(let i of ids)if(owner(i)===p){
 if(hex&&height(i)===3)towers.push(i);
 for(let d of dirs){if(owner(neighbor(i,-d))===p)continue;let a=[i],j=i;while(owner(j=neighbor(j,d))===p)a.push(j);
 if(cup?a.length===3:hex?a.length===5:a.length>=5)return a}
 }
 if(towers.length>=5)return towers;
 for(let i of towers){let a=near[i].filter(j=>towers.includes(j));if(a.length>=2)return [i,...a]}
 }
 function cpu(p,opts){
 if(!lv&&random(3)===0)return rand(opts);
 let memory=new Set(moves.slice(-[3,8,42][lv]).map(m=>m[1]));
 function power(j,u){let score=0;
 for(let d of dirs){let n=1,ends=0;for(let e of [d,-d]){let k=j;while((k=neighbor(k,e))!=null&&owner(k)===u&&(!blind||memory.has(k)))n++;if(k!=null&&(!height(k)||blind&&!memory.has(k)))ends++}
 score+=n===(cup?3:5)||blind&&n>5?100000:Math.pow(8,n)*(ends+.25)}
 return score}
 let rated=opts.map(m=>{let [i,j,z]=m,block=power(j,1-p),v=power(j,p)+block*(lv===2?.94:.9)+random(lv===2?22:30)-i*.001;
 if(!blind){apply(m,p);let lose=win(1-p),victory=win(p);v=lose&&(cup||!victory)?-1e7:victory?1e7:v+z*4+height(j)*30;if(lv&&cup&&v<1e7&&legal(1-p).some(x=>{apply(x,1-p);let loss=win(1-p)&&!win(p);undo(x,1-p);return loss}))v-=2e6;undo(m,p)}
 return [m,v]}).sort((a,b)=>b[1]-a[1]);return rated[0][0]}
 function board(reveal=false,src=null,targets=[]){
 return '<div class="svboard '+(hex?'svhex':cup?'svcup':reveal?'svblind unveiled':'svblind')+'">'+map(ids,i=>{
 let a=top(i),[x,y]=coords[i],c=a?(a.p===self?'#68f5d5':'#ff967e'):'';
 let style=hex?'left:'+(50+(x+y/2)*9)+'%;top:'+(50+y*9)+'%':'';
 if(hex){
 const h=height(i),side=a?.p===self?'hexOwn':'hexRival';
 const stone=a?'<span class="hexStone '+side+' level'+h+'">'+h+'</span>':'';
 const cl=[src===i?'focus':'',line.includes(i)?'hexWin':'',targets.includes(i)?'target':'',last(moves)?.[1]===i?'latest':''].join(' ');
 return btn(i,stone,cl,style)
 }
 if(blind){
 const stone=a?'<span style="--paint:'+colors[a.color]+';--final:'+(a.p===black?'#171929':'#fafbff')+'"></span>':'';
 return btn(i,stone,[line.includes(i)?'run':'',last(moves)?.[1]===i?'latest':''].join(' '))
 }
 return btn(i,(a?'<span style="background:'+c+';width:'+(cup?26+a.z*18:86)+'%">'+(cup?' SML'[a.z]:hex?height(i):'')+'</span>':'')+(cup?'<small>'+map(B[i].slice(0,-1),a=>(a.p===self?'🟢':'🟠')+' SML'[a.z])+'</small>':''),[line.includes(i)||src===i?'focus':'',targets.includes(i)?'target':'',last(moves)?.[1]===i?'latest':''].join(' '),style)
 })+'</div>'}
 const max=cup?80:hex?160:225;
 for(let k=0;k<max;k++){
 let p=start^(opening()?[0,1,1,0,0,1][k]:k%2),opts=legal(p);
 head=hex?'<div class="hexStatus"><span>'+t('단판 승부','Single game')+' · '+(k+1)+' / '+max+'</span><div class="hexPlayers">'+map([self,opp],u=>'<div><span class="hexSwatches">'+map([1,2,3],h=>'<i class="hexStone '+(u===self?'hexOwn':'hexRival')+' level'+h+'">'+h+'</i>')+'</span><b>'+who(u)+'</b><small>'+t('남은 돌','Stones')+' '+stock[u][1]+'</small></div>')+'</div></div>':(k+1)+' / '+max+' · '+(blind?(self===black?t('선공','First'):t('후공','Second')):'🟢')+' '+who(self);
 body=board();let m=null;
 if(opts.length)m=await turn(p,async()=>{
 let src=null,until=Date.now()+10000;
 for(;;){
 let active=opts.filter(a=>a[0]===src).map(a=>a[1]);
 body=board(false,src,active);
 let extras=cup?row(map([1,2,3],z=>btn(-z,' SML'[z]+' ×'+stock[p][z],src===-z?'focus':'')))+t('상대','Rival')+' S/M/L '+stock[opp].slice(1).join('/'):'';
 let v=await input(opening()?t('초기 배치 · 중앙과 내 돌 옆은 제외','Opening · avoid center and own neighbors'):cup&&src==null?t('말을 고르세요','Select piece'):t('놓을 곳을 선택하세요','Choose destination'),extras,cup&&timed?Math.max(1,until-Date.now()):0,-99);
 if(v===-99)return null;


 if(blind){if(!height(v))return [-1,v,1,rnd(colors.length)];continue}
 let found=opts.find(a=>a[0]===(hex&&src==null?-1:src)&&a[1]===v);if(found)return found;
 src=src!==v&&opts.some(a=>a[0]===v)?v:null
 }
 },()=>[...cpu(p,opts),blind?rnd(colors.length):color]);
 if(!m){moves.push([-1,-1]);if(!opts.length&&++skip===2)break;continue}
 skip=0;if(blind)color=m[3];apply(m,p);moves.push(m);impact('tap');
 for(let u of cup?[1-p,p]:[p,1-p]){line=win(u)||[];if(line.length){w=u;break}}
 if(w>=0)break
 }
 body=board(true);head=hex?t('단판 승부 종료','Game complete'):names[id];
 if(blind){
 head='⚫ '+who(0)+'　·　⚪ '+who(1);
 draw(t('돌의 색을 공개합니다','Revealing stones'));
 await wait(1550);if(gen!==serial)return;
 body=body.replace('svblind unveiled','svblind revealed')
 }
 await review(w<0?t('무승부','Draw'):who(w)+t(' 승리',' wins'));
 return done(w,moves.length+t('수',' moves'))
 }

if(id===85){
 const shapes=['━','┃','┏','┓','┛','┗'],ends=[[1,-1],[100,-100],[1,100],[-1,100],[-1,-100],[1,-100]],dirs=ends.flat().slice(0,4);
 let b=new Map([[0,0],[1,0]]),proof=false,p=0,highlight=[];
 const rail=(k,station=false)=>{
 const d=['M0 50H100','M50 0V100','M100 50A50 50 0 0 0 50 100','M0 50A50 50 0 0 1 50 100','M0 50A50 50 0 0 0 50 0','M100 50A50 50 0 0 1 50 0'][k];
 return '<svg viewBox="0 0 100 100" class="railArt">'+map(seq(36),i=>'<circle cx="'+(i*37%98)+'" cy="'+(i*53%97)+'" r="1.6" fill="#e5ffad" opacity=".55"/>')+
 map([[36,'#887b62'],[32,'#c4b89b'],[41,'#533326','7 6'],[39,'#986345','5 8'],[26,'#383732'],[23,'#fff5da'],[17,'#6b5544'],[15,'#b39976','5 8']],([w,c,dash])=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>')+
 (station?'<path fill="#ffdc91" stroke="#623724" stroke-width="3" d="M22 13H78V28H22Z"/><path fill="#eb6239" stroke="#753822" stroke-width="3" d="M12 16L29 4H71L88 16Z"/><path stroke="#43526a" stroke-width="8" d="M33 20v7M50 20v7M67 20v7"/><path fill="#ffe3af" stroke="#705642" stroke-width="3" d="M13 74H87V84H13Z"/>':'<circle cx="13" cy="14" r="7" fill="#36783d"/><circle cx="11" cy="11" r="5" fill="#65ac40"/>')+'</svg>'};
 function canAdd(i,temp){const a=[...temp.keys(),i];return !b.has(i)&&!temp.has(i)&&b.size+temp.size<18&&(proof||a.length<=3&&aligned(a)&&a.some(k=>dirs.some(d=>b.has(k+d))))}
 function aligned(a){let x=a.slice().sort((a,b)=>a-b),d=x[1]-x[0];return x.length<2||[1,100].includes(d)&&x.every((v,i)=>v===x[0]+d*i)}
 function solve(){
 let path=new Map(),seen=new Set([0,1]);
 function walk(i,from,left){
 if(i===1)return from===1&&seen.size===b.size+path.size?[...path]:null;
 if(seen.has(i)||Math.abs(Math.round(i/100))+Math.abs(i-Math.round(i/100)*100-1)>left+b.size+path.size-seen.size+1)return null;
 let free=!b.has(i);if(free&&!left)return null;
 seen.add(i);
 for(let k of free?seq(6):[b.get(i)])if(ends[k].includes(from)){
 let d=ends[k].find(d=>d!==from);if(free)path.set(i,k);
 let res=walk(i+d,-d,left-Number(free));if(free)path.delete(i);if(res){seen.delete(i);return res}
 }
 seen.delete(i);return null
 }
 for(let n=0;n<=18-b.size;n++){let sol=walk(-1,1,n);if(sol)return sol}
 return null
 }
 function grid(temp=new Map(),active=false){
 let a=[...b.keys(),...(proof?temp.keys():[])],ys=a.map(i=>Math.round(i/100)),xs=a.map((i,j)=>i-100*ys[j]),x0=Math.min(...xs)-(proof?2:3),y0=Math.min(...ys)-(proof?2:3),width=Math.max(...xs)-x0+(proof?3:4),height=Math.max(...ys)-y0+(proof?3:4);
 if(height<6){y0-=Math.floor((6-height)/2);height=6}
 return '<div class="railMap" style="grid-template-columns:repeat('+width+',1fr);max-width:'+width*73+'px">'+map(seq(width*height),j=>{
 const i=x0+j%width+100*(y0+Math.floor(j/width));
 if(b.has(i)||temp.has(i))return '<span class="land '+(temp.has(i)?'draft':highlight.includes(i)?'recent':'')+'">'+rail(b.get(i)??temp.get(i),i===0||i===1)+'</span>';
 return active&&canAdd(i,temp)?btn(i,'+','target'):'<span></span>'
 })+'</div>'
 }
 for(;;){
 head=t('남은 철로 ','Rails left ')+(18-b.size);body=grid();
 let action=await turn(p,async()=>{
 let temp=new Map(),s=0;
 for(;;){body=grid(temp,true);let a=[...temp.keys()],ok=a.length&&(proof||aligned(a)&&a.some(i=>dirs.some(d=>b.has(i+d))));
 let v=await input(proof?t('완성 증명 · 자유 배치','Proof · free placement'):a.length===3?t('세 장 선택 완료','Three tiles ready'):t('철로를 고르고 + 칸에 일렬로 놓으세요','Pick a track and extend in one line'),
 '<div class="tracks">'+map(shapes,(x,i)=>btn(5000+i,rail(i),s===i?'land chosen':'land').replace('<button','<button aria-label="'+[t('가로','Horizontal'),t('세로','Vertical'),'↘','↙','↖','↗'][i]+'"'))+'</div>'+
 row((a.length?btn(5013,t('↶ 한 장 취소','↶ Undo')):proof?'':btn(5011,t('불가능 선언','Challenge')))+(ok?btn(5010,a.length+t('장 배치 확정',' · Confirm'),'primary'):'<button class="primary" disabled>'+t('배치 확정','Confirm')+'</button>')+(proof?btn(5012,t('포기','Concede')):'')));
 if(v===5013){temp.delete(last(a));continue} if(v===5012)return 'give';if(v===5011)return 'challenge';if(v===5010&&ok)return [...temp];if(v>=5000){s=v-5000;continue}
 if(canAdd(v,temp)){temp.set(v,s);impact('stone')}
 }
 },()=>{
 let sol=solve();if(!sol)return proof?'give':'challenge';if(proof||sol.length<=3&&aligned(sol.map(a=>a[0])))return sol;
 let options=[];for(let i=0;i<sol.length;i++)for(let j=1;j<=3&&i+j<=sol.length;j++){let a=sol.slice(i,i+j),x=a.map(r=>r[0]);if(aligned(x)&&x.some(i=>dirs.some(d=>b.has(i+d))))options.push(a)}
 return lv===2?options.find(a=>(sol.length-a.length)%4===0)||options[0]:rand(options)
 });
 if(action==='give')return done(1-p,t('완성 포기','Conceded'));
 if(action==='challenge'){proof=true;p=1-p;continue}
 highlight=action.map(x=>x[0]);action.forEach(([i,s])=>b.set(i,s));body=grid();
 if(solve()?.length===0){await review(t('순환선 완성','Loop closed'));return done(p,(b.size-2)+t('장',' rails'))}
 if(proof){action.forEach(([i])=>b.delete(i));continue}
 impact('stone');p=1-p
 }}
if(id===87){
 const N=room?2:await input(t('인원 선택','Table size'),row(btn(2,'1 vs 1')+btn(5,'1 vs 4 AI'))),goal=N===5?75:120;
 const types=lang==='en'?['High','Pair','Two pair','Trips','Straight','Full house','Quads']:['하이카드','원페어','투페어','트리플','스트레이트','풀하우스','포카드'];
 let live=seq(N),chips=live.map(()=>60),leader=random(N);
 const label=x=>x<0?t('통과','Skip'):x%11+' '+types[Math.floor(x/11)];
 function assess(pub,h){
 let all=pub.concat(h),desc=seq(10).map(i=>10-i),n=x=>all.filter(v=>v===x).length,pairs=desc.filter(i=>n(i)>=2),trips=desc.find(i=>n(i)>=3),quad=desc.find(i=>n(i)===4),straight=desc.find(i=>seq(5).every(j=>n(i-j))),other=pairs.find(i=>i!==trips);
 let [k,v,u=0]=quad?[6,quad]:trips&&other?[5,trips,other]:straight?[4,straight]:trips?[3,trips]:pairs.length>1?[2,...pairs]:pairs.length?[1,pairs[0]]:[0,Math.max(...all)];
 return {key:11*k+v,value:[k,v,u,Math.max(...h),Math.min(...h)].reduce((a,b)=>11*a+b,0)}
 }
 for(let r=1;;r++){
 let seats=seq(N).map(i=>(leader+i)%N).filter(i=>live.includes(i)),cap=Math.min(...live.map(p=>chips[p])),ante=Math.min(cap,r<=4?1:r<=6?2:r<=8?3:r<=10?4:r<=12?6:8+3*Math.floor((r-13)/2));
 let deck=shuffle(seq(40).map(i=>i%10+1)),hands=seq(N).map(()=>deck.splice(-2)),pub=[],pot=0,paid=seq(N).fill(0),shots=[],active=seats.slice();
 function pay(p,x){chips[p]-=x;paid[p]+=x;pot+=x}
 seats.forEach(p=>pay(p,ante));log=[];
 let acting=-1,phaseName='',revealed=false;
 const card=v=>v?'<span class="pip" data-v="'+v+'">'+v+'</span>':'<span class="pip back">✥</span>';
 const metrics=(name,value)=>'<div><small>'+name+'</small><strong>'+value+'</strong></div>';
 const person=p=>'<strong><i class="seatDot" style="--seat:'+['#69f1da','#6bb3ff','#dfa5fb','#ffc372','#ff8672'][p]+'"></i>'+who(p)+(p===seats[0]?' <em>D</em>':'')+'</strong>';
 function paint(p=-1,title=''){
 acting=p;phaseName=title;
 const mine=assess(pub,hands[self]),boardOnly=assess(pub,[]).key===mine.key;
 head='';
 body='<section class="tabletop"><div class="turnbar"><strong>ROUND '+String(r).padStart(2,'0')+'</strong><span>'+phaseName+'</span></div><div class="deal">'+map(seq(4),i=>card(pub[i]))+'</div><div class="metrics">'+metrics(t('선','Dealer'),who(seats[0]))+metrics(t('기본 베팅','Ante'),ante)+metrics(t('상한','Cap'),cap)+metrics(t('생존선','Goal'),goal)+metrics('POT',pot)+'</div></section>'+
 '<section class="opponents">'+map(seats.filter(i=>i!==self),i=>'<div class="seat '+(acting===i?'current ':'')+(active.includes(i)?'':'folded')+'">'+person(i)+'<div class="deal">'+map(hands[i],v=>card(revealed&&active.includes(i)?v:null))+'</div><small>◉ '+chips[i]+'　'+(active.includes(i)?'+'+paid[i]:'Fold')+'</small></div>')+'</section>'+
 '<section class="personal '+(acting===self?'current':'')+'"><div class="turnbar">'+person(self)+'<span>◉ '+chips[self]+'　'+t('이번 판','In pot')+' '+paid[self]+'</span></div><div class="mypair"><div class="deal">'+map(hands[self],card)+'</div><div><small>'+t('내 족보','My hand')+'</small><h2>'+label(mine.key)+'</h2><small>'+(active.includes(self)?boardOnly?t('공유 카드만으로도 보이는 족보예요','Visible on the board'):t('내 개인 카드가 쓰였어요','Uses a private card'):t('이번 판은 폴드했어요','Folded'))+'</small></div></div></section>'
 }
 const guide=[t('가장 큰 숫자','Highest card'),t('같은 숫자 2장','Two equal cards'),t('서로 다른 두 쌍','Two distinct pairs'),t('같은 숫자 3장','Three equal cards'),t('연속된 숫자 5장','Five in sequence'),t('트리플과 한 쌍','Trips and a pair'),t('같은 숫자 4장','Four equal cards')];
 pokerAside=()=>'<aside><h4>'+t('진행 기록','Action log')+'</h4><div class="ledger">'+map(log.slice(-24).reverse(),v=>'<div>'+v+'</div>')+'</div><h4>'+t('족보 순위','Hand rankings')+'</h4>'+map(seq(7),i=>'<div class="keyline"><strong>'+(i+1)+'　'+types[6-i]+'</strong><small>'+guide[6-i]+'</small></div>')+'<p>'+t('숫자와 족보를 함께 맞히면 같은 패가 전부 최하위가 돼요. 모두 저격당하면 판돈을 나눠요.','Name a number and a hand. All matches drop to last place. If everyone is hit, split the pot.')+'</p></aside>';
 log.push(t('기본 베팅','Ante')+' · '+ante+' × '+seats.length);
 for(let phase=1;phase<=2&&active.length>1;phase++){
 pub.push(...deck.splice(-2));let q=active.slice(),price=paid[q[0]],open=true;
 if(price===cap)continue;
 while(q.length&&active.length>1){
 let p=q.shift(),diff=price-paid[p],roomLeft=cap-price;
 paint(p,phase+t('차 베팅',' · Bet'));let v=await turn(p,()=>input(t('내 차례','Your turn')+' · '+(diff?t('콜까지 ','To call ')+diff:t('최소 1칩','Minimum 1')),row(btn(-1,t('폴드','Fold'))+(!open?btn(0,t('콜','Call')+' '+diff,'primary'):'')+wager(roomLeft,diff))),()=>{
 let k=Math.floor(assess(pub,hands[p]).key/11),strength=lv?k+Math.random():Math.random()*3;
 if(strength<.5||diff>8&&strength<1.4)return -1;
 if(!open&&(strength<2.2||!roomLeft||Math.random()<(lv===2?.63:.7)))return 0;
 return Math.min(roomLeft,Math.max(1,Math.floor(strength*2)))
 });
 log.push(who(p)+' · '+(v<0?t('폴드','Fold'):v===0?t('콜 ','Call ')+diff:t('베팅 ','Bet ')+(diff+v)));
 if(v<0){active=active.filter(x=>x!==p);continue}
 pay(p,diff+v);open=false;
 if(v){price+=v;let i=active.indexOf(p);q=active.slice(i+1).concat(active.slice(0,i))}
 }
 }
 if(active.length>1)for(let p of active){
 paint(p,t('저격','Snipe'));let shot=await turn(p,async()=>{
 let k=await input(t('저격할 족보','Target hand'),row(map(types,(s,i)=>btn(i,s))+btn(-1,t('통과','Skip'))));
 if(k<0)return -1;
 return k*11+await input(types[k],row(map(seq(10).map(i=>i+1).filter(i=>k!==4||i>=5),v=>btn(v,v))))
 },()=>{
 if(!lv)return random(7)*11+1+random(10);
 let pool=seq(40).map(i=>i%10+1);for(let v of pub.concat(hands[p]))pool.splice(pool.indexOf(v),1);
 let mine=assess(pub,hands[p]),freq={};for(let i=0;i<pool.length;i++)for(let j=0;j<i;j++){let a=assess(pub,[pool[i],pool[j]]);if(!shots.includes(a.key)&&a.key!==mine.key)freq[a.key]=(freq[a.key]||0)+(a.value>mine.value?(lv===2?6:5):1)}
 return Number(Object.keys(freq).sort((a,b)=>freq[b]-freq[a])[0]??-1)
 });
 shots.push(shot);log.push(who(p)+' ◎ '+label(shot))
 }
 let ranks=active.map(p=>assess(pub,hands[p])),vals=ranks.map(a=>shots.includes(a.key)?-1:a.value),wins=active.filter((p,i)=>vals[i]===Math.max(...vals));
 wins.forEach((p,i)=>chips[p]+=Math.floor(pot/wins.length)+(i<pot%wins.length));
 if(active.length>1)active.forEach((p,i)=>log.push(who(p)+'　'+hands[p].join(' · ')+'　'+label(ranks[i].key)+(vals[i]<0?' ✕':'')));
 revealed=active.length>1;paint(-1,t('라운드 결과','Round result'));await review(wins.map(who).join(' · ')+'　'+(wins.length>1?t('분배 ','Split '):'+')+pot);
 while(live.length>1&&live.some(p=>chips[p]>=goal)){
 let p=live.find(p=>chips[p]>=goal);if(p===self)return done(self,t('생존 성공','Survived')+' · '+chips[p]);
 live=live.filter(i=>i!==p);let extra=chips[p]-goal;while(extra-->0)chips[live.slice().sort((a,b)=>chips[a]-chips[b])[0]]++;
 if(live.length===1)return done(p,t('최종 탈락','Eliminated'))
 }
 leader=(seats[0]+1)%N
 }
}


const choice=id===79,ind=id===81,double=id===84,metal=id===86;
const cash=[0,0].map(()=>double||metal?40:20),bags=[[3,10,20],[3,10,20]],mass=a=>3*a[0]+2*a[1]+a[2],code=a=>a[0]*10000+a[1]*100+a[2],face=[t('앞면','Front'),t('뒷면','Back'),t('양면','Both')],symbols=['🟡','⚪','🟠'];
let first=random(2),deck=[],pot=0,carry=false,miss=0;
function rank(hand,pub){
 let a=hand.concat(pub),groups=seq(5).map(i=>[a.filter(x=>x===i+1).length,i+1]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]),[n,m]=groups.map(x=>x[0]);
 let type=n===4?6:n===3&&m===2?5:groups.length===5?4:n===3?3:m===2?2:1;
 return [type,...groups.filter(([n,v])=>n>1||type!==4&&hand.includes(v)).map(a=>a[1]),0,0,0,0].slice(0,5).reduce((v,x)=>v*10+x,0)
}
function options(p,min,max){
 let out=[];for(let a=0;a<=bags[p][0];a++)for(let b=0;b<=bags[p][1];b++)for(let c=0;c<=Math.min(max,bags[p][2]);c++){let w=mass([a,b,c]);if(w>=min&&w<=max)out.push([a,b,c])}
 return out
}
for(let r=1;;r++){
 let ante=metal?3:choice?carry?0:Math.ceil(r/10):1;
 if(Math.min(...cash)<ante||choice&&r>99||metal&&mass(bags[first])<3){
 if(metal&&pot)cash.forEach((v,i)=>cash[i]+=pot/2);
 return done(result(cash),vs(cash))
 }
 let h=[[],[]],pub=[],side=[-1,-1],fold=-1,bet=[0,0],phase=1,showdown=false;
 if(!metal){
 if(choice||!deck.length)deck=shuffle(choice?seq(20).map(i=>1+i%5):ind?seq(20).map(i=>1+i%10):seq(200).map(i=>{let f=i%10+1;return [f,1+f%2+2*(Math.floor(i/10)%5)]}));
 h=h.map(()=>double?deck.pop():[deck.pop()]);if(choice)pub=deck.splice(-3)
 }
 function view(){
 head='R'+r+'　'+vs(cash)+'　POT '+pot;
 if(ind){
 head=t('라운드 ','Round ')+r+' · '+t('덱 ','Deck ')+(Math.floor((r-1)/10)+1)+' · '+t('남은 카드 ','Cards left ')+deck.length;
 const seat=p=>'<div class="pokerSeat"><div class="pokerSeatTop"><b>'+who(p)+'</b>'+(p===first?'<span>'+t('선','Lead')+'</span>':'')+'</div><div class="chipBalance">'+chipStack(cash[p],p===self?'gold':'red')+'<b>'+cash[p]+'</b><small>'+t('칩','chips')+'</small></div>'+
 cardFace(p===self&&!showdown?null:h[p][0])+'<div class="pokerCaption">'+(p===self&&!showdown?t('내 카드는 상대만 볼 수 있어요','Only your rival sees your card'):p===opp&&!showdown?t('상대 카드','Rival card'):t('공개 카드','Revealed card'))+'</div><div class="betCount">'+t('이번 판 베팅 ','Bet this hand ')+(bet[p]+ante)+'</div></div>';
 body='<div class="pokerFelt '+(showdown?'revealHand':'')+'">'+seat(opp)+'<div class="potCenter"><span>POT</span>'+chipStack(pot)+'<b>'+pot+'</b><small>'+t('기본 베팅 1칩','Ante 1 chip')+'</small></div>'+seat(self)+'</div>';
 return
 }
 function cards(p){let a=h[p],hide=p!==self&&!showdown;
 return row(who(p)+' '+(double&&side[p]>=0?face[side[p]]:'')+' '+(metal&&!a.length?'…':metal&&hide?badge(mass(a)+'g'):map(a,(v,i)=>badge((ind?p===self&&!showdown:hide&&(!double||i===1))?'?':metal?symbols[i]+v:v,'sv3')))+' '+(bet[p]?' +'+bet[p]:''))}
 body=cards(opp)+row(map(pub,v=>badge(v,'sv2')))+cards(self)
 }
 if(metal){
 for(let p of [first,1-first]){
 let low=p===first?3:Math.max(1,mass(h[first])-2),high=p===first?12:mass(h[first])+2,opts=options(p,low,high);
 if(!opts.length){cash.forEach((v,i)=>cash[i]+=pot/2);return done(result(cash),'Kill weight · '+vs(cash))}
 view();h[p]=await turn(p,async()=>{let a=[0,0,0];for(;;){
 let v=await input(low+'–'+high+'g · '+mass(a)+'g',row(map(a,(v,i)=>'<div>'+symbols[i]+' '+v+' / '+bags[p][i]+row(btn(i,'−')+btn(i+3,'+'))+'</div>'))+(mass(a)>=low?row(btn(6,t('올리기','Weigh'),'primary')):''));
 if(v===6)return a;if(v<3)a[v]=Math.max(0,a[v]-1);else if(a[v-3]<bags[p][v-3]&&mass(a)+6-v<=high)a[v-3]++
 }},()=>lv?rand(opts.filter(a=>a[0]<=1||mass(bags[p])<15).length?opts.filter(a=>a[0]<=1||mass(bags[p])<15):opts):rand(opts))
 }
 bags.forEach((a,p)=>a.forEach((v,i)=>a[i]-=h[p][i]))
 }
 cash.forEach((v,i)=>cash[i]-=ante);pot+=2*ante;
 async function betting(){
 if(!Math.min(...cash))return;
 let p=first,raises=0,checks=0;
 for(;;){
 let o=1-p,price=bet[o],diff=price-bet[p],open=(ind||double)&&!price,mul=s=>s===2?2:1,limit=s=>Math.min(bet[p]+Math.floor(cash[p]/mul(s)),price+Math.floor(cash[o]/mul(side[o]))),faces=double&&side[p]<0?[0,1,2].filter(s=>s!==2||side[o]!==2&&limit(s)>=Math.max(1,price)):[side[p]];
 view();
 let [s,target]=await turn(p,async()=>{
 let s=faces[0];
 if(faces.length>1){s=await input(t('승부할 면','Choose side'),row(map(faces,i=>btn(i,face[i]))+btn(-2,t('포기','Fold'))));if(s===-2)return [-1,-1]}
 let max=limit(s),more=max-price,opts=metal?Array.from(new Set([3,6,more].filter(x=>x>0&&x<=more&&raises<2))):seq(more).map(i=>i+1);
 let v=await input((double?face[s]+' · ':'')+(choice?phase+t('차 베팅',' · Bet'):t('베팅','Bet')),row((!open?btn(0,(diff?t('콜','Call')+' '+diff*mul(s):t('체크','Check')),'primary'):'')+(!(ind&&open)&&(!metal||diff)?btn(-1,t('폴드','Fold')):''))+row(metal?map(opts,i=>btn(i,'Hit '+(diff+i))):wager(more,diff,mul(s))),ind?30000:0,-2);
 if(v===-2){if(++miss>=3)v=-3;else v=-1}return [s,v<0?v:price+v]
 },()=>{
 let s=double?(side[p]===-1?(faces.includes(2)&&Math.min(...h[p])>h[o][0]&&Math.min(...h[p])>=7?2:+(h[p][1]>h[p][0])):side[p]):-1;
 let strength=ind?(11-h[o][0])/10:double?((s===2?Math.min(...h[p]):h[p][s])-Math.max(5,h[o][0])+5)/10:metal?h[p][0]*.5+h[p][1]*.15:phase===2?rank(h[p],pub)/54000:pub.includes(h[p][0])?.66:.35;
 if(lv===0)strength=Math.random();else strength+=lv===1?Math.random()*.4-.1:(Math.random()-.5)*.14;
 let more=limit(s)-price;
 if((diff||double&&open)&&strength<.16+diff/(pot+diff)*.6&&side[o]!==2)return [s,-1];
 if(more&&(open||strength>.63&&raises<2&&Math.random()<.76))return [s,price+Math.min(more,metal?strength>.88?6:3:Math.max(1,Math.floor(strength*5)))];
 return [s,price]
 });
 if(target<0){fold=p;if(target===-3)fold=p+2;return}
 if(ind)impact('tap');side[p]=s;let cost=(target-bet[p])*mul(s);bet[p]=target;cash[p]-=cost;pot+=cost;
 if(target===price){if(diff||++checks===2)return}else raises++;
 p=o
 }
 }
 await betting();if(fold>=2)return done(3-fold,t('시간 초과','Time out'));
 if(choice&&fold<0){
 let offer=deck.splice(-2);view();
 let up=await turn(first,()=>input(t('보여 줄 카드','Expose one card'),row(map(offer,(v,i)=>btn(i,v,'sv3')))),()=>lv?+(rank([...h[first],offer[0]],pub)>rank([...h[first],offer[1]],pub)):random(2));
 let other=1-first,take=await turn(other,()=>input(t('가져올 카드','Take one'),row(btn(up,offer[up],'sv3')+btn(1-up,'?','sv0'))),()=>lv&&rank([...h[other],offer[up]],pub)>20000?up:random(2));
 h[other].push(offer[take]);h[first].push(offer[1-take]);bet=[0,0];phase=2;await betting()
 }
 if(double&&fold<0&&side[0]===-1)side=h.map(a=>+(a[1]>a[0]));
 let values=h.map((a,i)=>choice?rank(a,pub):ind?a[0]:metal?code(a):side[i]===2?Math.min(...a):a[side[i]]);
 let w=fold>=0?1-fold:result(values);if(w<0&&double&&side.includes(2))w=1-side.indexOf(2);
 let won=pot;carry=w<0;
 if(w>=0){let o=1-w,pen=(ind&&fold>=0&&h[fold][0]===10||double&&side[w]===2)?Math.min(cash[o],10):0;cash[o]-=pen;cash[w]+=pot+pen;pot=0;won+=pen}
 else if(!choice&&!metal&&!Math.min(...cash)){cash[0]+=pot/2;cash[1]+=pot/2;pot=0}
 showdown=fold<0||ind;view();if(ind)impact('glass');
 let summary='R'+r+'　'+(fold>=0?who(fold)+' Fold · ':'')+(w<0?t('동점','Tie'):who(w)+' +'+won);
 if(choice&&showdown){const titles=lang==='en'?['','Pair','Two pair','Trips','Straight','Full house','Quads']:['','원페어','투페어','트리플','스트레이트','풀하우스','포카드'];body+=row([self,opp].map(p=>who(p)+' '+titles[Math.floor(values[p]/10000)]).join(' · '))}
 if(showdown)summary+='　'+[self,opp].map(p=>h[p].join('/')).join(' vs ');
 log.push(summary);await review(summary);
 if(!choice||!carry)first=1-first
}
}
return {run,data}
})()

for(const [ko,en,rule,translation] of Survival.data){dict.set(ko,en);dict.set(rule,translation)}
dict.set(Arena.rules[5],'Even tiles are black, odd tiles white. Play 0–8 once each. Higher wins and leads. Numbers are revealed at the end.')
