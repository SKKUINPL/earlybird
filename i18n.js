// UI localization only: internal game rules, numeric IDs and persisted data stay unchanged.
const localeKey='hp-language';
let lang=localStorage.getItem(localeKey)==='en'?'en':'ko';
const phrases=`
하우매니|How Many
건물세우기|Tower Builder
리듬의 신|Rhythm Master
스피드 스나이퍼|Speed Sniper
발사 신호에 반응하는 5회 도전! 반응이 빠를수록 높은 점수, 미리 누르면 해당 회차 0점.|Five quick-draw attempts. Faster reactions score higher; early shots score zero.
좌우 버튼으로 균형을 잡고 최대 60초 동안 버텨요. 오래 버틸수록 높은 점수!|Balance left and right for up to 60 seconds. The longer you last, the higher your score!
화살표의 반대 방향을 누르세요. 15문제의 정확도와 반응 속도로 점수를 얻어요.|Choose the opposite arrow. Score for accuracy and speed across 15 questions.
원하는 비밀 단어를 정하고 상대가 말하도록 유도하세요. 공백·숫자·기호는 지뢰로 사용할 수 없어요. 지뢰가 터질 때까지 번갈아 대화하세요.|Choose a secret word and lure your opponent into saying it. Spaces, numbers and symbols are not allowed. Alternate messages until a mine is triggered.
무료 문맥 기반 연습봇입니다. 실제 GPT는 아니며 API 비용이 없습니다.|Free context-based practice bot (not GPT). No API fees.
연습봇|Practice bot

나의 지뢰|My mine
전체 대화 기록|Full conversation
대화를 이어가세요|Continue the conversation
대화|Chat
상대가 입력 중…|Opponent is typing…
지뢰 단어|Mine word
지뢰 단어를 말할 때까지 번갈아 대화하세요|Alternate messages until a mine is triggered
탄약 1개, 방어 3회로 시작. 방어권이 떨어지면 공격이나 장전만 가능해요. 최대 12턴|Start with 1 bullet and 3 blocks. When blocks run out, attack or reload. Maximum 12 turns
방어권|Blocks left
방어는 총 3번. 공격은 탄약 1개를 소모합니다.|Three blocks per match. Attacking spends one bullet.
공격 성공|Attack successful
남은 탄약으로 승부|Remaining ammo decides the match
12초간 더 많이 눌러 줄을 당기세요|Tap more in 12 seconds to pull the rope
당기기|Pull
숫자 하나 추가|Add one digit
기억한 숫자를 입력하세요|Enter the remembered digits
상대의 기억력 확인 중|Opponent recalling digits
기억하세요|Memorize
반대 방향을 선택하세요|Choose the opposite direction
표적을 눈으로 따라가세요|Track the target
원래 민트색 공을 선택하세요|Choose the original mint ball
내 리듬 만들기|Make your rhythm
상대 리듬 듣기|Listen to the opponent
빛과 소리에 집중하세요|Focus on the flash and sound
같은 리듬으로 연주하세요|Play the same rhythm
5번 탭하세요|Tap five times
출구를 향해 이동하세요|Move towards the exit
장애물 설치 또는 패스|Place an obstacle or pass
공격자 이동 중|Attacker moving
방어자 장애물 설치 중|Defender placing an obstacle
기둥|Pillar
가로 버스|Horizontal bus
세로 버스|Vertical bus
역할 교대|Switch roles
탈출 실패|Escape failed
추격 종료|Chase complete
추격자|Pursuer
도망자|Runner
가짜 발소리|Decoy footsteps
결투 · 신호 전에는 발사하지 마세요|Duel: don't fire before the signal
상대보다 먼저 반응하세요|React before your rival
발사|Fire
흔들리는 다리|Shaky bridge
버틴 시간|Survival time
폭탄 넘기기|Pass the bomb
남은 시간|Time left

초대 코드 입력|Enter invite code
초대 코드 준비 중…|Creating invite code…
친구에게 초대 코드나 링크를 보내세요|Share your code or invite link
두 사람 모두 새로고침한 뒤 새 방에서 시작해 주세요|Both players should refresh and start a new room
재연결 중|Reconnecting
판정 중|Resolving
자동 베팅|Auto bid
· 선공|· First
· 후공|· Second
한판각 종합 랭킹|Overall Leaderboard
전 게임 순위 포인트|Ranking points across all games
한판각|One Game Angle
종합 랭킹|Overall leaderboard
전체|All
싱글|Solo
1대1|1v1
심리 1대1|Mind Games
피지컬 1대1|Reflex Games
두뇌 1대1|Brain Games
더 지니어스 · 데블스 플랜|The Genius · The Devil's Plan
데블스 플랜1|The Devil's Plan 1
데블스 플랜2|The Devil's Plan 2
데블스 플랜3|The Devil's Plan 3
더 지니어스1|The Genius 1
더 지니어스2|The Genius 2
더 지니어스3|The Genius 3
피의 게임X|Bloody Game X
소사이어티 게임2|Society Game 2
더 타임 호텔|The Time Hotel
논리 퍼즐|Logic Puzzle
게임 홈|Home
즐겨찾기|Favorites
최근 플레이|Recent
게임 검색|Search games
소리 전환|Toggle sound
계정 · 로그인 또는 회원가입|Account · Sign in or register
오늘의 추천|Today's Pick
데블스 플랜3 출연 게임|Featured in The Devil's Plan 3
기록깨기 게임|High Score Challenge
정확한 타이밍으로 층을 쌓고 최고 기록에 도전하세요.|Stack floors with precise timing and challenge your high score.
눈대중으로 정답을 맞히고 나의 최고 점수를 깨 보세요.|Estimate the answers and beat your best score.
세 자리, 열 점. AI의 수를 읽고 다섯 돌을 이으세요.|Three spots, ten points. Read the AI's moves and connect five stones.
세 자리, 열 점. AI의 수를 읽고 다섯 돌을 이으세요. 같은 금액이면 후공이 이겨요|Three spots, ten points. Outsmart the AI and connect five stones. The second player wins tied bids
선을 겹치지 않고 모든 색을 연결하세요|Connect every color without crossing lines
한 걸음 먼저 길을 막고 별을 차지하세요|Block the path and claim the stars
바로 플레이|Play now
추천 전환|Switch recommendation
추천순|Recommended
추천|Recommended
랜덤 게임|Random game
검색 결과|Search results
전체 게임|All games
가나다순|A–Z
최근순|Most recent
퍼즐 · 시간 대결|Puzzle · Time duel
전략 · AI / 친구|Strategy · AI / Friend
표시할 게임이 없어요|No games to display
대한민국 평균인 찾기|Average Korean
인간 GPS|Human GPS
취향 DNA|Taste DNA
절대 누르지 마세요|Don't Press
눈대중 올림픽|Estimation Olympics
인간의 욕심|Human Greed
지역 대항전|Regional Battle
오늘의 소수파|Minority Vote
가짜 인간 찾기|Spot the AI
10초의 인생|Life in 10 Seconds
기억력 경매|Memory Auction
전국민 줄다리기|National Tug of War
가격 감각 테스트|Price Sense
인간 시계|Human Clock
세상에서 가장 외로운 선택|The Loneliest Choice
모두의 생명체|Shared Creature
인터넷 땅따먹기|Internet Territory
인류 평균 얼굴|Average Human Face
전 국민 운전대|Community Driver
50%를 피하라|Avoid 50%
돌멩이 키우기|Grow a Pebble
100만 층 엘리베이터|Million-Floor Elevator
끝없는 그림|Never-ending Drawing
인류의 마지막 한마디|Humanity's Last Words
대한민국 눈치게임|Unique Number
독이 든 와인|Poisoned Wine
100원 전쟁|100-Coin War
거짓말 탐지기|Lie Detector
배신의 버튼|Betrayal Button
폭탄 돌리기|Pass the Bomb
상대의 생각 읽기|Read Their Mind
마지막 한 발|Last Shot
욕심의 탑|Tower of Greed
금고 도둑|Safe Cracker
함정 설계자|Trap Designer
너는 나를 얼마나 잘 알아?|How Well Do You Know Me?
배신의 계단|Stairway of Betrayal
서부의 결투|Wild West Duel
클릭 줄다리기|Click Tug of War
인간 스톱워치|Human Stopwatch
눈대중 대결|Estimation Duel
커서 술래잡기|Cursor Chase
흔들리는 다리|Shaky Bridge
동체시력 대결|Motion Tracking
리듬 복사|Rhythm Copy
선 넘지 마세요|Don't Cross the Line
반대로 하세요|Do the Opposite
기억력 폭탄|Memory Bomb
땅따먹기|Territory Capture
미로 설계 대결|Maze Builder Duel
숫자 훔치기|Number Thief
단어 지뢰|Word Mine
그림 이어 그리기|Drawing Relay
보이지 않는 추격자|Invisible Pursuer
가짜 그림 찾기|Spot the Changed Picture
기억력 도둑|Memory Thief
시간 경매|Time Auction
제한된 시야|Limited Vision
포인트오목|Point Gomoku
벽바둑|Wall Territory
컬러링크|Color Link
십이장기|Twelve-Piece Chess
힛스테이|Hit & Stay
흑과백|Black & White
한붓길|Single Stroke
격자 봉쇄전|Grid Lockdown
타깃 서밋|Target Summit
트리플 픽|Triple Pick
룬 전술|Rune Tactics
카드 리스크|Card Risk
섀도 라인|Shadow Line
코드 스캔|Code Scan
스펙트럼 균형|Spectrum Balance
큐브 라인|Cube Line
양면 덱|Double-Sided Deck
선로 복원|Track Repair
무게 중심|Center of Gravity
내 계정|My account
로그인 또는 회원가입|Sign in or register
카카오 로그인|Sign in with Kakao
카카오로 로그인하기|Sign in with Kakao
구글로 로그인하기|Sign in with Google
네이버로 로그인하기|Sign in with Naver
네이버 로그인 준비 중|Naver sign-in coming soon
카카오·구글·네이버로 로그인|Sign in with Kakao, Google or Naver
로그인하고 도전해야 랭킹에 기록이 올라가요. 게스트 기록은 이 기기에만 저장돼요.|Sign in before playing to join the rankings. Guest records stay on this device.
게스트로 플레이하기|Play as guest
로그인|Sign in
로그아웃|Sign out
닫기|Close
언어|Language
닉네임 설정|Set your nickname
랭킹에 표시할 닉네임을 설정해 주세요|Choose the nickname shown on leaderboards
카카오로 로그인했어요|Signed in with Kakao
처음이라면 카카오 인증 후 가입할 수 있어요|New here? Register after Kakao verification
닉네임 변경|Change nickname
닉네임 (선택)|Nickname (optional)
닉네임|Nickname
2~12자|2–12 characters
한글·영문·숫자, _ 또는 -|Letters, digits, underscore or hyphen
가입 완료|Registration complete
나중에 설정|Set it later
게임으로 돌아가기|Back to game
게스트로 계속하기|Continue as guest
계정 정보 안내|Account information
앱별 회원번호를 해시한 값과 가입 시각을 서버에 저장해 가입 여부를 확인해요. 이름, 전화번호, 이메일은 요청하지 않아요. 로그인은 이 탭에서 최대 24시간 유지돼요. 게임별 승리 기록은 서버에 저장하며 랭킹에는 설정한 닉네임, 승수, 계급이 공개돼요. 즐겨찾기는 이 브라우저에 저장돼요. 카카오계정의 연결된 서비스 관리에서 연결을 해제할 수 있어요|We store a hashed app-specific member ID and registration time. We do not request your name, phone number or email. Your session lasts up to 24 hours in this tab. Game wins are stored on the server; your nickname, wins and rank are public. Favorites are stored in this browser. Disconnect the service in your Kakao account settings
카카오 연결을 확인하고 다시 시도해 주세요|Check the Kakao connection and try again
카카오 연결 확인 중…|Checking Kakao connection…
서버에 카카오 인증 키가 설정되지 않았어요. 지금은 게스트로 플레이해 주세요|Kakao authentication is not configured. Please play as a guest for now
카카오 로그인 서버에 연결할 수 없어요. 지금은 게스트로 플레이해 주세요|Cannot connect to Kakao login. Please play as a guest
온라인 경기 중에는 로그인하면 대전에서 나가게 돼요|Signing in during an online match will leave the match
카카오 로그인을 완료하지 못했어요. 다시 시도해 주세요.|Kakao sign-in failed. Please try again.
카카오 로그인을 취소했어요.|Kakao sign-in canceled.
한판각에 가입했어요. 반가워요!|Welcome to One Game Angle!
님, 다시 만나 반가워요!|, welcome back!
로그인이 만료되었어요. 다시 로그인해 주세요|Your session expired. Please sign in again
연결을 확인하고 다시 시도해 주세요|Check your connection and try again
저장 중…|Saving…
가입 완료! 반가워요|Welcome! Registration complete
닉네임을 변경했어요|Nickname updated
레전드|Legend
마스터|Master
다이아|Diamond
골드|Gold
실버|Silver
브론즈|Bronze
새싹|Rookie
나의 계급|My rank
순위를 불러오는 중…|Loading rankings…
포인트 및 계급 기준|Points and rank criteria
게임별 AI전·친구전 중 더 높은 순위 한 개만 반영합니다. 1위 100P, 2위 75P, 3위 60P, 4위 50P, 5위 40P, 6위 30P, 7위 25P, 8위 20P, 9위 15P, 10위 10P|Each game counts only the higher placement between AI and friend matches. 1st: 100P, 2nd: 75P, 3rd: 60P, 4th: 50P, 5th: 40P, 6th: 30P, 7th: 25P, 8th: 20P, 9th: 15P, 10th: 10P
동점은 랭킹 진입 게임 수, 1위 횟수 순으로 결정돼요|Ties are decided by number of ranked games, then first-place finishes
이상|or more
광고|Advertisement
개 게임 순위권| ranked games
아직 순위권 기록이 없어요|No ranked results yet
로그인하고 나만의 계급에 도전하세요|Sign in and climb the leaderboard
첫 번째 챔피언이 되어 보세요|Be the first champion
순위를 불러오지 못했어요|Could not load rankings
랭킹 연결 중|Connecting to rankings
아직 1위 없음|No champion yet
랭킹 확인 중…|Loading rankings…
순위|Rank
승리 기록을 등록하지 못했어요. 로그인 상태를 확인해 주세요|Could not save your win. Please check your login
승리 랭킹|Win leaderboard
AI 대전|AI Match
AI전|AI matches
친구전|Friend matches
친구 대전|Friend Match
친구와 1대1|1v1 with a friend
친구와 기록 비교|Compare results with a friend
기록 비교|Compare results
순위를 불러오고 있어요|Loading ranks
내 기록 확인 중…|Loading your record…
로그인하면 랭킹에 도전할 수 있어요|Sign in to enter the leaderboard
플레이어|Player
첫 승리의 주인공을 기다리고 있어요|Be the first to win
로그인이 만료됐어요|Your session has expired
다시 로그인|Sign in again
내 기록|My record
AI 난이도|AI difficulty
난이도|Difficulty
쉬움|Easy
보통|Normal
어려움|Hard
같은 퍼즐을 AI의 목표 시간보다 빨리 완성하세요|Finish the puzzle before the AI target time
5라운드 동안 동일한 문제로 점수를 겨뤄요. 난이도는 시작 후 고정돼요|Compete on the same puzzles over five rounds. Difficulty is locked after starting
게임을 시작하면 난이도가 고정돼요|Difficulty is locked once the game starts
AI와 시작|Play against AI
혼자 플레이|Solo play
친구에게 아래 링크를 보내고 각자 게임을 마친 뒤 결과를 비교하세요|Share the link with a friend, finish your games, then compare results
게임 시작|Start game
초대 방 입장|Join room
초대 방을 먼저 열고 친구에게 링크를 보내세요|Create a room, then share its link with a friend
초대 방 열기|Create room
한 기기로 둘이|Two players on one device
랜덤 매칭|Random match
내 기록으로 AI 목표에 도전해요|Challenge the AI target with your own score
AI와 진행하는 별도 연습 경기예요. 전체 참여 기록에는 영향을 주지 않아요|This is a separate AI practice match. It won't affect community records
별점 반영 완료 · 평균|Rating saved · Average
이 기기에만 저장됐어요|Saved on this device only
이번 게임은 어땠나요|How was this game
한 판 더|Play again
결과 이미지 저장|Save result image
친구 초대|Invite a friend
기록 보기|View record
게임 목록|Game list
친구와 재대결|Rematch friend
내 기록 비교하기|Compare my result
친구 기록을 기다리는 중…|Waiting for friend's result…
친구 기록을 불러오지 못했어요|Could not load friend's result
초대 링크|Invite link
링크 복사 완료|Link copied
링크 복사|Copy link
카카오톡으로 초대|Invite via KakaoTalk
초대 방을 열고 링크를 보내세요. 진행 중인 판은 종료돼요|Create a room and share the link. The current match will end
링크를 보낸 뒤 두 사람 모두 게임을 끝내고 내 기록 비교하기를 누르세요|Share the link, then both players finish and select Compare my result
선택한 주소를 복사해 주세요|Copy the selected address
같이 할래?|Want to play?
친구가 대전 방에 초대했어요. 한 판 할까요?|A friend invited you to a match. Want to play?
친구와 기록을 겨뤄 보세요|Compare records with your friend
대전 방 입장|Join match
같이 플레이|Play together
공유 목록에서 카카오톡을 선택하세요|Select KakaoTalk in the share menu
카카오톡 대화창에 붙여넣어 주세요|Paste into a KakaoTalk chat
초대를 보낸 다음 초대 방 열기를 눌러 주세요|Send the invitation, then create the room
계속|Continue
확인|OK
연결 재시도 중…|Reconnecting…
온라인 사이트에서 열기|Open online site
목록|List
처음|Restart
복사 완료|Copied
복사할 내용|Text to copy
상대를 찾고 있어요|Looking for an opponent
친구의 입장을 기다려요|Waiting for your friend
친구에게 아래 링크를 보내세요|Send the link below to your friend
방을 준비하고 있어요…|Preparing room…
상대 찾는 중…|Finding opponent…
같은 게임에 참가한 상대를 기다려요|Waiting for another player
친구를 초대하세요|Invite a friend
초대 링크 복사|Copy invite link
상대가 들어오면 바로 시작해요|Starts as soon as your friend joins
이미 두 명이 입장한 방이에요|This room already has two players
준비 중…|Getting ready…
상대방을 기다리는 중…|Waiting for opponent…
두 사람의 선택이 끝나면 공개돼요|Choices are revealed when both players finish
차례|turn
화면을 넘긴 뒤 준비를 눌러 주세요|Pass the screen, then press Ready
준비 완료|Ready
재대결|Rematch
결과 공유|Share result
무승부|Draw
승리했어요|You won
패배했어요|You lost
영토 승리|Territory victory
친구 승리|Friend wins
AI 승리|AI wins
승리|Win
패배|Loss
이 기기 누적|Device total
게임 방법|How to play
내 차례|Your turn
종료|Finished
대기 중|Waiting
결과 보기|View result
다시 하기|Play again
라운드 결과|Round result
라운드 기록 · 내 베팅|Round history · My bids
라운드 기록|Round history
라운드|Round
결과|Result
기록 오류|Record error
수신 오류|Connection error
잘못된 이동|Invalid move
상대 입력 오류|Opponent input error
상대 선택 오류 · 경기 종료|Invalid opponent choice · Match ended
경기 오류|Match error
카드 오류|Invalid card
나|You
친구|Friend
상대|Opponent
선택|Select
세 점을 고르세요|Choose three points
세 점을 고르는 중|choosing three points
포인트를 나눠 거세요|Allocate your points
친구를 기다리는 중|Waiting for friend
친구를 기다려요…|Waiting for friend…
세 점 선택|Choose three points
가로, 세로, 대각선으로 이어지는 빈 세 점을 차례로 눌러요|Select three consecutive empty points in a row, column or diagonal
다시|Reset
세 점 확정|Confirm three points
베팅 확정|Confirm bids
상대 베팅|Opponent bids
베팅|Bid
남음|Left
이월|Carryover
전부|All
균등|Split evenly
점마다 최소 1P · 남은 점수의 절반을 이월해요. 소수점은 버려요|At least 1P per point · Carry half of unused points, rounded down
잠시 후 다음 라운드가 시작돼요|The next round starts shortly
비공개|Hidden
선택권은 번갈아 가져요. 각 점은 높은 베팅이 가져가며 동점은 그 라운드의 후공이 가져가요. 매번 기본 10P에 이월분을 더해요. 90초가 지나면 남은 선택이나 베팅을 무작위로 정해요. 위에서 아래로, 같은 줄은 왼쪽부터 번호가 붙어요. 정확히 다섯 돌을 이으면 승리해요. 6목 이상은 무효예요. 동시에 완성하면 무승부예요|Alternate choosing points. The higher bid wins each point; ties go to the second player for that round. Start with 10P plus carryover. Missing moves and bids are randomized after 90 seconds. Points are numbered top to bottom, then left to right. Only exactly five stones win. Longer lines do not count. Simultaneous lines result in a draw
기권했어요|You forfeited
기권|Resign
동시 오목|Simultaneous five-in-a-row
벽을 세울 이웃 칸 선택|Select an adjacent square to build a wall
주황색 말의 이동 칸을 선택하세요|Choose where to move the orange piece
같은 판 · 시간 대결|Same puzzle · Time duel
벽|Walls
취소|Cancel
숫자 순서와 남은 칸을 확인하세요|Check the number sequence and remaining squares
스테이지|Stage
완성|Complete
첫 길을 표시했어요|First path highlighted
같은 기호를 잇고 모든 칸을 채우세요|Connect matching symbols and fill every square
부터 숫자 순서대로 모든 칸을 지나세요|follow the numbers through all squares
다음 퍼즐|Next puzzle
되돌리기|Undo
첫 길 보기|Show first path
비우기|Clear
내 금색 말을 선택하세요|Select your gold piece
왕좌를 차지했어요|Throne captured
내 포로|My captured pieces
포로|Captured pieces
한 장 공개|One card revealed
목표|Target
내 합계|Your total
남은 카드|Cards left
한 장 더|Hit
멈추기|Stay
동시에 카드를 선택해요|Choose cards simultaneously
백 (홀수)|White (odd)
흑 (짝수)|Black (even)
높은 수 승리 ↑|Higher number wins ↑
낮은 수 승리 ↓|Lower number wins ↓
백|White
흑|Black
다음 라운드|Next round
선택한 세 점에 각각 1P 이상을 걸어 다섯 돌을 이으세요. 같은 금액이면 후공이 이겨요|Bid at least 1P on each of three selected points and connect five stones. The second player wins tied bids
내 주황 말을 상하좌우 두 칸 안에서 옮겨요. 제자리도 가능해요. 이동 후 이웃 칸을 누르면 사이에 벽이 생겨요. 두 말의 길이 끊기면 각자 갈 수 있는 땅을 비교해요. 별이 있는 땅은 2점|Move your orange piece up to two squares orthogonally, or stay. Then select an adjacent square to place a wall. When the pieces are separated, compare reachable territory. Stars are worth two points
같은 기호 두 개를 상하좌우로 이어 빈칸을 모두 채워요. 선을 겹칠 수 없어요. 시작점을 다시 누르면 그 선만 지워져요|Connect pairs of matching symbols orthogonally and fill all squares. Lines cannot cross. Tap a starting point again to erase its line
내 금색 말을 선택하면 갈 수 있는 칸이 나타나요. 왕은 모든 방향, 차는 직선, 상은 대각선, 졸은 앞으로 한 칸. 끝에 간 졸은 왕처럼 움직여요. 잡은 말은 상대 끝줄 외의 빈칸에 놓을 수 있어요. 왕을 잡거나 상대 끝줄에서 한 턴 버티면 승리. 60수는 무승부|Select a gold piece to see its legal moves. King moves in all directions, rook straight, bishop diagonally, pawn one step forward. A promoted pawn moves like a king. Drop captured pieces on empty squares except the opponent's back row. Capture the king or survive one turn on the far row to win. Draw after 60 moves
목표를 넘지 않고 최대한 가까이 가세요. 1~6이 네 장씩, 매 라운드 새 덱이에요. AI도 같은 덱에서 뽑아요. 동점은 카드가 적은 쪽 승리. 딱 맞추면 승점 2점, 일반 승리 1점. 5라운드 합산|Get as close to the target as possible without exceeding it. Four cards each of 1–6, fresh deck each round. The AI draws from the same deck. Fewer cards wins ties. Exact target earns 2 match points; a normal win earns 1. Five rounds
AI가 먼저 고른 패의 색만 공개해요. 검정은 짝수, 흰색은 홀수. 0~8을 한 번씩 써서 큰 수가 이겨요. 3·6·9번째는 낮은 수가 이겨요. 마지막에 숨은 패가 공개됩니다|Only the color of the AI's selected card is revealed: black is even, white is odd. Use each number 0–8 once. Higher wins, except rounds 3, 6 and 9 where lower wins. Hidden cards are revealed at the end
1에서 출발해 숫자를 순서대로 이어요. 상하좌우로 모든 칸을 딱 한 번 지나 마지막 숫자에서 끝내세요. 지나온 칸을 누르면 거기까지 되돌아가요|Start at 1 and connect numbers in order. Move orthogonally through every square exactly once, ending at the last number. Tap a visited square to backtrack
5×5 격자에서 장애물을 지나지 않는 가로 또는 세로 3칸을 선택해요. 칸의 점수 합계가 최대가 되도록 찾아보세요|On a 5×5 grid, select three consecutive horizontal or vertical squares without obstacles. Maximize their total points
여섯 장 중 세 장을 골라 목표 합계에 최대한 가까워지세요. 목표를 넘으면 오차가 두 배로 계산돼요|Choose three of six cards to get as close to the target sum as possible. Going over doubles the error
공개된 다섯 장 중 두 장을 선택하세요. 매 라운드 합, 차이, 곱 중 지정된 방식으로 목표값에 가장 가까운 조합이 승리합니다|Choose two of five revealed cards. Each round uses sum, difference or product; the combination closest to the target wins
룬을 한 번 움직여 가장 가치가 높은 적을 잡으세요. 직선 룬은 가로·세로, 대각 룬은 대각선, 도약 룬은 장기 말의 ㄴ자 이동을 사용해요. 다른 말은 통과할 수 없어요(도약 제외)|Move a rune once to capture the most valuable enemy. Straight moves orthogonally, diagonal moves diagonally, jumper moves in an L shape. Only jumpers can pass over pieces
다섯 카드 중 하나를 선택합니다. 위험 카드는 점수의 두 배를 얻거나 0점이 되고, 안전 카드는 표시된 점수가 보장돼요. 위험 카드의 성공 조건은 각 라운드 공개됩니다|Pick one of five cards. Risk cards earn double points or zero; safe cards guarantee their shown score. Each round reveals the risk condition
잠깐 공개되는 격자를 기억하세요. 빈칸 하나에 돌을 놓아 가로·세로·대각선으로 네 돌을 이어 보세요|Memorize the briefly revealed grid. Choose an empty square to connect four stones in a line
각 단서를 만족하는 3자리 코드를 찾아요. 후보 중 단서를 모두 충족한 코드는 하나뿐입니다|Find the three-digit code satisfying all clues. Only one candidate works
여섯 토큰에서 세 개를 골라 왼쪽 칸에 넣으세요. 나머지는 오른쪽이 됩니다. 양쪽 숫자 합이 가장 비슷한 선택이 이겨요|Choose three of six tokens for the left side. The rest go right. The closest sums win
세 층의 3×3 큐브에서 빈칸을 선택해 같은 자리에 세로로 세 돌을 이으세요|Choose an empty square in the three-layer 3×3 cube to connect three vertically aligned stones
카드마다 앞면과 뒷면이 있어요. 카드 한 장과 뒤집을 면을 선택해 공개된 목표 숫자에 최대한 가까워지세요|Choose a card and its front or back face to get as close to the revealed target as possible
입구에서 출구까지 이어지는 선로의 빈칸을 보고, 이웃 두 방향을 연결하는 적절한 부품을 고르세요|Choose the track piece that connects the two indicated directions
고정된 왼쪽 추의 토크를 계산하고, 오른쪽에 추 하나를 지정된 거리에 놓아 수평에 가까워지세요. 토크는 무게×거리예요|Calculate the left weight's torque and choose a right weight and distance to balance it. Torque equals weight × distance
연속된 3칸의 최대 합|Highest sum of three consecutive squares
목표 합계|Target sum
합|Sum
차이|Difference
곱|Product
의 목표| target
직선|Straight
대각|Diagonal
도약|Jumper
룬|Rune
잡을 적 선택|Choose an enemy to capture
안전|Safe
위험|Risk
주사위 결과|Dice roll
주사위|Dice
이상이면 위험 카드 ×2|or higher doubles risk cards
네 돌을 이을 빈칸 기억하기|Remember the empty square that connects four stones
첫째−셋째|First − third
가운데|Middle
왼쪽에 넣을 세 토큰 선택 · 전체|Choose three left-side tokens · Total
같은 위치로 세 층 연결|Connect the same position on all three layers
카드의 앞/뒤 선택|Choose a card face
입구|Entrance
출구|Exit
연결|Connect
왼쪽|Left
오른쪽|Right
오른쪽 추 선택|Choose the right weight
돌의 위치를 기억하세요! (3초)|Memorize the stones! (3 seconds)
선택 확정|Confirm selection
규칙에 맞는 칸을 다시 선택하세요|Choose squares that follow the rules
친구 선택을 기다리는 중…|Waiting for friend's choice…
`;
const dict=new Map(phrases.trim().split('\n').map(s=>{const p=s.indexOf('|');return[s.slice(0,p),s.slice(p+1)]}));
const more=`
참여자들이 더 많이 고른 답을 예측하세요. 동점은 보류|Predict the more popular answer. Ties are skipped
그림 속 랜드마크가 있는 곳을 세계 좌표판에서 찍으세요|Mark the location of the pictured landmark on the world map
20문항에 답하고 같은 취향을 가진 참가자를 찾아요|Answer 20 questions and find players with similar tastes
누군가 누르면 24시간이 다시 시작돼요. 모두가 참을 수 있을까요|If anyone presses it, the 24-hour timer resets. Can everyone resist?
원의 중심과 선의 중점, 각도를 맞혀요|Estimate the center of a circle, a line midpoint and an angle
점수가 사라지기 전에 챙기세요. 3번 도전|Collect points before they disappear. Three attempts
우리 지역을 선택하고 5초간 탭해서 오늘의 영토를 넓혀요|Choose your region and tap for five seconds to expand its territory
오늘 투표에서 적은 쪽을 골라 보세요. 내일 결과 공개|Vote for the minority today. Results tomorrow
사람의 답과 AI가 쓴 예시를 구별해요|Distinguish human answers from AI-written examples
매번 10초 안에 결정하세요. 어떤 인생이 기다릴까요|Decide within ten seconds each time. What life awaits you?
3~15자리 숫자가 1.8초 동안 보여요. 5초 안에 입력하세요. 시간이 끝나면 자동으로 제출돼요|Memorize 3–15 digits in 1.8 seconds. Enter them within 5 seconds. Your answer is submitted automatically when time runs out
진영을 골라 5초간 줄을 당겨요. 모두의 기록이 합산됩니다|Choose a side and pull for five seconds. All players' results are combined
물건의 가상 판매가를 추측하세요. 오차가 작을수록 고득점|Guess the item's virtual price. Smaller error earns more points
시간 표시 없이 목표 시간에 멈추세요|Stop at the target time without seeing the clock
하루 한 번, 100칸 중 나만 선택할 칸을 찾아요. 내일 결과 공개|Once a day, choose one of 100 squares no one else will pick. Results tomorrow
먹이고 놀아주며 모두 함께 슬라임을 키워요|Feed and play with a shared slime
하루 한 칸을 내 색으로 바꿀 수 있어요|Turn one square per day into your color
눈과 코, 입의 위치를 찍어 모두의 평균 얼굴을 만들어요|Place the eyes, nose and mouth to create a community average face
5초마다 투표로 자동차의 방향을 정해요|Vote on the car's direction every five seconds
두 팀이 정확히 50%가 되면 라운드가 끝나요|The round ends when both teams reach exactly 50%
쓰다듬을수록 돌이 진화해요. 이 기기에 저장됩니다|Pet your rock to evolve it. Progress is saved on this device
다 같이 100만 층까지! 10층마다 보너스가 열려요|Climb to one million floors together! A bonus unlocks every ten floors
마지막 그림 옆에 내 그림을 이어 붙여요|Add your drawing beside the previous one
한 번에 한 문장만 남아요. 가장 오래 살아남을 문장을 쓰세요|Only one sentence survives at a time. Write one that lasts the longest
혼자 고른 숫자 중 가장 작은 수가 승리! 내일 결과 공개|The smallest unique number wins! Results tomorrow
각자 두 잔에 독을 숨기세요. 상대가 독을 넣은 잔을 마시면 패배! 각자 한 번 감별 가능|Hide poison in two glasses each. Drinking your opponent's poisoned glass loses. One inspection per player
코인 100개로 5판 승부! 더 많이 낸 쪽이 1승, 쓴 코인은 사라져요|Spend 100 coins across five rounds. Higher bid wins each round; spent coins are gone
진실 둘과 거짓 하나를 써서 상대를 속이세요|Write two truths and one lie to fool your opponent
협력하면 둘 다 3점, 혼자 배신하면 5점, 둘 다 배신하면 1점. 5판 승부|Mutual cooperation earns 3 each, unilateral betrayal earns 5, mutual betrayal earns 1 each. Five rounds
폭탄을 넘길 때마다 대기 시간이 길어져요. 터질 때 들고 있으면 패배|Each bomb pass increases the waiting time. Whoever holds it when it explodes loses
서로 숨긴 칸을 찾아요. 3번의 추측 중 가장 가까운 쪽이 승리|Find each other's hidden square. Closest of three guesses wins
총알 1개로 시작. 공격은 장전을 이기고 방어에 막혀요. 최대 12턴|Start with one bullet. Attack beats reload and is blocked by defense. Up to 12 turns
5판 중 높은 숫자가 더 많이 이기면 승리. 합계가 100을 넘으면 즉시 탈락|Win more of five rounds with higher numbers. A total above 100 causes elimination
서로 3자리 암호를 정하고 8턴 안에 푸세요. 같은 위치의 숫자 개수를 알려줘요|Set three-digit codes and solve them within eight turns. You get the number of correctly positioned digits
각자 3개 함정을 심어요. 상대의 함정을 피해 위에서 아래로 한 줄에 한 칸씩 이동하세요|Place three traps each. Move one square per row from top to bottom, avoiding your opponent's traps
10개 질문에 나의 답과 상대가 고를 답을 입력하세요|Answer ten questions for yourself and predict your opponent's answers
협력하면 둘 다 +3층, 혼자 배신하면 +5층과 상대 −3층, 둘 다 배신하면 −2층. 100층 먼저 도착! 100턴 후에는 높은 쪽이 승리해요|Cooperation adds 3 floors each; unilateral betrayal adds 5 and drops the other by 3; mutual betrayal drops both 2. Reach floor 100 first! After 100 turns, higher wins
초록 신호에 가장 빠르게 반응하세요. 미리 누르면 실격|React fastest to the green signal. Pressing early disqualifies you
5초간 더 많이 눌러 줄을 당기세요|Tap more in five seconds to pull the rope
목표 시간에 가깝게 멈추세요|Stop as close to the target time as possible
더 정확하게 원의 중심을 찾아요|Find the circle's center more accurately
제한 시간 안에 도망가는 고양이를 최대한 많이 잡으세요|Catch the fleeing cat as many times as possible within the time limit
좌우 버튼으로 균형을 잡아요. 오래 버티면 승리|Use left and right to balance. Last longer to win
처음 빛난 공이 어디로 갔을까요? 세 번 추적해요|Track the initially glowing ball, three times
각자 만든 박자를 상대가 따라 해요. 간격 오차가 작으면 승리|Repeat each other's rhythms. Smaller timing error wins
100%를 넘지 않게 최대한 늦게 멈추세요|Stop as late as possible without exceeding 100%
화살표의 반대 방향을 누르세요. 7번의 속도와 정확도를 겨뤄요|Press the direction opposite the arrow. Compete on speed and accuracy over seven attempts
이전 숫자를 기억하고 한 자리씩 추가하세요. 틀리면 패배|Remember the previous sequence and add one digit. A mistake loses
모서리부터 인접한 칸으로 확장해요. 상대의 길을 막고 더 넓게 차지하세요|Expand from the corner to neighboring squares. Block your opponent and claim more territory
상대의 길을 막는 벽을 8개까지 놓아요. 상대 미로를 더 빨리 탈출하세요|Place up to eight walls. Escape your opponent's maze faster
상대 카드와 내 카드를 3번씩 교환해 합계를 30에 가깝게 만드세요|Swap cards three times each to bring your total close to 30
서로 비밀 단어를 정하고 대화 중 상대가 말하게 유도하세요. 각 6번 발언|Set secret words and bait the other player into saying yours. Six messages each
제시어를 그려 상대가 맞히면 둘 다 점수를 얻어요. 번갈아 도전하세요|Draw a prompt: if your opponent guesses it, both gain points. Take turns
박동이 빨라지면 상대가 가까워요. 추격자는 12턴 안에 한 칸 이내로 접근하세요. 역할을 바꿔 재도전해요|A faster heartbeat means the opponent is closer. The pursuer must get within one square in 12 turns. Swap roles and replay
각자 한 칸을 바꿔요. 원본과 비교해 더 빨리 찾으세요|Change one square each. Find the difference from the original faster
상대가 하나를 치워요. 잠깐 본 물건 중 사라진 물건을 맞히세요|Your opponent removes an item. Identify the missing one after a brief look
계산에 필요한 시간을 입찰하세요. 짧게 부른 쪽이 성공하면 득점, 실패하면 상대 득점|Bid how much time you need to calculate. The lower bidder scores if correct; otherwise the opponent scores
주변 한 칸만 보이는 미로에서 상대 위치를 먼저 찾아 이동하세요|With only nearby squares visible, find and reach your opponent first
짜장면 짬뽕|Black bean noodles · Spicy seafood noodles
산 바다|Mountains · Sea
여름 겨울|Summer · Winter
과거 미래|Past · Future
사랑 돈|Love · Money
아침 저녁|Morning · Evening
문자 통화|Text · Call
고양이 강아지|Cat · Dog
계획 즉흥|Plan · Spontaneous
치킨 피자|Chicken · Pizza
단맛 짠맛|Sweet · Salty
여행 집콕|Travel · Stay home
커피 차|Coffee · Tea
평생무료택시 평생무료배달|Free taxis for life · Free deliveries for life
투명인간 순간이동|Invisibility · Teleportation
영화 드라마|Movies · TV shows
눈 비|Snow · Rain
민초 반민초|Mint chocolate · No mint chocolate
번지점프 스카이다이빙|Bungee jumping · Skydiving
초능력 100억원|Superpower · ₩10 billion
짜장면|Black bean noodles
짬뽕|Spicy noodles
산|Mountains
바다|Sea
여름|Summer
겨울|Winter
과거|Past
미래|Future
사랑|Love
돈|Money
아침|Morning
저녁|Evening
문자|Text
통화|Call
고양이|Cat
강아지|Dog
계획|Plan
즉흥|Spontaneous
치킨|Chicken
피자|Pizza
단맛|Sweet
짠맛|Salty
여행|Travel
집콕|Stay home
커피|Coffee
차|Tea
평생무료택시|Free taxis for life
평생무료배달|Free delivery for life
투명인간|Invisibility
순간이동|Teleportation
영화|Movies
드라마|TV shows
눈|Snow
비|Rain
민초|Mint chocolate
반민초|No mint chocolate
번지점프|Bungee jumping
스카이다이빙|Skydiving
초능력|Superpower
100억원|₩10 billion
시간|Time
탭|Tap
초 맞추기|second target
시작을 누른 순간부터 시간을 세세요|Count the time from the moment you press Start
시작|Start
초가 되면|when the target time is reached
멈춰|Stop
원 중심 찍기|Mark the circle center
선의 중점 찍기|Mark the midpoint
지점 찍기|Mark the point
왼쪽 선부터 시계 방향으로 재세요|Measure clockwise from the left line
오차가 적을수록 고득점|Smaller error earns more points
지우기|Erase
아직 비교할 응답이 없어요|No responses to compare yet
오늘은 내 취향 20개로 첫 기준을 만들어 주세요|Be the first to answer all 20 preferences today
취향 DNA 시작|Start Taste DNA
지금까지 같은 답|Matching answers so far
다른 참가자가 더 많이 고른 쪽은|Which did more players choose?
동점|Tie
정답|Correct
아쉽네요|Not quite
같은 선택|Same choice
개 적중| correct
첫 참여자예요|You're the first participant
비교 대상|Compared with
명 중 완전 일치| exact matches
최다 일치|Best match
취향 DNA 참여자의 첫 응답을 기준으로 집계해요|Stats use each player's first Taste DNA response
도쿄 타워|Tokyo Tower
자유의 여신상|Statue of Liberty
이스터섬|Easter Island
메카|Mecca
아테네|Athens
런던 아이|London Eye
왼쪽 서경 180|Left 180° W
중앙 0|Center 0°
오른쪽 동경 180|Right 180° E
평균 오차|Average error
오차|Error
누르지 마세요|Do not press
누적 초기화|Total resets
시간 성공|hours completed
숨겨진 별의 주인공은 여러분입니다|You are the hidden star
다시 24시간|24 hours again
모두의 타이머를 초기화했어요|Everyone's timer has reset
번째 도전| attempt
모은 점수|Collected points
언제 멈출까|When to stop?
챙기기|Collect
점 챙기기| points · Collect
파산! 0점|Bust! 0 points
점 획득| points earned
서울|Seoul
경기|Gyeonggi
인천|Incheon
강원|Gangwon
충청|Chungcheong
영남|Yeongnam
호남|Honam
제주|Jeju
레드|Red
블루|Blue
오늘의 진영 선택|Choose today's team
어제|Yesterday
현재|Now
미참여|Not participating
미승리|No win
당첨 번호|Winning number
없음|None
오늘의 선택|Today's choice
오늘 참여 완료|Today's participation complete
한국 자정 마감|Closes at midnight Korea time
오늘 기분을 한 문장으로 표현한다면|Describe today's mood in one sentence
내 답변 남기기|Leave my answer
첫 답변을 남겼어요|You left the first answer
다른 참가자의 답변이 모이면 구별 게임을 할 수 있어요|Play once other participants have submitted answers
배터리 12%인데 갈 길은 아직 멀다|My battery is at 12%, and there's a long way to go
어제보다 커피 한 잔만큼 괜찮아|I'm one cup of coffee better than yesterday
하늘은 맑은데 머릿속은 안개야|The sky is clear but my mind is foggy
AI가 쓴 문장은|Which sentence was written by AI?
아쉬워요|Not quite
첫 월급|First paycheck
저축|Savings
가족 선물|Family gifts
토요일|Saturday
부업|Side job
등산|Hiking
친구 만나기|Meet friends
새 직장|New job
연봉|Salary
워라밸|Work-life balance
동료|Coworkers
휴가|Vacation
투자 공부|Learn about investing
세계 일주|Travel the world
동창회|School reunion
은퇴 후|After retirement
창업|Start a business
산책|Walk
봉사|Volunteer
초 안에 선택 · 미선택 시 무작위|seconds to choose · Random choice if time runs out
자산가|Wealth builder
자유로운 여행자|Free traveler
인맥왕|Social butterfly
자산 · 자유 · 관계|Wealth · Freedom · Relationships
몇 자리까지 기억하나요|How many digits can you remember?
숫자를 복원하세요|Recall the digits
실패|Failed
조각 케이크|Slice of cake
모자|Hat
라면|Instant noodles
인형|Doll
가상 판매가 (원)|Virtual price (KRW)
가상 판매가|Virtual price
포만감|Fullness
배불러요|Full
배고파요|Hungry
행복해요|Happy
먹이 주기|Feed
놀아주기|Play
마치기|Finish
다음에 또 만나요|See you next time
내 색상|My color
한 칸을 선택하세요|Choose a square
오늘의 지도|Today's map
내일 또 한 칸! 아무 칸을 눌러 종료|Another square tomorrow! Tap any square to finish
오늘 점령 완료|Today's capture complete
왼쪽 눈|Left eye
오른쪽 눈|Right eye
코|Nose
입|Mouth
위치를 찍어 주세요|Mark the position
명의 평균 얼굴|players' average face
얼굴을 눌러 마치기|Tap the face to finish
얼굴 완성|Face complete
공동 주행|Community drive
초마다 다수결로 이동해요|seconds between majority votes
직진|Straight
다음 신호 대기 중…|Waiting for the next signal…
주행 완료|Drive complete
표 참여| votes
절반을 피하세요|Avoid half
생존|Survived
정확히 50% · 라운드 종료|Exactly 50% · Round over
조약돌|Pebble
새싹돌|Sprout stone
보석돌|Gemstone
용암돌|Lava stone
우주돌|Cosmic stone
다음 진화|Next evolution
쓰다듬기|Pet
돌멩이|Rock
슬라임|Slime
보너스! 한 번에 세 층|Bonus! Three floors at once
다음 이벤트까지|Until next event
올라가기|Go up
층 도착|floor reached
아래에 이어 그려주세요|Continue drawing below
그림을 이었어요|Drawing added
첫 문장을 남겨주세요|Leave the first sentence
최장 기록|Longest record
공개 문장 입력|Enter a public sentence
새로운 마지막 한마디|A new last word
독을 넣을 두 잔|Choose two glasses to poison
는 내가 넣은 독이에요|is your poisoned glass
바로 마시기|Drink now
감별 1회 사용|Use one inspection
감별할 잔|Glass to inspect
마실 잔을 고르세요|Choose a glass to drink
번 잔에 독이 있었어요|glass was poisoned
번 잔 · 안전|glass · Safe
남은|Remaining
코인|Coins
입찰액|Bid
제출할 수|Number to submit
한도 초과 · 잔액|Limit exceeded · Balance
제출|Submit
잔액|Balance
번째 문장|sentence
진실 둘과 거짓 하나를 작성하세요|Write two truths and one lie
내 거짓말은|My lie is
상대의 거짓말은|Opponent's lie is
협력|Cooperate
배신|Betray
폭탄을 넘겨요|Pass the bomb
넘기기|Pass
손에서 터졌어요|held the bomb when it exploded
내 칸을 숨기세요|Hide your square
상대가 고른 칸 3번 추측|Guess your opponent's square three times
숨긴 칸|Hidden square
거리|Distance
공격|Attack
방어|Defend
장전|Reload
남은 탄약|Ammo left
탄약|Ammo
내 3자리 비밀번호|My three-digit code
상대 암호 추측|Guess opponent's code
자리 일치| matching digits
암호|Code
함정 3개 설치|Place three traps
행을 선택하세요|Choose a row
앞이나 대각선으로 이동하세요|Move forward or diagonally
안전하게 지나간 칸 수|Squares safely crossed
나의 선택|My choice
상대가 선택할 답은|Opponent's likely answer
취향 일치율|Taste match rate
양쪽에서 동시에 눌러요|Press both sides simultaneously
터치 또는 키보드 A와 L을 사용하세요|Use touch or keyboard A and L
초 줄다리기|second tug of war
총 5번|Five attempts
내 박자 만들기|Create your rhythm
상대 박자 듣기|Listen to opponent's rhythm
효과음을 켜거나 화면을 보세요|Enable sound or watch the screen
박자 따라 하기|Repeat the rhythm
총 오차|Total error
민트색에 누르세요|Press when it turns mint
준비|Ready
기다리세요|Wait
지금|Now
줄을 당겨요|Pull the rope
균형 잡기|Balance
민트색 공을 따라가세요|Track the mint ball
몇 번째 공일까요|Which ball was it?
직전에 멈추세요|Stop just before the limit
정지|Stop
반대 방향|Opposite direction
부정 출발|False start
도망자|Runner
초 동안 고양이를 드래그해 추격을 피하세요|seconds to drag the cat and evade pursuit
추격자|Pursuer
상대가 움직인 경로를 따라가는 고양이를 직접 눌러 잡아요|Tap the cat following the opponent's path to catch it
잡은 횟수|Catches
이전|Previous
자리 입력| digits
한 자리 더하기|Add one digit
숫자|Number
추가|Add
누적|Total
자리 · 기억하세요|digits · Memorize
가리기|Hide
모두 기억했어요|I remember everything
칸을 선택하세요|Choose a square
점령한 칸|Captured squares
벽 설치|Place wall
탈출 경로를 막을 수 없어요|You cannot block every escape route
를 누르면 완성|to complete
미로 탈출|Escape maze
상하좌우 인접한 칸을 눌러 이동하세요|Tap an adjacent square to move
도착지까지 이동|Move to the destination
내 카드|My cards
가져올 상대 카드|Opponent's card to take
최종 합|Final sum
상대가 말하면 터지는 단어|Word that triggers the trap if spoken
하면 뭐가 생각나? 나는|What does that remind you of? I think of
주말|Weekend
게임|Game
공원|Park
하늘|Sky
간식|Snack
발언|Message
메시지|Message
지뢰 단어|Trap word
사과|Apple
자동차|Car
수박|Watermelon
축구공|Soccer ball
거북이|Turtle
안경|Glasses
선풍기|Fan
물고기|Fish
코끼리|Elephant
나무|Tree
집|House
우산|Umbrella
비행기|Airplane
별|Star
그려주세요|Draw it
무엇을 그렸을까요|What was drawn?
둘이서|Together
개 성공| successes
추격자 · 거리 신호|Pursuer · Distance signal
이동|Move
탐색 1회|One scan
도망자 · 거리 신호|Runner · Distance signal
가짜 발소리|Fake footsteps
소리를 낼 칸|Square to make noise
추격|Chase
도망|Escape
탐색|Scan
인접한 한 칸으로 이동하거나 제자리에 머무르세요|Move to one neighboring square or stay
거리 신호|Distance signal
서로 발견했어요|You found each other
추격 성공|Pursuit successful
탈출 성공|Escape successful
남은 턴에 따른 추격 점수|Pursuit score based on turns left
탐색 종료|Search complete
다른 과일로 바꿀 칸|Square to change to a different fruit
치울 물건|Item to remove
원본을 3초간 보여 드려요|The original is shown for three seconds
바뀐 위치를 찾으세요|Find the changed position
어떤 물건이 없어졌나요|Which item disappeared?
오답|Incorrect
시간 입찰|Time bid
두 자리 수 × 한 자리 수 + 두 자리 수|Two-digit × one-digit + two-digit
초 안에 입력|seconds to enter
문어의 심장은 세 개다|Octopuses have three hearts
달에는 대기가 지구만큼 많다|The Moon has as much atmosphere as Earth
금성의 하루는 1년보다 길다|A day on Venus is longer than its year
상어는 뼈 대신 연골이 있다|Sharks have cartilage instead of bones
펭귄은 북극에서만 산다|Penguins live only in the Arctic
고래는 허파로 호흡한다|Whales breathe with lungs
수성은 태양과 가장 가깝다|Mercury is closest to the Sun
화성의 위성은 하나다|Mars has one moon
목성은 가장 큰 행성이다|Jupiter is the largest planet
오늘|Today
이 모드에는 전용 상대가 필요합니다|This mode needs a dedicated opponent
그림 맞히기 · AI보다 빨리|Guess the drawing · Beat the AI
기록|Record
연습|Practice
신호가 바뀌면 딱 한 번 눌러요|Press exactly once when the signal changes
정확한 양만큼 먹이 주기|Feed the exact amount
목표에 맞춰 돌 키우기|Grow the rock to the target
목표 층에서 멈추기|Stop at the target floor
기다리기|Wait
누르기|Press
겹치지 않는 가장 작은 칸이 승리해요|The smallest unique square wins
거짓 문장을 찾아요|Identify the false statement
홀수|Odd
짝수|Even
에 3을 더하면|plus 3 equals
의 두 배는|times two equals
거짓 문장|False statement
모의 투표 11표|Simulated vote · 11 ballots
소수|Minority
다수|Majority
의견을 예상해요|Predict the opinion
앞|Front
뒤|Back
좌|Left
우|Right
상|Up
하|Down
열|col
행|row
수|moves
번|#
회|times
층|floor
점|pts
승|wins
위|place
개|items
명|players
분|min
초|sec
원|KRW
표|votes
자|characters
`;
for(const line of more.trim().split('\n')){const p=line.indexOf('|');if(p>0)dict.set(line.slice(0,p),line.slice(p+1))}
const extra={
 '가 세 점을 고르는 중':'is choosing three points','이 세 점을 고르는 중':'is choosing three points','친구가':'Friend','상대가':'Opponent',
 '행에 놓았어요':'row placed','초 / 친구':'sec / Friend','초 / AI':'sec / AI','수 무승부':'moves · Draw','회　나':' round · You',
 '카카오로 초대':'Invite via Kakao','점 /':' pts /','앞면':'Front','뒷면':'Back','칸':'square','턴':'turn','판':'round','잔':'glass','제로':'Zero',
 '내가':'I','내':'My','내가 선택한':'My selection','선택한':'Selected','상대방':'Opponent','대전':'Match',
 '님':'','은':' is','다':'','에서':'from','가':'','이':'','을':'','를':'','의':'of','와':'and',
 '한판각에 연결하고 있어요…':'Connecting to One Game Angle…','로그인 확인':'Verifying sign-in',
 '비밀 단어':'Secret word','연속 클릭':'Rapid clicks','카드':'Card','랭킹':'Leaderboard','포인트':'Points'
};
for(const [ko,en] of Object.entries(extra))if(!dict.has(ko))dict.set(ko,en);
for(const [k,v] of Object.entries({'인기순':'Most viewed','별점순':'Top rated','정렬':'Sort','별점':'Rating','아직 별점 없음':'Not rated yet','복사할 내용':'Copy this text'}))dict.set(k,v);
for(const [k,v] of Object.entries({
'나의 최고 기록':'My best record','기록 도전':'Set a record','최고 기록 랭킹':'Best record leaderboard','개인 참여 기록':'Personal activity','공동 참여 또는 취향 게임에는 승패 랭킹이 없어요.':'Community and personality games have no competitive ranking.','첫 기록의 주인공을 기다리고 있어요.':'Be the first to set a record.','기록 없음':'No record','회 참여':' plays','개 적중':' correct','이 기기에서':'On this device','나의 최고 기록':'My best record','온라인 기록을 저장하지 못했어요. 이 기기에는 저장됐어요.':'Could not save online. Your record is saved on this device.','종목':'Event','원 중심 찍기':'Find the circle center','선의 중점 찍기':'Find the line midpoint','각도 맞추기':'Estimate the angle','포물선 착지점 맞추기':'Estimate the landing point','오차가 적을수록 고득점!':'Less error means a higher score!','다음 종목':'Next event','내 답':'Your answer','정답':'Correct answer','공이 날아가다가 중간에 사라져요. 바닥의 착지점을 예상하세요.':'The ball disappears mid-flight. Predict where it lands.','발사':'Launch','공이 떨어질 위치를 예상하세요.':'Predict where the ball will land.','공이 떨어질 바닥 위치를 누르세요.':'Tap the expected landing position.','착지점 오차':'Landing error','종목별 점수':'Event scores','최종 결과':'Final result','내가 올라간 층':'Floors climbed','원의 중심, 선의 중점, 각도, 포물선 착지점, 삼각형 무게중심을 맞혀요. 다섯 종목 각각 100점, 총 500점에 도전하세요.':'Estimate the circle center, line midpoint, angle, projectile landing point and triangle centroid. Five events, 100 points each, 500 total.','싱글은 최고 기록, 대전은 AI전·친구전 중 더 높은 순위 한 개만 반영합니다.':'Solo games use best records; versus games use the better placement from AI or friend matches.','게임별 승리 및 최고 기록은 서버에 저장하며 랭킹에는 설정한 닉네임, 승수 또는 기록, 계급이 공개돼요.':'Game wins and best records are stored on the server; your nickname, wins or records, and rank are public.'
}))dict.set(k,v);
// Longest phrases first. Boundary checks avoid replacing fragments inside Korean words.
const rx=new RegExp('(?<![가-힣])(?:'+[...dict.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![가-힣])','gu');
const numberUnits=new Set(['초','분','점','승','위','개','명','회','층','번','열','행','수','원','표','자','턴','판','칸','잔']);
function tr(value,language=lang){
 const s=String(value??'');if(language!=='en'||!/[가-힣]/.test(s))return s;
 if(dict.has(s))return dict.get(s);
 return s.replace(rx,(word,offset)=>{
   const en=dict.get(word);return numberUnits.has(word)&&/\d/.test(s[offset-1]||'')?' '+en:en;
 }).replace(/(\d+)\s+place\b/g,(_,x)=>x+(x%100>=11&&x%100<=13?'th':({1:'st',2:'nd',3:'rd'}[x%10]||'th')))
}
const originalText=new WeakMap(),originalAttr=new WeakMap();
const ignore='script,style,textarea,[contenteditable="true"],[data-no-localize],.champName,.champAvatar,.overallrow>div:not(.points)>strong';
function translateNode(node){
 if(!node.parentElement||node.parentElement.closest(ignore))return;
 const prior=originalText.get(node);
 const source=prior&&node.nodeValue===prior.rendered?prior.source:node.nodeValue;
 const rendered=tr(source);
 if(node.nodeValue!==rendered)node.nodeValue=rendered;
 if(source!==rendered)originalText.set(node,{source,rendered});else originalText.delete(node)
}
function translateAttrs(el){
 if(el.closest(ignore))return;
 const attrs=['aria-label','title','placeholder','alt'];
 let saved=originalAttr.get(el)||{};
 for(const a of attrs){
  if(!el.hasAttribute(a))continue;
  const old=el.getAttribute(a),prev=saved[a],source=prev&&old===prev.rendered?prev.source:old,rendered=tr(source);
  if(old!==rendered)el.setAttribute(a,rendered);
  if(source!==rendered)saved[a]={source,rendered};else delete saved[a]
 }
 originalAttr.set(el,saved)
}
function translateTree(root){
 if(root.nodeType===3){translateNode(root);return}
 if(root.nodeType!==1||root.closest(ignore))return;
 translateAttrs(root);
 const iter=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 let node;while(node=iter.nextNode()){if(node.nodeType===3)translateNode(node);else translateAttrs(node)}
}
let pending=new Set(),scheduled=false;
function enqueue(n){
 pending.add(n);if(scheduled)return;scheduled=true;
 queueMicrotask(()=>{scheduled=false;const list=[...pending];pending.clear();for(const node of list){if(node.isConnected)translateTree(node)}})
}
const localeObserver=new MutationObserver(records=>{
 for(const record of records){
  if(record.type==='characterData')enqueue(record.target);
  else if(record.type==='attributes')enqueue(record.target);
  else for(const n of record.addedNodes)enqueue(n)
 }
});
function setLanguage(value){
 if(!['ko','en'].includes(value))return;
 lang=value;localStorage.setItem(localeKey,lang);document.documentElement.lang=lang;
 document.title=lang==='en'?'One Game Angle | Online Board Games':'한판각 | 온라인 보드게임';
 for(const el of document.querySelectorAll('.languageSelect'))el.value=lang;
 translateTree(document.body);
 // Update the current catalog without restarting a running game.
 if(document.querySelector('#catalog')&&typeof catalog==='function')catalog()
}
function languageControl(){
 return '<div class="languageControl" data-no-localize><select class="languageSelect" aria-label="Language / 언어" onchange="setLanguage(this.value)"><option value="ko" '+(lang==='ko'?'selected':'')+'>한국어</option><option value="en" '+(lang==='en'?'selected':'')+'>English</option></select></div>'
}
function startLocalization(){
 document.documentElement.lang=lang;
 if(lang==='en')document.title='One Game Angle | Online Board Games';
 translateTree(document.body);
 localeObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
}
