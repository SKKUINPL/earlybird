const Quartet=(()=>{
 const list=[
 ['하우매니','How Many','24개 장면 중 3개가 나와요. 5초 동안 움직이는 대상을 보고 수를 맞히세요. 정확하면 1,000점, 하나 차이마다 25점씩 줄어요.','Estimate each moving crowd in five seconds. Three scenes, 1,000 points each, minus 25 per item off.'],
 ['건물세우기','Tower Builder','화면을 누르거나 스페이스바로 층을 올리세요. 겹치지 않는 부분은 떨어져요. 정중앙은 Perfect, 90% 이상은 Good!','Tap or press Space to stack. Overhangs fall. Center for Perfect, overlap 90% for Good.'],
 ['리듬의 신','Rhythm Master','다섯 번의 북소리를 듣고 같은 간격으로 다섯 번 두드리세요. 첫 박은 자유롭게 시작해요. 네 구간 각 250점, 총 1,000점이에요.','Copy five beats by tapping or pressing Space. Start freely. Each of four gaps is worth 250 points.'],
 ['스피드 스나이퍼','Speed Sniper','30초 사격 훈련! 과녁을 빨리 맞히면 최대 200점, 빗나가면 40점 감점돼요. 뒤로 갈수록 과녁이 작아지고 빨리 사라져요.','Shoot for 30 seconds. Faster hits earn up to 200 points. Misses cost 40. Targets shrink and fade faster.']
 ];
 const has=i=>i>=88&&i<=91,T=(k,e)=>lang==='en'?e:k,rand=n=>Math.floor(Math.random()*n),clock=()=>performance.now();
 function gradient(c,y,h,a,b){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function rect(c,x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function circle(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
 function run(id){
 const session=gen;
 show('<section data-no-localize class="qGame q'+id+'"><div class="qHud"><b></b><strong></strong></div><div class="qBar"><i></i></div><div class="qBoard"><canvas width="960" height="768"></canvas><div class="qOverlay"></div></div><div class="qInfo"></div><div class="qActions"></div></section>');
 const root=panel().querySelector('.qGame'),find=s=>root.querySelector(s),cv=find('canvas'),c=cv.getContext('2d'),overlay=find('.qOverlay'),actions=find('.qActions'),info=find('.qInfo');
 const live=()=>gen===session&&root.isConnected;
 const hud=(a,b)=>{find('b').textContent=a;find('strong').textContent=b};
 const bar=v=>{let e=find('.qBar i');e.style.transform='scaleX('+Math.max(0,v)+')';e.style.background=v<.2?'#ff6d59':''};
 const done=(score,detail)=>{if(live()){guard(500);end(score+(id===89?T('층',' floors'):T('점',' pts')),detail,score)}};
 function button(label,fn){actions.innerHTML='<button class="primary">'+label+'</button>';actions.firstChild.onclick=fn}
 function pad(label,fn){
 button(label,()=>{});const b=actions.firstChild;
 const hit=e=>{if(!live()||!b.isConnected||e.button!==0)return;e.preventDefault();fn()};
 cv.onpointerdown=b.onpointerdown=hit;b.onclick=e=>{if(!e.detail)fn()};
 function key(e){if(!live()||!b.isConnected){window.removeEventListener('keydown',key);return}if(e.code==='Space'&&!document.querySelector('dialog[open]')){e.preventDefault();if(!e.repeat)fn()}}
 const cleanup=()=>window.removeEventListener('keydown',key);const watch=new MutationObserver(()=>{if(!b.isConnected){cleanup();watch.disconnect()}});watch.observe(document.getElementById('app'),{childList:true,subtree:true});window.addEventListener('keydown',key);return ()=>{cleanup();watch.disconnect();cv.onpointerdown=null;actions.replaceChildren()}
 }
 function loop(draw){function frame(){if(live()&&draw(clock())!==false)requestAnimationFrame(frame)}frame()}
 function count(){
 const titles='운동장에서 뛰는 사람|사무실 직원|사과|딸기|오렌지|포도송이|배|레몬|열대어|문어|돌고래|바다거북|꿀벌|나비|무당벌레|양|소|토끼|펭귄|오리|게|택시|풍선|로켓'.split('|');
 const english='Runners|Office workers|Apples|Strawberries|Oranges|Grape bunches|Pears|Lemons|Fish|Octopuses|Dolphins|Sea turtles|Bees|Butterflies|Ladybugs|Sheep|Cows|Rabbits|Penguins|Ducks|Crabs|Taxis|Balloons|Rockets'.split('|');
 const sheet=new Image(),deck=Array.from({length:24},(_,i)=>i),history=[];let total=0;
 const sprite=(i,x,y,s)=>c.drawImage(sheet,i%8*112,Math.floor(i/8)*112,112,112,x-s/2,y-s/2,s,s);
 sheet.onload=()=>{if(live())round()};sheet.onerror=()=>button(T('다시 불러오기','Retry'),()=>sheet.src='count.webp?retry='+Date.now());sheet.src='count.webp';
 function round(){
 const k=deck.splice(rand(deck.length),1)[0],n=50+rand(51),name=T(titles[k],english[k]),r=history.length+1;
 const land=k===0?'#58ad69':k===1?'#647694':k<8?'#468647':k<12?'#07789a':k<18?'#88b958':k===18?'#8fcde3':k===19?'#35a3ac':k===20?'#e6b879':k===21?'#39455b':k===22?'#438ede':'#10133d';
 const sea=k>=8&&k<=11,fruit=k>=2&&k<8;
 rect(c,0,0,960,768,gradient(c,0,768,land,sea?'#072951':k===22?'#ffbc99':'#172634'));
 rect(c,0,0,960,768,land+'88');
 if(k===0){
 for(let j=0;j<12;j+=2)rect(c,j*80,0,80,768,'#fff1');
 c.strokeStyle='#fffe';c.lineWidth=4;c.strokeRect(20,20,920,728);c.strokeRect(20,265,100,238);c.strokeRect(840,265,100,238);c.beginPath();c.arc(480,384,100,0,7);c.stroke();rect(c,478,20,4,728,'#fffa')
 }else if(k===1||k===21||fruit){
 for(let j=0;j<9;j++){
 let y=56+j*82;
 if(k===1){rect(c,12,y-35,936,71,'#314059',8);for(let h=0;h<12;h++)rect(c,22+h*77,y-30,69,56,'#c4a894',4)}
 else if(k===21){for(let h=0;h<24;h++)rect(c,h*40,y+38,22,4,'#fbebaf99')}
 else{rect(c,8,y-31,944,66,'#194128',33);for(let h=0;h<34;h++)sprite(33,18+h*28,y+rand(21)-10,55)}
 }
 }else{
 for(let h=0;h<170;h++)circle(c,rand(960),rand(768),1+rand(6),k===23?'#fffd':'#fff3');
 const deco=sea?[32,33]:k<15?[34,35]:k<18?[30,36]:k===19?[37,33]:k===22?[40]:k===23?[42]:[38];
 for(let h=0;h<25;h++)sprite(deco[rand(deco.length)],rand(960),h%2?765:2,50+rand(55))
 }
 const bg=document.createElement('canvas');bg.width=960;bg.height=768;bg.getContext('2d').drawImage(cv,0,0);
 const cells=Array.from({length:108},(_,i)=>i);
 const actors=Array.from({length:n},()=>{
 const cell=cells.splice(rand(cells.length),1)[0],row=Math.floor(cell/12),fixed=k===1||fruit||k===21;
 return {x:56+cell%12*77+(fixed?0:rand(16)-8),y:56+row*82+(fixed?0:rand(18)-9),p:Math.random()*6,v:.9+Math.random(),size:49+rand(13),id:k===0?[0,24,25,26][rand(4)]:k===1?[1,27,28][rand(3)]:k,dir:k===21?row%2:rand(2)}
 });
 function draw(t){
 c.drawImage(bg,0,0);
 for(const a of actors){
 let f=a.p+t*a.v,x=a.x+Math.sin(f)*(k===1?1:fruit?4:14),y=a.y+Math.cos(f*1.27)*(k===1?2:fruit?4:9);
 c.save();c.translate(x,y);c.scale(a.dir?-1:1,1);c.rotate(Math.sin(f*2)*.1);
 c.fillStyle='#081d3033';c.beginPath();c.ellipse(0,a.size*.4,a.size*.36,6,0,0,7);c.fill();
 sprite(a.id,0,0,a.size);c.restore()
 }}
 hud('ROUND 0'+r+' / 03',total+T('점',' pts'));bar(1);overlay.hidden=false;overlay.textContent=name;info.textContent=T('5초 동안 보이는 수를 기억하세요.','Estimate the count in 5 seconds.');
 button(T('관찰 시작','Observe'),()=>{
 overlay.hidden=true;actions.replaceChildren();let start=clock();
 loop(t=>{
 if(t-start<5000){draw((t-start)/1000);bar(1-(t-start)/5000);return}
 bar(0);c.clearRect(0,0,960,768);overlay.hidden=false;overlay.textContent=name+' × ?';impact('pick');
 actions.innerHTML='<form><input type="number" inputmode="numeric" min="1" max="999" required placeholder="?" aria-label="Guess"><button class="primary">'+T('정답 확인','Check')+'</button></form>';
 info.textContent=T(k<2?'몇 명이었을까요?':'얼마나 있었을까요?','How many did you see?');find('input').focus();
 find('form').onsubmit=e=>{
 e.preventDefault();let v=+find('input').value,pts=Math.max(0,1000-25*Math.abs(v-n));total+=pts;
 history.push(name+'　'+v+' → '+n+'　+'+pts);overlay.hidden=true;draw(5);
 hud('ROUND 0'+r+' / 03',total+T('점',' pts'));info.textContent=T('내 답 ','Guess ')+v+T('　정답 ','　Actual ')+n+'　+'+pts;impact('glass');
 button(r===3?T('결과 보기','Results'):T('다음 장면','Next'),()=>r===3?done(total,history.join('\n')):round())
 };return false
 })
 })
 }
 }
 function tower(){
 let rows=[{x:270,w:420,i:0}],start=clock(),fall=null,camera=0,perfect=0,good=0,stopped=false;
 const colors=['#259fd7','#22bdb7','#57c889','#fbbb4b','#ff795a','#eb619d','#916df3','#507ee9'];
 const city=document.createElement('canvas');city.width=960;city.height=768;
 const b=city.getContext('2d');rect(b,0,0,960,768,gradient(b,0,768,'#252262','#f89088'));
 circle(b,725,345,119,'#ffe4ad');circle(b,725,345,138,'#ffe8ac22');
 for(let i=0;i<100;i++)circle(b,rand(960),rand(330),1+rand(2),'#fffff58a');
 for(let j=0;j<3;j++)for(let x=0;x<960;x+=65){
 let y=420+j*100-rand(155);rect(b,x,y,65,768,['#865c93','#45396d','#1b2249'][j]);
 for(let u=0;u<3;u++)for(let v=y+17;v<768;v+=27)if(rand(3))rect(b,x+9+17*u,v,9,13,'#ffcf884d')
 }
 function block(o,y){
 const {x,w,i}=o;
 c.save();c.beginPath();c.rect(x,y,w,66);c.clip();
 rect(c,x,y,w,66,colors[i%8]);rect(c,x,y,w,8,'#fff8');rect(c,x,y+58,w,8,'#13204766');
 for(let j=x+10;j<x+w-12;j+=48){
 rect(c,j,y+16,33,33,'#17264c',3);rect(c,j+3,y+19,27,26,(i+Math.floor((j-x)/48))%3?'#a5e5ff':'#ffdd94');
 rect(c,j+15,y+18,3,29,'#28345c');rect(c,j,y+47,35,4,'#ffffff87')
 }
 rect(c,x,y,w,66,gradient(c,y,66,'#ffffff14','#03033133'));c.restore()
 }
 const moving=t=>{
 let base=rows.at(-1),dist=(960-base.w)/2,speed=Math.min(1200,475+rows.length*25);
 const phase=((t-start)*speed/1000/dist)%4;
 return {x:dist+(rows.length%2?1:-1)*dist*(Math.abs(phase-2)-1),w:base.w,i:rows.length}
 };
 hud('FLOOR 01','100%');info.textContent=T('겹치는 순간 탭하세요.','Tap to stack.');
 const off=pad(T('층 올리기','Stack'),()=>{
 let t=clock();if(stopped||t-start<120)return;
 let m=moving(t),base=rows.at(-1),delta=m.x-base.x,lost=Math.abs(delta),ratio=1-lost/base.w;
 let snap=lost<=Math.min(8,base.w*.05);
 if(snap){perfect++;lost=0;ratio=1}
 else if(ratio>=.9)good++;
 const h=rows.length,y=655-h*66;
 if(lost)fall={x:delta>0?Math.max(m.x,base.x+base.w):m.x,w:Math.min(lost,base.w),i:h,y,t};
 overlay.hidden=false;overlay.textContent=ratio<=0?'MISS':snap?'Perfect!':ratio>=.9?'Good!':Math.round(ratio*100)+'%';
 overlay.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-42px)'}],{duration:720,fill:'forwards'});
 if(ratio<=0||base.w-lost<1){stopped=true;off();impact('poison');setTimeout(()=>done(h,'Perfect × '+perfect+'　Good × '+good),850);return}
 rows.push({x:base.x+(snap?0:Math.max(0,delta)),w:base.w-lost,i:h});
 impact(snap?'glass':'stone');start=t;hud('FLOOR '+(h+1),Math.ceil(rows.at(-1).w/4.2)+'%');bar(rows.at(-1).w/420);
 if(rows.length>=9999){off();done(9999,'Perfect × '+perfect)}
 });
 loop(t=>{
 c.drawImage(city,0,0);camera+=(Math.max(0,rows.length-6)*66-camera)*.16;
 for(let i=Math.max(0,rows.length-11);i<rows.length;i++)block(rows[i],655-i*66+camera);
 if(!stopped){const m=moving(t);block(m,655-rows.length*66+camera)}
 if(fall){let dt=(t-fall.t)/1000;c.save();c.translate(fall.x+fall.w/2,fall.y+camera+dt*dt*1460);c.rotate(dt*2);block({...fall,x:-fall.w/2},0);c.restore();if(dt>.83)fall=null}
 })
 }
 function rhythm(){
 const gaps=Array.from({length:4},()=>[280,360,440,560,680,800][rand(6)]);
 const beats=[0];gaps.forEach(v=>beats.push(beats.at(-1)+v));
 let taps=[],flash=-1000,phase=0,played=0,origin=0,off;
 Upgrades.warmDrum();
 const strike=()=>{flash=clock();Upgrades.drumSound();bar((phase===1?played:taps.length)/5)};
 hud('BEAT 0 / 5',T('준비','READY'));info.textContent=T('북소리를 듣고 같은 간격으로 따라 하세요.','Listen and repeat the timing.');bar(0);
 button(T('리듬 듣기','Listen'),async()=>{
 actions.replaceChildren();impact('pick');await Promise.race([Upgrades.warmDrum(),wait(1200)]);if(!live())return;
 origin=clock()+500;phase=1;hud('BEAT 0 / 5',T('듣는 중','LISTEN'))
 });
 function tap(){
 const t=clock();if(phase!==2||t-(taps.at(-1)||0)<65)return;taps.push(t);strike();hud('BEAT '+taps.length+' / 5',T('연주 중','PLAY'));
 if(taps.length===5){
 off();phase=3;const parts=gaps.map((v,i)=>Math.round(taps[i+1]-taps[i]));
 const pts=parts.map((v,i)=>Math.max(0,250-Math.round(Math.abs(v-gaps[i])*1.25)));
 setTimeout(()=>done(pts.reduce((a,b)=>a+b,0),T('정답 간격 ','Target ')+gaps.join(' · ')+' ms\n'+T('내 간격 ','Played ')+parts.join(' · ')+' ms\n'+T('구간 점수 ','Scores ')+pts.join(' · ')),480)
 }}
 loop(t=>{
 if(phase===1&&played<5&&t-origin>=beats[played]){played++;strike();hud('BEAT '+played+' / 5',T('듣는 중','LISTEN'))}
 if(phase===1&&played===5&&t-origin>beats[4]+640){
 phase=2;bar(0);hud('BEAT 0 / 5',T('내 차례','YOUR TURN'));info.textContent=T('첫 박부터 자유롭게 시작하세요.','Tap the drum to begin.');off=pad(T('북 치기','Tap'),tap)}
 let power=Math.max(0,1-(t-flash)/220),col=phase===2?'#32f2cc':'#cf84ff';
 rect(c,0,0,960,768,gradient(c,0,768,'#20153f','#070a20'));
 for(let i=0;i<5;i++)circle(c,340+i*70,70,16,i<(phase===1?played:taps.length)?col:'#ffffff2b');
 c.save();c.translate(480,415);c.shadowColor=col;c.shadowBlur=28+power*52;
 for(let i=0;i<48;i++){c.rotate(Math.PI/24);rect(c,-6,265,12,26+16*Math.sin(t/240+i)+power*42,col,6)}
 circle(c,0,0,246,col);c.shadowBlur=0;circle(c,0,0,236,'#131330');circle(c,0,0,214,'#7c7499');circle(c,0,0,201,gradient(c,-210,420,'#ffeed3','#c89583'));
 for(let i=0;i<16;i++){c.rotate(Math.PI/8);circle(c,0,225,7,'#e9e3ff')}
 circle(c,0,0,140,'#ae6e562f');circle(c,0,0,82,'#762b351a');
 if(power){c.globalAlpha=power;circle(c,0,0,200-power*145,'#ffffffb0');c.globalAlpha=1}
 for(let side of [-1,1]){c.save();c.translate(side*310,255);c.rotate(-side*(.56+power*.28));rect(c,-14,-370,28,410,gradient(c,-360,410,'#ffdf94','#91452e'),14);circle(c,0,-380,20,'#ffe3ab');c.restore()}c.restore()
 })
 }
 function sniper(){
 let start=0,next=0,score=0,hits=0,miss=0,times=0,targets=[],fx=[],aim=[480,384],kick=0,finished=false;
 const range=document.createElement('canvas');range.width=960;range.height=768;
 const b=range.getContext('2d');rect(b,0,0,960,768,gradient(b,0,768,'#101c31','#384663'));
 for(let i=0;i<12;i++){
 rect(b,i*80,0,78,768,i%2?'#010d231c':'#010d2330');
 rect(b,i*80,110,78,5,'#fff2');rect(b,i*80,598,78,5,'#fff2')
 }
 for(let i=0;i<5;i++){rect(b,i*200+22,18,120,6,'#9aefff',3);rect(b,i*200+22,25,120,90,gradient(b,25,90,'#4eaeec38','#428aff00'))}
 for(let y=0;y<6;y++)rect(b,0,615+y*y*6,960,3,'#7799bb66');
 b.strokeStyle='#7799bb66';b.lineWidth=2;
 for(let x=-1000;x<2000;x+=120){b.beginPath();b.moveTo(480+(x-480)*.34,615);b.lineTo(x,768);b.stroke()}
 for(let side of [0,1]){
 b.save();b.translate(side*960,0);b.scale(side?-1:1,1);
 rect(b,0,0,24,620,'#0a1325');rect(b,18,60,5,490,'#68cafb');
 for(let y=0;y<6;y++)rect(b,4,90+y*80,6,30,'#ff942b');
 b.restore()
 }
 b.fillStyle='#ffffff0e';b.font='900 140px sans-serif';b.textAlign='center';b.fillText('RANGE  01',480,410);
 const update=()=>hud('HIT '+hits+'　MISS '+miss,score+T('점',' pts'));
 function spawn(t,d){
 const r=52-17*d;let x,y;
 for(let i=0;i<30;i++){
 x=65+rand(830);y=80+rand(515);
 if(targets.every(o=>Math.hypot(x-o.x,y-o.y)>o.r+r+16)){targets.push({x,y,r,t,life:1480-d*570});return}
 }}
 function pos(e){let box=cv.getBoundingClientRect();return [(e.clientX-box.left)*960/box.width,(e.clientY-box.top)*768/box.height]}
 cv.onpointermove=e=>{if(e.pointerType==='mouse')aim=pos(e)};
 cv.onpointerdown=e=>{
 let t=clock();if(!start||t-start>=30000||finished||e.button!==0)return;
 e.preventDefault();let [x,y]=aim=pos(e),i=targets.findIndex(o=>t-o.t<o.life&&Math.hypot(o.x-x,o.y-y)<=o.r+3);kick=t;
 let pts=-40;
 if(i<0){miss++;impact('stone')}
 else{let o=targets.splice(i,1)[0],response=t-o.t;hits++;times+=response;pts=100+Math.round(100*(1-response/o.life));impact('poison');impact('coinTick',.04)}
 score=Math.max(0,score+pts);fx.push({x,y,t,pts});update()
 };
 update();info.textContent=T('붉은 과녁을 직접 누르세요.','Tap the red targets.');overlay.textContent='RANGE  01';
 button(T('사격 시작','Start'),()=>{actions.replaceChildren();start=clock();next=start;impact('lock')});
 loop(t=>{
 let d=start?(t-start)/30000:0;
 if(d>=1){finished=true;done(score,T('명중 ','Hits ')+hits+T('　빗나감 ','　Misses ')+miss+(hits?T('　평균 반응 ','　Mean reaction ')+Math.round(times/hits)+' ms':''));return false}
 c.drawImage(range,0,0);bar(1-d);
 targets=targets.filter(o=>t-o.t<o.life);
 if(start&&t>=next){spawn(t,d);next=t+440-230*d}
 for(let o of targets){
 c.save();c.translate(o.x,o.y);
 const life=1-(t-o.t)/o.life;
 c.shadowColor='#0009';c.shadowBlur=15;c.shadowOffsetY=9;circle(c,0,0,o.r+3,'#0c1827');c.shadowBlur=c.shadowOffsetY=0;
 for(let j=5;j>0;j--)circle(c,0,0,o.r*j/5,j%2?'#ff3444':'#fff9de');
 c.strokeStyle=life<.3?'#ffa63d':'#60ffe4';c.lineWidth=5;c.beginPath();c.arc(0,0,o.r+10,-Math.PI/2,life*2*Math.PI-Math.PI/2);c.stroke();c.restore()
 }
 fx=fx.filter(o=>t-o.t<460);
 for(const o of fx){let f=(t-o.t)/460;c.save();c.globalAlpha=1-f;c.translate(o.x,o.y);c.fillStyle=o.pts>0?'#96ffce':'#ff755e';c.font='bold 38px sans-serif';c.textAlign='center';c.fillText((o.pts>0?'+':'')+o.pts,0,-22-f*64);for(let j=0;j<8;j++){c.rotate(Math.PI/4);rect(c,0,10+f*80,5,15,'#ffdf89')}c.restore()}
 if(start){c.save();c.translate(...aim);for(let i=0;i<4;i++){rect(c,-1.5,10,3,20,'#ffffff');c.rotate(Math.PI/2)}circle(c,0,0,3,'#58ffe5');c.restore()}
 if(kick&&t-kick<80){c.save();c.translate(550+aim[0]*.24,607);for(let z=0;z<9;z++){c.rotate(.698);rect(c,-4,12,8,20+rand(60),'#ffc24c',4)}c.restore()}
 let recoil=kick?Math.max(0,1-(t-kick)/125):0;
 c.save();c.translate(550+aim[0]*.24,680+recoil*44);c.rotate(.15);
 rect(c,-66,-34,132,184,'#101626',18);rect(c,-53,-22,106,178,'#404d62',13);rect(c,-40,-17,80,175,'#1d283c',9);
 rect(c,-65,0,130,9,'#ff9830');rect(c,-45,-60,90,64,'#090f1c',12);rect(c,-35,-51,70,44,'#196a80',9);circle(c,0,-29,5,'#ff4346');if(recoil)circle(c,0,-90,35*recoil,'#ffdf86');c.restore()
 })
 }
 overlay.hidden=true;[count,tower,rhythm,sniper][id-88]()
 }
 return {list,has,run}
})();
