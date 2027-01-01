const DuelTables=(()=>{
 const t=(ko,en)=>lang==='en'?en:ko;
 const action=(key,text,cl='')=>'<button type="button" class="'+cl+'" data-dt="'+key+'">'+text+'</button>';
 const page=(theme,html)=>show('<section data-no-localize class="dt '+theme+'">'+html+'</section>');
 const listen=fn=>new Promise(resolve=>{
  const root=panel().querySelector('.dt'),serial=gen;
  root.onclick=e=>{
   const b=e.target.closest('[data-dt]');
   if(!b||b.disabled||gen!==serial)return;
   const done=value=>{root.onclick=null;resolve(value)};
   fn(b.dataset.dt,b,done)
  }
 });
 const onward=()=>listen((k,b,done)=>done());
 const coin='<i class="goldDisc">₩</i>';
 const frame=(r,score,left)=>'<div class="dtTop"><strong>ROUND '+r+' / 5</strong><span>'+t('남은 라운드 '+left+'판',left+' rounds left')+'</span></div><div class="dtScore"><span>'+nicks[0]+'</span><strong>'+score[0]+'　:　'+score[1]+'</strong><span>'+nicks[1]+'</span></div>';
 const ledger=(history,i)=>history.length?'<div class="dtLog">'+history.map((row,j)=>'<div><small>R'+(j+1)+'</small> '+(row.winner<0?t('무','Draw'):row.winner===i?t('승','Win'):t('패','Loss'))+'<strong>−'+row.bid+'</strong></div>').join('')+'</div>':'';
 async function coins(){
  const serial=gen,local=!room&&!bot,balances=[100,100],past=[[],[]],score=[0,0];
  let r=1,recap=[];
  async function bid(i){
   let cash=balances[i],v=Math.min(cash,Math.floor(cash/(6-r)));
   page('goldTable',frame(r,score,6-r)+'<div class="dtVault"><div><span class="walletCoin" style="--spent:'+(100-cash)+'%">'+coin+coin+'</span><small>'+t('내 잔액','My balance')+'</small><strong>'+cash+'</strong></div><div><i class="vaultLock">?</i><small>'+t('상대 잔액','Opponent')+'</small><strong>'+t('비공개','Hidden')+'</strong></div></div>'+
   '<div class="dtBid"><small>'+t('이번 입찰','YOUR BID')+'</small><div>'+action('-1','−')+'<output></output>'+action('1','+')+'</div><input aria-label="'+t('입찰액','Bid')+'" type="range" min="0" max="'+cash+'" value="'+v+'">'+
   '<div class="dtQuick">'+action('zero','0')+action('-5','−5')+action('5','+5')+action('max',t('전부','All'))+'</div><p></p></div>'+action('ok',t('입찰 확정','Lock bid'),'dtMain')+ledger(past[i],i));
   const root=panel().querySelector('.dt'),slider=root.querySelector('input');
   function paint(){
    slider.value=v;root.querySelector('output').textContent=v;
    root.querySelector('p').textContent=t('입찰 후 잔액 ','After bid ')+(cash-v);
    slider.style.setProperty('--fill',(cash?v/cash*100:0)+'%')
   }
   paint();slider.oninput=()=>{v=Number(slider.value);paint()};
   return listen((k,b,done)=>{
    if(k==='ok'){impact('coin');return done(v)}
    v=k==='max'?cash:k==='zero'?0:Math.max(0,Math.min(cash,v+Number(k)));paint();impact('coinTick')
   })
  }
  while(r<=5&&gen===serial){
   let winner;
   if(room){
    const amount=await bid(me),id=room,key=pointKey;
    page('goldTable',frame(r,score,6-r)+'<div class="dtReveal">'+coin+'<h2>'+t('입찰 완료','Bid locked')+'</h2><p>'+t('상대의 입찰을 기다리고 있어요.','Waiting for the other bid.')+'</p></div>');
    while(gen===serial){
     let state;
     try{state=await memberRequest('table',{action:'coins',room:id,round:r,seat:me,key,value:[amount]})}
     catch{if(gen!==serial)return;panel().querySelector('.dt p').textContent=t('다시 연결 중…','Reconnecting…');await wait(1300);continue}
     if(gen!==serial)return;
     if(duelClock){
      duelClock.seq++;duelClock.last=Date.now();
      if(updateDuelClock(duelClock,state.timeout!=null?['bid',state.timeout,0]:state.clock))return
     }
     if(state.upgrade)return show(txt(t('두 사람 모두 새로고침 후 새 방을 열어 주세요.','Refresh both screens and create a new room.')));
     if(state.history?.length>=r){
      if(state.recap)recap=state.recap;const row=state.history[r-1];past[me].push(row);balances[me]=state.balance;winner=row.winner;break
     }
     await wait(850)
    }
   }else{
    const amounts=await both(bid);
    winner=amounts[0]===amounts[1]?-1:Number(amounts[1]>amounts[0]);recap.push({bids:amounts,winner});
    for(let i=0;i<2;i++){balances[i]-=amounts[i];past[i].push({winner,bid:amounts[i]})}
   }
   if(serial!==gen)return;
   if(winner!==-1)score[winner]++;
   const over=r===5||Math.max(...score)>=3,i=room?me:0;
   const label=winner<0?t('무승부','Draw'):local?nicks[winner]+t(' 승리',' wins'):winner===i?t('이번 판 승리','Round won'):t('이번 판 패배','Round lost');
   page('goldTable',frame(r,score,over?0:5-r)+'<div class="dtReveal">'+coin+'<h2>'+label+'</h2>'+
    (local?'':'<p>'+t('내 입찰 ','My bid ')+past[i].at(-1).bid+'　·　'+t('내 잔액 ','My balance ')+balances[i]+'</p>')+'</div>'+
    (local?'':ledger(past[i],i))+action('next',over?t('최종 결과','Results'):t('다음 라운드','Next round'),'dtMain'));
   impact('coin');impact('coin',.14);impact(winner===i?'glass':'lock',.33);
   await onward();
   if(over){finish(score,local?'':t('내 사용 코인 ','My spend ')+(100-balances[i])+t(' · 잔액 ',' · Balance ')+balances[i]);if(recap.length)Upgrades.recap('<h3>'+t('라운드별 입찰 결과','Round-by-round bids')+'</h3><table><thead><tr><th>R</th><th>'+nicks[0]+'</th><th>'+nicks[1]+'</th><th>'+t('승자','Winner')+'</th></tr></thead><tbody>'+recap.map((h,j)=>'<tr><td>'+(j+1)+'</td><td>'+h.bids[0]+'₩</td><td>'+h.bids[1]+'₩</td><td class="win">'+(h.winner<0?t('무승부','Tie'):nicks[h.winner])+'</td></tr>').join('')+'</tbody></table>');return}
   r++
  }
 }
 function glass(n){
  return `<svg viewBox="0 0 80 100" aria-hidden="true"><defs><linearGradient id="rim${n}"><stop stop-color="#d7eafa" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset=".9" stop-color="#d5e0ff" stop-opacity=".35"/></linearGradient><linearGradient id="red${n}" x2="0" y2="1"><stop stop-color="#d51b57"/><stop offset="1" stop-color="#580627"/></linearGradient></defs><ellipse cx="40" cy="93" rx="21" ry="4" fill="#090411" opacity=".6"/><path d="M38 61v22q0 5-16 7q18 6 36 0q-16-2-16-7V61Z" fill="url(#rim${n})" stroke="#dbcada"/><path d="M18 9Q0 61 40 64Q80 61 62 9Z" fill="url(#rim${n})" stroke="#ffedd9" stroke-width="1.6"/><g class="dtLiquid"><path d="M14 30Q11 60 40 62Q69 60 66 30Z" fill="url(#red${n})"/><ellipse cx="40" cy="30" rx="26" ry="5" fill="#f44469" stroke="#ff93ac"/></g><ellipse cx="40" cy="9" rx="22" ry="4" fill="#ffffff0d" stroke="#fff2e0"/><path d="M22 16Q13 43 26 50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/></svg>`
 }
 async function wine(){
  const used=[],scan=[true,true],serial=gen;
  const top=(caption)=>'<div class="dtTop"><strong>WINE · '+(12-used.length)+' / 12</strong><span>'+t('남은 잔','Glasses left')+'</span></div><h2>'+caption+'</h2>';
  const glasses=()=>'<div class="dtRack">'+A(12).map(j=>action(j,glass(j)+'<strong>'+(j+1)+'</strong><em></em>',used.includes(j)?'empty':'')).join('')+'</div>';
  async function hide(){
   const chosen=[];
   page('wineTable',top(t('독을 숨길 두 잔을 고르세요','Choose two glasses to poison'))+glasses()+action('ok',t('독 넣기','Add poison'),'dtMain'));
   const ok=panel().querySelector('.dtMain');ok.disabled=true;
   return listen((k,b,done)=>{
    if(k==='ok'){impact('poison');return done(chosen)}
    const j=+k,idx=chosen.indexOf(j);
    if(idx>=0)chosen.splice(idx,1);else if(chosen.length<2)chosen.push(j);else return;
    b.classList.toggle('toxic',idx<0);b.querySelector('em').textContent=idx<0?'☠':'';
    ok.disabled=chosen.length!==2;impact(idx<0?'drop':'glass')
   })
  }
  const poison=await both(hide);
  while(used.length<12&&gen===serial){
   const i=used.length%2;
   const [j,checked]=await turn(i,async()=>{
    if(bot&&i===1){
     const free=A(12).filter(x=>!used.includes(x)),target=pick(free);
     if(scan[i]&&difficulty&&poison[0].includes(target)&&free.length>1)return [pick(free.filter(x=>x!==target)),1];
     return [target,0]
    }
    let inspect=false,spent=false;
    page('wineTable',top(t('마실 잔을 고르세요','Choose a glass'))+'<p>'+t('☠ 내가 넣은 독은 나에게 안전해요.','☠ Your own poison is harmless to you.')+'</p>'+glasses()+action('scan',scan[i]?t('감별하기 · 1회','Inspect · 1 use'):t('감별 사용 완료','Inspection used'),'dtMain'));
    const root=panel().querySelector('.dt'),scanner=root.querySelector('.dtMain'),caption=root.querySelector('h2');
    scanner.disabled=!scan[i];
    root.querySelectorAll('.dtRack button').forEach((b,j)=>{
     b.disabled=used.includes(j);
     if(!b.disabled&&poison[i].includes(j)){b.classList.add('toxic');b.querySelector('em').textContent='☠'}
    });
    return listen((k,b,done)=>{
     if(k==='scan'){
      inspect=!inspect;impact('pick');root.classList.toggle('scanning',inspect);
      caption.textContent=inspect?t('감별할 잔을 고르세요','Choose a glass to inspect'):t('마실 잔을 고르세요','Choose a glass');
      scanner.textContent=inspect?t('감별 취소','Cancel inspection'):t('감별하기 · 1회','Inspect · 1 use');return
     }
     const j=+k;if(used.includes(j))return;
     if(inspect){
      inspect=false;spent=true;scanner.disabled=true;root.classList.remove('scanning');
      scanner.textContent=t('감별 사용 완료','Inspection used');
      const bad=poison[1-i].includes(j);b.classList.add(bad?'danger':'safe');
      b.querySelector('em').textContent=bad?'!':'✓';
      caption.textContent=(j+1)+t('번 · ',' · ')+(bad?t('상대의 독 발견','Poison detected'):t('안전','Safe'));
      root.querySelector('p').textContent=t('이제 마실 잔을 고르세요.','Now choose a glass to drink.');
      impact(bad?'poison':'glass');return
     }
     impact('glass');done([j,Number(spent)])
    })
   });
   if(serial!==gen)return;
   if(checked)scan[i]=false;
   used.push(j);
   const bad=poison[1-i].includes(j);
   page('wineTable',top(nicks[i]+' · '+(j+1)+t('번 잔',''))+'<div class="dtSip '+(bad?'danger':'safe')+'">'+glass(j)+'<h2>'+(bad?t('독이 든 와인','Poisoned'):t('안전해요','Safe'))+'</h2></div>');
   impact('drop');impact(bad?'poison':'glass',.56);
   await wait(1350);
   if(bad)return finish(winner(1-i),(j+1)+t('번 잔에 독이 있었어요!',' · Poisoned glass!'));
   if(!room&&!bot)await next(title(t('안전해요','Safe')))
  }
  if(gen===serial)finish([0,0])
 }
 return {coins,wine}
})();
