const levels=['쉬움','보통','어려움'];
let difficulty=2,bot=false,matchKey='',botStep=0,botCash=100,ranked=false;
const ticket=()=>sessionStorage.getItem('hp-ticket');
function aiRankNotice(){
 return lang==='en'?'Only wins on Hard count toward the AI leaderboard. Easy and Normal are unranked.':'AI전 랭킹에는 어려움에서 이긴 경기만 집계돼요. 쉬움과 보통에서 거둔 승리는 포함되지 않아요.'
}
function practiceAI(){return bot&&!room&&!isSolo(g)&&difficulty!==2}
async function ranking(mode,match){
 const r=await fetch(service+'/ranks',{method:'POST',body:JSON.stringify({mode,game:g,ticket:ticket(),match,difficulty:mode==='ai'&&match?difficulty:undefined}),signal:AbortSignal.timeout(8500)});
 const v=await r.json();
 if(v.expired){clearMember()}
 if(!r.ok)throw Error();
 return v
}
function recordVictory(){
 if(practiceAI()||isSolo(g)||ranked||!ticket()||sessionStorage.getItem("hp-needs-nick")||(!room&&!bot))return;
 ranked=true;
 trackResultRank(ranking(room?'friend':'ai',room||matchKey))
}
function lobby(i,join){
 bot=false;ranked=false;
 if(isSolo(i))return soloLobby(i,panel());
 difficulty=2;
 const box=panel(),single=false,puzzle=i===60||i===64;
 const desc=i>=58?Arena.rules[i-58]:rules[i];
 box.className='panel lobby';
 box.innerHTML=`<div class="intro"><img src="${poster(i)}" alt=""><div class="brief"><small>${cats[cat(i)]}</small><h1>${names[i]}</h1><p>${desc}</p></div></div>
 <div class="modes"><div class="modeTabs"><button data-mode="ai">AI 대전</button><button data-mode="friend">${single?'기록 비교':'친구 대전'}</button></div>
 <div class="options"></div></div>`;
 const board=document.createElement('section');board.className='ladder';
 board.innerHTML=`<div class="rankTop"><h3>${I('Trophy')} 승리 랭킹</h3><div><button data-rank="ai">AI전</button>${single?'':'<button data-rank="friend">친구전</button>'}</div></div><div class="rankBody"></div><div class="rankFoot"></div>`;
 const notice=document.createElement('p');
 notice.setAttribute('data-no-localize','');
 notice.style.cssText='font-size:13px;line-height:1.55;color:#afc6d3;margin:8px 0 12px;text-align:left;word-break:keep-all';
 notice.textContent=aiRankNotice();
 board.querySelector('.rankBody').before(notice);
 box.after(board);
 let serial=0;
 async function list(mode){
  notice.hidden=mode!=='ai';
  const id=++serial,body=board.querySelector('.rankBody'),foot=board.querySelector('.rankFoot');
  board.querySelectorAll('[data-rank]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rank===mode));
  body.textContent='순위를 불러오고 있어요.';
  foot.innerHTML=ticket()?'내 기록 확인 중…':'로그인하면 랭킹에 도전할 수 있어요. <button onclick="account()">로그인</button>';
  try{
   const {rows,mine,expired}=await ranking(mode);
   if(!board.isConnected||id!==serial)return;
   body.innerHTML=rows.length?rows.map(({tag,wins,name,avatar,supporter},j)=>`<div><b>${j+1}</b><span data-no-localize>${podiumMedal(j+1)}${avatarMarkup({avatar,supporter})}${esc(name||("플레이어 "+tag.toUpperCase()))}</span><strong>${+wins}승</strong></div>`).join(''):'첫 승리의 주인공을 기다리고 있어요.';
   if(expired)foot.innerHTML='로그인이 만료됐어요. <button onclick="account()">다시 로그인</button>';
   else if(mine!==null)foot.textContent=profileName()+' · 내 기록 '+mine+'승'
  }catch{if(id===serial)body.textContent='순위를 불러오지 못했어요.'}
 }
 board.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>list(b.dataset.rank));
 function mode(m){
  const ai=m==='ai',opts=box.querySelector('.options');
  box.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
  $('.invite').hidden=ai||!!join;
  if(ai){
   opts.innerHTML=`<h3>AI 난이도</h3><div class="levelTabs">${levels.map((l,j)=>`<button data-level="${j}" aria-pressed="${difficulty===j}">${l}</button>`).join('')}</div><p>${single?soloInfo(i):puzzle?'같은 퍼즐을 AI의 목표 시간보다 빨리 완성하세요.':i===51?(lang==='en'?'Free context-based practice bot (not GPT). No API fees.':'무료 문맥 기반 연습봇입니다. 실제 GPT는 아니며 API 비용이 없습니다.'):'게임을 시작하면 난이도가 고정돼요.'}</p><button class="launch" id="cpu">${I('Play')} AI와 시작</button>${single||puzzle?'<button class="practice">혼자 플레이</button>':''}`;
   opts.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{difficulty=+b.dataset.level;mode('ai')});
   opts.querySelector('#cpu').onclick=()=>{bot=true;play()};
   if(opts.querySelector('.practice'))opts.querySelector('.practice').onclick=()=>{bot=false;play()}
  }else{
   opts.innerHTML=single?'<p>친구에게 아래 링크를 보내고 각자 게임을 마친 뒤 결과를 비교하세요.</p><button id="soloStart" class="launch">게임 시작</button>':`<input id="nick" maxlength="12" ${profileName()?'readonly':''} placeholder="닉네임 (선택)" value="${esc(profileName()||get('nick',''))}">${join?'<button class="launch" id="enter">초대 방 입장</button>':'<p>친구에게 초대 코드나 링크를 보내세요.</p><button class="launch" id="hostNow">초대 방 열기</button><button class="joinByCode" onclick="enterCode()">초대 코드 입력</button>'+(i<58?'<div class="others"><button id="pair">한 기기로 둘이</button><button id="randomPair">랜덤 매칭</button></div>':'')}`;
   if(single)$('#soloStart').onclick=()=>play();
   else if(join)$('#enter').onclick=()=>connect(join);
   else{
    $('#hostNow').onclick=()=>$('.invite .host').click();
    if(i<58){$('#pair').onclick=()=>play();$('#randomPair').onclick=()=>connect(null,true)}
   }
  }
 }
 box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode(b.dataset.mode);if(!single)list(b.dataset.mode)});
 mode(join?'friend':'ai');list(join&&!single?'friend':'ai')
}
function leaveLobby(){
 $('.ladder')?.remove();panel().classList.remove('lobby');
 if($('.invite'))$('.invite').hidden=isSolo(g);
}
function beginMatch(){
 leaveLobby();
 if(room)bot=false;
 matchKey=uid();ranked=false;botStep=0;botCash=100;
 if(bot)nicks=[playerLabel(),botLabel()];else if(room)nicks[me]=playerLabel();else if(ticket())nicks[0]=playerLabel();
 $('.stage em').textContent=room?'친구 대전':bot?'AI · '+levels[difficulty]:isSolo(g)||g>=58?'혼자 플레이':'한 기기로 둘이';
 if(bot&&$('.invite'))$('.invite').hidden=true;
 if(bot&&measured.includes(g))$('.stage em').textContent+=' · 목표 '+targetFor(g)+({1:'km',12:'%',13:'ms'}[g]||'점')
}
function soloInfo(i){
 return measured.includes(i)?'내 기록으로 AI 목표에 도전해요.':'AI와 진행하는 별도 연습 경기예요. 전체 참여 기록에는 영향을 주지 않아요.'
}
const measured=[1,4,5,6,10,11,12,13];
function targetFor(i){
 const values={1:[5000,2800,1000],4:[165,225,270],5:[240,470,730],6:[18,31,44],10:[300,500,700],11:[18,31,44],12:[55,32,15],13:[800,350,120]};
 return values[i]?.[difficulty]
}
function soloResult(m,s){
 const num=Number((String(m).match(/[0-9.]+/)||[0])[0]),actual=g===13?Number((s.match(/오차 ([\d.]+)/)||[])[1]):num;
 const goal=targetFor(g),won=[1,12,13].includes(g)?actual<goal:actual>goal;
 if(won)recordVictory();
 return [(won?'승리!':actual===goal?'무승부':'AI 승리')+' · '+m,'AI 목표 '+goal+({1:' km',12:'%',13:' ms'}[g]||'점')+'\n'+s]
}
