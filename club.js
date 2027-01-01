const service='https://hanpangak-play-627.auburnpumpkin512.chatgpt.site/api';
const kakaoKey='6d583e0d79dd3496701a9238e9a929a4';
if(kakaoKey){
 const sdk=document.createElement('script');
 sdk.src='https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
 sdk.integrity='sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';
 sdk.crossOrigin='anonymous';
 sdk.onload=()=>Kakao.init(kakaoKey);document.head.append(sdk)
}
let blockedUntil=0,statsMap={},challenge='',participant='',inviteUrl='';
function guard(ms=1100){blockedUntil=Math.max(blockedUntil,performance.now()+ms)}
for(const type of ['pointerdown','mousedown','click','keydown','touchstart']){
 document.addEventListener(type,e=>{
  if(performance.now()<blockedUntil){
   if(type==='pointerdown'||type==='keydown'&&e.repeat)guard(220);
   e.preventDefault();e.stopImmediatePropagation()
  }
 },{capture:true,passive:false})
}
async function postGame(channel,slot,payload,match){
 const res=await fetch(service,{method:'POST',body:JSON.stringify({channel,slot,payload,match}),credentials:'omit',signal:AbortSignal.timeout(13000)});
 if(!res.ok)throw Error('offline');
 return res.json()
}
async function scores(id,value,out){
 try{
  let voter=get('voter','')||uid();save('voter',voter);
  const rows=await postGame('stars_v1',value?id+'_'+voter:undefined,value);
  statsMap=Object.fromEntries(rows.map(x=>[+x.game,x]));
  if(out)out.textContent='별점 반영 완료 · 평균 '+(+statsMap[id].rating).toFixed(1);
  if($('#catalog'))catalog()
 }catch{if(out)out.textContent='이 기기에만 저장됐어요.'}
}
function rating(el){
 const id=g,wrap=document.createElement('div');
 wrap.className='rating';
 wrap.innerHTML='<strong>이번 게임은 어땠나요?</strong><div>'+[1,2,3,4,5].map(n=>`<button aria-label="${n}점" data-rate="${n}">★</button>`).join('')+'</div><small></small>';
 function paint(n){wrap.querySelectorAll('button').forEach(b=>b.classList.toggle('gold',+b.dataset.rate<=n))}
 paint(get('star'+id,0));
 wrap.onclick=e=>{let n=+e.target.dataset.rate;if(!n)return;save('star'+id,n);paint(n);scores(id,n,wrap.querySelector('small'))};
 el.append(wrap)
}
// Result-page display ad: separate from game controls, one request per match.
let lastResultAdMatch='';
function clearResultAd(){
 document.querySelectorAll('.resultAd,.gameReviews').forEach(el=>el.remove())
}
function mountResultAd(anchor){
 if(!anchor.isConnected||!matchKey||lastResultAdMatch===matchKey||!/^\d+$/.test(rankAdSlot))return;
 clearResultAd();
 const ad=document.createElement('section');
 ad.className='resultAd';ad.setAttribute('data-no-localize','');
 const label=document.createElement('small');label.textContent=lang==='en'?'Advertisement':'광고';
 const ins=document.createElement('ins');
 ins.className='adsbygoogle';ins.style.display='block';ins.dataset.adClient='ca-pub-2467262554533580';ins.dataset.adSlot=rankAdSlot;ins.dataset.adFormat='horizontal';ins.dataset.fullWidthResponsive='true';
 ad.append(label,ins);anchor.after(ad);
 lastResultAdMatch=matchKey;
 try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{}
}
function showResult(box,t){
 if(!box.isConnected||document.querySelector('dialog[open]'))return;
 let d=document.createElement('dialog');d.className='report resultReport';
 d.innerHTML='<small>한판각　/　'+names[g]+'</small><h2></h2><button class="hot">한 판 더</button><button>결과 이미지 저장</button><button>친구 초대</button><button>기록 보기</button><button>게임 목록</button>';
 d.querySelector('h2').textContent=t;
 if(room)d.querySelector('button').textContent='친구와 재대결';
 const actions=[()=>{if(room){room=room.slice(0,24)+((parseInt(room.slice(-8),16)+1)>>>0).toString(16).padStart(8,'0');play()}else openGame(g)},()=>resultImage(t),()=>{$('.invite').hidden=false;$('.invite').scrollIntoView({block:'center'})},()=>{},()=>home()];
 const dismiss=()=>{box.classList.remove('resultBoardHidden');clearResultAd();d.remove()};
 d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(i!==1)dismiss();actions[i]()});
 rating(d);box.after(d);d.querySelector('h2').after(resultRanks(g));d.onclose=dismiss;
 // Use an ordinary in-page results screen rather than an ad over the game board.
 box.classList.add('resultBoardHidden');d.show();mountResultAd(d);mountGameReviews(d,g);d.scrollIntoView({block:'start'})
}
function complete(box,t,modal=false){
 stopDuelClock();
 guard();impact('end',.12);box.classList.add('cool');
 const label=String(t).replace(/<[^>]*>/g,' ').slice(0,120);
 if(room){$('.invite').remove();installInvite(g,'')}else if(bot&&!isSolo(g)&&$('.invite')&&!$('.invite .host')){$('.invite').remove();installInvite(g,'');$('.invite').hidden=true}
 if(challenge){
  const share=$('.invite .sendRecord');
  if(share){share.hidden=false;share.textContent='내 기록 비교하기';share.onclick=()=>{share.hidden=true;reportScore(label)}}
 }
 if(!modal){
  const ranks=resultRanks(g),actions=box.querySelector('.choices');
  if(actions)actions.before(ranks);else box.append(ranks);
  rating(box);mountResultAd(box);mountGameReviews(box,g)
 }
 setTimeout(()=>{if(!box.isConnected)return;box.classList.remove('cool');if(modal)showResult(box,label)},1100)
}
async function reportScore(t){
 const id=challenge,who=participant,el=$('.invite output');
 if(!el||!id)return;el.textContent='친구 기록을 기다리는 중…';
 try{
 let rows=await postGame(id,who,t);
 for(let k=0;k<60&&el.isConnected&&id===challenge;k++){
  el.textContent=rows.slice(-5).map(([key,value])=>(key===who?(ticket()&&profileName()||'나'):'친구')+' · '+String(value).slice(0,120)).join('\n');
  if(rows.length>=2)return;
  await wait(2500);rows=await postGame(id)
 }
 }catch{el.textContent='친구 기록을 불러오지 못했어요.'}
}
function installInvite(id,join){
 const versus=!isSolo(id),token=join||uid(),base=location.origin+location.pathname;
 challenge=versus?'':'duel_'+id+'_'+token;participant=uid();
 inviteUrl=base+'#'+id+'-'+token;
 const el=document.createElement('div');el.className='invite';
 el.innerHTML=`<strong>${versus?'친구와 1대1':'친구와 기록 비교'}</strong><input aria-label="초대 링크" readonly><button>링크 복사</button><button class="talk">${talkIcon}카카오톡으로 초대</button><output></output>`;
 $('.stage').append(el);
 const field=el.querySelector('input'),out=el.querySelector('output'),[copyBtn,talk]=el.querySelectorAll('button');
 field.value=inviteUrl;field.onclick=()=>field.select();
 if(versus&&!join){
  const host=document.createElement('button');host.textContent='초대 방 열기';
  el.prepend(host);host.onclick=()=>{connect('',false,token)};
  out.textContent='초대 방을 열고 링크를 보내세요. 진행 중인 판은 종료돼요.'
 }else if(!versus){
  out.textContent='링크를 보낸 뒤 두 사람 모두 게임을 끝내고 내 기록 비교하기를 누르세요.';
  const send=document.createElement('button');send.className='sendRecord';send.hidden=true;el.append(send)
 }
 if(versus&&!join){
  const launch=el.querySelector('button:first-child');
  if(launch)launch.classList.add('host')
 }
 const copyLink=async()=>{try{await navigator.clipboard.writeText(field.value);out.textContent='링크 복사 완료'}catch{field.select();out.textContent='선택한 주소를 복사해 주세요.'}};
 copyBtn.onclick=copyLink;
 talk.onclick=async()=>{
  const url=field.value,text='한판각 · '+names[id]+' 같이 할래?';
  try{
   if(window.Kakao?.isInitialized()){
    const link={webUrl:url,mobileWebUrl:url};
    await Kakao.Share.sendDefault({objectType:'text',text:'한판각 · '+names[id]+'\n'+(versus?'친구가 대전 방에 초대했어요. 한 판 할까요?':'친구와 기록을 겨뤄 보세요!'),link,buttons:[{title:versus?'대전 방 입장':'같이 플레이',link}]});
    return
   }
   if(navigator.share){out.textContent='공유 목록에서 카카오톡을 선택하세요.';return await navigator.share({title:'한판각',text,url})}
  }catch(e){if(e.name==='AbortError')return}
  await copyLink();out.textContent+=' · 카카오톡 대화창에 붙여넣어 주세요.'
 }
 if(versus&&!join){
  const btn=el.querySelector('.host');
  const send=talk.onclick;
  talk.onclick=()=>{if(btn?.isConnected){out.textContent='초대를 보낸 다음 초대 방 열기를 눌러 주세요.'}return send()}
 }
}
const gallery=[];
function poster(i){
 if(gameIcons.has(i))return gallery[i]??=gameIcons.render(i);
 if(i>=58)return Arena.art[i-58];
 if(gallery[i])return gallery[i];
 const c=Arena.colors[(i+Math.floor(i/5))%7],ink='#131c36';
 const kinds='people map cards push target coin flag cards mask time cards tug coin time people drop map mask wheel coin rock tower pen chat cards wine coin wave push bomb mind aim tower lock map people steps aim tug time target cat bridge eye wave line arrows bomb map maze cards chat pen eye cards mask time maze'.split(' ');
 const k=kinds[i],repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
 const path=(d,w=12,col=ink)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const circ=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const label=(s,y=24,z=72,col=ink)=>`<text x="0" y="${y}" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" font-size="${z}" fill="${col}">${s}</text>`;
 const group=(x,y,a,s,body)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`;
 const ivory='#fff6df',dark='#222e51',lit='url(#shine)';
 const slab=(w,h,r,f)=>`<rect x="${-w/2}" y="${-h/2+10}" width="${w}" height="${h}" rx="${r}" fill="#070d20"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#ffffff65" stroke-width="3"/>`;
 const disc=circ(0,9,108,'#060e21')+circ(0,0,108,lit)+circ(0,0,93,dark)+circ(0,0,86,c);
 const arrow=path('M-75 0H75M35 -40L75 0L35 40',17);
 const figurine=circ(0,-35,32,ivory)+path('M-39 49Q-39 -2 0 0Q39 -2 39 49Z',18,ivory);
 let body=disc;
 if(k==='cards')body=repeat(3,j=>group((j-1)*109,j===1?-15:16,(j-1)*17,1,slab(134,185,18,[ivory,dark,c][j])+label(({2:'DNA',7:'AB?',10:'375',24:'123',50:'729',54:'◆◆◇'})[i][j],24,78,j===1?c:ink)));
 else if(['time','target','aim','wheel','coin','push','eye'].includes(k)){
  if(k==='time')body+=repeat(12,j=>group(0,0,30*j,1,path('M0 -77v9',5)))+path('M0 -52V0L40 18')+circ(0,0,10,ink)+label(i===9?'10':i===56?'₩':'',50,28);
  if(k==='coin')body=group(-107,28,-20,.78,disc)+group(102,-28,25,.8,disc)+disc+label(({5:'×2',12:'₩',19:'½',26:'100'})[i],20,61);
  if(k==='aim'||k==='target')body+=circ(0,0,61,ink)+circ(0,0,42,ivory)+circ(0,0,19,ink)+group(66,-63,-44,1,path('M-86 0H95M30 0L70 -25M30 0L70 25',12,'#60efd3'));
  if(k==='push')body=group(0,0,0,'1 .65',disc+circ(0,-22,79,ink)+circ(0,-36,67,'#be2948')+circ(0,-58,67,'#60efd3')+label('!',-32,76,ivory));
  if(k==='eye')body=`<path d="M-185 0Q0 -193 185 0Q0 193 -185 0" fill="${ivory}"/>`+circ(0,0,85,c)+circ(0,0,48,ink)+circ(-17,-22,16,ivory);
  if(k==='wheel')body+=circ(0,0,78,dark)+path('M-70 -22L0 0L70 -22M0 0V77',23,c)+circ(0,0,30,ivory)
 }else if(['map','maze','steps','bridge','tower','flag','line'].includes(k)){
  body=group(0,0,-29,'1 .68',repeat(25,j=>{
    let x=j%5,y=Math.floor(j/5),h=k==='tower'||k==='steps'?Math.max(0,4-x-y)*34:0;
    return group((x-2)*62,(y-2)*62-h,0,1,slab(56,56,8,(j+i)%4===0?ivory:(j*7+i)%5<2?dark:c))
  })+(k==='maze'?path('M-120 120V0H-60V-120H60V60H120',14,'#60efd3'):''));
  if(k==='map'||k==='flag')body+=path('M0 22V-104L90 -76L0 -50',15,ivory)+circ(0,25,17,'#60efd3')
 }else if(k==='people'||k==='mind')body=repeat(3,j=>group((j-1)*118,j===1?-12:15,0,j===1?1.2:.84,slab(128,162,55,j===1?dark:c)+(j===1?label('?',30,88,c):figurine)));
 else if(k==='tug')body=path('M-220 18Q0 -22 220 18',22,ivory)+group(-120,0,0,.74,disc+arrow)+group(120,0,180,.74,disc+arrow);
 else if(k==='wine')body=repeat(3,j=>group((j-1)*113,0,(j-1)*12,1,path('M-45 -83Q-50 15 0 15Q50 15 45 -83ZM0 15V88M-34 88H34',9,ivory)+path('M-28 -49Q0 42 28 -49Z',18,j===1?'#60efd3':c)));
 else if(k==='pen')body=slab(252,185,15,ivory)+path('M-80 31Q-59 -46 -30 15T15 11',10,dark)+group(83,-25,36,1,slab(48,197,9,c)+path('M-18 98L0 125L18 98Z',10));
 else if(k==='bomb')body=path('M0 -60Q30 -180 111 -81',12,ivory)+circ(110,-85,23,'#ff9460')+disc+label(i===47?'?':'!',30,91);
 else if(k==='lock')body=path('M-65 -30V-65A65 65 0 0 1 65 -65V-30',23,ivory)+group(0,37,0,1,slab(218,151,25,lit)+circ(0,-15,26,ink)+path('M0 0V36',23));
 else if(k==='arrows')body=group(0,-51,0,1,slab(250,84,18,c)+arrow)+group(0,51,180,1,slab(250,84,18,ivory)+arrow);
 else if(k==='wave')body=slab(324,165,34,dark)+repeat(17,j=>group((j-8)*17,0,0,1,slab(10,16+Math.abs(Math.sin((j+i)*.72))*98,5,j%3?c:ivory)));
 else if(k==='chat')body=group(-70,-30,-7,1,slab(184,121,38,ivory)+label('…',5))+group(72,32,9,1,slab(173,123,38,c)+label('?',25));
 else body=(k==='cat'?path('M-81 -42L-92 -105L-28 -69M81 -42L92 -105L28 -69',29,c):'')+(k==='rock'?slab(195,157,65,lit):disc)+circ(-39,-10,13,ink)+circ(39,-10,13,ink)+path(k==='mask'?'M-24 42L24 23':'M-24 24Q0 49 24 24',9);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320"><defs><linearGradient id="shine" x2=".6" y2="1"><stop stop-color="white"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="600" height="320" fill="#151d36"/><g opacity=".21" stroke="${c}" fill="none">${repeat(10,j=>`<circle cx="300" cy="160" r="${125+j*24}"/>`)}</g>${group(300,163,(i%5-2)*5,.96,body)}</svg>`;
 return gallery[i]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}

let viewMap={};
async function loadViews(id){
 try{
  const rows=await postGame('views_v1',id===undefined?undefined:id+'_'+uid(),id);
  if(!Array.isArray(rows)||!rows.every(r=>r&&typeof r.game!=='undefined'&&typeof r.views==='number'))return;
  viewMap=Object.fromEntries(rows.map(r=>[Number(r.game),r.views]));
  if($('#catalog')&&sort===0)catalog()
 }catch{}
}
function recordView(id){loadViews(id)}
function cardRating(i){
 const rating=Math.max(0,Math.min(5,Number(statsMap[i]?.rating||0))),rated=Number(statsMap[i]?.votes||0)>0;
 if(!rated||!Number.isFinite(rating)||rating<1)return '';
 const rounded=Math.round(rating*10)/10;
 return '<span class="cardRating" aria-label="'+('별점 '+rounded.toFixed(1)+' / 5')+'"><span class="starTrack" aria-hidden="true">'+Array.from({length:5},(_,j)=>'<span class="cardStar"><span style="width:'+Math.max(0,Math.min(100,Math.round((rounded-j)*100)))+'%">★</span>★</span>').join('')+'</span><b>'+rounded.toFixed(1)+'</b></span>'
}

let pendingResultRank;
function trackResultRank(request){
 pendingResultRank={key:matchKey,game:g,promise:request.then(data=>{
  championStamp=0;championMap=null;featuredRankAt=0;
  return data
 }).catch(()=>null)}
}
function resultRanks(id,lobbyOnly=false){
 const en=lang==='en', tr=(ko,eng)=>en?eng:ko;
 const activity=[17,22].includes(id),solo=!!soloMetrics[id],local=!isSolo(id)&&!room&&!bot;
 const mode=activity?'participation':solo?'solo':room||local?'friend':'ai';
 const label=activity?tr('참여 랭킹','Plays'):solo?tr('최고 기록 랭킹','Personal bests'):mode==='friend'?tr('친구전 랭킹','Friends'):tr('AI전 랭킹','Against AI');
 const root=document.createElement('section');
 root.className='endRanks';root.setAttribute('data-no-localize','');
 root.innerHTML='<div class="erHead">'+I('Trophy')+label+'<span>TOP 10</span></div><div class="erMine" role="status"></div><div class="erList"></div>';
 if(mode==='ai'&&!isSolo(id)){
  const note=document.createElement('div');
  note.style.cssText='font-size:12px;line-height:1.5;padding:8px 12px;color:#bcd4df;word-break:keep-all';
  note.textContent=practiceAI()?tr(levels[difficulty]+' 난이도는 연습 경기예요. 어려움에서 이긴 경기만 AI전 랭킹에 반영돼요.','This is a practice match. Only wins on Hard count toward the AI leaderboard.'):aiRankNotice();
  root.querySelector('.erHead').after(note)
 }
 const mine=root.querySelector('.erMine'),list=root.querySelector('.erList');
 mine.textContent=tr('순위 확인 중…','Loading ranks…');
 const pending=!lobbyOnly&&pendingResultRank?.game===id&&pendingResultRank.key===matchKey?pendingResultRank.promise:null;
 const value=n=>solo?formatSolo(id,n).replace('점',tr('점','pts')):Number(n).toLocaleString()+(activity?tr('회',' plays'):tr('승',n===1?' win':' wins'));
 const place=n=>en?'#'+n:n+'위';
 async function loadRanks(){
  const saved=await pending;
  const data=saved||await memberRequest('ranks',{game:id,mode});
  if(!root.isConnected)return;
  mine.textContent=local?tr('한 기기 대전은 순위에 반영되지 않아요.','Local matches are unranked.'):
   !ticket()||data.expired?tr('로그인하면 내 순위도 볼 수 있어요.','Sign in to see your rank.'):
   sessionStorage.getItem('hp-needs-nick')?tr('닉네임을 설정하면 기록이 등록돼요.','Choose a nickname to join the rankings.'):
   tr('내 순위  ','My rank  ')+(data.position?place(data.position):tr('미등록','Unranked'))+(data.mine!=null?'  ·  '+value(data.mine):'');
  if(pending&&!saved)mine.append(document.createElement('br'),tr('이번 기록 저장을 확인하지 못했어요.','Save unconfirmed.'));
  if(!data.rows.length)list.textContent=tr('아직 등록된 기록이 없어요.','No entries yet.');
  for(const [i,row] of data.rows.entries()){
   const line=document.createElement('div');
   line.className='erRow'+(Number(row.is_me)?' erMe':'');
   for(const text of [place(row.position||i+1),row.name,value(solo?row.record:row.wins)]){
    const field=document.createElement('span');field.textContent=text;line.append(field)
   }
   line.children[1].insertAdjacentHTML('afterbegin',podiumMedal(row.position||i+1)+avatarMarkup(row));
   list.append(line)
  }
 }
 loadRanks().catch(()=>{mine.textContent=pending?tr('저장 여부와 순위를 확인하지 못했어요.','Save and rank unavailable.'):tr('순위를 불러오지 못했어요.','Rankings unavailable.')});
 return root
}

// Keep the numeric position visible alongside the podium medal.
function podiumMedal(place){
 const palette=[null,['#ffed9c','#eca623','#87500b'],['#f1f7ff','#a7bed7','#435776'],['#ffd4aa','#d78650','#743817']][Number(place)];
 if(!palette)return '';
 const [light,base,ink]=palette;
 return `<svg class="podiumMedal" aria-hidden="true" viewBox="0 0 24 28"><path fill="#648eff" d="M2 1h7l6 11H8z"/><path fill="#ff627e" d="M22 1h-7L9 12h7z"/><circle cx="12" cy="17" r="10" fill="${base}"/><circle cx="12" cy="17" r="8.5" fill="none" stroke="${light}" stroke-width="1.6"/><path fill="${ink}" d="M12 11l1.8 3.7 4.2.6-3 3 .7 4.1-3.7-2-3.7 2 .7-4.1-3-3 4.2-.6z"/></svg>`
}
