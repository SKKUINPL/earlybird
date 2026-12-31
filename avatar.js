function isProfilePhoto(v){return typeof v==='string'&&v.length<=31000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(v)}
function safeAvatar(value){if(isProfilePhoto(value))return value;const n=Number(value);return Number.isInteger(n)&&n>=0&&n<20?n:0}
function memberAppearance(){return {avatar:safeAvatar(sessionStorage.getItem('hp-avatar')),supporter:sessionStorage.getItem('hp-supporter')==='1'}}
function avatarMarkup(row={}){
 const n=safeAvatar(row.avatar),supporter=row.supporter===true||row.supporter===1;
 const style=isProfilePhoto(n)?'background-image:url('+n+');background-size:cover;background-position:center':'background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*100/3)+'%';
 return '<span class="hpAvatar'+(supporter?' hpSupporter':'')+'" role="img" aria-label="'+(supporter?'후원자 프로필':'프로필')+'"><span class="hpAvatarFace" style="'+style+'"></span></span>'
}
function avatarPicker(){
 const current=memberAppearance(),en=typeof lang!=='undefined'&&lang==='en';
 const options=Array.from({length:20},(_,i)=>i).filter(i=>i!==15).map(i=>'<button type="button" class="avatarChoice" data-avatar="'+i+'" aria-label="'+(en?'Avatar ':'프로필 ')+(i+1)+'" aria-pressed="'+(current.avatar===i)+'"><span class="avatarChoiceFace" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*100/3)+'%"></span></button>').join('');
 return '<div class="avatarHeading"><div class="avatarPreview">'+avatarMarkup(current)+'</div><div><strong>프로필 사진</strong><small>'+(en?'Choose a character or tap + for a photo.':'캐릭터를 고르거나 +로 사진을 추가하세요.')+'</small></div></div><input type="hidden" name="avatar" value="'+current.avatar+'"><div class="avatarGrid" role="group" aria-label="프로필 사진 선택">'+options+'<button type="button" class="avatarChoice photoAdd" aria-label="'+(en?'Choose a photo':'내 사진 선택')+'" aria-pressed="'+isProfilePhoto(current.avatar)+'"><span aria-hidden="true">+</span></button></div><input type="file" hidden style="display:none" accept="image/*" class="photoFile"><small class="photoMsg" role="status"></small>'
}
function bindAvatarPicker(form){
 const add=form.querySelector('.photoAdd'),file=form.querySelector('.photoFile'),msg=form.querySelector('.photoMsg'),en=typeof lang!=='undefined'&&lang==='en';
 function select(btn,n){
  form.elements.avatar.value=n;
  form.querySelectorAll('.avatarChoice').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  form.querySelector('.avatarPreview').innerHTML=avatarMarkup({...memberAppearance(),avatar:n});
  msg.textContent=isProfilePhoto(n)?(en?'Save to show this photo in rankings and reviews.':'저장하면 랭킹과 댓글에 이 사진이 공개됩니다.'):'';
 }
 form.querySelectorAll('[data-avatar]').forEach(btn=>btn.onclick=()=>select(btn,safeAvatar(btn.dataset.avatar)));
 add.onclick=()=>{file.value='';file.click()};
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  if(f.size>25*1024*1024){msg.textContent=en?'Choose a photo under 25 MB.':'25MB 이하의 사진을 선택해 주세요.';return}
  const img=new Image(),url=URL.createObjectURL(f);
  add.disabled=true;msg.textContent=en?'Loading…':'사진을 불러오는 중…';
  try{
   img.src=url;await img.decode();
   msg.textContent='';
   if(form.isConnected)await cropAvatar(img,en,value=>select(add,value));
  }catch{msg.textContent=en?'Cannot open this photo. Try JPEG or PNG.':'사진을 열 수 없습니다. JPG 또는 PNG로 다시 선택해 주세요.'}
  finally{URL.revokeObjectURL(url);file.value='';add.disabled=false}
 };
}
function cropAvatar(img,en,apply){
 const d=document.createElement('dialog');d.className='hpCrop';d.setAttribute('aria-labelledby','cropTitle');
 d.innerHTML='<h2 id="cropTitle">'+(en?'Crop photo':'프로필 사진 자르기')+'</h2><p>'+(en?'Drag to reposition. The circle shows your avatar.':'사진을 움직여 원 안에 맞춰 주세요.')+'</p><canvas width="512" height="512" tabindex="0" aria-label="'+(en?'Move with arrow keys':'방향키로 사진 이동')+'"></canvas><label>'+(en?'Zoom':'확대')+'<input type="range" min="1" max="5" step="0.01" value="1"></label><div><button type="button">'+(en?'Cancel':'취소')+'</button><button type="button">'+(en?'Apply':'적용')+'</button></div>';
 document.body.append(d);
 const canvas=d.querySelector('canvas'),ctx=canvas.getContext('2d'),zoom=d.querySelector('input'),[cancel,ok]=d.querySelectorAll('button');
 const w=img.naturalWidth,h=img.naturalHeight;
 let x=w/2,y=h/2,size=Math.min(w,h),drag=null;
 function paint(){
  size=Math.min(w,h)/Number(zoom.value);
  x=Math.max(size/2,Math.min(w-size/2,x));y=Math.max(size/2,Math.min(h-size/2,y));
  ctx.fillStyle='#fff';ctx.fillRect(0,0,512,512);
  ctx.drawImage(img,x-size/2,y-size/2,size,size,0,0,512,512);
  ctx.beginPath();ctx.rect(0,0,512,512);ctx.arc(256,256,255,0,Math.PI*2);ctx.fillStyle='#04122480';ctx.fill('evenodd');
  ctx.beginPath();ctx.arc(256,256,254,0,Math.PI*2);ctx.strokeStyle='#ffffffbb';ctx.lineWidth=2;ctx.stroke();
 }
 zoom.oninput=paint;
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}};
 canvas.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const scale=size/canvas.getBoundingClientRect().width;x-=(e.clientX-drag.x)*scale;y-=(e.clientY-drag.y)*scale;drag.x=e.clientX;drag.y=e.clientY;paint()};
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>drag=null;
 canvas.onkeydown=e=>{const step={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(step){e.preventDefault();x+=step[0]*size/40;y+=step[1]*size/40;paint()}};
 cancel.onclick=()=>d.close();
 return new Promise((resolve,reject)=>{
  d.onclose=()=>{d.remove();resolve()};
  ok.onclick=()=>{
   try{
    const out=document.createElement('canvas');out.width=out.height=128;
    const c=out.getContext('2d');c.imageSmoothingQuality='high';c.fillStyle='#fff';c.fillRect(0,0,128,128);
    c.drawImage(img,x-size/2,y-size/2,size,size,0,0,128,128);
    let value=out.toDataURL('image/jpeg',0.87);
    if(value.length>31000)value=out.toDataURL('image/jpeg',0.65);
    if(!isProfilePhoto(value))throw Error();
    apply(value);
   }catch(err){reject(err)}finally{d.close()}
  };
  d.showModal();paint();
 });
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
