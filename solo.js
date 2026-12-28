// Single-player best records. Lower errors rank first; scores rank highest first.
const soloMetrics={88:{unit:'점',max:3000},89:{unit:'층',max:9999},90:{unit:'점',max:1000},91:{unit:'점',max:100000},1:{unit:'km',low:true,max:20016},4:{unit:'점',max:500},10:{unit:'점',max:1500},45:{unit:'점',max:9999},37:{unit:'점',max:5000},42:{unit:'점',max:6000},46:{unit:'점',max:3000},13:{unit:'ms',low:true,max:30000}};
const soloKey=i=>i===4?'soloPersonal_4_five':'soloPersonal_'+i;
function formatSolo(i,v){
 const m=soloMetrics[i];if(!m||v==null||!Number.isFinite(+v))return '기록 없음';
 const n=Number(v)/(m.scale||1);
 return n.toLocaleString(lang==='en'?'en-US':'ko-KR',{maximumFractionDigits:m.scale?2:0})+' '+m.unit
}
function saveSoloRecord(i,value){
 const m=soloMetrics[i],v=Math.round(Number(value)),local=get(soloKey(i),{games:0,best:null});
 local.games=(Number(local.games)||0)+1;
 if(m&&value!=null&&Number.isFinite(v)&&v>=0&&v<=m.max){
  if(local.best==null||(m.low?v<local.best:v>local.best))local.best=v;
  save(soloKey(i),local);
  if(ticket()&&!sessionStorage.getItem('hp-needs-nick')){
   trackResultRank(memberRequest('ranks',{game:i,mode:'solo',record:v,...(i===4?{edition:5}:{})}))
  }
 }else save(soloKey(i),local);
 if([17,22].includes(i)&&ticket()&&!sessionStorage.getItem('hp-needs-nick'))
  trackResultRank(memberRequest('ranks',{game:i,mode:'participation',match:matchKey}));
 return local
}
function soloLobby(i,box){
 const metric=soloMetrics[i],local=get(soloKey(i),{games:0,best:null});
 const desc=Quartet.has(i)&&lang==='en'?Quartet.list[i-88][3]:i===4?'원의 중심, 선의 중점, 각도, 포물선 착지점, 삼각형 무게중심을 맞혀요. 다섯 종목 각각 100점, 총 500점에 도전하세요.':rules[i];
 box.className='panel lobby soloLobby';
 box.innerHTML='<div class="intro"><img src="'+poster(i)+'" alt=""><div class="brief"><small>싱글</small><h1>'+names[i]+'</h1><p>'+desc+'</p></div></div><div class="soloStart"><div><small>나의 최고 기록</small><strong>'+ (metric?formatSolo(i,local.best):Number(local.games||0)+'회 참여')+'</strong></div><button class="launch" id="soloStart">'+I('Play')+' 기록 도전</button></div>';
 box.querySelector('#soloStart').onclick=()=>{
  const start=()=>{if(box.isConnected&&g===i){bot=false;play()}};
  if(!ticket())return account(false,start,!!metric);
  if(sessionStorage.getItem('hp-needs-nick'))return account(true,start,!!metric);
  start()
 };
 const board=document.createElement('section');board.className='ladder soloLadder';
 board.innerHTML='<div class="rankTop"><h3>'+I('Trophy')+' '+(metric?'최고 기록 랭킹':'개인 참여 기록')+'</h3></div><div class="rankBody"></div><div class="rankFoot"></div>';
 box.after(board);
 const body=board.querySelector('.rankBody'),foot=board.querySelector('.rankFoot');
 if(!metric){const ranks=resultRanks(i,true);board.replaceChildren(ranks);return}
 body.textContent='순위를 불러오고 있어요.';
 foot.innerHTML=ticket()?'내 기록 확인 중…':'로그인하면 랭킹에 도전할 수 있어요. <button onclick="account()">로그인</button>';
 memberRequest('ranks',{game:i,mode:'solo'}).then(({rows,mine,expired})=>{
  if(!board.isConnected)return;
  body.innerHTML=rows.length?rows.map((r,j)=>'<div><b>'+(j+1)+'</b><span data-no-localize>'+podiumMedal(j+1)+avatarMarkup(r)+esc(r.name)+'</span><strong>'+formatSolo(i,r.record)+'</strong></div>').join(''):'첫 기록의 주인공을 기다리고 있어요.';
  if(expired)foot.innerHTML='로그인이 만료됐어요. <button onclick="account()">다시 로그인</button>';
  else if(ticket())foot.innerHTML='<span data-no-localize>'+esc(profileName())+'</span> · 내 기록 '+formatSolo(i,mine)
 }).catch(()=>{if(board.isConnected)body.textContent='순위를 불러오지 못했어요.'})
}

const olympicClamp=(v)=>Math.min(1,Math.max(0,v));
function olympicMarker(x,y,kind){return '<i class="olympicMarker '+kind+'" style="left:'+x*100+'%;top:'+y*100+'%"></i>'}
function olympicLegend(){return '<div class="olympicLegend"><span><i class="guess"></i> 내 답</span><span><i class="answer"></i> 정답</span></div>'}
function olympicField(html,ratio=1){return '<div class="field olympicField" style="aspect-ratio:'+ratio+'">'+html+'</div>'}
function olympicLine(x,y,u,v,color,width=2){return '<line x1="'+x*100+'" y1="'+y*100+'" x2="'+u*100+'" y2="'+v*100+'" stroke="'+color+'" stroke-width="'+width+'" vector-effect="non-scaling-stroke" stroke-linecap="round"/>'}
function olympicSvg(content){return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="olympicArt" aria-hidden="true">'+content+'</svg>'}
async function olympicTarget(type){
 const x=.32+Math.random()*.36,y=.32+Math.random()*.36,angle=25+rnd(125),r=.34;
 const target=type===2?[.5-r*Math.cos(angle*Math.PI/180),.5-r*Math.sin(angle*Math.PI/180)]:[x,y];
 let base=type===0?'<circle cx="'+100*x+'" cy="'+100*y+'" r="25" fill="none" stroke="#60efd3" stroke-width="2" vector-effect="non-scaling-stroke"/>':type===1?olympicLine(x-.25,y+.12,x+.25,y-.12,'#60efd3',3):olympicLine(.5,.5,.08,.5,'#e7f5f1',3)+'<circle cx="50" cy="50" r="1.1" fill="#e7f5f1"/>';
 const name=['원 중심 찍기','선의 중점 찍기','각도 맞추기'][type];
 const [u,v]=(await point('<p class="trialLabel">종목 '+(type+1)+' / 5</p>'+title(name)+txt(type===2?angle+'° · 왼쪽 선부터 시계 방향으로 재세요.':'오차가 적을수록 고득점!'),olympicSvg(base),1)).map(olympicClamp);
 let error,score,detail,overlay='';
 if(type===2){
  const guessed=(Math.atan2(.5-v,.5-u)*180/Math.PI+360)%360;
  error=Math.min(Math.abs(guessed-angle),360-Math.abs(guessed-angle));
  score=Math.max(0,100-Math.round(error));
  detail='내 답 '+guessed.toFixed(1)+'° · 정답 '+angle+'° · 오차 '+error.toFixed(1)+'°';
  overlay=olympicLine(.5,.5,target[0],target[1],'#60efd3',3)+olympicLine(.5,.5,u,v,'#ffb36b',2);
 }else{
  error=Math.hypot(x-u,y-v);score=Math.max(0,100-Math.round(error*350));
  detail='오차 '+(100*error).toFixed(1)+'%';
  overlay=olympicLine(u,v,x,y,'#f0f7f2',1);
 }
 await next('<p class="trialLabel">종목 '+(type+1)+' / 5</p>'+title(name+' · '+score+'점')+olympicField(olympicSvg(base+overlay)+olympicMarker(u,v,'guess')+olympicMarker(...target,'answer'))+olympicLegend()+txt(detail),'다음 종목');
 return score
}
async function olympicProjectile(){
 const startX=.08,endX=.64+Math.random()*.27,ground=.84,height=.33+Math.random()*.18,visible=.43+Math.random()*.14;
 const pos=t=>[startX+(endX-startX)*t,ground-height*4*t*(1-t)];
 const path=(to)=>{const pts=A(51).map(i=>pos(i/50*to));return 'M'+pts.map(p=>p.map(v=>(v*100).toFixed(3)).join(' ')).join(' L')};
 const groundLine=olympicLine(.03,ground,.97,ground,'#839da3',2),head='<p class="trialLabel">종목 4 / 5</p>'+title('포물선 착지점 맞추기'),ratio=1.6;
 await next(head+txt('공이 날아가다가 중간에 사라져요. 바닥의 착지점을 예상하세요.'),'발사');
 show(head+'<div class="flightPrompt"><p id="flightHint">공이 떨어질 위치를 예상하세요.</p><p id="landingHint" aria-hidden="true">공이 떨어질 바닥 위치를 누르세요.</p></div>'+olympicField(olympicSvg(groundLine+'<ellipse id="flightBall" cx="8" cy="84" rx="1.4" ry="2.2" fill="#ffcf82"/>'),ratio));
 const flightStart=now(),duration=1900;while(now()-flightStart<duration*visible){let t=Math.min(visible,(now()-flightStart)/duration),[x,y]=pos(t);$('#flightBall').setAttribute('cx',x*100);$('#flightBall').setAttribute('cy',y*100);await wait(16)}
 const partial='<path d="'+path(visible)+'" fill="none" stroke="#6cead2" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
 // Keep the exact same board and reserve both instruction heights during the transition.
 $('#flightBall').remove();
 const hint=$('.flightPrompt'),box=$('.olympicField');
 hint.classList.add('ready');$('#flightHint').setAttribute('aria-hidden','true');$('#landingHint').removeAttribute('aria-hidden');
 const u=await new Promise(resolve=>{box.onpointerdown=e=>{const rect=box.getBoundingClientRect();box.onpointerdown=null;resolve((e.clientX-rect.left)/rect.width)}});
 const guess=olympicClamp(u),error=Math.abs(guess-endX),score=Math.max(0,100-Math.round(error*350));
 const full='<path d="'+path(1)+'" fill="none" stroke="#60efd3" stroke-width="2" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>';
 await next(head+title(score+'점')+olympicField(olympicSvg(groundLine+full+partial)+olympicMarker(guess,ground,'guess')+olympicMarker(endX,ground,'answer'),ratio)+olympicLegend()+txt('착지점 오차 '+(error*100).toFixed(1)+'%'),'다음 종목');
 return score
}

async function olympicCenter(){
 const a=[.06+Math.random()*.19,.45+Math.random()*.46],b=[.29+Math.random()*.45,.06+Math.random()*.19],c=[.78+Math.random()*.16,.45+Math.random()*.46];
 const center=a.map((v,i)=>(v+b[i]+c[i])/3);
 const poly=[a,b,c].map((p,i)=>olympicLine(...p,...[b,c,a][i],'#60efd3',3)).join('');
 const h='<p class="trialLabel">종목 5 / 5</p>'+title(lang==='en'?'Triangle centroid':'삼각형 무게중심 찍기');
 const [x,y]=await point(h+txt(lang==='en'?'Find the balance point.':'삼각형이 손끝에서 균형을 잡을 지점을 찍으세요.'),olympicSvg(poly),1);
 const err=Math.hypot(x-center[0],y-center[1]),score=Math.max(0,100-Math.round(400*err));
 const med=[a,b,c].map(p=>olympicLine(...p,...p.map((v,i)=>(center[i]*3-v)/2),'#ffffff90',1)).join('');
 await next(h+title(score+'점')+olympicField(olympicSvg(poly+med)+olympicMarker(x,y,'guess')+olympicMarker(...center,'answer'))+olympicLegend()+txt(lang==='en'?'The three medians meet at the centroid.':'꼭짓점과 맞은편 변의 중점을 이은 세 선이 만나는 곳이에요.'));
 return score
}
