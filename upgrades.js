const Upgrades=(()=>{
 const games=new Set([29,31,38,43,44,47,48,49,51,53]);
 const T=(ko,en)=>lang==='en'?en:ko;
 const ui=(name,body)=>show('<section class="upgrade '+name+'">'+body+'</section>');
 const action=(x,label,cls='')=>'<button type="button" class="'+cls+'" data-command="'+x+'">'+label+'</button>';
 const root=()=>panel().querySelector('.upgrade');
 const result=(a,b)=>finish(a,b);
 function recap(html){panel().querySelector('.choices')?.insertAdjacentHTML('beforebegin','<section class="upRecap">'+html+'</section>')}
 function selection(html,ms=0,fallback=null){
  show((ms?timeRail(ms):'')+html);const el=panel(),serial=gen;
  return new Promise(resolve=>{let timer;const done=v=>{clearTimeout(timer);el.onclick=null;if(serial===gen)resolve(v)};el.onclick=e=>{let b=e.target.closest('[data-command]');if(b&&!b.disabled){impact('pick');done(b.dataset.command)}};if(ms)timer=setTimeout(()=>done(fallback),ms)})
 }
 async function exchange(i,fn,cpu,pass=true){
  if(bot)return i===1?cpu():fn();
  if(room){
   let v=null;if(me===i)v=await fn();
   let out=await sync(v,true);return out[i]
  }
  if(pass)await next(title(who(i)+' 차례'),'준비');
  return fn()
 }
 async function pair(fn,cpu){
  if(bot)return [await fn(0),await cpu()];
  if(room)return sync(await fn(me),true);
  return [await exchange(0,()=>fn(0),()=>0),await exchange(1,()=>fn(1),()=>0)]
 }
 function label(p){return esc(String(nicks[p]).replace(/&amp;/g,'&'))}
 const header=(s,sub='')=>'<header class="upHeader"><strong>'+s+'</strong><small>'+sub+'</small></header>';
 function highlight(message,word){
  if(!word)return esc(message);
  const needle=word.toLocaleLowerCase(),text=message.toLocaleLowerCase();let out='',p=0,k;
  while((k=text.indexOf(needle,p))!==-1){out+=esc(message.slice(p,k))+'<mark>'+esc(message.slice(k,k+word.length))+'</mark>';p=k+word.length}
  return out+esc(message.slice(p))
 }
 // Suggestions only. Players can enter their own words.
 const mineKo=new Set(`가방 가위 가족 가치 가을 가구 가게 가수 가죽 가루 가면 가시 가운 가슴 가정 가격 가로 거리 거울 거북이 거인 거미 거품 거짓말 건물 건축 건강 검정 검은색 겨울 결혼 결심 경험 계단 계란 계절 계획 계산 고양이 고기 고구마 고등학교 고래 고추 고추장 고장 고향 고속도로 고래 꼬리 꽃 꽃병 꽃잎 공 공원 공책 공부 공룡 공장 공기 공연 공항 공기놀이 과일 과자 과학 과거 과제 관광 교실 교사 교수 교통 교과서 구름 구두 구경 구슬 구이 구두쇠 국수 국어 국가 국기 국물 군인 굴뚝 귀 귀신 귀걸이 귤 그늘 그림 그림자 그릇 그네 그물 금 금요일 금붕어 금메달 기차 기린 기름 기분 기차역 기사 기억 기술 기계 기름기 긴장 길 길이 김치 김밥 깡통 나무 나비 나라 나이 나팔 나뭇잎 나침반 낚시 날개 날씨 날개짓 남자 남쪽 남동생 냉장고 냄비 냄새 너구리 노래 노트 노트북 노랑 노을 농구 농장 눈 눈물 눈사람 늑대 다리 다람쥐 다섯 다이아몬드 다이어리 다리미 달 달력 달걀 달빛 딸기 당근 단추 단어 답 도서관 도시 도로 도마 도토리 도마뱀 도둑 독 독서 독수리 돌 돌고래 동물 동생 동화 동전 동굴 동네 동쪽 돼지 두부 두통 두더지 드럼 드라마 등불 등산 등대 라면 라디오 로봇 레몬 리듬 마늘 마당 마을 마음 마차 마술 마트 말 말벌 망치 매미 매운맛 맥주 머리 머리카락 머리띠 멜론 모기 모래 모자 목도리 목요일 목소리 목걸이 목욕 물 물고기 물컵 물병 미로 미소 미술 미역 미역국 미끄럼틀 바다 바람 바늘 바구니 바지 바위 바닥 바나나 바둑 박수 박물관 배 배추 배낭 배구 배추김치 백화점 버스 버섯 버터 벌 벌레 벚꽃 벽 벽돌 병원 병아리 병 별 별빛 보물 보리 보라색 보드게임 복숭아 볼펜 봄 불 불꽃 불빛 불고기 부엉이 부채 부엌 부자 북 북극 북쪽 분수 분홍색 붓 붕어 빗자루 비 비행기 비늘 비둘기 비밀 비누 비빔밥 비옷 빙하 빵 빨대 빨강 사과 사막 사슴 사람 사랑 사자 사탕 사다리 사진 사전 사자성어 산 산책 산소 살구 삼겹살 삼각형 상어 상자 상처 상추 새 새벽 새우 색 색종이 색연필 샌드위치 생각 생일 생선 생물 서랍 서울 서점 선물 선생님 선풍기 선인장 설탕 성냥 성적 세상 세탁기 소 소금 소나무 소리 소방차 소풍 소파 소설 소녀 소년 소원 손 손가락 손톱 손수건 송아지 송편 수박 수영 수학 수영장 수건 수요일 수저 수프 수첩 숟가락 숲 스피커 스키 스무디 습관 시계 시금치 시간 시장 시소 시골 신발 신호 신호등 신문 실 실내 실험 심장 쌍둥이 씨앗 아기 아침 아이 아이스크림 아파트 아빠 안경 안개 안방 악기 알약 야구 야채 야옹 약 약국 양 양말 양파 양배추 양치 어깨 어머니 어항 언니 언어 얼음 얼굴 엘리베이터 여름 여우 여행 여자 역 역사 연기 연필 연어 연꽃 열쇠 열차 염소 영국 영화 영웅 영어 오리 오징어 오토바이 오이 오렌지 오븐 오락실 오목 옥수수 온도 옷 옷장 왕 왕관 왕자 용 용기 우산 우유 우주 우체국 우체통 운동 운동장 운동화 우정 원숭이 원피스 월요일 월급 유리 유리창 유치원 유령 유자 은 은행 음료 음악 음식 의자 의사 의자 이불 이빨 이야기 이슬 인형 인터넷 일요일 일기 일기장 일요일 일몰 입 입술 자동차 자전거 자석 자물쇠 자두 자라 잠 잠수함 장갑 장미 장난감 재료 재킷 재미 저녁 저울 전구 전화 전화기 전철 전등 전쟁 점수 점심 젓가락 정원 정글 제비 조각 조개 조류 조명 조약돌 종 종이 종이컵 종소리 주말 주스 주머니 주전자 주황색 지갑 지구 지하철 지붕 지우개 지도 지팡이 지렁이 지네 지뢰 진주 진흙 집 짜장면 짬뽕 치마 치킨 치즈 치약 칫솔 참새 참외 창문 창고 책 책상 책장 책가방 천둥 천사 천장 철도 철쭉 청소기 청바지 초콜릿 초록 초원 초등학교 촛불 축구 친구 침대 칠판 카메라 카페 카드 카누 코 코끼리 코트 코스모스 코피 콩 콜라 컵 커피 컴퓨터 키위 키보드 토끼 토마토 토요일 토스트 톱 튤립 트럭 파도 파리 파랑 파프리카 파인애플 파도 파란색 팔 팬더 펭귄 편지 포도 포크 폭포 폭탄 풍선 풍경 피아노 피자 피망 피리 하늘 하마 하얀색 학교 학생 학원 학습 해 햇빛 해바라기 해변 해파리 해달 해적 햄버거 행복 허수아비 허리 호랑이 호수 호박 호랑나비 호텔 화요일 화장실 화분 화산 화가 화살표 화재 화재경보기 화장품 화이트보드 횡단보도 휴대전화 휴대폰 휴일 휴지 흙 흰색 흔들다 회색 휴식 회전 구름 빛 물결 음악 게임 바둑 퍼즐 오목 체스 장기 등대 북극곰 털모자 바람개비 눈송이 빗방울 무지개 고드름 서리 번개 소나기 태풍 산책로 공룡 발자국 도장 빨래 세수 식사 수업 숙제 시험 점심시간 선생 아버지 할머니 할아버지 동료 직장 회사 회의 노트 달걀 우동 우유 치킨 떡볶이 김치찌개 된장찌개 떡 만두 국 밥 고등어 연어 튀김 떡국 바게트 크루아상 쿠키 케이크 도넛 마카롱 요구르트 수프 소시지 소금 설탕 꿀 후추 간장 카레 배달 요리 냄비 프라이팬 접시 국자 컵받침 휴지통 부엌 수저 젓가락 티셔츠 운동복 가죽 양복 바지 모자 양말 목도리 비서 작업 취미 독서 캠핑 낚시 수영 달리기 등산 야구 배드민턴 농구 배구 탁구 테니스 스케이트 서핑 음악 영화 여행 전시회 박물관 도서관 극장 공연 콘서트 책 소설 만화 음악 노래 춤 기분 기쁨 슬픔 분노 걱정 고민 희망 약속 추억 미래 오늘 어제 내일 아침 저녁 밤 새벽 점심 시간 하루 일주일 주말 가족 부모 동생 친구 친척 사랑 학교 연구 과학 수학 역사 지리 국어 영어 물리 화학 생명 실험 연구실 대학 학생 교수 병원 의사 간호사 사무실 공장 가게 지도 사진 뉴스 신문 광고 게임 컴퓨터 휴대폰 인터넷 영상 영화 노래 소리 글자 단어 문장 질문 답변 대화 문제 정답 오답 사과 용서 선물 계획 목표 약속 도전 승리 패배 결과 나비 곰 말 개 소 쥐 닭 양 뱀 벌 달 별 눈 비 손 발 코 입 귀 책 글 꿈 봄 밤 낮 산 강 길 집 차 배 문 창 불 물 꽃 돌 빛 색 돈 밥 옷 신 잎 줄 공 북 알`.trim().split(/\s+/));
 const mineEn=new Set(`apple orange banana grape peach pear lemon lime melon strawberry blueberry cherry pineapple mango watermelon bread rice noodle soup cake cookie pizza coffee tea milk water juice chocolate cheese meat egg fish chicken carrot potato tomato onion sugar salt pepper honey butter cat dog bird horse rabbit tiger lion elephant bear monkey fox wolf mouse deer sheep goat cow pig duck goose owl eagle penguin dolphin whale shark turtle frog snake bee butterfly ant spider flower tree leaf grass forest mountain river ocean sea lake beach island sky cloud rain snow sun moon star wind storm rainbow thunder ice fire sand rock stone road street bridge city village house room door window chair table bed shelf light lamp book paper pen pencil notebook school teacher student friend family mother father sister brother child baby game puzzle chess music song dance drum piano guitar violin movie video photograph picture art sport soccer football baseball basketball tennis swimming running hiking camping bicycle car bus train plane boat ship rocket computer phone keyboard screen button camera clock watch time day night morning evening weekend holiday season spring summer autumn winter travel journey country world map museum library park garden market shop hospital doctor nurse office work job meeting question answer word conversation story memory dream smile happy sad anger hope love sleep food breakfast lunch dinner restaurant snack drink plate cup spoon fork knife bowl bottle bag wallet hat shirt pants shoes socks coat scarf glove color red blue yellow green black white pink purple brown gray gold silver bronze money coin ball train bridge signal desert cowboy rhythm opposite mine letter cloud`.split(/\s+/));
 function validMine(v){return typeof v==='string'&&/^\p{L}{1,20}$/u.test(v)&&!/[\u115f\u1160\u3164\uffa0\u2800]/u.test(v)}
 function selectMine(){
  const serial=gen,en=lang==='en',words=[...(en?mineEn:mineKo)].filter(w=>w.length>=2);
  ui('mine',header(T('비밀 지뢰 단어 선택','Choose a secret mine'),T('글자만 1~20자','1–20 letters'))+'<p>'+T('별명이나 신조어도 좋아요. 공백·숫자·특수문자 없이 입력하세요.','Nicknames and invented words are welcome. No spaces, numbers or symbols.')+'</p><form class="mineWordForm"><input autocomplete="off" maxlength="20" aria-label="'+T('지뢰 단어','Mine word')+'" placeholder="'+T('직접 입력','Type your word')+'" required><p class="mineError" role="status"></p><div class="mineExamples">'+A(8).map(()=>'<button type="button" data-mine="'+esc(pick(words))+'"></button>').join('')+'</div><button class="primary" type="submit">'+T('비밀 단어 확정','Confirm secret word')+'</button></form>');
  const el=root(),form=el.querySelector('form'),field=form.querySelector('input'),error=form.querySelector('.mineError');
  form.querySelectorAll('[data-mine]').forEach(b=>{b.textContent=b.dataset.mine;b.onclick=()=>{field.value=b.dataset.mine;error.textContent='';field.focus()}});
  field.oninput=()=>error.textContent='';field.focus();
  return new Promise(resolve=>{form.onsubmit=e=>{e.preventDefault();if(gen!==serial)return;const v=field.value.normalize('NFC').toLowerCase();if(!validMine(v)){error.textContent=T('글자만 1~20자로 입력하세요. 공백·숫자·기호는 금지예요.','Enter 1–20 letters. Spaces, numbers and symbols are not allowed.');return}form.onsubmit=null;resolve(v)}})
 }
 function practiceReply(log,secret){
  const last=log.at(-1)?.s||'',en=lang==='en',old=log.filter(x=>x.i===1).map(x=>x.s),q=last.toLowerCase();
  const topics=[
   [/날씨|비가|춥|덥|weather|rain|cold|hot/i,['오늘 날씨는 비교적 선선한 편이라고 상상해 볼게. 너는 어떤 날씨가 좋아?','비가 와도 집에서 할 일이 많잖아. 너는 비 오는 날 뭘 해?'],['I prefer cool weather. What kind of weather do you like?','Rainy days are good for staying inside. What do you do then?']],
   [/먹|음식|맛|밥|배고|요리|food|eat|hungry|cook|meal/i,['나는 따뜻한 국물 요리를 좋아하는 편이야. 너는 무슨 메뉴가 제일 좋아?','간단한 요리가 좋아. 오늘 먹고 싶은 메뉴가 있어?'],['I like warm meals, especially soup. What is your favorite dish?','I prefer simple meals. What would you want to eat today?']],
   [/여행|가고|나라|도시|travel|country|visit|vacation/i,['여행이라면 조용한 자연을 보고 싶어. 너는 어디로 가고 싶어?','새로운 곳을 산책하는 여행이 좋아. 기억에 남는 곳 있어?'],['I would visit somewhere peaceful in nature. Where would you go?','I like exploring unfamiliar places. What place do you remember?']],
   [/게임|놀|취미|game|hobby|play/i,['나는 퍼즐과 전략 게임을 좋아해. 너는 어떤 장르를 즐겨?','가볍게 할 수 있는 두뇌 게임이 재미있지. 최근에 뭐 해봤어?'],['I like puzzles and strategy games. What genre do you enjoy?','Quick brain games are fun. What have you played recently?']],
   [/영화|드라마|영상|movie|film|show/i,['나는 반전 있는 이야기가 좋아. 최근에 본 작품은 뭐야?','긴장감 있는 영화도 좋지만 가벼운 코미디도 좋아해. 추천해 줄래?'],['I like stories with a twist. What have you watched recently?','I enjoy comedies too. Any recommendations?']],
   [/음악|노래|악기|music|song|instrument/i,['잔잔한 음악을 즐겨. 너는 어떤 노래를 자주 들어?','빠른 박자의 노래는 기분 전환에 좋아. 좋아하는 장르가 있어?'],['I enjoy calm music. What songs do you listen to often?','Upbeat songs are fun. What genre do you like?']],
   [/학교|공부|시험|일하다|일했|직장|회사|school|study|work|job/i,['오늘도 바빴겠네. 가장 기억에 남은 일이 뭐야?','쉬는 시간도 중요하지. 요즘 무엇을 배우고 있어?'],['Sounds like a busy day. What stood out the most?','Taking breaks matters too. What are you learning lately?']],
   [/나이|이름|누구|정체|몇 살|age|name|who are you|are you/i,['나는 한판각의 무료 연습봇이야. 실제 사람은 아니고 단어지뢰 대화를 연습할 수 있어.','나는 연습봇이라 실제 나이나 이름은 없어. 이 게임에서 같이 대화해 보자!'],['I am the free practice bot for Word Mine, not a real person.','I do not have a real age or name. Let us play Word Mine!']],
   [/안녕|hello|^hi\b|반가워/i,['안녕! 반가워. 오늘 기분은 어때?','반가워! 오늘은 어떤 이야기를 할까?'],['Hello! Nice to meet you. How are you today?','Hi! What would you like to talk about?']],
   [/좋아|싫어|재미|행복|슬프|기분|feel|happy|sad|like|hate/i,['그렇구나. 어떤 점이 특히 좋거나 별로였어?','그런 기분이 들 수 있지. 이유를 조금 더 말해 줄래?'],['I see. What do you like or dislike most about it?','That makes sense. What made you feel that way?']]
  ];
  let pool=topics.find(t=>t[0].test(q))?.[en?2:1];
  if(/(?:뭐|무엇을?|어떤 걸|what).*(?:좋아|like)|(?:좋아|like).*(?:뭐|무엇|what)/i.test(q)&&!topics.slice(0,7).some(t=>t[0].test(q)))pool=en?['I enjoy puzzles, books and music. What do you like?','I like exploring new ideas and learning games. How about you?']:['나는 퍼즐, 독서, 음악을 좋아하는 편이야. 너는 뭐가 좋아?','새로운 규칙을 배워서 게임해 보는 게 재미있어. 너는 어때?'];
  if(/몇 시|지금 시간|what time/i.test(q))pool=en?['Your device says '+new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'.']:['지금 기기 시간은 '+new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})+'야.'];
  if(/^(왜|왜\?|왜 그래\?|why\??)$/i.test(q.trim())){const prior=log.slice(0,-1).reverse().find(x=>x.i===0);const theme=prior&&topics.find(t=>t[0].test(prior.s));if(theme)pool=theme[en?2:1]}
  const calc=q.match(/(?:^|\s)(\d{1,5})\s*([+×*÷/−-])\s*(\d{1,5})(?:\s|[?？=]|$)/);
  if(calc){const a=+calc[1],b=+calc[3],op=calc[2],n=op==='+'?a+b:op==='-'||op==='−'?a-b:op==='*'||op==='×'?a*b:b?a/b:NaN;if(Number.isFinite(n))pool=[en?'The answer is '+Number(n.toFixed(4))+'.':'계산하면 '+Number(n.toFixed(4))+'이야.'];}

  if(!pool){const prior=log.slice(0,-1).reverse().find(x=>x.i===0&&x.s.length>2)?.s;
   if(/\?|뭐|왜|어떻게|어디|언제|무엇|어떤|what|why|how|where|when/i.test(q))pool=en?['I am not sure of the answer to that. Can you tell me more?','That depends on the situation. What do you think?']:['그 질문은 내가 정확히 답하기 어려워. 어떤 뜻으로 물어본 거야?','상황에 따라 다를 것 같아. 너는 어떻게 생각해?'];
   else pool=en?['I see. What happened next?', 'Tell me more about that.', prior?'That connects to what you said earlier. How did it go?':'What is your favorite thing about that?']:['그랬구나. 그다음에는 어떻게 됐어?','좀 더 자세히 이야기해 줄래?',prior?'아까 이야기와 연결되는 것 같아. 어떻게 되었어?':'그중 특히 뭐가 기억에 남아?'];
  }
  if(log.length%6===5&&!/\?|\bwhat\b|\bwhy\b|뭐|왜|어떻게|어디|언제/i.test(q)){
   const bait={
    여행:'쉬는 날 낯선 곳으로 떠나는 활동을 뭐라고 불러?',주말:'토요일과 일요일을 합쳐서 뭐라고 하지?',바다:'여름에 수평선과 파도가 보이는 곳은 어디일까?',친구:'학교에서 친하게 지내는 사람을 뭐라고 불러?',커피:'카페에서 가장 자주 마시는 갈색 음료가 뭐야?',게임:'친구와 승부를 겨루는 놀이는 뭐라고 불러?',
    travel:'What do you call visiting a different country on vacation?',weekend:'What do you call Saturday and Sunday together?',ocean:'What is the large body of salt water beyond the beach called?',friend:'What do you call a person you are close to?',coffee:'What is the popular hot brown drink at a cafe?',game:'What do you call an activity with rules and a winner?'
   }[secret];if(bait&&!old.includes(bait))pool=[bait];
  }
  return pick(pool.filter(s=>!old.includes(s)).length?pool.filter(s=>!old.includes(s)):pool)
 }
 async function words(){
  if(bot){nicks[1]=T('연습봇','Practice bot');document.querySelector('.stage em').textContent=T('연습봇 대전 · 무료','Free practice bot')}
  const log=[],mines=await pair(()=>selectMine(),()=>pick(lang==='en'?['travel','weekend','ocean','friend','coffee','game']:['여행','주말','바다','친구','커피','게임']));
  if(!mines.every(validMine)){return end(T('유효하지 않은 지뢰 단어','Invalid mine word'),T('공백·숫자·기호 없이 글자만 입력하세요.','Use letters only.'))}
  const transcript=(reveal=false)=>'<div class="mineChat">'+log.map(({i,s,hit})=>'<div class="mineBubble p'+i+'"><small>'+label(i)+'</small><p data-no-localize>'+highlight(s,reveal&&hit?mines[1-i]:'')+'</p></div>').join('')+'</div>';
  for(let j=0;;j++){
   const i=j%2;
   if(room&&me!==i)ui('mine',header(T('상대 차례','Opponent turn'),T('대화 ','Message ')+(j+1))+transcript()+'<p>'+T('상대가 입력 중…','Opponent is typing…')+'</p>');
   const s=await exchange(i,()=>{const pending=input('<section class="upgrade mine">'+header(T('나의 지뢰: ','My mine: ')+esc(mines[i]),T('대화 ','Message ')+(j+1))+transcript()+(bot?'<p class="mineBotNote">'+T('무료 연습봇 · 문맥 기반 응답 (GPT는 아님)','Free context-based practice bot (not GPT)')+'</p>':'')+'</section>'+title(T('대화를 이어가세요','Continue the conversation')),T('메시지','Message'));let chat=panel().querySelector('.mineChat');if(chat)chat.scrollTop=chat.scrollHeight;return pending},async()=>{await wait(550);return practiceReply(log,mines[1])});
   if(s==null)return;
   const hit=s.toLocaleLowerCase().includes(mines[1-i].toLocaleLowerCase());
   log.push({i,s,hit});impact(hit?'poison':'tap');
   if(hit){result(winner(1-i),T('지뢰 단어: ','Mine word: ')+esc(mines[1-i]));const html='<section class="upRecap mineRecap"><h3>'+T('전체 대화 기록','Conversation history')+' · '+log.length+T('문장',' messages')+'</h3><p>'+label(0)+': '+esc(mines[0])+'　·　'+label(1)+': '+esc(mines[1])+'</p>'+transcript(true)+'</section>';const rank=panel().querySelector('.endRanks');if(rank)rank.insertAdjacentHTML('beforebegin',html);else recap(html);return}
  }
 }
 function bang(){
  if(!sound)return;
  try{
   audio??=new AudioContext();const ctx=audio,t=ctx.currentTime;
   if(ctx.state==='suspended')ctx.resume();
   const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.42),ctx.sampleRate),samples=buffer.getChannelData(0);
   for(let i=0;i<samples.length;i++){
    const u=i/ctx.sampleRate;
    samples[i]=(Math.random()*2-1)*(.38*Math.exp(-u*35)+.07*Math.exp(-u*8))+.22*Math.sin(6.283*(125*u-100*u*u))*Math.exp(-u*18);
   }
   const source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);source.start(t)
  }catch{}
 }
 const duelIcon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+[
 '<circle cx="12" cy="12" r="8"/><path d="M2 12h5m10 0h5M12 2v5m0 10v5"/><circle cx="12" cy="12" r="1"/>',
 '<path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6"/>',
 '<path d="M20 5v6h-6M4 19v-6h6M20 11a8 8 0 0 0-15-3M4 13a8 8 0 0 0 15 3"/>'
 ][k]+'</svg>';
 function canyon(i,a,ammo,guards){
  const people=[i,1-i];
  const stats=people.map(p=>'<div><b data-no-localize>'+label(p)+'</b><span>'+T('탄약','Ammo')+' <strong>'+ammo[p]+'</strong>　'+T('방패','Shield')+' <strong>'+guards[p]+'</strong></span></div>').join('');
  const fx=people.map((p,k)=>{
   const act=a[p];if(act==null)return '';
   const hit=act===2&&a[1-p]===0;
   return '<div class="hpMove side'+k+' move'+act+(hit?' hit':'')+'"><i></i><b>'+duelIcon(act)+(hit?T('피격','Hit'):[T('공격','Fire'),T('방어','Guard'),T('장전','Reload')][act])+'</b></div>'
  }).join('');
  return '<div class="hpDuel"><div class="hpStats">'+stats+'</div><div class="hpCinema hpCanyon"><div class="hpDust"></div>'+fx+'</div></div>';
 }
 async function shot(){
  let ammo=[1,1],guards=[3,3],history=[],pts=[0,0];
  const choices=[T('공격','Fire'),T('방어','Guard'),T('장전','Reload')];
  for(let r=1;r<=12;r++){
   let draw=i=>selection('<section class="upgrade gun">'+header('ROUND '+r+' / 12','행동 선택')+canyon(i,[],ammo,guards)+'<div class="upActions">'+choices.map((v,x)=>'<button data-command="'+x+'" '+((x===0&&!ammo[i]||x===1&&!guards[i])?'disabled':'')+'>'+duelIcon(x)+v+'</button>').join('')+'</div><p>'+T('상대가 장전할 때 공격하면 승리합니다. 방패는 총 3회 사용할 수 있습니다.','Fire while your opponent reloads to win. You have three shields.')+'</p></section>',15000,'2').then(Number);
   let a=await pair(draw,()=>{
    if(difficulty===2){
     if(!ammo[0])return ammo[1]&&(!guards[0]||Math.random()<.68)?0:2;
     if(!ammo[1]&&guards[1]&&Math.random()<.64)return 1;
     if(ammo[1]&&!guards[0]&&Math.random()<.52)return 0
    }
    return pick([2,...(ammo[1]?[0,0]:[]),...(guards[1]?[1]:[])])
   });
   for(let i=0;i<2;i++){if(a[i]===0)ammo[i]--;if(a[i]===1)guards[i]--;if(a[i]===2)ammo[i]++}
   let w=a.includes(0)&&a.includes(2)?a.indexOf(0):-1;
   history.push(a);if(a.includes(0))bang();else impact(a.includes(1)?'lock':'card');
   ui('gun',header('ROUND '+r+' / 12','행동 공개')+canyon(room?me:0,a,ammo,guards)+'<h2>'+(w>=0?label(w)+' 공격 성공':a.includes(1)&&a.includes(0)?'방어 성공':a.includes(0)?'동시 사격':'다음 턴 준비')+'</h2>');
   await wait(1800);
   if(w>=0)return result(winner(w),'공격 성공');
   if(r===12){pts=ammo;return result(pts,'12턴 종료 · 남은 탄약으로 승부')}
  }
 }
 async function keypad(s,adding=false){
  const maxTime=adding?6000:Math.min(18000,Math.max(5000,s.length*900));
  ui('memory',header(adding?'숫자 하나 추가':'기억한 숫자를 입력하세요',adding?'1자리':s.length+'자리')+'<div class="bombFace"><span class="lamp"></span><output id="memTime"></output><div id="memDigits">—</div></div><div class="keypad">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>action(k,k)).join('')+'</div>');
  return new Promise(resolve=>{let value='',start=now(),el=root(),done=false;
   const end=v=>{if(done)return;done=true;clearInterval(timer);el.onclick=null;resolve(v)};
   const timer=setInterval(()=>{if(!el.isConnected){clearInterval(timer);return}let left=Math.max(0,maxTime-now()+start);timeFill(el.querySelector('#memTime'),left/maxTime);if(!left)end(null)},50);
   el.onclick=e=>{let k=e.target.closest('[data-command]')?.dataset.command;if(!k)return;impact('coinTick');if(k==='⌫')value=value.slice(0,-1);else if(k==='✓'){if(value.length===(adding?1:s.length))end(value);return}else if(value.length<(adding?1:s.length))value+=k;el.querySelector('#memDigits').textContent=value||'—';if(adding&&value.length===1)end(value)}
  })
 }
 async function memory(){
  let s='';
  for(let j=0;j<40;j++){let i=j%2;
   if(room&&me!==i)ui('memory',header('상대의 기억력 확인 중',s.length+'자리')+'<div class="bombFace"><span class="lamp"></span>•••</div>');
   let v=await exchange(i,async()=>{if(s&&await keypad(s)!==s)return null;return keypad('',true)},()=>j>4+difficulty*5&&Math.random()<(difficulty===2?.36:.42)?null:String(rnd(10)));
   if(v===null)return result(winner(1-i),'정답 '+s);s+=v;impact('drop');
   ui('memory',header('기억하세요',s.length+'자리')+timeRail(Math.min(3200,1300+s.length*90))+'<div class="bombFace revealDigits">'+esc(s)+'</div>');await wait(Math.min(3200,1300+s.length*90))
  }
  return result([0,0],'40자리 완성')
 }
 async function line(){
  await next(title('100% 직전에 멈추세요'),'도전 시작');
  ui('line',header('LIMIT','100% 이상은 0점')+'<div class="limitTrack"><i></i><b></b><span>100%</span></div><output class="lineValue">0%</output>'+action('stop','정지','primary'));let start=now(),el=root(),stop=false,x=0;el.onclick=()=>stop=true;
  while(!stop&&x<100){x=(now()-start)/24;el.querySelector('i').style.width=Math.min(x,100)+'%';el.querySelector('.lineValue').textContent=x.toFixed(1)+'%';await wait(12)}
  impact(x>=100?'poison':'lock');return x>=100?0:Math.min(9999,Math.round(x*100))
 }
 async function reverseSolo(){
  const keys=['↑','→','↓','←'],seq=A(15).map(()=>rnd(4));let score=0,correct=0,total=0;
  await next(title(T('반대 방향 15문제','15 opposite directions'))+txt(T('정답당 100점 + 빠른 반응 최대 100점. 5초 안에 반대로 누르세요.','100 points per correct answer + up to 100 speed points. Choose within 5 seconds.')) ,T('도전 시작','Start'));
  for(let i=0;i<seq.length;i++){let start=now();let x=await selection('<section class="upgrade reverse">'+header(T('반대 방향을 선택하세요','Choose the opposite direction'),(i+1)+' / 15 · '+score+T('점',' pts'))+'<div class="arrowStage">'+keys[seq[i]]+'</div><div class="arrowKeys">'+keys.map((k,n)=>action(n,k)).join('')+'</div></section>',5000,'-1');let elapsed=Math.min(5000,Math.round(now()-start));total+=elapsed;
   if(+x===(seq[i]+2)%4){correct++;score+=100+Math.max(0,Math.floor((5000-elapsed)/50));impact('glass')}else impact('poison')
  }
  return {score,detail:T('정답 ','Correct ')+correct+' / 15 · '+T('총 응답 시간 ','Total response time ')+(total/1000).toFixed(2)+'s'}
 }
 async function eyes(){
  const specs=A(5).map((_,j)=>({k:random(7),moves:A(10+j*3).map(()=>[random(7),random(7),random(3)])}));
  let a=await pair(async()=>{let points=0;for(let j=0;j<specs.length;j++){
   const {k,moves}=specs[j];ui('eyes',header('표적을 눈으로 따라가세요',(j+1)+' / 5')+'<div class="eyeField">'+A(7).map((n)=>'<button class="eyeBall '+(n===k?'target':'')+'" style="left:'+(12+n%4*25)+'%;top:'+(n<4?25:75)+'%">'+(n+1)+'</button>').join('')+'</div>');
   const balls=[...root().querySelectorAll('.eyeBall')],pos=balls.map((_,n)=>[12+n%4*25,n<4?25:75]);await wait(900);balls.forEach(b=>{b.classList.remove('target');b.textContent=''});
   function cross(i,h,fl,ms){let a=pos[i],b=pos[h],sign=fl===1?-1:1;balls[i].animate([{left:a[0]+'%',top:a[1]+'%'},{left:(a[0]+b[0])/2+'%',top:Math.min(86,Math.max(14,(a[1]+b[1])/2+sign*29))+'%'},{left:b[0]+'%',top:b[1]+'%'}],{duration:ms,easing:'ease-in-out'});balls[i].style.left=b[0]+'%';balls[i].style.top=b[1]+'%'}
   for(const [u,v,f] of moves){let w=u===v?(v+1)%7:v,ms=360-j*25;cross(u,w,f,ms);cross(w,u,1-f,ms);if(f===2){let z=(w+1)%7;if(z!==u){ // feint independent returning arc
      let p=pos[z];balls[z].animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-50%) translateY(24px)'},{transform:'translate(-50%,-50%)'}],ms)
    }}[pos[u],pos[w]]=[pos[w],pos[u]];await wait(ms+10)}
   let chosen=await new Promise(resolve=>{balls.forEach((b,i)=>b.onclick=()=>resolve(i));root().querySelector('header strong').textContent='원래 민트색 공을 선택하세요'});points+=+(chosen===k);impact(chosen===k?'glass':'poison');balls[k].classList.add('target');await wait(600)
  }return points},()=>Math.min(5,Math.max(0,difficulty+1+rnd(3)+(difficulty===2&&Math.random()<.22?1:0))));
  return result(a,'5개 표적 추적')
 }
 let drumBuffer=null,drumLoad=null,drumVoices=[];
 function warmDrum(){
  if(drumLoad)return drumLoad;
  try{audio??=new AudioContext();drumLoad=fetch('rhythm-drum.mp3?v=1').then(r=>{if(!r.ok)throw Error('drum audio');return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).then(b=>{drumBuffer=b}).catch(()=>{});return drumLoad}catch{return Promise.resolve()}
 }
 function drumSound(){
  if(!sound)return;
  try{if(drumBuffer&&audio){audio.resume();let s=audio.createBufferSource(),g=audio.createGain();s.buffer=drumBuffer;g.gain.value=.83;s.connect(g);g.connect(audio.destination);s.start();return}
   let v=drumVoices.find(x=>x.paused||x.ended);if(!v){v=new Audio('rhythm-drum.mp3?v=1');v.volume=.8;drumVoices.push(v)}v.currentTime=0;v.play().catch(()=>{});
  }catch{}
 }
 function rhythmStage(caption,listening=false){
  let hint=listening?T('다섯 번의 타격을 듣고 기억하세요','Listen to all five beats'):T('북을 5번 두드리세요','Strike the drum five times');
  return '<div class="rhythmStage"><div class="rhythmGuide"><div><strong>'+caption+'</strong><small>'+hint+'</small></div><div class="rhythmCount" aria-live="polite"><b>0</b><span>/ 5</span></div></div><div class="rhythmBeats" aria-hidden="true">'+A(5).map((_,i)=>'<span><i></i><b>'+ (i+1) +'</b></span>').join('')+'</div><div class="rhythmPlayfield"><div class="rhythmHalo" aria-hidden="true"></div><button type="button" class="rhythmHit" '+(listening?'disabled ':'')+'aria-label="'+T('북 두드리기','Strike drum')+'"><img class="rhythmInstrument" src="rhythm-drum.webp?v=1" alt="'+T('가죽막 나무 북','Wooden hide drum')+'" draggable="false"><span class="rhythmRipple" aria-hidden="true"></span></button></div><p class="rhythmHint">'+(listening?T('상대의 리듬이 재생되는 중','Playing the opponent’s rhythm'):T('북의 어느 부분을 눌러도 연주할 수 있어요','Tap anywhere on the drum to play'))+'</p></div>'
 }
 function drumStrike(scene,count){
  drumSound();scene.querySelector('.rhythmCount b').textContent=count;
  scene.querySelectorAll('.rhythmBeats>span').forEach((x,j)=>x.classList.toggle('played',j<count));
  let hit=scene.querySelector('.rhythmHit');hit.classList.remove('struck');void hit.offsetWidth;hit.classList.add('struck');
 }
 async function rhythm(){
  warmDrum();const session=gen;
  async function pattern(caption){
   ui('rhythm',rhythmStage(caption));let scene=root(),times=[],b=scene.querySelector('.rhythmHit');
   return new Promise(resolve=>{const tap=()=>{if(gen!==session||times.length>=5)return;times.push(now());drumStrike(scene,times.length);if(times.length===5){b.onpointerdown=null;b.onclick=null;b.disabled=true;resolve(times.slice(1).map((x,j)=>Math.round(x-times[j])))}};b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();tap()};b.onclick=e=>{if(e.detail===0)tap()}})
  }
  let original=await pair(()=>pattern(T('내 리듬 만들기','Create your rhythm')),()=>A(4).map(()=>300+rnd(650)));
  let errors=await pair(async i=>{ui('rhythm',rhythmStage(T('상대 리듬 듣기','Listen to the opponent'),true));let scene=root();await wait(600);let count=0;for(let t of [0,...original[1-i]]){await wait(t);if(gen!==session)return 0;drumStrike(scene,++count)}await wait(500);let a=await pattern(T('같은 리듬으로 연주하세요','Play the same rhythm'));return sum(a.map((x,j)=>Math.abs(x-original[1-i][j])))},()=>difficulty===2?145+rnd(710):150+rnd(800));
  return result(compare(errors,true),'총 박자 오차 '+errors.join(' / ')+'ms')
 }
 function board(n,render){return '<div class="upGrid" style="--n:'+n+'">'+A(n*n).map(i=>action(i,render(i))).join('')+'</div>'}
 async function land(){
  let owned=[[0],[35]];
  for(let j=0;j<70;j++){let i=j%2,valid=A(36).filter(x=>!owned.flat().includes(x)&&owned[i].some(y=>dist(x,y,6)===1));if(!valid.length){if(owned.flat().length===36||!A(36).some(x=>!owned.flat().includes(x)&&owned[1-i].some(y=>dist(x,y,6)===1)))break;continue}
   const draw=()=>'<section class="upgrade land">'+header(label(i)+' 차례',owned.map(x=>x.length).join(' : '))+board(6,k=>'<i class="landTile '+(owned[0].includes(k)?'side0':owned[1].includes(k)?'side1':valid.includes(k)?'available':'')+'">'+(valid.includes(k)?'+':'')+'</i>')+'</section>';
   if(room&&me!==i)show(draw());let v=await exchange(i,async()=>{for(;;){let x=+await selection(draw());if(valid.includes(x))return x}},() => {
    if(difficulty!==2||Math.random()<.45)return pick(valid);
    const free=A(36).filter(x=>!owned.flat().includes(x));
    const rank=x=>free.filter(y=>dist(x,y,6)===1&&!owned[i].some(z=>dist(y,z,6)===1)).length+
     Number(owned[1-i].some(y=>dist(x,y,6)===1))*2;
    return valid.slice().sort((a,b)=>rank(b)-rank(a))[0]
   },false);owned[i].push(v);impact('drop')
  }return result(owned.map(x=>x.length),'점령한 영역')
 }
 function path(s,w){let q=[s],seen=new Set(q);for(let x of q){if(x===35)return true;for(let i of A(36))if(dist(x,i,6)===1&&!w.includes(i)&&!seen.has(i)){seen.add(i);q.push(i)}}return false}
 async function maze(){
  let steps=[0,0];
  for(let attacker=0;attacker<2;attacker++){
   const defender=1-attacker;let p=0,walls=[],stock=[4,4],turns=0,obstacles=new Map();
   const view=(caption,valid=[],kind=0)=>'<section class="upgrade maze">'+header(caption,'이동 '+turns+' · 기둥 '+stock[0]+' / 버스 '+stock[1])+board(6,k=>'<i class="mazeTile '+(walls.includes(k)?'blocked':k===p?'runner':valid.includes(k)?'available':'')+'">'+(k===p?'🚶':k===35?'🏁':walls.includes(k)?(obstacles.get(k)||'▦'):'')+'</i>')+'</section>';
   const options=()=>{let a=[];for(let k of A(36))for(let shape=0;shape<3;shape++){let cells=shape===0?[k]:shape===1&&k%6!==5?[k,k+1]:shape===2&&k<30?[k,k+6]:[];if(cells.length&&stock[shape?1:0]&&cells.every(x=>x!==p&&x!==35&&!walls.includes(x))&&path(p,walls.concat(cells)))a.push({k,shape,cells})}return a};
   for(;p!==35&&turns<60;){let valid=A(36).filter(k=>dist(k,p,6)===1&&!walls.includes(k));if(room&&me!==attacker)show(view('공격자 이동 중',valid));
    p=await exchange(attacker,async()=>{for(;;){let k=+await selection(view('출구를 향해 이동하세요',valid));if(valid.includes(k))return k}},()=>{let q=[[p,-1]],seen=new Set([p]);for(let [x,first] of q){if(x===35)return first;for(let k of A(36))if(dist(x,k,6)===1&&!walls.includes(k)&&!seen.has(k)){seen.add(k);q.push([k,first<0?k:first])}}return valid[0]},false);turns++;impact('tap');if(p===35)break;
    let opts=options();if(!opts.length)continue;if(room&&me!==defender)show(view('방어자 장애물 설치 중'));
    let move=await exchange(defender,async()=>{let shape=0;for(;;){let a=opts.filter(o=>o.shape===shape),v=await selection(view('장애물 설치 또는 패스',a.map(o=>o.k)).replace('</section>','<div class="upActions">'+action('p','기둥')+action('h','가로 버스')+action('v','세로 버스')+action('skip','패스','primary')+'</div></section>'));if(v==='skip')return null;if(['p','h','v'].includes(v)){shape=['p','h','v'].indexOf(v);continue}let o=a.find(o=>o.k===+v);if(o)return o}},() => {
     if(difficulty===2&&Math.random()<.32){
      const blocks=opts.filter(o=>o.cells.some(x=>dist(x,p,6)===1&&dist(x,35,6)<dist(p,35,6)));
      if(blocks.length)return pick(blocks)
     }
     return Math.random()<.65?pick(opts):null
    },false);
    if(move){walls.push(...move.cells);move.cells.forEach((c,j)=>obstacles.set(c,move.shape?(j?'▬':'🚌'):'▦'));stock[move.shape?1:0]--;impact('stone')}
   }steps[attacker]=p===35?turns:61;await next(title(label(attacker)+' · '+(p===35?turns+'번 이동해 탈출':'탈출 실패'))+txt(attacker===0?'공격과 방어 역할을 교대합니다.':'두 플레이어 기록을 비교합니다.'),attacker===0?'역할 교대':'결과')
  }return result(compare(steps,true),'이동 횟수 '+steps.join(' / '))
 }
 async function westernSolo(){
  const scene='<div class="hpCinema hpSunset"><div class="hpSky"><i></i></div><div class="hpDust"></div><div class="hpRival" aria-hidden="true"><img src="hp-outlaw.webp" alt="" draggable="false"></div><div class="hpStrike"></div><div class="hpCue"></div><div class="hpBlast"></div></div>';
  const art=['hp-frontier.webp','hp-outlaw.webp'].map(src=>{const image=new Image();image.src=src;return image});
  await next('<section class="upgrade western">'+header(T('서부의 결투','Wild West'),T('5회 도전','5 rounds'))+scene+txt(T('해가 갑자기 떨어집니다. DRAW!가 뜨면 화면을 눌러 상대를 쏘세요. 1초 안에 빠르게 쏠수록 고득점! 먼저 쏘면 0점입니다.','Watch for the sudden sunset. Tap the scene or Fire on DRAW! Shoot within one second to score. Early shots score zero.'))+'</section>',T('도전 시작','Start'));
  let score=0,details=[],session=gen;
  try{await Promise.race([Promise.all(art.map(image=>image.decode())),wait(1800)])}catch{}
  for(let r=0;r<5;r++){
   if(session!==gen)return new Promise(()=>{});
   ui('western',header('ROUND '+(r+1)+' / 5',score+T('점',' pts'))+scene+action('shoot',duelIcon(0)+T('발사','Fire'),'primary hpFire'));
   const el=root(),sky=el.querySelector('.hpSky'),sun=sky.querySelector('i'),cue=el.querySelector('.hpCue'),button=el.querySelector('.hpFire'),view=el.querySelector('.hpSunset');
   const elapsed=await new Promise(resolve=>{
    let start=null,done=false,expiry,frame,first=null;
    // The slow drift never tracks the hidden trigger time.
    const dropAt=1100+rnd(3601),drift=4+rnd(4),fallMs=105;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function finish(v){
     if(done||session!==gen)return;
     done=true;cancelAnimationFrame(frame);clearTimeout(expiry);button.disabled=true;
     el.onpointerdown=null;button.onclick=null;
     if(v!==null){bang();el.classList.add('hasFired',v<0?'hpMiss':'hpHit')}
     resolve(v)
    }
    function descend(ts){
     if(done||!el.isConnected||session!==gen)return;
     first??=ts;
     const age=ts-first,slow=12+Math.min(age,dropAt)*drift/1000;
     const fall=age<dropAt?0:reduced?1:Math.min(1,(age-dropAt)/fallMs);
     sun.style.top=(slow+(100-slow)*fall*fall)+'%';
     view.style.setProperty('--dusk',String(.06+.002*slow+.45*fall));
     if(fall<1){frame=requestAnimationFrame(descend);return}
     sky.hidden=true;cue.textContent='DRAW!';el.classList.add('hpDraw');
     start=now();impact('glass');expiry=setTimeout(()=>finish(null),2000)
    }
    const shoot=()=>finish(start===null?-1:Math.max(1,Math.round(now()-start)));
    el.onpointerdown=e=>{if(e.button===0&&e.isPrimary&&(view.contains(e.target)||button.contains(e.target))){e.preventDefault();shoot()}};
    button.onclick=e=>{if(e.detail===0)shoot()};
    frame=requestAnimationFrame(descend);
   });
   const points=elapsed===null||elapsed<0?0:Math.max(0,1000-elapsed);
   score+=points;
   const message=elapsed===null?T('시간 초과','Timeout'):elapsed<0?T('조기 발사','Early shot'):elapsed+' ms';
   details.push(message);cue.textContent=message;el.classList.add('hpScored');
   button.textContent='+'+points+T('점',' pts');await wait(900)
  }
  return {score,detail:details.map((x,i)=>(i+1)+': '+x).join(' · ')}
 }
 async function bridgeSolo(){
  await next(title(T('흔들리는 다리','Shaky bridge'))+txt(T('좌우 버튼으로 균형을 잡아 최대 60초 버티세요. 1초당 100점. 바람은 점점 강해집니다.','Balance with left/right for up to 60 seconds. 100 points per second. Wind gets stronger.')),T('도전 시작','Start'));
  let x=50,v=.04,start=now(),last=start,elapsed=0;
  ui('bridge',header(T('균형을 잡으세요','Keep your balance'),'')+'<div class="bridgeScene"><div class="bridgeDeck"><span>🚶</span></div></div><div class="bridgeRecord"><strong>0</strong>'+T('점',' pts')+'<div><i></i></div></div><div class="upActions">'+action('left',T('◀ 왼쪽','◀ Left'))+action('right',T('오른쪽 ▶','Right ▶'))+'</div>');
  let el=root();el.querySelectorAll('button').forEach((b,i)=>{const move=()=>{v+=i?.9:-.9;impact('tap')};b.onpointerdown=e=>{e.preventDefault();move()};b.onclick=e=>{if(e.detail===0)move()}});
  while(x>0&&x<100&&elapsed<60000){let t=now(),dt=Math.min(2,(t-last)/23);elapsed=t-start;last=t;let wind=1+elapsed/30000;v+=((x-50)*.001+Math.sin(elapsed/470)*.035*wind+Math.sin(elapsed/830)*.012*wind)*dt;x+=v*dt;el.querySelector('.bridgeDeck').style.transform='rotate('+((x-50)*.7)+'deg)';el.querySelector('.bridgeDeck span').style.left=Math.max(0,Math.min(100,x))+'%';timeFill(el.querySelector('header small'),1-elapsed/60000);el.querySelector('.bridgeRecord strong').textContent=Math.floor(Math.min(60000,elapsed)/10);el.querySelector('.bridgeRecord i').style.width=(Math.min(60000,elapsed)/600)+'%';await wait(23)}
  const ms=Math.min(60000,Math.round(elapsed));return {score:Math.floor(ms/10),detail:T('버틴 시간 ','Survived ')+(ms/1000).toFixed(2)+'s / 60s'}
 }
 const soloGame=id=>({37:westernSolo,42:bridgeSolo,46:reverseSolo}[id])();
 async function bomb(){
  let remaining=12000+random(6000),duration=remaining,i=random(2),r=0;
  while(remaining>0){let delay=250+140*r,limit=remaining;
   const view=()=>header('남은 시간','PASS '+r)+'<div class="bombTimer"></div><div class="bombTable"><div>'+label(0)+'</div><div class="bombIcon '+(i?'right':'left')+'">💣</div><div>'+label(1)+'</div></div>'+action('pass','폭탄 넘기기','primary');
   if(!root()?.classList.contains('bomb'))ui('bomb',view());let el=root(),start=now();el.querySelector('header small').textContent='PASS '+r;el.querySelector('.bombIcon').className='bombIcon '+(i?'right':'left');el.querySelector('button').disabled=!!room&&me!==i||bot&&i===1;let ticker=setInterval(()=>{if(!el.isConnected){clearInterval(ticker);return}timeFill(el.querySelector('.bombTimer'),(limit-now()+start)/duration)},50);
   let t=await exchange(i,()=>new Promise(resolve=>{let b=el.querySelector('button');b.disabled=true;let timer=setTimeout(()=>resolve(limit),limit);setTimeout(()=>{if(el.isConnected)b.disabled=false},delay);b.onclick=()=>{clearTimeout(timer);b.disabled=true;impact('drop');resolve(Math.min(limit,Math.max(delay,now()-start)))}}),async()=>{let t=Math.min(limit,delay+(difficulty===2?280+rnd(410):300+rnd(450)));await wait(t);return t},false);
   clearInterval(ticker);remaining-=t;if(remaining>0){i=1-i;r++;impact('tap')}
  }impact('poison');return result(winner(1-i),'폭탄이 '+label(i)+' 손에서 터졌어요.')
 }
 async function tug(){
  const duration=12000,pts=[0,0];let startAt=Date.now()+1500;
  if(room){let ready=await sync(Date.now()+2500,true);startAt=Math.max(...ready)}
  ui('tugGame',header('클릭 줄다리기','양쪽에서 당기세요')+'<div class="tugTime">준비</div><div class="tugScene"><div class="ropeTeam"><span class="puller left"><i class="personHead"></i><i class="personBody"></i><i class="personArm"></i><i class="personLeg"></i></span><i class="rope"></i><span class="puller right"><i class="personHead"></i><i class="personBody"></i><i class="personArm"></i><i class="personLeg"></i></span><b>🚩</b></div></div><div class="tugScore">0 : 0</div><div class="upActions">'+action(0,nicks[0]+' 당기기')+action(1,nicks[1]+' 당기기')+'</div>');
  const el=root(),buttons=[...el.querySelectorAll('button')],paint=()=>{el.querySelector('.tugScore').textContent=pts.join(' : ');el.querySelector('.ropeTeam').style.transform='translateX('+Math.max(-28,Math.min(28,(pts[1]-pts[0])*1.6))+'%)'};
  let hit=i=>{if(Date.now()<startAt||Date.now()>=startAt+duration||room&&i!==me||bot&&i===1)return;pts[i]++;paint();impact('coinTick')};
  buttons.forEach((b,i)=>{b.disabled=!!room&&me!==i||bot&&i===1;b.onpointerdown=e=>{e.preventDefault();hit(i)}});
  let handler=e=>{if(!e.repeat&&['KeyA','KeyL'].includes(e.code))hit(+(e.code==='KeyL'))};window.addEventListener('keydown',handler);
  let serial=gen,slot=0,busy=false;
  if(room){let tick=async()=>{if(busy||gen!==serial||!el.isConnected)return;busy=true;try{let rows=await api(room+'-tug','t'+me+'_'+slot++,pts[me]);let vals=rows.filter(r=>r[0].startsWith('t'+(1-me)+'_'));if(vals.length)pts[1-me]=Math.max(...vals.map(r=>r[1]));paint()}finally{busy=false}};let id=setInterval(tick,450);setTimeout(()=>clearInterval(id),duration+3500)}
  while(Date.now()<startAt+duration){let left=startAt+duration-Date.now();timeFill(el.querySelector('.tugTime'),left/duration);if(bot&&Date.now()>=startAt&&Math.random()<.15+difficulty*.06+(difficulty===2?.018:0)){pts[1]++;paint()}await wait(45)}
  window.removeEventListener('keydown',handler);let final=room?await sync(pts[me],true):pts;return result(final,'클릭 줄다리기')
 }
 function huntStatus(i,role,r,pulse){
  const threat=pulse<=1?'critical':pulse<=4?'near':'far';
  const status=pulse<=1?T('접촉 경보','Contact alert'):pulse<=4?T('근접 신호','Close signal'):T('원거리 신호','Distant signal');
  return '<div class="huntHud '+threat+'" data-no-localize>'
   +'<div class="huntHudTop"><span class="huntRole '+(i===role?'hunter':'runnerRole')+'"><i></i>'+ (i===role?T('추격자','Pursuer'):T('도망자','Runner'))+'</span><span class="huntRound">'+T('턴','TURN')+' <b>'+String(r+1).padStart(2,'0')+'</b><span> / 12</span></span></div>'
   +'<div class="huntMetrics"><div class="huntMetric huntDistance"><div class="huntReadout"><span class="huntLabel">'+T('상대 거리 신호','Distance signal')+'</span><strong>'+pulse+'<small>'+T('칸',' tiles')+'</small></strong><span class="huntSignal"><i></i>'+status+'</span></div><div class="huntRadarShell" aria-hidden="true"><div class="radarPulse" style="--speed:'+(0.5+pulse*.12)+'s"></div><i class="huntRadarCenter"></i></div></div>'
   +'<div class="huntMetric huntTime"><div class="huntLabel">'+T('남은 턴','Turns left')+'</div><strong>'+(12-r)+'<small>'+T('턴',' turns')+'</small></strong><div class="huntBars" aria-hidden="true">'+A(12).map(n=>'<i'+(n<12-r?' class="on"':'')+'></i>').join('')+'</div></div></div></div>';
 }
 async function hunt(){
  let walls=[9,10,11,15,19,22,26,29,33,37,38,39],pts=[0,0];
  for(let role=0;role<2;role++){let p=[0,48],radar=true,decoy=true,fake=-1;
   for(let r=0;r<12;r++){let moves=await pair(async i=>{
    let enemy=fake>=0&&i===role?fake:p[1-i],pulse=dist(p[i],enemy,7),scan=false,ghost=-1;let valid=A(49).filter(k=>dist(k,p[i],7)<=1&&!walls.includes(k));
    if(pulse<10){tone(140,.12);await wait(90+pulse*45);tone(140,.12)}
    for(;;){let v=await selection('<section class="upgrade hunt">'+huntStatus(i,role,r,pulse)+board(7,k=>'<i class="huntTile '+(walls.includes(k)?'blocked':k===p[i]?'runner':valid.includes(k)?'available':'')+'">'+(k===p[i]?'●':k===p[1-i]&&(scan||pulse===1)?'◉':walls.includes(k)?'▦':'')+'</i>')+'<div class="upActions">'+(i===role&&radar&&!scan?action('scan','탐색 1회'):i!==role&&decoy&&ghost<0?action('ghost','가짜 발소리'):'')+'</div><p>추격자는 12턴 안에 상대 한 칸 이내로 접근하세요. 거리 신호와 박동만 보이고, 탐색과 가짜 발소리는 한 번씩 사용할 수 있어요.</p></section>');
    if(v==='scan'){scan=true;impact('glass');continue}if(v==='ghost'){ghost=pick(A(49).filter(x=>!walls.includes(x)));continue}if(valid.includes(+v))return [+v,scan,ghost]}
   },()=>cpuMove(p,walls,role,true));if(moves[role][1])radar=false;fake=moves[1-role][2];if(fake>=0)decoy=false;p=moves.map(x=>x[0]);impact('tap');if(dist(p[role],p[1-role],7)<=1){pts[role]+=12-r;break}}
   await next(title('추격 종료')+txt(score(pts)),role===0?'역할 교대':'결과')
  }return result(pts,'추격 성적')
 }
 const run=id=>({29:bomb,31:shot,38:tug,43:eyes,44:rhythm,47:memory,48:land,49:maze,51:words,53:hunt}[id])();
 return {warmDrum,drumSound,games,run,line,recap,highlight,path,solo:soloGame}
})();
