const ranksTiers=[[3000,'레전드','legend'],[1500,'마스터','master'],[750,'다이아','diamond'],[300,'골드','gold'],[100,'실버','silver'],[1,'브론즈','bronze'],[0,'새싹','rookie']];
function tierFor(score){return ranksTiers.find(t=>Number(score)>=t[0])||ranksTiers.at(-1)}
// Original Hanpangak rank crests. Color, silhouette and center insignia distinguish each tier.
const rankCrests={
 rookie:'<path fill="#24483b" stroke="#8ad1ad" stroke-width="1.6" d="M8 8 16 4 24 8v13l-8 7-8-7Z"/><path fill="#b0edb4" d="M16 23v-7c-5 0-7-3-7-6 4 0 7 2 7 5 0-4 4-7 8-7 0 5-2 8-7 9v6Z"/><path stroke="#d9ffd9" stroke-linecap="round" d="M12 24h8"/>',
 bronze:'<path fill="#452b26" stroke="#e6a879" stroke-width="1.5" d="m5 7 11-4 11 4-2 15-9 7-9-7Z"/><path fill="#a9623d" d="m8 9 8-3 8 3-2 12-6 5-6-5Z"/><path fill="#ffc79b" d="m10 12 6 4 6-4v4l-6 5-6-5Z"/><path fill="#e9aa7b" d="m5 7-3 3 3 9 3 2Z M27 7l3 3-3 9-3 2Z"/>',
 silver:'<path fill="#34495d" stroke="#d0e5f4" stroke-width="1.5" d="m5 7 11-4 11 4-2 15-9 7-9-7Z"/><path fill="#738ba5" d="m8 9 8-3 8 3-2 12-6 5-6-5Z"/><path fill="#e5f3ff" d="m9 11 7 5 7-5v4l-7 5-7-5Zm3 10 4 3 4-3-4 6Z"/><path fill="#a5bfd4" d="m1 8 5 3 1 9-4-3Zm30 0-5 3-1 9 4-3Z"/>',
 gold:'<path fill="#533419" stroke="#ffe29a" stroke-width="1.5" d="m5 8 11-5 11 5-2 14-9 8-9-8Z"/><path fill="#b67a27" d="m8 10 8-4 8 4-2 11-6 6-6-6Z"/><path fill="#ffdc73" d="m9 10 4 4 3-6 3 6 4-4-2 10H11Z"/><path fill="#fff1b4" d="M11 21h10v2H11Z"/><path fill="#e8ac42" d="m1 9 5 3 2 9-5-4Zm30 0-5 3-2 9 5-4Z"/>',
 diamond:'<path fill="#153d50" stroke="#9df6f0" stroke-width="1.5" d="m5 8 11-5 11 5-2 14-9 8-9-8Z"/><path fill="#1e7583" d="m8 10 8-4 8 4-2 11-6 6-6-6Z"/><path fill="#85f6ed" d="m16 6 9 10-9 10-9-10Z"/><path fill="#d7fff8" d="m16 6 3 10H7Z"/><path fill="#43bdcf" d="m19 16 6 0-9 10Z"/><path fill="#e8ffff" d="m16 6 9 10h-6Z"/><path fill="#6bcbd5" d="m1 9 5 2 2 10-5-5Zm30 0-5 2-2 10 5-5Z"/>',
 master:'<path fill="#6653ba" stroke="#bdafff" stroke-width="1.2" d="M2 6 12 11l-3 10-6-5-2-6Zm28 0-10 5 3 10 6-5 2-6Z"/><path fill="#31265e" stroke="#c2b0ff" stroke-width="1.5" d="m16 2 10 7-1 13-9 8-9-8-1-13Z"/><path fill="#7463c9" d="m16 5 7 5-1 11-6 6-6-6-1-11Z"/><path fill="#e6deff" d="m16 7 2.5 6.1 6.5.6-5 4.3 1.6 6.4-5.6-3.5-5.6 3.5 1.6-6.4-5-4.3 6.5-.6Z"/><path fill="#af9aff" d="m16 7 0 10 9-3.3-6.5-.6Z"/>',
 legend:'<path fill="#a53a37" stroke="#ffba73" stroke-width="1.25" d="M1 4 12 11l-4 12-5-4 2-5-4-5Zm30 0-11 7 4 12 5-4-2-5 4-5Z"/><path fill="#59283b" stroke="#ffd185" stroke-width="1.5" d="m16 2 10 7-1 13-9 8-9-8-1-13Z"/><path fill="#b95338" d="m16 5 7 5-1 11-6 6-6-6-1-11Z"/><path fill="#ffe4a1" d="m9 7 4 3 3-6 3 6 4-3-2 7H11Z"/><path fill="#ffb65d" d="M16 12c1 4 6 5 6 9 0 3-3 6-6 6s-6-3-6-6c0-3 3-5 3-7 1 2 2 2 3 2Z"/><path fill="#fff1bc" d="M16 18c2 3 3 3 3 5a3 3 0 1 1-6 0c0-2 2-3 3-5Z"/>'
};
function rankBadge(score){const [,name,cl]=tierFor(score);return '<span class="grade '+cl+'"><svg aria-hidden="true" focusable="false" class="tierCrest" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">'+rankCrests[cl]+'</svg><span>'+name+'</span></span>'}
function clearMember(){['hp-member','hp-ticket','hp-needs-nick','hp-avatar','hp-supporter','hp-badge-admin'].forEach(k=>sessionStorage.removeItem(k));if($('.profile'))$('.profile').innerHTML=profileLabel()}
async function memberRequest(path,data={}){
 const r=await fetch(service+'/'+path,{method:'POST',body:JSON.stringify({...data,ticket:ticket()}),signal:AbortSignal.timeout(9000)});
 const v=await r.json();
 if(v.expired){clearMember();if(path==='profile')throw Error('로그인이 만료되었어요. 다시 로그인해 주세요.')}
 if(!r.ok)throw Error(v.error||'연결을 확인하고 다시 시도해 주세요.');
 return v
}
function updateMember(v){
 sessionStorage.setItem('hp-member',v.name);
 sessionStorage.setItem('hp-avatar',String(safeAvatar(v.avatar)));sessionStorage.setItem('hp-supporter',v.supporter===true||v.supporter===1?'1':'0');sessionStorage.setItem('hp-badge-admin',v.admin===true?'1':'0');syncSupportAdmin(document.querySelector('dialog.account[open]'));
 if(v.needsNickname)sessionStorage.setItem('hp-needs-nick','1');else sessionStorage.removeItem('hp-needs-nick');
 if($('.profile'))$('.profile').innerHTML=profileLabel();if($('.rankNickname'))$('.rankNickname').innerHTML=avatarMarkup(v)+esc(v.name)
}
async function refreshMember(){
 if(!ticket())return;
 try{const v=await memberRequest('profile');updateMember(v);if(v.needsNickname&&!document.querySelector('dialog.account[open]'))account(true)}catch{}
}
function addNickname(dialog,first){
 const out=dialog.querySelector('output'),form=dialog.querySelector('.nickform');
 bindAvatarPicker(form);
 form.onsubmit=async e=>{
  e.preventDefault();
  const button=form.querySelector('button[type=submit]');button.disabled=true;out.textContent='저장 중…';
  try{
   const v=await memberRequest('profile',{name:form.elements.nickname.value,avatar:safeAvatar(form.elements.avatar.value)});
   updateMember(v);out.textContent=first?'가입 완료! 반가워요.':'프로필을 저장했어요.';
   if(dialog.isConnected){dialog.querySelector('h2').innerHTML='<span data-no-localize>'+esc(v.name)+'</span>님';form.elements.nickname.value=v.name;form.querySelector('.avatarPreview').innerHTML=avatarMarkup(v);championStamp=0;refreshChampions();if(typeof featuredRankAt!=='undefined'){featuredRankAt=0;refreshFeaturedRanks()}}
   if(first){dialog.close();if($('.ladder'))openGame(g);else refreshOverall()}
   else{refreshOverall();if($('.ladder'))openGame(g)}
  }catch(e){out.textContent=e.message;button.disabled=false;return}
  button.disabled=false
 }
}
function rankingPanel(){
 const side=$('#rankSide');if(!side)return;
 side.innerHTML='<section class="overall"><div class="rankhead"><span class="rankemblem">'+I('Trophy')+'</span><div><h2>종합 랭킹</h2></div></div><div class="myrank"></div><h3 class="rankSectionTitle">전 게임 순위 포인트</h3><div class="overallrows" aria-live="polite">순위를 불러오는 중…</div><details><summary>포인트 및 계급 기준</summary><p>싱글은 최고 기록, 대전은 AI전·친구전 중 더 높은 순위 한 개만 반영합니다. 1위 100P, 2위 75P, 3위 60P, 4위 50P, 5위 40P, 6위 30P, 7위 25P, 8위 20P, 9위 15P, 10위 10P.</p><p>동점은 랭킹 진입 게임 수, 1위 횟수 순으로 결정돼요.</p><div class="gradeGuide">'+ranksTiers.map(([s])=>rankBadge(s)+'<small>'+s+'P 이상</small>').join('')+'</div></details></section><a class="supportMini" href="support.html"><span class="supportIcon" aria-hidden="true">♡</span><span class="supportText"><strong>한판각 응원하기</strong><small>후원하고 후원 무지개 휘장 받기</small></span><span class="supportArrow" aria-hidden="true">›</span></a><section class="rankAd" hidden><small>광고</small><div class="adspace"></div></section>';
 refreshOverall();rankAd(side)
}
let rankAdSlot='3691042267';
function rankAd(side){
 if(!/^\d+$/.test(rankAdSlot))return;
 const el=side.querySelector('.rankAd');el.hidden=false;
 el.querySelector('.adspace').innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-2467262554533580" data-ad-slot="'+rankAdSlot+'" data-ad-format="auto" data-full-width-responsive="false"></ins>';
 try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{}
}
async function refreshOverall(){
 const side=$('#rankSide');if(!side)return;
 const rows=side.querySelector('.overallrows'),me=side.querySelector('.myrank');if(!rows||!me)return;
 const pending=Symbol();side._rankRequest=pending;
 try{
  const v=await memberRequest('ranks',{overall:true});if(!side.isConnected||side._rankRequest!==pending)return;
  me.innerHTML=ticket()?'<b class="rankNickname" data-no-localize>'+avatarMarkup(memberAppearance())+esc(profileName())+'</b><div><small>나의 계급</small>'+rankBadge(v.mine?.score||0)+'</div><strong>'+Number(v.mine?.score||0).toLocaleString('ko-KR')+'<small> P</small></strong><span>'+ (v.mine?Number(v.mine.placement)+'위 · '+Number(v.mine.games)+'개 게임 순위권':'아직 순위권 기록이 없어요')+'</span>':'<p>로그인하고 나만의 계급에 도전하세요.</p><button onclick="account()">카카오·구글·네이버로 로그인</button>';
  rows.innerHTML=v.rows.length?v.rows.map(r=>'<div class="overallrow"><b class="place p'+Number(r.placement)+'">'+podiumMedal(r.placement)+'<span class="rankNumber">'+Number(r.placement)+'</span></b><div><strong>'+avatarMarkup(r)+esc(r.name)+'</strong><small>'+Number(r.games)+'개 게임 순위권</small></div><div class="points">'+rankBadge(r.score)+'<strong>'+Number(r.score).toLocaleString('ko-KR')+'P</strong></div></div>').join(''):'<div class="rankempty">'+I('Trophy')+'<p>아직 순위권 기록이 없어요.</p><small>첫 번째 챔피언이 되어 보세요!</small></div>'
 }catch{if(side.isConnected&&side._rankRequest===pending)rows.textContent='순위를 불러오지 못했어요.'}
}

let championMap=null,championBusy=false,championStamp=0,championError=false;
function championLine(i){
 const row=championMap?.[i];
 const metric=isSolo(i)?soloMetrics[i]:null;
 if(isSolo(i)&&!metric)return '<div class="championline"><span class="champEmpty">개인 참여 기록</span></div>';
 return '<div class="championline" data-champion="'+i+'">'+(row?'<b class="champPlace">1위</b>'+avatarMarkup(row)+'<span class="champName" title="'+esc(row.name)+'">'+esc(row.name)+'</span><span class="champWins">'+(isSolo(i)?formatSolo(i,row.record):Number(row.wins)+'승')+'</span>':'<span class="champEmpty">'+(championError?'랭킹 연결 중':championMap?'아직 1위 없음':'랭킹 확인 중…')+'</span>')+'</div>'
}
async function refreshChampions(){
 if(championBusy||Date.now()-championStamp<20000)return;
 championBusy=true;
 try{
  const v=await memberRequest('ranks',{champions:true});
  if(!Array.isArray(v.rows))throw Error();
  championMap=Object.fromEntries(v.rows.map(r=>[Number(r.game),r]));championStamp=Date.now();championError=false;
 }catch{championError=true}
 finally{
  championBusy=false;
  document.querySelectorAll('[data-champion]').forEach(el=>{el.outerHTML=championLine(Number(el.dataset.champion))})
 }
}
