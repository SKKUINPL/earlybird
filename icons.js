// Original hand-drawn game pieces in a shared 600 × 320 frame.
const gameIcons=(()=>{
 const mint='#79ecda',navy='#151d36',ink='#10172c',dark='#293855',ice='#f1f6ff',cream='#fff2d8',gold='#ffb64d',red='#ff7869',blue='#74b7ff',purple='#b49aff',teal='#2b918b';
 const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const G=(x,y,a,b,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+b+'</g>';
 const P=(d,f,l='none',w=0)=>'<path d="'+d+'" fill="'+f+'" stroke="'+l+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
 const L=(d,c,w)=>P(d,'none',c,w);
 const R=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
 const E=(x,y,w,h,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'"/>';
 const C=(x,y,r,f)=>E(x,y,r,r,f);
 const T=(x,y,t,n,f=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="'+n+'" fill="'+f+'">'+t+'</text>';
 const slab=(x,y,w,h,f,r=14)=>R(x,y+10,w,h,'#090f22',r)+R(x,y,w,h,f,r)+R(x+5,y+3,w-10,4,'#ffffff55',2);
 const defs=[[ice,'#acbcd3'],['#5c6989',ink],['#fff3b0',gold],['#b2fff1','#36bca8'],['#ffa995','#d75556']].map(([a,b],i)=>'<radialGradient id="g'+i+'" cx=".32" cy=".24" r=".76"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient>').join('');
 const stone=(x,y,i,w=26)=>E(x+3,y+8,w,w*.62,'#11193266')+E(x,y,w,w*.78,'url(#g'+i+')');
 const badge=(x,y,v,f=gold)=>C(x,y+5,25,ink)+C(x,y,25,cream)+C(x,y,22,f)+T(x,y+10,v,28);
 const chip=(x,y,f)=>C(x,y+7,30,ink)+C(x,y,30,f)+each(8,i=>G(x,y,i*45,R(-3,-29,6,9,cream)))+C(x,y,17,navy)+C(x,y,13,f);
 const heart=P('M0 24C-62-13-16-39 0-15C16-39 62-13 0 24',red);
 const card=(x,y,a,v,f=cream,col=ink,s=1)=>G(x,y,a,slab(-62,-87,124,174,f)+T(-42,-54,v,24,col)+T(0,25,v,76,col)+G(42,61,180,T(0,8,v,24,col)),s);
 const cross=(x,y,r)=>G(x,y,0,C(0,0,r,ink)+C(0,0,r-6,red)+C(0,0,r*.68,cream)+C(0,0,r*.45,red)+C(0,0,r*.2,cream)+each(4,j=>G(0,0,j*90,L('M0 '+(-r-15)+'v'+r*.48,ink,8)+L('M0 '+(-r-15)+'v'+r*.48,mint,4))));
 const iso=b=>'<g transform="translate(300 160) scale(1 .68) rotate(-27)">'+b+'</g>';
 const board=(f,n=7)=>iso(slab(-177,-177,354,354,f,22)+each(n+1,j=>L('M-157 '+(j*314/n-157)+'h314M'+(j*314/n-157)+' -157v314','#11274755',2.5)));
 const pin=(x,y,f)=>G(x,y,0,E(0,2,22,8,'#11193155')+P('M0 0Q-42-49-42-72A42 42 0 1 1 42-72Q42-49 0 0',f,ink,5)+C(0,-73,18,cream));
 const pawn=(x,y,f,s=1)=>G(x,y,0,E(0,27,30,12,'#10172c77')+P('M-24 23Q-22-9 0-9Q22-9 24 23Q0 35-24 23',f,ink,4)+C(0,-19,21,ink)+C(0,-20,18,f),s);
 const images={};
 images[1]=()=>G(300,173,-6,P('M-189-81L-67-111L60-82L189-108V86L60 113L-67 84L-189 112Z',blue,ink,9)+P('M-180-59L-130-78L-84-62L-96-32L-125-19L-102 8L-128 18L-153-18L-181-22ZM-97 10L-42 22L-52 48L-78 77L-89 48ZM-37-41L-6-79L51-60L89-68L143-71L176-43L113-12L99 13L72-18L48 8L28-29L-10-21ZM-22-11L27-5L50 16L13 64L-6 43ZM105 42L144 18L165 59L118 68Z',mint)+P('M-67-111L60-82V113L-67 84Z','#122e5133')+L('M-67-111V84M60-82V113','#eefaff99',4))+pin(326,171,red);
 images[4]=()=>G(298,157,-14,slab(-169,-13,338,72,gold,9)+each(17,i=>R(-154+i*19,23,4,i%4?13:26,ink))+P('M-110-10A110 110 0 0 1 110-10Z',mint,ink,5)+each(13,i=>G(0,-10,i*15-90,R(-2,-104,4,i%3?12:22,ink)))+L('M-72-10A72 72 0 0 1 72-10Z',teal,5)+L('M0-10L104-114',red,12)+C(0,-10,14,ink)+C(0,-10,7,ice));
 const mallet=G(390,150,33,R(-12,-9,24,149,ink,8)+R(-9,-9,18,141,gold,6)+slab(-64,-50,128,70,'#dd8853',11)+R(-52,-50,13,70,cream)+R(39,-50,13,70,cream));
 images[10]=()=>G(231,155,-10,slab(-111,-98,222,196,cream)+each(4,i=>T(0,i*41-55,['7 3 1 5 9','4 0 6 2 8','8 5 3 7 1','2 9 4 6 0'][i],32,i===1?teal:dark)))+mallet;
 images[25]=()=>G(219,172,-12,R(-36,-105,72,175,teal,25)+R(-18,-136,36,67,teal)+R(-25,-132,50,17,gold,6)+R(-36,-47,72,75,cream)+G(0,-12,0,C(0,-6,22,navy)+R(-13,4,26,16,navy)+C(-8,-7,5,ice)+C(8,-7,5,ice)))+G(350,168,9,L('M0 21V89M-43 91H43',ice,12)+P('M-56-84H56Q85 24 0 31Q-85 24-56-84Z',ice)+P('M-48-43Q-19-57 8-43T48-43Q47 18 0 19Q-47 18-48-43','#c44064')+C(12,-69,7,red)+C(-5,-107,11,mint));

 const gun=P('M-85-34H95V7H-5L-26 83H-83L-56 7H-85Z',ice,ink,6)+R(-83,-32,176,22,blue,3)+R(73,-43,13,13,ice)+L('M-44 17L-59 66M-27 17L-42 66',dark,9)+L('M-6 34H23Q34 29 34 6M9 7L12 19',ice,6);
 images[31]=()=>G(241,160,-12,P('M0-114L100-74Q98 62 0 119Q-98 62-100-74Z',blue,ink,9)+P('M0-94L80-62Q78 48 0 96Q-78 48-80-62Z',navy,cream,6)+P('M0-84V84Q-68 31-70-55Z',teal)+L('M-33-5L-8 21L38-28',mint,14))+G(376,139,-22,gun,1.06);
 const figure=(x,y,a,f,d,s=1)=>G(x,y,a,L(d,f,19)+C(0,-57,20,f),s);
 images[37]=()=>E(302,158,153,127,gold)+E(302,158,128,110,'#ffd47d')+P('M70 245L159 216H267L350 247L421 199L463 199L551 246V280H70Z','#ba6545')+G(229,149,0,P('M-19-56L-22-87L13-90L24-59ZM-24 13L-48 103H-21L0 48L28 103H54L30 13L56-10L-4-31Z',ink)+E(0,-55,58,10,ink)+C(0,-42,22,ink)+P('M-21-26H25L-7-6Z',red)+L('M-9-14L21 11L68-16M-4-21L68-16',ink,19)+R(62,-33,69,16,ink)+R(65,-27,14,24,ink))+P('M364 124L392 92L387 115L429 112L391 134L400 153Z',cream)+L('M463 228V165M440 175V195H463M486 160V182H463',mint,12);
 images[42]=()=>L('M100 102Q288 241 500 99M100 183Q288 315 500 180',cream,7)+each(11,i=>G(110+i*38,199+66*Math.sin(i*Math.PI/10),[28,24,19,12,14,-11,-7,-16,-15,-24,-28][i],slab(-17,-14,34,33,i===5?red:gold,5)))+L('M100 75V230M500 70V228',mint,15)+figure(294,148,14,ice,'M-65 1L0-24L54-52M0-23V33L-21 88M0 32L37 40L64 70')+L('M205 82l-24-8M210 65l-14-16M377 196l23 10M385 177h27',red,7);
 images[45]=()=>iso(slab(-188,-135,376,270,mint,21)+R(34,-135,18,270,red)+each(5,i=>R(65,-120+i*52,85,8,'#19334e33')))+figure(281,141,8,ink,'M-70 4L0-22L67-41M0-22L-13 34L-62 70M-12 34L40 42L56 65')+L('M316 176l11-16M330 186l22-7',red,7);
 images[47]=()=>G(274,184,-7,L('M26-81Q90-183 135-92',gold,10)+P('M129-90l-3-26 14 17 24-10-9 20 20 18-31-6-13 20Z',gold)+R(-35,-124,70,40,dark,10)+C(0,0,121,ink)+C(0,-5,113,'url(#g1)')+R(-94,-57,188,72,navy,10)+T(0,-5,'739251',47,mint)+each(4,i=>C(-48+32*i,46,9,i===0?red:ice)))+G(405,214,12,slab(-53,-65,106,130,ice)+each(12,i=>R(-41+i%3*29,-52+Math.floor(i/3)*27,24,22,i===11?red:dark,5)));
 images[48]=()=>iso(each(25,i=>slab(-165+i%5*67,-165+Math.floor(i/5)*67,62,62,[0,1,2,5,6,10,11,15,16,20].includes(i)?mint:[4,8,9,12,13,14,18,19,22,23,24].includes(i)?red:cream,7)))+[[214,180,mint],[377,163,red]].map(([x,y,f])=>G(x,y,0,E(0,0,28,11,'#17203555')+L('M0 0V-91',ink,8)+P('M0-88H71L53-64L71-43H0Z',f,ink,5))).join('');
 images[53]=()=>G(299,165,-15,L('M-191-71H-105V-8H-38V72H55V21H125V-51H183',dark,47)+L('M-190 47V87H-103M-25-77H76V-28M105 97H182V36',teal,15)+pawn(-156,-74,gold,1.18)+each(6,i=>G(...[[-96,-42,140],[-79,-8,82],[-33,18,169],[-8,62,107],[46,52,24],[89,13,76]][i],R(-8,-15,16,19,mint,7)+R(-7,8,14,8,mint,3)))+pawn(159,-46,mint,1.2));
 // Point bidding: a compact, nearly overhead board and three separate wager tokens.
 images[58]=()=>G(246,156,-7,
  E(0,126,145,15,'#080e2066')+slab(-128,-128,256,256,'#216c69',19)+R(-119,-119,238,238,'#91d6b9',13)+R(-112,-112,224,224,'#9bdec3',8)
  +each(8,i=>L('M-98 '+(-98+i*28)+'h196M'+(-98+i*28)+' -98v196','#327b76',2))
  +[[-42,-42],[42,42],[-42,42],[42,-42]].map(([x,y])=>C(x,y,3,'#327b76')).join('')
  +[[-70,-42,1],[-42,-14,0],[-14,42,1],[14,-14,0],[42,42,1],[-42,70,0],[-14,-70,1]].map(([x,y,f])=>stone(x,y,f,14)).join('')
  +[[-70,14],[-42,14],[-14,14]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="12" fill="#ffca583d" stroke="#8d5d1d" stroke-width="2.5" stroke-dasharray="4 3"/>').join('')
 )+G(421,86,9,chip(0,0,gold)+T(0,9,2,25,ink),.88)
 +G(463,153,9,chip(0,0,gold)+T(0,9,5,25,ink),1.03)
 +G(420,227,-11,chip(0,0,gold)+T(0,9,3,25,ink),.94);
 images[61]=()=>iso(slab(-125,-169,250,338,'#d99860')+each(12,i=>R(-119+i%3*80,-160+Math.floor(i/3)*81,76,77,'#ffe2a4',6)))+[[227,165,'相',red],[315,197,'王',red],[333,100,'將',teal]].map(([x,y,v,f])=>G(x,y,-17,slab(-40,-40,80,80,cream)+T(0,18,v,51,f))).join('');
 images[62]=()=>card(213,177,-17,3)+card(311,142,0,6,mint)+G(399,188,16,slab(-57,-78,114,156,navy)+R(-50,-71,100,142,red,10)+T(0,21,'+1',58,cream))+badge(398,65,9);
 images[63]=()=>card(229,153,-12,0,ice)+card(374,158,11,7,dark,cream);
 // Seven cool-toned cups in a sculptural fan, with two sample cubes in front.
 const cup=(x,y,a,f,edge,s=1)=>G(x,y,a,
  E(2,57,48,15,'#080e2388')+
  P('M-51-43L-42 48Q0 69 42 48L51-43Z',f,ink,3)+
  P('M20-39H48L40 47Q32 52 15 55Z',edge)+
  E(0,-43,51,18,edge)+E(0,-45,48,16,f)+E(0,-45,39,10,'#111a2c')+
  L('M-35-21L-30 35','#ffffff55',5)+L('M-26 47Q0 55 25 47','#ffffff33',2),s);
 const cube=(x,y,a,n)=>G(x,y,a,
  E(0,25,31,12,'#090f22aa')+
  P('M-27-22L-9-35H34L17-22Z','#c3f6db',ink,2)+
  P('M17-22L34-35V10L17 23Z','#267c67',ink,2)+
  R(-27,-22,44,45,'#70d9a7',6)+T(-5,11,n,30,'#153c36'));
 images[77]=()=>[
  [300,100,0,'#f4f7fa','#a9bbc7'],[234,116,-9,'#b6c6d3','#768da1'],[366,116,9,'#b6c6d3','#768da1'],
  [168,145,-14,'#607183','#39485c'],[432,145,14,'#607183','#39485c'],
  [106,178,-18,'#323b4c','#182133'],[494,178,18,'#323b4c','#182133']
 ].map(([x,y,a,f,e])=>cup(x,y,a,f,e,.79)).join('')+cube(255,239,-9,3)+cube(344,242,12,8);
 images[78]=()=>[red,mint,blue].map((f,i)=>G(181+119*i,236,0,R(-53,-14,106,44,f,9)+E(0,-14,53,15,cream)+each([2,3,1][i],j=>G(0,-41-j*54,j%2?5:-6,P('M-50 13L-37-16L-8-29L33-21L49 12L28 28H-31Z',f,ink,4)+T(0,12,[[5,6],[4,3,6],[5]][i][j],35))))).join('')+badge(421,103,13);
 images[79]=()=>card(240,157,-9,5,cream,red)+G(383,159,12,slab(-65,-90,130,180,teal)+R(-55,-80,110,160,mint,11)+R(-48,-73,96,146,teal,8)+T(0,22,'?',72,cream))+L('M275 260H350M286 249L275 260L286 271M339 249L350 260L339 271',gold,8);

 images[80]=()=>iso(slab(-163,-163,326,326,'#f5c088')+each(9,i=>R(-151+i%3*102,-151+Math.floor(i/3)*102,98,98,'#b17555',8)))+[[213,112,mint,1],[341,74,red,.7],[276,165,red,1.3],[394,170,mint,.85],[225,229,mint,.65]].map(([x,y,f,s])=>G(x,y,0,E(0,17,35,15,ink)+P('M-33 16V-15A33 33 0 0 1 33-15V16Q0 32-33 16',f)+L('M-20-12Q-20-26-6-30',ice,7),s)).join('');
 images[81]=()=>G(298,170,0,P('M-98 98Q-98 10-83-38Q0-126 83-38Q95 29 99 98Z',dark)+P('M-108 115Q-96 50 0 49Q96 50 108 115Z',teal)+E(0,0,72,75,'#e9ab78')+R(-90,-49,180,32,red,11)+each(8,i=>P('M'+(-78+20*i)+'-24l10-18 10 18',cream))+C(-27,12,7,ink)+C(27,12,7,ink)+L('M-10 42H10',ink,6)+G(0,-74,6,slab(-46,-56,92,112,cream,10)+T(0,-3,8,51)+G(0,25,0,heart,.62))+G(95,-55,30,L('M0 0Q-53-37-8-93Q37-50 0 0',mint,12)+L('M0 0L-8-93',mint,6)))+chip(163,228,red)+chip(431,231,mint);
 images[82]=()=>board('#fac98e')+[[199,145,2],[253,125,3],[307,106,4],[284,165,2],[338,146,3],[369,185,4],[315,205,1],[222,200,0]].map(p=>stone(...p)).join('')+badge(398,116,'?',ice);
 images[83]=()=>iso(P('M-194 0L-97-168H97L194 0L97 168H-97Z',dark,mint,6)+each(5,i=>G(0,0,i*60,L('M-145-84H145M-190 0H190M-145 84H145','#aadcee55',2))))+[[218,148,0,1],[301,115,4,1],[381,149,0,2],[223,210,4,2],[307,192,4,3],[379,217,0,1]].map(([x,y,f,n])=>each(n,j=>stone(x,y-j*24,j===n-1?f:j%2?4:0,35))).join('');
 images[84]=()=>card(220,158,-13,9,cream,ink)+card(383,158,13,4,purple,navy)+L('M272 85Q300 49 333 82L332 56M333 82L307 85M332 234Q300 270 267 237L267 264M267 237L295 237',mint,9);
 images[85]=()=>iso(slab(-212,-145,424,290,'#97dbb7',30)+each(3,i=>L('M'+(-106+i*106)+'-145v290','#328470',3))+L('M-212 0H212','#328470',3)+[42,30,16].map((w,i)=>'<rect x="-160" y="-91" width="320" height="182" rx="64" fill="none" stroke="'+[navy,cream,dark][i]+'" stroke-width="'+w+'"/>').join('')+each(7,i=>L('M'+(-90+i*30)+' -111v40M'+(-90+i*30)+' 71v40',navy,6)))+G(237,99,-17,slab(-52,-27,104,58,cream,7)+P('M-64-25L0-58L64-25V-15H-64Z',red,ink,4)+R(-15,-6,30,37,teal,4));
 images[86]=()=>L('M300 73V260M230 262H370',gold,17)+G(300,82,-7,L('M-143 0H143',gold,12)+C(0,0,18,cream))+[[169,94,2],[431,66,0]].map(([x,y,f])=>G(x,y,0,L('M-78 127L0 0L78 127',cream,5)+stone(-29,98,f,30)+stone(26,100,f?f:4,30)+stone(0,65,f,30)+P('M-88 119H88Q75 169 0 169Q-75 169-88 119Z',gold))).join('');
 images[87]=()=>card(188,171,-16,8)+card(296,139,0,9,mint)+card(400,174,17,7)+cross(336,183,62);
 images[88]=()=>each(3,j=>each(5,i=>pawn(152+i*72+(j%2)*15,89+j*78,[mint,cream,red,gold,blue][(i+2*j)%5],.85)))+G(335,135,0,C(0,0,76,navy)+C(0,0,69,mint)+C(0,0,58,dark)+T(0,29,'?',83,cream)+L('M52 54L123 128',ink,36)+L('M52 54L123 128',mint,23));
 images[89]=()=>[mint,blue,purple,red,gold].map((f,j)=>G(j===4?368:300,255-45*j-(j===4?20:0),0,slab(-104,-20,208,40,f,6)+each(5,i=>R(-92+i*39,-11,27,23,i===j?cream:dark,4)))).join('')+L('M220 56H150L168 39M150 56L168 73M490 56H540L523 39M540 56L523 73',mint,8);
 images[90]=()=>G(300,183,-9,P('M-120-22H120V44Q0 129-120 44Z',red,ink,7)+each(5,i=>G(-96+i*48,28+22*Math.cos((i-2)*.65),0,L('M-21-30L0 26L21-30',cream,7)))+E(0,-26,124,57,ink)+E(0,-28,116,50,mint)+E(0,-28,102,39,cream))+L('M129 72L266 150M449 43L336 157',gold,18)+C(266,150,15,'#da8a41')+C(336,157,15,'#da8a41')+each(5,i=>C(244+i*28,49-13*Math.sin(i*.8),8,i===2?gold:mint));
 images[91]=()=>G(152,176,-16,cross(0,0,67),.82)+G(444,139,10,cross(0,0,64),.86)+cross(300,160,100)+L('M300 26V85M300 235V294M166 160H224M376 160H434',mint,7);
 function render(id){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320"><defs>'+defs+'</defs>'+R(0,0,600,320,navy)+each(10,i=>'<circle cx="300" cy="160" r="'+(125+i*24)+'" fill="none" stroke="#60ead5" opacity=".22"/>')+images[id]()+'</svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 }
 return {has:id=>Object.hasOwn(images,id),render}
})();

