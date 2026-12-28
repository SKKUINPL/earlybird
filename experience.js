// Short synthesized interface sounds. No remote audio assets.
function impact(kind,delay=0,variant=0){
 if(!sound)return;
 try{
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume();
  const ctx=audio,t=ctx.currentTime+delay;
  const pulse=(start,end,amp,duration,offset=0,shape='sine')=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain(),at=t+offset;
   osc.type=shape;osc.frequency.setValueAtTime(start,at);
   osc.frequency.exponentialRampToValueAtTime(end,at+duration*.6);
   gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(amp,at+.003);
   gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
   osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+duration+.01)
  };
  if(kind==='coin'||kind==='coinTick'){
   const a=kind==='coin'?.073:.022;
   pulse(1760,1640,a,.19);pulse(3160,2980,a*.48,.11,.012);pulse(860,775,a*.5,.1,.032)
  }else if(kind==='glass'){
   pulse(1280,1274,.065,.54);pulse(2460,2450,.022,.29,.005);pulse(3210,3200,.012,.19)
  }else if(kind==='drop'){
   pulse(320,990,.095,.13);pulse(235,540,.055,.17,.115);pulse(190,412,.04,.16,.23)
  }else if(kind==='poison'){
   pulse(330,48,.095,.64,0,'triangle');pulse(155,42,.11,.78,.055);pulse(580,64,.035,.29,.1)
  }else if(kind==='stone'){
   const p=variant===2?1.16:1;
   pulse(1220*p,690*p,.114,.061,0,'triangle');pulse(348*p,202*p,.16,.112);pulse(2450,1330,.047,.032,.008);
  }else if(kind==='pick'){
   const p=1+variant*.115;pulse(730*p,780*p,.07,.128);pulse(1600*p,1230*p,.023,.069)
  }else if(kind==='lock'){
   pulse(440,310,.09,.088,0,'triangle');pulse(820,705,.056,.13,.065)
  }else if(kind==='end'){
   pulse(285,160,.11,.26);pulse(1060,990,.038,.42,.06)
  }else if(kind==='card'){
   pulse(580,132,.068,.14,0,'triangle');pulse(1420,615,.03,.07,.035)
  }else pulse(380,218,.052,.058)
 }catch{}
}
const talkIcon='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="currentColor" d="M12 2C5.9 2 1 5.9 1 10.7c0 3.1 2.1 5.9 5.3 7.4l-1.2 4.1c-.1.4.2.6.6.4l5.1-3.3h1.2c6.1 0 11-3.8 11-8.6S18.1 2 12 2Z"/></svg>';
const personIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/></svg>';
function profileName(){return sessionStorage.getItem('hp-member')||''}
function profileLabel(){
 return (profileName()?avatarMarkup(memberAppearance()):personIcon)+'<span>'+(profileName()?'내 계정':'로그인')+'</span>'
}
function account(first=false,guestStart=null,ranked=true){
 if(document.querySelector("dialog.account[open]"))return;
 first=first||!!sessionStorage.getItem("hp-needs-nick");
 const dialog=document.createElement('dialog');dialog.className='account';
 const name=profileName(),provider=sessionStorage.getItem('hp-provider')||'카카오';
 const challenge=guestStart?(ranked?'로그인하고 도전해야 랭킹에 기록이 올라가요.':'로그인하고 도전하면 참여 기록이 계정에 저장돼요.')+' 게스트 기록은 이 기기에만 저장돼요.':'';
 dialog.innerHTML=`<button class="close" aria-label="닫기">×</button><div class="brand">${logo}한판각</div>
 <h2>${first?'프로필 설정':name?'<span data-no-localize>'+esc(name)+'</span>님':guestStart?'기록 도전':'로그인 또는 회원가입'}</h2>
 <p class="challengeInfo">${first?'닉네임과 프로필 사진을 설정해 주세요.':name?esc(provider)+' 계정으로 로그인했어요.':challenge||'처음이라면 로그인 후 프로필을 설정해 주세요.'}</p>
 ${name?`<form class="nickform"><label for="accountNick">닉네임</label><input name="nickname" id="accountNick" maxlength="12" minlength="2" required placeholder="2~12자" value="${first?'':esc(name)}"><small class="nickHint">한글·영문·숫자, _ 또는 -</small>${avatarPicker()}<button type="submit" class="saveNick">${first?'가입 완료':'프로필 저장'}</button></form>`:''}
 ${name?'<p class="badgeHelp"><a href="support.html">한판각 응원하기</a><span>크티 인증코드를 등록하면 무지개 휘장을 바로 받을 수 있어요.</span></p>':''}
 <button class="talk">${talkIcon}${name?'로그아웃':'카카오로 로그인하기'}</button>
 <button class="guest">${guestStart?'게스트로 플레이하기':first?'나중에 설정':name?'게임으로 돌아가기':'게스트로 계속하기'}</button>
 <output aria-live="polite"></output>
 <details><summary>계정 정보 안내</summary>앱별 회원번호를 해시한 값과 가입 시각을 서버에 저장해 가입 여부를 확인해요. 이름, 전화번호, 이메일은 요청하지 않아요. 로그인은 이 탭에서 최대 24시간 유지돼요. 게임별 승리 및 최고 기록은 서버에 저장하며 랭킹에는 설정한 닉네임, 프로필 사진, 후원자 배지 여부, 승수 또는 기록, 계급이 공개돼요. 즐겨찾기는 이 브라우저에 저장돼요. 로그인한 서비스의 계정 설정에서 연결을 해제할 수 있어요.</details>`;
 document.body.append(dialog);
 if(name){addNickname(dialog,first);syncSupportAdmin(dialog)}
 const close=()=>dialog.close(),out=dialog.querySelector('output'),go=dialog.querySelector('.talk');
 dialog.querySelector('.close').onclick=close;
 dialog.querySelector('.guest').onclick=()=>{close();guestStart?.()};
 if(guestStart)window.addEventListener('popstate',close,{once:true});
 if(!name)offerSocial(dialog);
 dialog.onclose=()=>{window.removeEventListener('popstate',close);dialog.remove()};
 dialog.onclick=e=>{if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top)close()};
 go.onclick=async()=>{
  if(name){fetch(service+'/ranks',{method:'POST',body:JSON.stringify({logout:true,ticket:ticket()})}).catch(()=>{});sessionStorage.removeItem('hp-ticket');sessionStorage.removeItem('hp-provider');clearMember();close();if($('.ladder'))openGame(g);else refreshOverall();return}
  if(!window.Kakao?.isInitialized()){out.textContent='카카오 연결을 확인하고 다시 시도해 주세요.';return}
  go.disabled=true;out.textContent='카카오 연결 확인 중…';
  try{
   let r=await fetch(service+'/kakao',{method:'POST',body:'{}',signal:AbortSignal.timeout(6000)});
   if(!(await r.json()).ready){out.textContent="서버에 카카오 인증 키가 설정되지 않았어요. 지금은 게스트로 플레이해 주세요.";go.disabled=false;return}
   if(!dialog.open)return;
   const state=uid()+uid();sessionStorage.setItem('hp-state',state);
   sessionStorage.setItem('hp-back',new URLSearchParams(location.search).get('supportLogin')==='1'?'support':location.hash);
   Kakao.Auth.authorize({redirectUri:location.origin+'/kakao.html',state})
  }catch{out.textContent='카카오 로그인 서버에 연결할 수 없어요. 지금은 게스트로 플레이해 주세요.';go.disabled=false}
 };
 if(room&&location.hash){out.textContent='온라인 경기 중에는 로그인하면 대전에서 나가게 돼요.'}
 dialog.showModal();
 if(first)dialog.querySelector("#accountNick")?.focus()
}
function readyExperience(){
 const notice=sessionStorage.getItem('hp-message');sessionStorage.removeItem('hp-message');
 if(notice){
  const toast=document.createElement('div');toast.className='hpToast';toast.textContent=notice;document.body.append(toast);setTimeout(()=>toast.remove(),4700)
 }
 if(ticket())refreshMember();
 if(new URLSearchParams(location.search).get('supportLogin')==='1'){if(ticket())location.replace('/support.html#code');else setTimeout(()=>account(),50)}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button:not(:disabled)');
  if(!b||reduced.matches||b.closest('.pboard')||e.button!==0)return;
  const rect=b.getBoundingClientRect(),pop=document.createElement('i');
  pop.className='hpWave';pop.style.cssText='top:'+(e.clientY||rect.top+rect.height/2)+'px;left:'+(e.clientX||rect.left+rect.width/2)+'px';
  document.body.append(pop);setTimeout(()=>pop.remove(),380)
 },{passive:true});
}


async function offerSocial(dialog){
 try{
  const r=await fetch(service+'/social',{method:'POST',body:'{}',signal:AbortSignal.timeout(6500)});
  if(!r.ok)return;
  const ids=await r.json();
  for(const [id,label,url] of [['google','구글','https://accounts.google.com/o/oauth2/v2/auth'],['naver','네이버','https://nid.naver.com/oauth2.0/authorize']]){
   if(!ids[id]||!dialog.open)continue;
   const b=document.createElement('button');b.className='socialLogin';b.dataset.id=id;
   b.textContent=label+'로 로그인하기';
   b.onclick=()=>{
    const state=crypto.randomUUID();
    sessionStorage.setItem('hp-state-'+id,state);
    sessionStorage.setItem('hp-back',new URLSearchParams(location.search).get('supportLogin')==='1'?'support':location.hash);
    const params=new URLSearchParams({response_type:'code',client_id:ids[id],redirect_uri:location.origin+'/'+id+'.html',state});
    if(id==='google')params.set('scope','openid');
    location.assign(url+'?'+params)
   };
   dialog.querySelector('.guest').before(b)
  }
 }catch{}
}
