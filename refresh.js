function playerLabel(){return ticket()&&profileName()?esc(profileName()):lang==='en'?'You':'나'}
function botLabel(){return room?nicks[1-me]:'AI·'+(lang==='en'?['Easy','Normal','Hard']:levels)[difficulty??1]}
function timeRail(ms){return '<div class="hpTime" role="timer" aria-label="남은 시간"><i style="animation-duration:'+ms+'ms"></i></div>'}
function timeFill(el,v){
 if(!el)return;
 if(!el.classList.contains('hpTime')){el.classList.add('hpTime');el.innerHTML='<i style="animation:none"></i>';el.setAttribute('role','timer')}
 el.firstChild.style.transform='scaleX('+Math.max(0,Math.min(v,1))+')';
 el.firstChild.style.background=v<.22?'#ff6654':''
}
let worldArt;
async function gpsPick(prompt){
 if(!worldArt)worldArt=fetch('world.json').then(r=>r.json()).then(data=>{
 const {scale,translate}=data.transform;
 const arcs=data.arcs.map(a=>{let x=0,y=0;return a.map(([u,v])=>[180+translate[0]+(x+=u)*scale[0],90-translate[1]-(y+=v)*scale[1]])});
 // Keep each coastline continuous across ±180°, clipping a copy at either edge.
 function ring(indices){
 const pts=[];let prev,lo=360,hi=0;
 for(const n of indices){
 const part=n<0?arcs[~n].slice().reverse():arcs[n];
 for(let [x,y] of part){
 if(prev!=null)x+=360*Math.round((prev-x)/360);
 prev=x;lo=Math.min(lo,x);hi=Math.max(hi,x);pts.push([x,y])
 }
 }
 // The Antarctic outer coast winds all the way around the pole.
 if(Math.abs(prev-pts[0][0])>180)pts.push([prev,180],[pts[0][0],180]);
 const path=offset=>'M'+pts.map(([x,y])=>(x+offset).toFixed(3)+','+y.toFixed(3)).join(' ')+'Z';
 return path(0)+(lo<-.00001?path(360):'')+(hi>360.00001?path(-360):'')
 }
 return data.objects.countries.geometries.map((g,j)=>{
 const polygons=g.type==='Polygon'?[g.arcs]:g.arcs;
 const d=polygons.flat().map(ring).join('');
 return '<path fill="'+['#8ccdb1','#93c9a0','#b0d7a4','#81c6b0','#a1cca2'][j%5]+'" d="'+d+'"/>'
 }).join('')
 }).catch(()=>'<path fill="#92cba6" d="'+gpsLand+'"/>');
 let id=gen,art=await worldArt;if(id!==gen)return new Promise(()=>{});
 show(prompt+'<div class="atlasTools"><button>−</button><button>1×</button><button>＋</button></div><div class="atlasWindow"><div class="field atlas"><svg width="100%" height="100%" viewBox="0 0 360 180" preserveAspectRatio="none"><g stroke="#245669" stroke-linejoin="round" stroke-width=".15" fill-rule="evenodd">'+art+'</g><path fill="none" stroke="#daf9ff55" stroke-width=".13" d="'+A(24).map(i=>'M'+15*i+' 0v180M0 '+15*i+'h360').join('')+'"/><path stroke="#fff8" stroke-width=".22" d="M180 0V180M0 90H360"/></svg></div></div>');
 const frame=$('.atlasWindow'),box=$('.atlas'),buttons=$('.atlasTools').querySelectorAll('button');
 let z=1;
 function zoom(k){let u=(frame.scrollLeft+frame.clientWidth/2)/z,v=(frame.scrollTop+frame.clientHeight/2)/z;z=Math.max(1,Math.min(8,k));box.style.width=100*z+'%';frame.scrollLeft=u*z-frame.clientWidth/2;frame.scrollTop=v*z-frame.clientHeight/2;buttons[1].textContent=z+'×';buttons[0].disabled=z===1;buttons[2].disabled=z===8}
 buttons.forEach((b,i)=>b.onclick=()=>zoom([z/2,1,z*2][i]));zoom(1);
 return new Promise(resolve=>{
 let start;
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,frame.scrollLeft,frame.scrollTop,false]};
 box.onpointermove=e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];if(Math.hypot(dx,dy)>5)start[4]=true;if(start[4]){frame.scrollLeft=start[2]-dx;frame.scrollTop=start[3]-dy}};
 box.onpointercancel=()=>start=null;
 box.onpointerup=e=>{let p=start;start=null;if(!p||p[4])return;let b=box.getBoundingClientRect();let uv=[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height];zoom(1);box.onpointerup=null;box.onpointerdown=null;resolve(uv)}
 })
}
function showdownArt(i,a=[],ammo,guards){
 const actor=(p,right)=>{
 const act=a[p],hit=act===2&&a[1-p]===0;
 return '<div class="fighter"><b>'+nicks[p]+'</b><svg viewBox="0 0 200 165" aria-hidden="true"><g transform="'+(right?'translate(200 0) scale(-1 1)':'translate(0 0)')+'"><ellipse cx="78" cy="151" rx="53" ry="7" fill="#0006"/><g class="'+(hit?'knock':'')+'" stroke="#0a1120" stroke-width="4" stroke-linejoin="round">'+
 '<path d="M50 103L36 144H61L73 121L86 144H112L96 103" fill="#414862"/><rect x="43" y="76" width="60" height="38" rx="13" fill="currentColor"/><path d="M44 84L86 104M54 86L18 105" stroke="#162034" stroke-width="10"/><rect x="35" y="16" width="84" height="66" rx="26" fill="currentColor"/><path d="M46 38Q51 21 78 24" stroke="#fff8" stroke-width="6" fill="none"/><rect x="60" y="41" width="60" height="29" rx="13" fill="#202c42"/><path d="M84 48v13m21-13v13" stroke="#fff" stroke-width="6"/>'+
 (act===1?'<g class="guardUp"><path d="M103 69L139 54L175 69Q175 121 139 139Q103 121 103 69Z" fill="#2475bd" stroke="#bcefff"/><path d="M139 63L165 74Q164 108 139 128" fill="#54d9ff" stroke="none"/><path d="M121 94l12 12 23-26" fill="none" stroke="#fff" stroke-width="7"/></g>':
 '<g class="'+(act===0?'recoil':act===2?'reload':'restGun')+'"><rect x="81" y="82" width="52" height="20" rx="10" fill="currentColor"/><path d="M118 99L124 80H116V66H165V82H140L136 103Z" fill="#a8b5cd"/><path d="M121 72H159" stroke="#fff"/><circle cx="121" cy="93" r="10" fill="#43516e"/>'+
 (act===0?'<path class="muzzle" d="M166 72L189 52L184 68L200 74L180 80L188 96Z" fill="#fffab5" stroke="#ffab32"/>':act===2?'<rect class="clipIn" x="125" y="101" width="11" height="24" rx="3" fill="#ffc344"/>':'')+'</g>')+
 '</g></g></svg><strong>'+(hit?'피격':(['공격','방어','장전'][act]||'준비'))+'</strong><small>탄약 '+ammo[p]+'　방패 '+guards[p]+'</small></div>'
 };
 return '<div class="versus">'+actor(i,false)+actor(1-i,true)+'</div>'
}
