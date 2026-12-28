function safeAvatar(value){const n=Number(value);return Number.isInteger(n)&&n>=0&&n<20?n:0}
function memberAppearance(){return {avatar:safeAvatar(sessionStorage.getItem('hp-avatar')),supporter:sessionStorage.getItem('hp-supporter')==='1'}}
function avatarMarkup(row={}){const n=safeAvatar(row.avatar),supporter=row.supporter===true||row.supporter===1;
 return '<span class="hpAvatar'+(supporter?' hpSupporter':'')+'" role="img" aria-label="'+(supporter?'후원자 프로필':'프로필')+'"><span class="hpAvatarFace" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*100/3)+'%"></span></span>'
}
function avatarPicker(){const current=memberAppearance();return '<div class="avatarHeading"><div class="avatarPreview">'+avatarMarkup(current)+'</div><div><strong>프로필 사진</strong><small>마음에 드는 캐릭터를 선택하세요.</small></div></div><input type="hidden" name="avatar" value="'+current.avatar+'"><div class="avatarGrid" role="group" aria-label="프로필 사진 선택">'+Array.from({length:20},(_,i)=>'<button type="button" class="avatarChoice" data-avatar="'+i+'" aria-label="프로필 '+(i+1)+'" aria-pressed="'+(current.avatar===i)+'">'+'<span class="avatarChoiceFace" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*100/3)+'%"></span></button>').join('')+'</div>'}
function bindAvatarPicker(form){
 form.querySelectorAll('.avatarChoice').forEach(btn=>btn.onclick=()=>{const n=safeAvatar(btn.dataset.avatar);form.elements.avatar.value=n;form.querySelectorAll('.avatarChoice').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));form.querySelector('.avatarPreview').innerHTML=avatarMarkup({...memberAppearance(),avatar:n})});
}
function syncSupportAdmin(dialog){
 if(!dialog?.isConnected||sessionStorage.getItem('hp-badge-admin')!=='1'||dialog.querySelector('.supportAdmin'))return;
 const panel=document.createElement('details');panel.className='supportAdmin';panel.innerHTML='<summary>후원자 배지 관리</summary><p>크티 응원 내역에서 한판각 닉네임과 실제 결제를 확인한 뒤 배지를 부여하세요.</p><div class="adminSearch"><input aria-label="회원 닉네임" placeholder="회원 닉네임" maxlength="12"><button type="button" data-action="lookup">조회</button></div><div class="adminTarget" aria-live="polite"></div><div class="adminActions"><button type="button" data-action="grant" disabled>배지 부여</button><button type="button" data-action="revoke" disabled>배지 해제</button></div><div class="adminStatus" aria-live="polite"></div>';
 dialog.querySelector('.nickform')?.after(panel);
 const field=panel.querySelector('input'),target=panel.querySelector('.adminTarget'),status=panel.querySelector('.adminStatus'),lookup=panel.querySelector('[data-action=lookup]'),grant=panel.querySelector('[data-action=grant]'),revoke=panel.querySelector('[data-action=revoke]');let selected=null,busy=false;
 function controls(){lookup.disabled=busy||!field.value.trim();grant.disabled=busy||!selected||!!selected.supporter;revoke.disabled=busy||!selected||!selected.supporter;field.disabled=busy}
 field.oninput=()=>{selected=null;target.textContent='';status.textContent='';controls()};
 async function run(action){if(busy||action!=='lookup'&&!selected)return;const nickname=action==='lookup'?field.value.trim():selected.name;if(!nickname)return;busy=true;controls();status.textContent='처리 중…';
 try{const v=await memberRequest('supporter',{action,nickname});selected=v;target.innerHTML=avatarMarkup(v)+'<strong data-no-localize>'+esc(v.name)+'</strong><small>'+(v.supporter?'후원자 배지 보유':'일반 회원')+'</small>';status.textContent=action==='grant'?'후원자 배지를 부여했어요.':action==='revoke'?'후원자 배지를 해제했어요.':'회원 조회 완료';
 if(action!=='lookup'){if(v.name===profileName())updateMember({...v,admin:true,needsNickname:false});championStamp=0;refreshChampions();refreshOverall();if($('.ladder'))openGame(g)}
 }catch(e){selected=null;target.textContent='';status.textContent=e.message}finally{busy=false;controls()}}
 lookup.onclick=()=>run('lookup');grant.onclick=()=>run('grant');revoke.onclick=()=>run('revoke');field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();run('lookup')}};controls();
}
