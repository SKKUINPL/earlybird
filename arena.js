// 한판각 · board & puzzle collection
const Arena=(()=>{
const join=(arr,fn)=>arr.map(fn).join(''),pickOne=a=>a[Math.floor(Math.random()*a.length)],sum=a=>a.reduce((v,x)=>v+x,0),seq=n=>Array.from({length:n},(_,i)=>i);
const titles=['포인트오목','벽바둑','컬러링크','십이장기','힛스테이','흑과백','한붓길'];
const colors=['#60ead5','#74f5bc','#72e6ed','#a0f3ce','#70e4aa','#a3f8ea','#63dfc9'];
const rules=[
'선택한 세 점에 각각 1P 이상을 걸어 다섯 돌을 이으세요. 같은 금액이면 후공이 이겨요.',
'내 주황 말을 상하좌우 두 칸 안에서 옮겨요. 제자리도 가능해요. 이동 후 이웃 칸을 누르면 사이에 벽이 생겨요. 두 말의 길이 끊기면 각자 갈 수 있는 땅을 비교해요. 별이 있는 땅은 2점!',
'같은 기호 두 개를 상하좌우로 이어 빈칸을 모두 채워요. 선을 겹칠 수 없어요. 시작점을 다시 누르면 그 선만 지워져요.',
'내 금색 말을 선택하면 갈 수 있는 칸이 나타나요. 왕은 모든 방향, 차는 직선, 상은 대각선, 졸은 앞으로 한 칸. 끝에 간 졸은 왕처럼 움직여요. 잡은 말은 상대 끝줄 외의 빈칸에 놓을 수 있어요. 왕을 잡거나 상대 끝줄에서 한 턴 버티면 승리. 60수는 무승부.',
'목표를 넘지 않고 최대한 가까이 가세요. 1~6이 네 장씩, 매 라운드 새 덱이에요. AI도 같은 덱에서 뽑아요. 동점은 카드가 적은 쪽 승리. 딱 맞추면 승점 2점, 일반 승리 1점. 5라운드 합산!',
'AI가 먼저 고른 패의 색만 공개해요. 검정은 짝수, 흰색은 홀수. 0~8을 한 번씩 써서 큰 수가 이겨요. 3·6·9번째는 낮은 수가 이겨요. 마지막에 숨은 패가 공개됩니다.',
'1에서 출발해 숫자를 순서대로 이어요. 상하좌우로 모든 칸을 딱 한 번 지나 마지막 숫자에서 끝내세요. 지나온 칸을 누르면 거기까지 되돌아가요.'
];
function cover(k){
const c=colors[k],mark=(x,y,t,fill,ink='#12182c')=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-weight="900" font-size="${fill}" text-anchor="middle" fill="${ink}">${t}</text>`;
let body='';
if(k<2){
body='<g transform="translate(300 160) scale(1 .69) rotate(-28) translate(-300 -160)"><rect x="85" y="-46" width="430" height="436" rx="30" fill="#10172c"/><rect x="85" y="-60" width="430" height="430" rx="30" fill="'+(k?'#ffc391':'#80ebdc')+'"/>'+join(seq(9),i=>`<path d="M${104+i*49} -41v392M104 ${i*49-41}h392" stroke="#143341" opacity=".45" stroke-width="2"/>`)+(k?'<path d="M202 57v147h98v98M398 8v98h-49" fill="none" stroke="#ae4d34" stroke-width="15"/>':'')+'</g>';
body+=join(k?[[230,114,0],[352,210,1]]:[[167,141,1],[210,125,0],[233,155,1],[276,139,0],[299,169,0],[342,153,1],[365,183,0],[408,167,1],[319,199,1],[253,109,1],[296,93,0]],([x,y,p])=>`<ellipse cx="${x+3}" cy="${y+8}" rx="26" ry="16" fill="#13162b66"/><ellipse cx="${x}" cy="${y}" rx="24" ry="19" fill="url(#s${k}${p})"/>`);
body+=k?mark(285,213,'★',46,'#fff'):join([[189,83,3],[386,115,5],[255,214,2]],([x,y,v])=>`<circle cx="${x}" cy="${y}" r="23" fill="#ffb64d" stroke="#fff2bd" stroke-width="3"/>`+mark(x,y+9,v,25));
}else if(k===2||k===6){
body=join(k===2?['M154 90V230H217V153H247','M226 90H408V226H324','M298 154H275V264H449']:['M165 82H427V226H350V153H243V226H165Z'],(d,i)=>`<path d="${d}" fill="none" stroke="${[c,'#ff9b67','#4ce1cc'][i]}" stroke-width="19" stroke-linejoin="round" stroke-linecap="round"/>`);
if(k===6)body=body.replace('H165Z','H165')
body+=join(k===2?[[154,90],[247,153],[226,90],[324,226],[298,154],[449,264]]:[[165,82],[427,226],[243,153],[165,226]],([x,y],i)=>`<circle cx="${x}" cy="${y}" r="25" fill="#151b33" stroke="white" stroke-width="6"/>`+mark(x,y+9,k===2?'◆●▲'[Math.floor(i/2)]:i+1,26,'white'))
}else body=join(seq(3),i=>`<g transform="translate(${200+i*100},${160+(i===1?-16:10)}) rotate(${(i-1)*17})"><rect x="-64" y="-85" width="128" height="182" rx="17" fill="#090e21"/><rect x="-64" y="-94" width="128" height="182" rx="17" fill="${i===1?'#202a46':i===0?'#fff6e0':c}" stroke="#fff9" stroke-width="4"/>${mark(0,20,[['車','王','象'],['3','♠','6'],['7','4','?']][k-3][i],68,i===1?c:'#172038')}</g>`);
return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320"><defs>${join([['#565b73','#101322'],['#fff','#bac5db']],([a,b],p)=>`<radialGradient id="s${k}${p}" cx=".32" cy=".25" r=".76"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`)}</defs><rect width="600" height="320" fill="#151d36"/>${join(seq(10),i=>`<circle cx="300" cy="160" r="${125+i*24}" fill="none" stroke="${c}" opacity=".22"/>`)}${body}</svg>`
}
const art=titles.map((_,i)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cover(i)));
function run(k,box){
let n=7,done=false,act,render,level=1;
const live=!!room,serial=gen;let started=Date.now();
let busy=false,turnId=0;
async function exchange(value,apply,dual=false,accepted){
 const key='a'+k+'_'+turnId+++'_',send=value!==undefined;
 busy=true;
 let rows=await api(room,send?key+me:undefined,value);
 if(accepted){accepted();draw()}
 if(!send||dual){
  while(serial===gen){
   let row=rows.find(r=>r[0]===key+(1-me));
   if(row){busy=false;apply(row[1]);draw();return}
   await wait(730);rows=await waitForMove(key+(1-me))
  }
 }else if(!done)exchange(undefined,apply)
}
function race(){
 const ms=Math.max(1,Date.now()-started);
 exchange(ms,other=>{
  if(!Number.isFinite(other))return end('기록 오류');
  end((ms===other?'무승부':ms<other?'승리!':'친구 승리')+' · '+playerLabel()+' '+(ms/1000).toFixed(2)+'초 / 친구 '+(other/1000).toFixed(2)+'초')
 },true)
}

const button=(t,id,cl='')=>`<button type="button" class="${cl}" data-act="${id}">${t}</button>`,note=t=>'<div class="note">'+t+'</div>',line=(...xs)=>'<div class="strip">'+xs.map(x=>'<span>'+x+'</span>').join('')+'</div>';
const board=(len,cell,cl='')=>`<div class="tiles ${cl}" style="--n:${n}">${join(seq(len),i=>{let [v='',cls='',extra='']=cell(i);return `<button aria-label="${i%n+1}열 ${1+Math.floor(i/n)}행 ${v.replace(/<[^>]*>/g,'')}" data-act="${i}" class="${cls}" style="${extra}">${v}</button>`})}</div>`;
const end=t=>{if(done)return;if(/^(승리|영토 승리|왕좌)/.test(t))recordVictory();done=t;complete(box,done,true)};
box.classList.add('arena');box.style.setProperty('--hot',colors[k]);
box.innerHTML='<div class="playzone"></div><details><summary>게임 방법</summary>'+rules[k]+'</details>';
const zone=box.querySelector('.playzone');
function draw(){
const before=[...zone.querySelectorAll('.tiles button')].map(x=>x.textContent+'|'+x.className.replace(' moving',''));
const html=render();
zone.innerHTML=(live&&k!==3?line('친구 대전',done?'종료':busy?'친구를 기다려요…':puzzle?'같은 판 · 시간 대결':'내 차례')+html:html)+(done?'<div class="outcome">'+done+button(live?'결과 보기':'다시 하기','reset','go')+'</div>':'');
if(before.length)zone.querySelectorAll('.tiles button').forEach((el,i)=>{
 if(before[i]!==el.textContent+'|'+el.className && el.matches('.mine,.foe,.spot,.traced,.royal button:has(b)'))el.classList.add('moving')
});
}
const puzzle=k===2||k===6;
function press(v){if(v==='reset'){if(!live){matchKey=uid();ranked=false}if(live)showResult(box,done);else run(k,box);return}if(busy||live&&done)return;if(done&&v!=='next')return;impact(k===4||k===5?'card':k===1||k===3?'stone':'pick');act(/^\d+$/.test(v)?Number(v):v);draw()}
box.onclick=e=>{let el=e.target.closest('[data-act]');if(el&&!puzzle)press(el.dataset.act);else if(el&&(!el.closest('.tiles')||!e.detail))press(el.dataset.act)};
box.onpointerdown=box.onpointermove=box.onpointerup=box.onpointercancel=null;
const adj=(i,j)=>Math.abs(i%n-j%n)+Math.abs(Math.floor(i/n)-Math.floor(j/n))===1;
const near=i=>[i-n,i+n,i-1,i+1].filter(j=>j>=0&&j<n*n&&adj(i,j));

if(k===1){
n=6;let pos=[30,5],walls=new Map(),dest=null,msg='',stars=[8,15,20,27];
const key=(i,j)=>Math.min(i,j)*100+Math.max(i,j),free=i=>near(i).filter(j=>!walls.has(key(i,j)));
function reach(start,limit,block){let set=[start];for(let t=0;t<limit;t++){let prev=set.length;for(let i=0;i<prev;i++)for(let j of free(set[i]))if(j!==block&&!set.includes(j))set.push(j);if(prev===set.length)break}return set}
function reply(v){
 if(!Array.isArray(v)||v.length!==2||!v.every(Number.isInteger))return end('수신 오류');
 const [a,b]=v.map(j=>35-j);
 if(!reach(pos[1],2,pos[0]).includes(a)||!free(a).includes(b))return end('잘못된 이동');
 pos[1]=a;walls.set(key(a,b),1);check()
}
if(live&&me)exchange(undefined,reply);
const area=i=>reach(i,36),score=x=>sum(x.map(i=>stars.includes(i)?2:1));
function check(){let p=area(pos[0]),q=area(pos[1]);if(p.includes(pos[1]))return false;let d=score(p)-score(q);end((!d?'무승부':d>0?'영토 승리':botLabel()+' 승리')+' · '+score(p)+' : '+score(q));return true}
act=i=>{if(i==='back'){dest=null;return}
if(dest===null){if(reach(pos[0],2,pos[1]).includes(i))dest=i;return}
if(!free(dest).includes(i))return;
walls.set(key(dest,i),0);pos[0]=dest;dest=null;if(live){exchange([pos[0],i],reply,false,check);return}if(check())return;
let best=-Infinity,move;for(let a of reach(pos[1],2,pos[0]))for(let b of free(a)){
let edge=key(a,b);walls.set(edge,1);let zone=area(a),s=zone.includes(pos[0])?reach(a,2,pos[0]).length-reach(pos[0],2,a).length+Math.random()*tier(18,3,.18):100*(score(zone)-score(area(pos[0])));walls.delete(edge);if(difficulty===0)s=Math.random();if(s>best){best=s;move=[a,edge]}}
if(move){pos[1]=move[0];walls.set(move[1],1)}check()};
render=()=>line('● '+playerLabel(),'벽 '+walls.size,botLabel()+' ○')+board(36,i=>{let v=pos[0]===i?'●':pos[1]===i?'○':stars.includes(i)?'★':'',css='';for(let [j,side] of [[i+1,'right'],[i+n,'bottom']])if(walls.has(key(i,j)))css+='border-'+side+':5px solid '+(walls.get(key(i,j))?'#76c7ff':'#ff9363')+';';return [v,(dest===i?'spot':(dest===null?reach(pos[0],2,pos[1]):free(dest)).includes(i)?'hint':'')+(pos[0]===i?' mine':pos[1]===i?' foe':''),css]},'isles')+(done?'':dest===null?note('주황색 말의 이동 칸을 선택하세요 · ★ 2점'):line('벽을 세울 이웃 칸 선택',button('취소','back')))
}
if(puzzle){
let path,sets,paths,active=-1,clues,history=[],drag=false,mark='',stageKey='puzzle'+k;
level=live?1+parseInt(room.slice(-6),16)%15:get(stageKey,1);
function make(){
n=5+Math.min(2,Math.floor((level-1)/4));let seed=level*7919+k*311+57;
function rand(m){seed=(seed*16807)%2147483647;return seed%m}
path=seq(n*n).map(i=>Math.floor(i/n)%2?i+n-1-2*(i%n):i);
for(let t=0;t<350;t++){if(rand(2))path.reverse();let opts=near(path[0]).filter(i=>i!==path[1]),j=path.indexOf(opts[rand(opts.length)]);if(j>1)path=path.slice(0,j).reverse().concat(path.slice(j))}
let count=n-1;sets=seq(count).map(i=>path.slice(Math.floor(i*path.length/count),Math.floor((i+1)*path.length/count)));
clues=seq(n+1).map(i=>path[Math.round(i*(path.length-1)/n)]);
reset()
}
function reset(){paths=k===2?sets.map(()=>[]):[[path[0]]];active=k===2?-1:0;history=[];mark='';done=false}
make();
const ends=i=>sets.findIndex(p=>p[0]===i||p.at(-1)===i),complete=(p,j)=>p.length>=2&&ends(p.at(-1))===j;
function move(i,start){
if(done)return;let old=JSON.stringify(paths),owner=paths.findIndex(p=>p.includes(i)),j=ends(i);
if(k===2&&start&&j>=0&&!(active===j&&owner<0&&adj(paths[j].at(-1),i))){active=j;paths[j]=[i]}
else if(start&&owner>=0){active=owner;paths[owner]=paths[owner].slice(0,paths[owner].indexOf(i)+1)}
else if(active>=0){
let p=paths[active];if(!adj(p.at(-1),i))return;
if(i===p.at(-2))p.pop();
else if(owner<0){
if(k===2&&(complete(p,active)||j>=0&&j!==active))return;
if(k===6&&clues.includes(i)&&(i!==clues.find(x=>!p.includes(x))||i===clues.at(-1)&&p.length<n*n-1)){mark='숫자 순서와 남은 칸을 확인하세요';return}
p.push(i)
}}
if(old!==JSON.stringify(paths)){history.push(old);mark='';impact('pick',0,paths.flat().length%5)}
if(paths.flat().length===n*n&&(k===6||paths.every(complete))){if(live){drag=false;race();return}if(bot){
 const secs=(Date.now()-started)/1000,goal=tier(3,1.65,.80)*n*n;
 end((secs<goal?'승리!':botLabel()+' 승리')+' · '+playerLabel()+' '+secs.toFixed(1)+'초 / '+botLabel()+' '+goal.toFixed(1)+'초')
}else end('스테이지 '+level+' 완성!');save(stageKey,level+1)}
}
act=v=>{if(v==='undo'&&history.length){paths=JSON.parse(history.pop());active=k===6?0:-1;mark=''}
if(v==='hint'){paths=k===6?[[path[0]]]:sets.map(()=>[]);history=[];active=0;mark='첫 길을 표시했어요';paths[0]=(k===6?path:sets[0]).slice(0,k===6?4:sets[0].length)}
if(v==='clear')reset();if(v==='next'){level++;started=Date.now();matchKey=uid();ranked=false;make()}if(typeof v==='number')move(v,true)};
function track(e,start){if(done||busy)return;let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.tiles button');if(!el||!box.contains(el))return;let i=+el.dataset.act;if(!start&&paths[active]?.at(-1)===i)return;if(start||i!==paths[active]?.at(-1))impact('pick',0,i%3);move(i,start);draw()}
box.onpointerdown=e=>{if(!busy&&!done&&e.target.closest('.tiles button')){drag=true;box.setPointerCapture(e.pointerId);track(e,true)}};
box.onpointermove=e=>{if(drag)track(e,false)};box.onpointerup=box.onpointercancel=()=>drag=false;
const ink=['#69eddb','#ff9a67','#bb99ff','#ffe16b','#f88053','#80baff'];
render=()=>line('STAGE '+level,bot?botLabel()+' '+(tier(3,1.65,.80)*n*n).toFixed(1)+'초':n+' × '+n,paths.flat().length+' / '+n*n)+board(n*n,i=>{
let j=paths.findIndex(p=>p.includes(i)),t=k===2?ends(i):clues.indexOf(i),p=paths[j]||[],idx=p.indexOf(i),col=ink[k===6?0:j<0?t:j];
let dirs=j<0?'':join([p[idx-1],p[idx+1]].filter(v=>v!==undefined),v=>'<i class="d'+(v===i-1?'l':v===i+1?'r':v<i?'u':'b')+'"></i>');
return [dirs+(t>=0?'<b>'+(k===2?'◆●▲★✚■'[t]:t+1)+'</b>':p.at(-1)===i?'<i class="end"></i>':''),j>=0?'traced':'','--ink:'+(col||'#fff')]},'paths')+note(mark||(k===2?'같은 기호를 잇고 모든 칸을 채우세요':'1부터 숫자 순서대로 모든 칸을 지나세요'))+(live&&done?'':done?button('다음 퍼즐 →','next','go'):line(button('되돌리기','undo'),button('첫 길 보기','hint'),button('비우기','clear')))
}
if(k===3){
n=3;let boardState=[-2,-1,-3,0,-4,0,0,4,0,3,1,2],hands=[[],[]],source=null,turn=0,records=[],lastMove=-1;
const letters=['','王','車','象','卒','將'],hand=p=>hands[p===1?0:1];
function moves(b,p){let out=[];for(let i=0;i<12;i++)if(b[i]*p>0){
let t=Math.abs(b[i]);for(let j=0;j<12;j++){let dx=Math.abs(i%3-j%3),dy=Math.floor(i/3)-Math.floor(j/3);
if(b[j]*p<=0&&Math.max(dx,Math.abs(dy))===1&&(t===1||t===5||t===2&&dx*Math.abs(dy)===0||t===3&&dx*Math.abs(dy)===1||t===4&&dy===p&&!dx))out.push([i,j])}}
hand(p).forEach((_,h)=>b.forEach((x,j)=>{if(!x&&(p===1?j>=3:j<9))out.push([-h-1,j])}));return out}
function apply(b,[i,j],p,real){
let piece=i<0?hand(p)[-i-1]*p:b[i],taken=b[j];
if(real&&i<0)hand(p).splice(-i-1,1);if(i>=0)b[i]=0;
if(real&&taken&&Math.abs(taken)!==1)hand(p).push(Math.abs(taken)===5?4:Math.abs(taken));
b[j]=piece===p*4&&(p===1?j<3:j>=9)?5*p:piece;
if(taken===-p||b.some((x,h)=>x===-p&&(p===1?h>=9:h<3)))return true;return false}
function place(m,p){
const [i,j]=m,from=i<0?hand(p)[-i-1]:Math.abs(boardState[i]),coord=x=>'ABC'[x%3]+(4-Math.floor(x/3));
records.push('<div><small>'+String(turn+1).padStart(2,'0')+'</small> '+(p===1?playerLabel():live?L('친구','Friend'):botLabel())+'　'+letters[from]+' '+(i<0?'＋':coord(i)+' → ')+coord(j)+(boardState[j]?' × '+letters[Math.abs(boardState[j])]:'')+'</div>');
lastMove=j;if(apply(boardState,m,p,true)||!moves(boardState,-p).length){end(p===1?'왕좌를 차지했어요!':botLabel()+' 승리');return true}if(++turn>=60){end('60수 무승부');return true}}
function reply(v){
 if(!Array.isArray(v)||v.length!==2||!v.every(Number.isInteger))return end('수신 오류');
 const m=moves(boardState,-1).find(([x,y])=>x===(v[0]<0?v[0]:11-v[0])&&y===11-v[1]);
 if(!m)return end('잘못된 이동');
 place(m,-1)
}
if(live&&me)exchange(undefined,reply);
act=v=>{if(typeof v==='string'){source=-Number(v.slice(1))-1;return}
if(boardState[v]>0){source=source===v?null:v;return}
let m=moves(boardState,1).find(([i,j])=>i===source&&j===v);if(!m)return;source=null;if(live){exchange(m,reply,false,()=>place(m,1));return}if(place(m,1))return;
let best=-Infinity,ai;for(let a of moves(boardState,-1)){let b=boardState.slice(),score=Math.random()*tier(20,3,1)+[0,100,4,3,2,6][Math.abs(b[a[1]])];if(apply(b,a,-1,false))score+=1000;
if(moves(b,1).some(([,j])=>b[j]===-1))score-=200;if(b[a[1]]===-1&&a[1]>=9)score+=20;if(difficulty===0&&Math.random()<.55)score=Math.random()*28;if(difficulty===2)score-=moves(b,1).reduce((mx,[,j])=>Math.max(mx,[0,100,4,3,2,6][Math.abs(b[j])]),0);if(score>best){best=score;ai=a}}
busy=true;
setTimeout(()=>{
 if(gen!==serial||!box.isConnected||done)return;
 busy=false;place(ai,-1);impact('stone');draw()
},700)};
const L=(a,b)=>lang==='en'?b:a;
const tile=(x)=>{
 const z=Math.abs(x),arrows=['','01234567','0246','1357','0','01234567'][z];
 return '<b class="piece">'+letters[z]+'<small>'+['','왕','차','상','졸','장'][z]+'</small>'+join([...arrows],d=>'<i aria-hidden="true" style="--angle:'+d*45+'deg"></i>')+'</b>'
};
function reserve(p){
 return '<div class="bench"><strong>'+(p===1?L('내 포로','My captures'):L('상대 포로','Their captures'))+'</strong>'+(hand(p).length?join(hand(p),(z,i)=>p===1?button(letters[z],'h'+i,source===-i-1?'go':''):'<span>'+letters[z]+'</span>'):'<small>'+L('아직 잡은 말이 없어요','No captures yet')+'</small>')+'</div>'
}
render=()=>{
 let targets=moves(boardState,1).filter(a=>a[0]===source).map(a=>a[1]);
 let grid=board(12,i=>[boardState[i]?tile(boardState[i]):'',(boardState[i]>0?'gold':'blue')+(source===i?' picked':targets.includes(i)?' legal':'')+(lastMove===i?' arrived':'')],'royal');
 return '<div class="duo court"><section><div class="turnbar"><strong>MOVE '+String(Math.min(turn+1,60)).padStart(2,'0')+' / 60</strong><span>'+(done|| (busy?(live?L('친구 차례','Friend’s turn'):L('AI 생각 중…','AI is thinking…')):source==null?L('내 차례 · 말을 선택하세요','Your turn · select a piece'):L('빛나는 칸으로 이동하세요','Choose a highlighted square')))+'</span></div>'+reserve(-1)+grid+reserve(1)+'</section><aside><h4>'+L('대국 기록','Move history')+'</h4><div class="ledger">'+(records.slice().reverse().join('')||L('첫 수를 기다리고 있어요','Waiting for the first move'))+'</div><h4>'+L('말의 이동','Movement')+'</h4>'+join([1,2,3,4,5],z=>'<div class="keyline"><strong>'+letters[z]+'</strong>'+[null,L('왕 · 모든 방향','King · any direction'),L('차 · 상하좌우','Rook · orthogonal'),L('상 · 대각선','Elephant · diagonal'),L('졸 · 앞으로','Pawn · forward'),L('장 · 모든 방향','Promoted · any direction')][z]+'</div>')+'<p>'+L('한 번에 한 칸씩 움직여요. 상대 왕을 잡거나 적진 끝줄에서 내 왕이 한 턴 버티면 이겨요.','Move one square. Capture their king or keep yours on their back rank for a turn.')+'</p></aside></div>'
}

}
if(k===4||k===5){
let hit=k===4,round=1,points=[0,0],limit,deck,hands,log=[],mine=seq(9),enemy=seq(9),cpu,spent=false;
const pop=a=>a.splice(Math.floor(Math.random()*a.length),1)[0];
function deal(){spent=false;
 if(live){
  if(!hit){cpu=null;return}
  let seed=(parseInt(room.slice(-8),16)+round*871)>>>0;
  const take=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
  limit=13+take(7);const pack=seq(24).map(i=>i%6+1),pull=()=>pack.splice(take(pack.length),1)[0];
  hands=[[pull(),pull()],[pull(),pull()]];if(me)hands.reverse();
  deck=pack.filter((_,i)=>i%2===me);return
 }
 if(hit){limit=13+Math.floor(Math.random()*7);deck=seq(24).map(i=>i%6+1);hands=[[pop(deck),pop(deck)],[pop(deck),pop(deck)]]}else if(difficulty===1)cpu=pop(enemy);else{
 const wantHigh=(round%3!==0)===(difficulty===2);
 const sorted=[...enemy].sort((a,b)=>wantHigh?b-a:a-b);
 cpu=sorted[Math.floor(Math.random()*Math.min(difficulty===2?2:3,enemy.length))];enemy.splice(enemy.indexOf(cpu),1)
}}
deal();
function finish(d,gain){if(d)points[d>0?0:1]+=gain;spent=true;if(round===(hit?5:9))end(points[0]===points[1]?'무승부':points[0]>points[1]?'승리!':botLabel()+' 승리')}
act=v=>{if(spent){if(v==='deal'){round++;deal()}return}
if(live){
 if(hit){
  let m=hands[0];if(v==='hit'&&deck.length){m.push(pop(deck));if(sum(m)<limit&&deck.length)return}
  exchange(m,a=>{
   if(!Array.isArray(a)||a.length<2||a.length>12||!a.every(x=>Number.isInteger(x)&&x>=1&&x<=6))return end('카드 오류');
   hands[1]=a;
   let x=sum(m)>limit?-1:sum(m),y=sum(a)>limit?-1:sum(a),d=x-y||(x<0?0:a.length-m.length);
   log.unshift(playerLabel()+' '+sum(m)+' · 친구 '+sum(a)+' · '+(!d?'무승부':d>0?'승리':'패배'));finish(d,Math.max(x,y)===limit?2:1)
  },true)
 }else if(mine.includes(v)){
  mine.splice(mine.indexOf(v),1);
  exchange(v,c=>{
   if(!enemy.includes(c))return end('카드 오류');
   enemy.splice(enemy.indexOf(c),1);cpu=c;let d=(v-c)*(round%3?1:-1);
   log.unshift([round,v,c,d]);finish(d,1)
  },true)
 }
 return
}
if(hit){
let [m,a]=hands;if(v==='hit'){m.push(pop(deck));if(sum(m)<limit)return}
while(sum(a)<limit-tier(5,3,2)&&deck.length)a.push(pop(deck));
let x=sum(m)>limit?-1:sum(m),y=sum(a)>limit?-1:sum(a),d=x-y||(x<0?0:a.length-m.length);finish(d,Math.max(x,y)===limit?2:1);
log.unshift(playerLabel()+' '+sum(m)+' · '+botLabel()+' '+sum(a)+'　'+(!d?'무승부':d>0?'승리':'패배'))
}else if(mine.includes(v)){mine.splice(mine.indexOf(v),1);let d=(v-cpu)*(round%3?1:-1);log.unshift([round,v,cpu,d]);finish(d,1)}
};
const cards=(arr,mask)=>'<div class="fan">'+join(arr,(x,i)=>'<b class="'+(mask&&i?'backcard':'')+'">'+(mask&&i?'✦':x)+'</b>')+'</div>';
render=()=>line(playerLabel()+' '+points[0]+'점','R '+round+' / '+(hit?5:9),botLabel()+' '+points[1]+'점')+(hit?
'<div class="felt">'+note(botLabel()+' · '+(spent?sum(hands[1]):'한 장 공개'))+cards(hands[1],!spent)+'<h2>목표 '+limit+'</h2>'+cards(hands[0],false)+note('내 합계 '+sum(hands[0])+' · 남은 카드 '+deck.length)+'</div>'+(spent?log.map(note).join(''):line(button('한 장 더','hit','go'),button('멈추기','stay'))):
'<div class="duotable"><div class="tilecard '+(cpu%2?'white':'')+'">'+(done||live&&spent?cpu:'?')+'</div>'+note(botLabel()+' · '+(cpu===null?'동시에 카드를 선택해요':cpu%2?'백 (홀수)':'흑 (짝수)'))+'<h2>'+(round%3?'높은 수 승리 ↑':'낮은 수 승리 ↓')+'</h2></div><div class="hand">'+join(mine,i=>button(i,i,'tilecard '+(i%2?'white':'')))+'</div>'+join(log,([r,v,c,d])=>note(r+'회　'+playerLabel()+' '+v+'　'+botLabel()+' '+(done||live?c:c%2?'백':'흑')+'　'+(!d?'무승부':d>0?'승리':'패배'))))+(spent&&!done?button('다음 라운드','deal','go'):'')
}
draw()
}
return {run,art,titles,colors,rules}
})();
