// Single-player best records. Lower errors rank first; scores rank highest first.
const soloMetrics={0:{unit:'개 적중',max:20},1:{unit:'km',low:true,max:20016},4:{unit:'점',max:500},5:{unit:'점',max:2610},6:{unit:'점',max:10000},10:{unit:'점',max:1500},11:{unit:'점',max:10000},12:{unit:'%',low:true,max:10000000,scale:100},13:{unit:'ms',low:true,max:30000},20:{unit:'회',max:1000000},21:{unit:'층',max:1000000}};
function formatSolo(i,v){
 const m=soloMetrics[i];if(!m||v==null||!Number.isFinite(+v))return '기록 없음';
 const n=Number(v)/(m.scale||1);
 return n.toLocaleString(lang==='en'?'en-US':'ko-KR',{maximumFractionDigits:m.scale?2:0})+' '+m.unit
}
function saveSoloRecord(i,value){
 const m=soloMetrics[i],v=Math.round(Number(value)),local=get('soloPersonal_'+i,{games:0,best:null});
 local.games=(Number(local.games)||0)+1;
 if(m&&value!=null&&Number.isFinite(v)&&v>=0&&v<=m.max){
  if(local.best==null||(m.low?v<local.best:v>local.best))local.best=v;
  save('soloPersonal_'+i,local);
  if(ticket()&&!sessionStorage.getItem('hp-needs-nick')){
   memberRequest('ranks',{game:i,mode:'solo',record:v}).then(()=>{championStamp=0;championMap=null}).catch(()=>{if(g===i&&panel()?.isConnected)panel().insertAdjacentHTML('beforeend','<p class="soloNotice">온라인 기록을 저장하지 못했어요. 이 기기에는 저장됐어요.</p>')})
  }
 }else save('soloPersonal_'+i,local);
 return local
}
function soloLobby(i,box){
 const metric=soloMetrics[i],local=get('soloPersonal_'+i,{games:0,best:null});
 const desc=i===4?'원의 중심, 선의 중점, 각도, 점 개수, 포물선 착지점을 맞혀요. 다섯 종목 각각 100점, 총 500점에 도전하세요.':rules[i];
 box.className='panel lobby soloLobby';
 box.innerHTML='<div class="intro"><img src="'+poster(i)+'" alt=""><div class="brief"><small>싱글</small><h1>'+names[i]+'</h1><p>'+desc+'</p></div></div><div class="soloStart"><div><small>나의 최고 기록</small><strong>'+ (metric?formatSolo(i,local.best):Number(local.games||0)+'회 참여')+'</strong></div><button class="launch" id="soloStart">'+I('Play')+' 기록 도전</button></div>';
 box.querySelector('#soloStart').onclick=()=>{bot=false;play()};
 const board=document.createElement('section');board.className='ladder soloLadder';
 board.innerHTML='<div class="rankTop"><h3>'+I('Trophy')+' '+(metric?'최고 기록 랭킹':'개인 참여 기록')+'</h3></div><div class="rankBody"></div><div class="rankFoot"></div>';
 box.after(board);
 const body=board.querySelector('.rankBody'),foot=board.querySelector('.rankFoot');
 if(!metric){body.textContent='공동 참여 또는 취향 게임에는 승패 랭킹이 없어요.';foot.textContent='이 기기에서 '+Number(local.games||0)+'회 참여';return}
 body.textContent='순위를 불러오고 있어요.';
 foot.innerHTML=ticket()?'내 기록 확인 중…':'로그인하면 랭킹에 도전할 수 있어요. <button onclick="account()">로그인</button>';
 memberRequest('ranks',{game:i,mode:'solo'}).then(({rows,mine,expired})=>{
  if(!board.isConnected)return;
  body.innerHTML=rows.length?rows.map((r,j)=>'<div><b>'+(j+1)+'</b><span data-no-localize>'+esc(r.name)+'</span><strong>'+formatSolo(i,r.record)+'</strong></div>').join(''):'첫 기록의 주인공을 기다리고 있어요.';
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
 const target=type===2?[.5+r*Math.cos(angle*Math.PI/180),.5-r*Math.sin(angle*Math.PI/180)]:[x,y];
 let base=type===0?'<circle cx="'+100*x+'" cy="'+100*y+'" r="25" fill="none" stroke="#60efd3" stroke-width="2" vector-effect="non-scaling-stroke"/>':type===1?olympicLine(x-.25,y+.12,x+.25,y-.12,'#60efd3',3):olympicLine(.5,.5,.92,.5,'#e7f5f1',3)+'<circle cx="50" cy="50" r="1.1" fill="#e7f5f1"/>';
 const name=['원 중심 찍기','선의 중점 찍기','각도 맞추기'][type];
 const [u,v]=(await point('<p class="trialLabel">종목 '+(type+1)+' / 5</p>'+title(name)+txt(type===2?angle+'° · 오른쪽 선부터 반시계 방향으로 재세요.':'오차가 적을수록 고득점!'),olympicSvg(base),1)).map(olympicClamp);
 let error,score,detail,overlay='';
 if(type===2){
  const guessed=(Math.atan2(.5-v,u-.5)*180/Math.PI+360)%360;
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
async function olympicDots(){
 const n=50+rnd(51),cells=A(120);for(let j=cells.length-1;j>0;j--){let k=rnd(j+1);[cells[j],cells[k]]=[cells[k],cells[j]]}
 const dots=cells.slice(0,n).map(c=>{const x=3.5+(c%12)*8+Math.random()*4.2,y=5+Math.floor(c/12)*9+Math.random()*5;return '<circle cx="'+x+'" cy="'+y+'" r="1.15" fill="#6cead2"/>'}).join('');
 const heading='<p class="trialLabel">종목 4 / 5</p>'+title('점 개수 맞추기');
 await next(heading+txt('50~100개의 점을 5초 동안 보여 드려요. 개수를 기억하세요.'),'준비 완료');
 show(heading+'<progress id="dotTime" max="5000" value="5000"></progress>'+olympicField(olympicSvg(dots),1));
 let start=now();while(now()-start<5000){$('#dotTime').value=Math.max(0,5000-(now()-start));await wait(50)}
 const guess=await input(heading+txt('점은 몇 개였나요?'),'50~100',50,100),error=Math.abs(guess-n),score=Math.max(0,100-error*3);
 await next(heading+title(score+'점')+olympicField(olympicSvg(dots),1)+'<div class="olympicCompare"><span>내 답 <b>'+guess+'개</b></span><span>정답 <b>'+n+'개</b></span></div>'+txt('오차 '+error+'개'),'다음 종목');
 return score
}
async function olympicProjectile(){
 const startX=.08,endX=.64+Math.random()*.27,ground=.84,height=.33+Math.random()*.18,visible=.43+Math.random()*.14;
 const pos=t=>[startX+(endX-startX)*t,ground-height*4*t*(1-t)];
 const path=(to)=>{const pts=A(51).map(i=>pos(i/50*to));return 'M'+pts.map(p=>p.map(v=>(v*100).toFixed(3)).join(' ')).join(' L')};
 const groundLine=olympicLine(.03,ground,.97,ground,'#839da3',2),head='<p class="trialLabel">종목 5 / 5</p>'+title('포물선 착지점 맞추기'),ratio=1.6;
 await next(head+txt('공이 날아가다가 중간에 사라져요. 바닥의 착지점을 예상하세요.'),'발사');
 show(head+olympicField(olympicSvg(groundLine+'<path id="trajectory" fill="none" stroke="#6cead2" stroke-width="1.5" vector-effect="non-scaling-stroke"/><ellipse id="flightBall" cx="8" cy="84" rx="1.4" ry="2.2" fill="#ffcf82"/>'),ratio));
 const flightStart=now(),duration=1900;while(now()-flightStart<duration*visible){let t=Math.min(visible,(now()-flightStart)/duration),[x,y]=pos(t);$('#trajectory').setAttribute('d',path(t));$('#flightBall').setAttribute('cx',x*100);$('#flightBall').setAttribute('cy',y*100);await wait(16)}
 const partial='<path d="'+path(visible)+'" fill="none" stroke="#6cead2" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';
 const [u]=await point(head+txt('공이 떨어질 바닥 위치를 누르세요.'),olympicSvg(groundLine+partial),ratio);
 const guess=olympicClamp(u),error=Math.abs(guess-endX),score=Math.max(0,100-Math.round(error*350));
 const full='<path d="'+path(1)+'" fill="none" stroke="#60efd3" stroke-width="2" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>';
 await next(head+title(score+'점')+olympicField(olympicSvg(groundLine+full+partial)+olympicMarker(guess,ground,'guess')+olympicMarker(endX,ground,'answer'),ratio)+olympicLegend()+txt('착지점 오차 '+(error*100).toFixed(1)+'%'),'최종 결과');
 return score
}
