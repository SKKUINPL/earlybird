// Shared featured-game rankings and result-page reviews.
let featuredRankRows=null,featuredRankAt=0,featuredRankBusy=false,featuredRankError=false;
function paintFeaturedRanks(slide){
 const box=slide?.querySelector('.heroTop3');if(!box)return;
 const id=Number(box.dataset.game),en=lang==='en',rows=featuredRankRows?.[id]||[];
 box.replaceChildren();
 const head=document.createElement('div');head.className='heroRankHead';
 head.innerHTML=I('Trophy')+'<b>TOP 3</b><span>'+ (id===58?(en?'Total wins':'통합 승수'):(en?'Best records':'최고 기록'))+'</span>';
 box.append(head);
 const list=document.createElement('div');list.className='heroRankList';
 if(!rows.length){
  const msg=document.createElement('p');msg.className='heroRankEmpty';msg.textContent=featuredRankError?(en?'Rankings unavailable':'랭킹 연결 중'):featuredRankRows?(en?'No records yet':'아직 등록된 기록이 없어요'):(en?'Loading…':'순위 확인 중…');list.append(msg);
 }else Array.from({length:3},(_,j)=>rows[j]).forEach((r,j)=>{
  const row=document.createElement('div');row.className='heroRankRow';
  const place=document.createElement('span');place.className='heroRankPlace p'+(j+1);place.textContent=en?'#'+(j+1):(j+1)+'위';
  place.setAttribute('aria-label',en?'Rank '+(j+1):(j+1)+'위');
  if(!r){const empty=document.createElement('span');empty.className='heroRankVacant';empty.textContent=en?'No record':'기록 없음';row.append(place,empty);list.append(row);return}
  const avatar=document.createElement('span');avatar.className='heroRankAvatar';avatar.innerHTML=avatarMarkup(r);
  const nick=document.createElement('b');nick.className='heroRankNick';nick.textContent=r.name;nick.title=r.name;nick.setAttribute('data-no-localize','');
  const score=document.createElement('span');score.className='heroRankValue';score.textContent=id===58?Number(r.wins).toLocaleString()+(en?' W':'승'):tr(formatSolo(id,r.record));
  row.append(place,avatar,nick,score);list.append(row)
 });
 box.append(list);
}
async function refreshFeaturedRanks(){
 if(featuredRankBusy||Date.now()-featuredRankAt<30000)return;
 featuredRankBusy=true;
 try{
  const data=await memberRequest('ranks',{featured:true});if(!Array.isArray(data.rows))throw Error();
  featuredRankRows={};data.rows.forEach(r=>{(featuredRankRows[Number(r.game)]??=[]).push(r)});featuredRankError=false;featuredRankAt=Date.now();
 }catch{featuredRankError=true;featuredRankAt=Date.now()-20000}
 finally{featuredRankBusy=false;paintFeaturedRanks(document.querySelector('#hero .heroCurrent'))}
}
function mountGameReviews(anchor,id){
 if(!anchor.isConnected||document.querySelector('.gameReviews'))return;
 const en=lang==='en',T=(ko,english)=>en?english:ko;
 const root=document.createElement('section');root.className='gameReviews';root.setAttribute('data-no-localize','');
 root.innerHTML='<div class="reviewsHead"><h3>'+(I('MessageCircle')||'')+T('게임 리뷰','Game reviews')+'</h3></div><p class="reviewPublicNotice">'+T('등록한 댓글과 닉네임·프로필·작성일은 공개됩니다. 본인 댓글은 삭제할 수 있어요.','Reviews, nickname, profile and date are public. You can delete your own reviews.')+'</p><div class="reviewComposer"></div><div class="reviewList" aria-live="polite"></div><button type="button" class="reviewMore" hidden>'+T('댓글 더 보기','More reviews')+'</button><p class="reviewStatus" role="status"></p>';
 (document.querySelector('.resultAd')||anchor).after(root);
 const composer=root.querySelector('.reviewComposer'),list=root.querySelector('.reviewList'),status=root.querySelector('.reviewStatus'),more=root.querySelector('.reviewMore');
 let cursor,loading=false,admin=false;
 const permitted=()=>!!ticket()&&!sessionStorage.getItem('hp-needs-nick');
 const setStatus=s=>{if(root.isConnected)status.textContent=s};
 function drawComposer(){
  composer.replaceChildren();
  if(!permitted()){
   const msg=document.createElement('p');msg.textContent=T('로그인하면 리뷰를 남길 수 있어요.','Sign in to write a review.');
   const button=document.createElement('button');button.type='button';button.textContent=ticket()?T('프로필 설정','Set profile'):T('로그인하기','Sign in');button.onclick=()=>account(!!ticket());
   composer.append(msg,button);return;
  }
  const form=document.createElement('form');form.innerHTML='<textarea maxlength="300" rows="3" required placeholder="'+T('게임에 대한 의견이나 후기를 남겨 주세요.','Share your thoughts on this game.')+'"></textarea><div class="reviewFormBottom"><small>0 / 300</small><button type="submit">'+T('등록','Post')+'</button></div>';
  const input=form.querySelector('textarea'),counter=form.querySelector('small'),button=form.querySelector('button');
  input.setAttribute('aria-label',T('리뷰 작성','Write review'));input.oninput=()=>counter.textContent=input.value.length+' / 300';
  form.onsubmit=async e=>{
   e.preventDefault();const body=input.value.trim();if(!body||button.disabled)return;
   button.disabled=true;setStatus('');
   try{await memberRequest('reviews',{game:id,action:'post',body});if(!root.isConnected)return;input.value='';counter.textContent='0 / 300';await load(true);setStatus(T('댓글을 등록했어요.','Review posted.'))}
   catch(err){setStatus(err.message||T('등록하지 못했어요.','Could not post.'));if(!permitted())drawComposer()}
   finally{button.disabled=false}
  };composer.append(form);
 }
 function addRow(r){
  const article=document.createElement('article');article.className='reviewRow';article.dataset.id=r.id;
  const avatar=document.createElement('div');avatar.className='reviewAvatar';avatar.innerHTML=avatarMarkup(r);
  const main=document.createElement('div');main.className='reviewMain';
  const header=document.createElement('div');header.className='reviewMeta';
  const nick=document.createElement('strong');nick.textContent=r.name;
  const time=document.createElement('time');time.dateTime=new Date(Number(r.created)).toISOString();time.textContent=new Date(Number(r.created)).toLocaleDateString(en?'en-US':'ko-KR');
  header.append(nick,time);
  if(admin&&Number(r.reports)>0){const flag=document.createElement('span');flag.className='reviewFlag';flag.textContent=T('신고 ','Reports: ')+Number(r.reports);header.append(flag)}
  const body=document.createElement('p');body.className='reviewBody';body.textContent=r.body;
  const controls=document.createElement('div');controls.className='reviewControls';
  function actionButton(action,label,ask){
   const btn=document.createElement('button');btn.type='button';btn.textContent=label;
   btn.onclick=async()=>{if(btn.disabled||!confirm(ask))return;btn.disabled=true;setStatus('');
    try{await memberRequest('reviews',{game:id,action,id:Number(r.id)});if(!root.isConnected)return;if(action==='delete'){await load(true);setStatus(T('댓글을 삭제했어요.','Review deleted.'))}else{btn.textContent=T('신고 완료','Reported');setStatus(T('신고가 접수되었어요.','Report submitted.'));return}}
    catch(err){setStatus(err.message||T('다시 시도해 주세요.','Try again.'))}
    finally{if(btn.textContent!==T('신고 완료','Reported'))btn.disabled=false}
   };controls.append(btn);return btn;
  }
  if(r.mine||admin)actionButton('delete',T('삭제','Delete'),T('이 댓글을 삭제할까요?','Delete this review?'));
  if(permitted()&&!r.mine){const btn=actionButton('report',r.reported?T('신고 완료','Reported'):T('신고','Report'),T('이 댓글을 신고할까요?','Report this review?'));btn.disabled=!!r.reported}
  main.append(header,body,controls);article.append(avatar,main);list.append(article)
 }
 async function load(reset=false){
  if(loading)return;loading=true;more.disabled=true;if(reset){cursor=undefined;list.textContent=T('댓글을 불러오는 중…','Loading reviews…')}
  try{
   const data=await memberRequest('reviews',{game:id,action:'list',...(cursor?{before:cursor}:{})});if(!root.isConnected)return;
   if(reset){list.replaceChildren();admin=!!data.admin;if(!composer.querySelector('textarea')||!permitted())drawComposer()}
   const rows=Array.isArray(data.rows)?data.rows:[];rows.forEach(addRow);
   if(reset&&!rows.length){const empty=document.createElement('p');empty.className='reviewEmpty';empty.textContent=T('아직 댓글이 없어요. 첫 후기를 남겨 보세요!','No reviews yet. Be the first!');list.append(empty)}
   if(rows.length)cursor=Number(rows.at(-1).id);more.hidden=!data.more;
  }catch{if(reset){list.textContent=T('댓글을 불러오지 못했어요.','Could not load reviews.');const retry=document.createElement('button');retry.type='button';retry.textContent=T('다시 시도','Retry');retry.onclick=()=>load(true);list.append(retry)}else setStatus(T('댓글을 더 불러오지 못했어요.','Could not load more reviews.'))}
  finally{loading=false;more.disabled=false}
 }
 drawComposer();more.onclick=()=>load();load(true)
}
