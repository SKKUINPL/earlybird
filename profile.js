const ranksTiers=[[1000,'레전드','legend'],[600,'마스터','master'],[350,'다이아','diamond'],[180,'골드','gold'],[75,'실버','silver'],[1,'브론즈','bronze'],[0,'새싹','rookie']];
function tierFor(score){return ranksTiers.find(t=>Number(score)>=t[0])||ranksTiers.at(-1)}
function rankBadge(score){const [,name,cl]=tierFor(score);return '<span class="grade '+cl+'"><i>◆</i> '+name+'</span>'}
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
   if(dialog.isConnected){dialog.querySelector('h2').innerHTML='<span data-no-localize>'+esc(v.name)+'</span>님';form.elements.nickname.value=v.name;form.querySelector('.avatarPreview').innerHTML=avatarMarkup(v);championStamp=0;refreshChampions();}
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
