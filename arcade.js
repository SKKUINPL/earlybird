const icons = {
  Gamepad2:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gamepad2 lucide-gamepad-2" aria-hidden="true"><line x1="6" x2="10" y1="11" y2="11"></line><line x1="8" x2="8" y1="9" y2="13"></line><line x1="15" x2="15.01" y1="12" y2="12"></line><line x1="18" x2="18.01" y1="10" y2="10"></line><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path></svg>',
  House:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>',
  Heart:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg>',
  History:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw-clock" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>',
  Search:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>',
  Volume2:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume2 lucide-volume-2" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><path d="M16 9a5 5 0 0 1 0 6"></path><path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path></svg>',
  VolumeX:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-x" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><line x1="22" x2="16" y1="9" y2="15"></line><line x1="16" x2="22" y1="9" y2="15"></line></svg>',
  User: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
  Users:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>',
  Swords:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-swords" aria-hidden="true"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline><line x1="13" x2="19" y1="19" y2="13"></line><line x1="16" x2="20" y1="16" y2="20"></line><line x1="19" x2="21" y1="21" y2="19"></line><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline><line x1="5" x2="9" y1="14" y2="18"></line><line x1="7" x2="4" y1="17" y2="20"></line><line x1="3" x2="5" y1="19" y2="21"></line></svg>',
  Brain:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain" aria-hidden="true"><path d="M12 18V5"></path><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"></path><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"></path><path d="M18 18a4 4 0 0 0 2-7.464"></path><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"></path><path d="M6 18a4 4 0 0 1-2-7.464"></path><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"></path></svg>',
  Zap: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap" aria-hidden="true"><path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"></path></svg>',
  Dices:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dices" aria-hidden="true"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"></rect><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"></path><path d="M6 18h.01"></path><path d="M10 14h.01"></path><path d="M15 6h.01"></path><path d="M18 9h.01"></path></svg>',
  LayoutGrid:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>',
  Play: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path></svg>',
  X: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',
  ChevronRight:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
  ChevronLeft:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
  ChevronDown:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>',
  Timer:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-timer" aria-hidden="true"><line x1="10" x2="14" y1="2" y2="2"></line><line x1="12" x2="15" y1="14" y2="11"></line><circle cx="12" cy="14" r="8"></circle></svg>',
  Share2:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-share2 lucide-share-2" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line></svg>',
  RotateCcw:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>',
  Copy: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>',
  Star: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>',
  Trophy:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy" aria-hidden="true"><path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"></path><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"></path><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"></path></svg>',
  Target:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-target" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
  Shuffle:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shuffle" aria-hidden="true"><path d="m18 14 4 4-4 4"></path><path d="m18 2 4 4-4 4"></path><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"></path><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"></path><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"></path></svg>',
  Flame:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-flame" aria-hidden="true"><path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"></path></svg>',
  Ghost:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ghost" aria-hidden="true"><path d="M9 10h.01"></path><path d="M15 10h.01"></path><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"></path></svg>',
  Puzzle:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-puzzle" aria-hidden="true"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"></path></svg>',
  Clock3:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock3 lucide-clock-3" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6h4"></path></svg>',
  Check:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
  Grid2X2:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grid2x2 lucide-grid-2x2" aria-hidden="true"><path d="M12 3v18"></path><path d="M3 12h18"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect></svg>',
  Globe:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
  ArrowLeft:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>',
};
const $ = (s) => document.querySelector(s),
  app = $("#app"),
  I = (k) => icons[k],
  A = (n) => Array.from({ length: n }, (_, i) => i),
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  uid = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join(""),
  get = (k, d) => JSON.parse(localStorage.getItem(k) || "null") ?? d,
  save = (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  user = get("id", uid()),
  day = () => Math.floor((Date.now() + 32400000) / 86400000);
save("id", user);
const cats = ["전체", "싱글", "심리 1대1", "피지컬 1대1", "두뇌 1대1"],
  ci = ["LayoutGrid", "Gamepad2", "Swords", "Zap", "Brain"];
const names =
  "대한민국 평균인 찾기|인간 GPS|취향 DNA|절대 누르지 마세요|눈대중 올림픽|인간의 욕심|지역 대항전|오늘의 소수파|가짜 인간 찾기|10초의 인생|기억력 경매|전국민 줄다리기|가격 감각 테스트|인간 시계|세상에서 가장 외로운 선택|모두의 생명체|인터넷 땅따먹기|인류 평균 얼굴|전 국민 운전대|50%를 피하라|돌멩이 키우기|100만 층 엘리베이터|끝없는 그림|인류의 마지막 한마디|대한민국 눈치게임|독이 든 와인|100원 전쟁||배신의 버튼|폭탄 돌리기|상대의 생각 읽기|마지막 한 발|욕심의 탑|금고 도둑|함정 설계자|너는 나를 얼마나 잘 알아?|배신의 계단|서부의 결투|클릭 줄다리기|인간 스톱워치|눈대중 대결|커서 술래잡기|흔들리는 다리|동체시력 대결|리듬 복사|선 넘지 마세요|반대로 하세요|기억력 폭탄|땅따먹기|미로 설계 대결|숫자 훔치기|단어 지뢰|그림 이어 그리기|보이지 않는 추격자|가짜 그림 찾기|기억력 도둑|시간 경매|제한된 시야".split(
    "|",
  );
const art = [
  30, 33, 24, 6, 12, 21, 34, 26, 22, 15, 19, 48, 32, 0, 17, 7, 11, 36, 54, 39,
  18, 29, 23, 46, 28, 1, 3, 35, 25, 8, 5, 41, 44, 16, 20, 10, 58, 13, 2, 47, 52,
  49, 37, 59, 31, 40, 14, 38, 57, 9, 42, 43, 53, 4, 50, 56, 27, 55,
];
names.push(...Arena.titles);
Quartet.list.forEach(([name],k)=>names[88+k]=name);
cats.push("더 지니어스 · 데블스 플랜");ci.push("Brain");
// Broadcast of first appearance (Korean series/season), including other survival shows.
const gameSource = Object.freeze({
  58: "데블스 플랜3", // 포인트오목
  59: "데블스 플랜2", // 벽바둑 (first version)
  60: "데블스 플랜3", // 컬러링크
  61: "더 지니어스3", // 십이장기
  62: "데블스 플랜3", // 힛스테이
  63: "더 지니어스2", // 흑과백
  64: "논리 퍼즐", // 한붓길: no verified broadcast appearance
  77: "데블스 플랜3", // 그라데이션
  78: "데블스 플랜3", // 무거운 13
  79: "피의 게임X", // 초이스 홀덤
  80: "소사이어티 게임2", // 러시아장기
  81: "더 지니어스1", // 인디언 포커
  82: "데블스 플랜1", // 블라인드 오목
  83: "피의 게임X", // 3층 오목
  84: "더 지니어스3", // 양면포커
  85: "더 지니어스3", // 모노레일
  86: "더 타임 호텔", // 금은동
  87: "데블스 플랜2", // 스나이퍼 홀덤
});

const catalogTabs=[{id:0,label:cats[0]},{id:1,label:cats[1]},{id:2,label:"1대1"},{id:5,label:cats[5]}];
const retiredGames=new Set([0,2,3,5,6,7,8,9,11,12,14,15,16,17,18,19,20,21,22,23,24,27,28,30,32,33,34,35,36,39,40,50,52,54,55,56,57]);
const isSolo=i=>i<25||Quartet.has(i)||[37,42,45,46].includes(i);
const cat = (i) => (isSolo(i)?1:i>=58 ? 5 : i < 37 ? 2 : i < 47 ? 3 : 4),
  order = [88,89,90,91,58,59,60,61,62,63,64,...A(11).map(i=>77+i),
    13,
    25,
    38,
    26,
    53,
    20,
    37,
    2,
    3,
    49,
    ...A(58).filter((i) => ![13, 25, 38, 26, 53, 20, 37, 2, 3, 49].includes(i)),
  ].filter(i=>!retiredGames.has(i));
let nav = 0,
  filter = 0,
  sort = get("catalogSort", 0),
  q = "",
  slide = 0,
  favs = get("fav", []).filter(i=>order.includes(i)),
  recent = get("recent", []).filter(i=>order.includes(i)),
  sound = get("sound", true),
  audio,
  gen = 0,
  g,
  room,
  me,
  seed,
  nicks,
  step,
  info;
function tone(f = 540, t = 0.06) {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    let o = audio.createOscillator(),
      a = audio.createGain();
    a.gain.value = 0.04;
    o.frequency.value = f;
    o.connect(a);
    a.connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + t);
  } catch {}
}
document.addEventListener("click", (e) => {
  const b=e.target.closest('button');
  if(b&&!b.matches('[data-p],[data-act],.mute,.rhythmHit'))impact('tap');
});
const logo =
  '<svg width="39" height="32" viewBox="0 0 13 10" fill="currentColor"><path fill-rule="evenodd" d="M2 1h2V0h1v1h3V0h1v1h2v1h1v2h1v5h-1v1h-2V9H9V8H4v1H3v1H1V9H0V4h1V2h1z M3 3v1H2v1h1v1h1V5h1V4H4V3z M8 5v1h1V5z M10 3v1h1V3z"/></svg>';
function header() {
  return (
    '<header><div class="wrap bar"><button class="logo" onclick="home(0)">' +
    logo +
    "한판각</button><nav>" +
    ["게임 홈", "즐겨찾기", "최근 플레이"]
      .map(
        (v, i) =>
          '<button class="' +
          (i == nav ? "on" : "") +
          '" onclick="home(' +
          i +
          ')">' +
          I(["House", "Heart", "History"][i]) +
          v +
          "</button>",
      )
      .join("") +
    "</nav><label>" +
    I("Search") +
    '<input placeholder="게임 검색" aria-label="게임 검색" value="' +
    esc(q) +
    '" oninput="search(this.value)"></label><button class="mute" aria-label="소리 전환" onclick="sound=!sound;save(\'sound\',sound);this.innerHTML=I(sound?\'Volume2\':\'VolumeX\')">' +
    I(sound ? "Volume2" : "VolumeX") +
    '</button>'+languageControl()+'<button class="profile" onclick="account()" aria-label="계정 · 로그인 또는 회원가입">'+profileLabel()+'</button></div></header>' 
  );
}
function home(n = nav, restore = null) {
  if (!arguments.length && history.state?.hpGame && $(".stage")) {history.back();return}
  gen++;
  if (location.hash) history.replaceState(null, "", location.pathname);
  nav = n;
  filter = restore?.filter || 0;
  q = restore?.q || "";
  sort = get("catalogSort", 0);
  app.innerHTML =
    header() +
    '<div class="wrap homeLayout"><div class="homeMain"><div id="hero"></div><section id="catalog"></section></div><aside id="rankSide" aria-label="종합 랭킹"></aside></div>';
  if(q)$("label input").value=q;
  hero();
  catalog();
  rankingPanel();
  refreshChampions();
  scrollTo(0, restore?.y || 0);
}
function search(v) {
  if (!$("#catalog")) {
    home(0);
    $("label input").value = v;
    $("label input").focus();
  }
  q = v;
  hero();
  catalog();
}
const heroPicks=[
  {id:58,label:"데블스 플랜3 출연 게임",description:"세 자리, 열 점. AI의 수를 읽고 다섯 돌을 이으세요."},
  {id:89,label:"기록깨기 게임",description:"정확한 타이밍으로 층을 쌓고 최고 기록에 도전하세요."},
  {id:4,label:"기록깨기 게임",description:"눈대중으로 정답을 맞히고 나의 최고 점수를 깨 보세요."}
];
let heroTimer=null;
function chooseHero(index,direction){
  const host=$("#hero");
  if(!host||host.querySelector(".heroEntering")||index===slide)return;
  const previous=slide;
  slide=(index+heroPicks.length)%heroPicks.length;
  hero(direction??(slide>previous?1:-1));
}
// A horizontal touch gesture changes the recommendation; vertical scrolling and pinch zoom stay native.
function bindHeroSwipe(deck){
  deck.style.touchAction="pan-y pinch-zoom";
  let gesture=null,suppressClickUntil=0;
  function endGesture(){
    const current=gesture;
    gesture=null;
    deck.heroSwipeActive=false;
    return current;
  }
  deck.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||(e.pointerType!=="touch"&&e.pointerType!=="pen"))return;
    suppressClickUntil=0;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null};
    deck.heroSwipeActive=true;
  });
  function updateGesture(e){
    if(!gesture||gesture.id!==e.pointerId)return null;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(!gesture.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=12){
      if(Math.abs(dx)>Math.abs(dy)*1.25){
        gesture.axis="x";
        // Capture only after recognizing a swipe so ordinary button taps work.
        try{deck.setPointerCapture(e.pointerId)}catch{}
      }else if(Math.abs(dy)>Math.abs(dx))gesture.axis="y";
    }
    return {dx,dy};
  }
  deck.addEventListener("pointermove",updateGesture);
  deck.addEventListener("pointerup",e=>{
    const delta=updateGesture(e);
    if(!delta)return;
    const current=endGesture();
    if(current.axis!=="x")return;
    suppressClickUntil=Date.now()+700;
    const {dx,dy}=delta;
    if(Math.abs(dx)<42||Math.abs(dx)<=Math.abs(dy)*1.25)return;
    const direction=dx<0?1:-1;
    chooseHero(slide+direction,direction);
  });
  function cancelGesture(e){
    if(gesture?.id===e.pointerId)endGesture();
  }
  deck.addEventListener("pointercancel",cancelGesture);
  deck.addEventListener("lostpointercapture",e=>{if(e.target===deck)cancelGesture(e)});
  deck.addEventListener("click",e=>{
    if(e.detail!==0&&Date.now()<suppressClickUntil){
      e.preventDefault();
      e.stopImmediatePropagation();
      suppressClickUntil=0;
    }
  },true);
}
function hero(direction=1) {
  clearTimeout(heroTimer);
  heroTimer=null;
  const host=$("#hero");
  if(!host)return;
  if(nav||q){host.replaceChildren();return}
  const pick=heroPicks[slide],i=pick.id;
  const image=i===58?Arena.art[0]:poster(i);
  let deck=host.querySelector(".heroDeck");
  if(!deck){
    deck=document.createElement("div");
    deck.className="heroDeck";
    bindHeroSwipe(deck);
    const dots=document.createElement("div");
    dots.className="dots heroPager";
    dots.innerHTML=A(heroPicks.length).map(j=>'<button aria-label="추천 '+(j+1)+'" onclick="chooseHero('+j+')"></button>').join("");
    deck.append(dots);
    host.replaceChildren(deck);
  }
  const dots=deck.querySelector(".heroPager");
  const previous=deck.querySelector(".heroCurrent");
  deck.querySelectorAll(".heroLeaving").forEach(node=>node.remove());
  deck.classList.toggle("heroReverse",direction<0);
  const template=document.createElement("template");
  template.innerHTML=
      '<div class="hero hero'+slide+' heroCurrent" data-slide="'+slide+'"><img class="leadart" alt="" src="'+image+'"><div class="tag">'+
      I("Flame")+" 오늘의 추천</div><div class=\"heroEyebrow\">"+pick.label+"</div><h1>"+
      names[i]+"</h1><p>"+pick.description+
      '</p><button class="start" onclick="openGame('+i+')">'+I("Play")+
      ' 바로 플레이</button><section class="heroTop3" aria-label="추천 게임 TOP 3" data-game="'+i+'"></section></div>';
  const incoming=template.content.firstElementChild;
  paintFeaturedRanks(incoming);refreshFeaturedRanks();
  const animate=previous&&Number(previous.dataset.slide)!==slide&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(animate){
    previous.classList.remove("heroCurrent","heroEntering");
    previous.classList.add("heroLeaving");
    previous.inert=true;
    previous.setAttribute("aria-hidden","true");
    incoming.classList.add("heroEntering");
    function finish(){
      previous.remove();
      incoming.classList.remove("heroEntering");
    }
    incoming.addEventListener("animationend",finish,{once:true});
    setTimeout(finish,560);
  }else if(previous)previous.remove();
  deck.insertBefore(incoming,dots);
  // This pager is a permanent overlay, never part of the moving slides.
  [...dots.children].forEach((button,j)=>{
    button.classList.toggle("selected",j===slide);
    if(j===slide)button.setAttribute("aria-current","true");
    else button.removeAttribute("aria-current");
  });
  function next(){
    if(!host.isConnected||nav||q)return;
    if(deck.heroSwipeActive||document.hidden||document.querySelector("dialog[open]")||deck.querySelector(".heroCurrent")?.contains(document.activeElement)){
      heroTimer=setTimeout(next,5000);return;
    }
    slide=(slide+1)%heroPicks.length;
    hero(1);
  }
  heroTimer=setTimeout(next,5000);
}
function fav(i) {
  favs = favs.includes(i) ? favs.filter((v) => v != i) : [i, ...favs];
  save("fav", favs);
  catalog();
}
function catalog() {
  let ids = [order, favs, recent][nav].filter(
    (i) =>
      order.includes(i) && (!filter || (filter===2 ? cat(i)>=2 && cat(i)<=4 : cat(i)===filter)) &&
      (names[i]+" "+tr(names[i],"en"))
        .replaceAll(" ", "")
        .toLowerCase()
        .includes(q.replaceAll(" ", "").toLowerCase()),
  );
  const alphabetical=(a,b)=>tr(names[a]).localeCompare(tr(names[b]),lang==='en'?'en':'ko');
  const avg=i=>Number(statsMap[i]?.rating||0);
  if(sort===2)ids.sort(alphabetical);
  else if(sort===1)ids.sort((a,b)=>avg(b)-avg(a)||Number(statsMap[b]?.votes||0)-Number(statsMap[a]?.votes||0)||alphabetical(a,b));
  else ids.sort((a,b)=>Number(viewMap[b]||0)-Number(viewMap[a]||0)||order.indexOf(a)-order.indexOf(b));
  $("#catalog").innerHTML =
    '<div class="filters">' +
    catalogTabs
      .map(
        ({label:v,id:i}) =>
          '<button onclick="filter=' +
          i +
          ';catalog()" class="' +
          (filter == i ? "active" : "") +
          '">' +
          I(ci[i]) +
          v +
          "</button>",
      )
      .join("") +
    '<button class="joinByCode" onclick="enterCode()">초대 코드 입력</button></div><div class="heading"><h2>' +
    (q
      ? "검색 결과"
      : nav
        ? ["", "즐겨찾기", "최근 플레이"][nav]
        : filter
          ? catalogTabs.find(tab=>tab.id===filter)?.label || "전체 게임"
          : "전체 게임") +
    " <b>" +
    ids.length +
    '</b></h2><select class="catalogSort" aria-label="정렬" onchange="sort=Number(this.value);save(\'catalogSort\',sort);catalog()">'+["인기순","별점순","가나다순"].map((label,i)=>'<option value="'+i+'" '+(sort===i?'selected':'')+'>'+label+'</option>').join("")+'</select></div><div class="cards">' +
    ids
      .map(
        (i) =>
          '<article><button class="card" onclick="openGame(' +
          i +
          ')">' + '<img src="' + poster(i) + '" alt="">'+cardRating(i)+'<strong>' +
          names[i] +
          '</strong><small class="c' +
          cat(i) +
          '">' +
          I(ci[cat(i)]) +
          (gameSource[i] ?? cats[cat(i)]) +
          '</small>'+championLine(i)+'</button><button aria-label="즐겨찾기" class="heart ' +
          (favs.includes(i) ? "liked" : "") +
          '" onclick="fav(' +
          i +
          ')">' +
          I("Heart") +
          "</button></article>",
      )
      .join("") +
    "</div>" +
    (!ids.length ? '<p class="empty">표시할 게임이 없어요.</p>' : "");
}

const rules =
  "참여자들이 더 많이 고른 답을 예측하세요. 동점은 보류!|그림 속 랜드마크가 있는 곳을 세계 좌표판에서 찍으세요.|20문항에 답하고 같은 취향을 가진 참가자를 찾아요.|누군가 누르면 24시간이 다시 시작돼요. 모두가 참을 수 있을까요?|원의 중심, 선의 중점, 각도, 포물선 착지점, 삼각형 무게중심을 맞혀요.|점수가 사라지기 전에 챙기세요. 3번 도전!|우리 지역을 선택하고 5초간 탭해서 오늘의 영토를 넓혀요.|오늘 투표에서 적은 쪽을 골라 보세요. 내일 결과 공개!|사람의 답과 AI가 쓴 예시를 구별해요.|매번 10초 안에 결정하세요. 어떤 인생이 기다릴까요?|3~15자리 숫자가 1.8초 동안 보여요. 5초 안에 입력하세요. 시간이 끝나면 자동으로 제출돼요.|진영을 골라 5초간 줄을 당겨요. 모두의 기록이 합산됩니다.|물건의 가상 판매가를 추측하세요. 오차가 작을수록 고득점!|시간 표시 없이 목표 시간에 멈추세요.|하루 한 번, 100칸 중 나만 선택할 칸을 찾아요. 내일 결과 공개!|먹이고 놀아주며 모두 함께 슬라임을 키워요.|하루 한 칸을 내 색으로 바꿀 수 있어요.|눈과 코, 입의 위치를 찍어 모두의 평균 얼굴을 만들어요.|5초마다 투표로 자동차의 방향을 정해요.|두 팀이 정확히 50%가 되면 라운드가 끝나요.|쓰다듬을수록 돌이 진화해요. 이 기기에 저장됩니다.|다 같이 100만 층까지! 10층마다 보너스가 열려요.|마지막 그림 옆에 내 그림을 이어 붙여요.|한 번에 한 문장만 남아요. 가장 오래 살아남을 문장을 쓰세요.|혼자 고른 숫자 중 가장 작은 수가 승리! 내일 결과 공개.|각자 두 잔에 독을 숨기세요. 상대가 독을 넣은 잔을 마시면 패배! 각자 한 번 감별 가능.|코인 100개로 5판 승부! 더 많이 낸 쪽이 1승, 쓴 코인은 사라져요.||협력하면 둘 다 3점, 혼자 배신하면 5점, 둘 다 배신하면 1점. 5판 승부!|폭탄을 넘길 때마다 대기 시간이 길어져요. 터질 때 들고 있으면 패배!|서로 숨긴 칸을 찾아요. 3번의 추측 중 가장 가까운 쪽이 승리!|탄약 1개, 방어 3회로 시작. 방어권이 떨어지면 공격이나 장전만 가능해요. 최대 12턴!|5판 중 높은 숫자가 더 많이 이기면 승리. 합계가 100을 넘으면 즉시 탈락!|서로 3자리 암호를 정하고 8턴 안에 푸세요. 같은 위치의 숫자 개수를 알려줘요.|각자 3개 함정을 심어요. 상대의 함정을 피해 위에서 아래로 한 줄에 한 칸씩 이동하세요.|10개 질문에 나의 답과 상대가 고를 답을 입력하세요.|협력하면 둘 다 +3층, 혼자 배신하면 +5층과 상대 −3층, 둘 다 배신하면 −2층. 100층 먼저 도착! 100턴 후에는 높은 쪽이 승리해요.|발사 신호에 반응하는 5회 도전! 반응이 빠를수록 높은 점수, 미리 누르면 해당 회차 0점.|12초간 더 많이 눌러 줄을 당기세요.|목표 시간에 가깝게 멈추세요.|더 정확하게 원의 중심을 찾아요.|제한 시간 안에 도망가는 고양이를 최대한 많이 잡으세요.|좌우 버튼으로 균형을 잡고 최대 60초 동안 버텨요. 오래 버틸수록 높은 점수!|처음 빛난 공이 어디로 갔을까요? 세 번 추적해요.|각자 만든 박자를 상대가 따라 해요. 간격 오차가 작으면 승리!|100%를 넘지 않게 최대한 늦게 멈추세요.|화살표의 반대 방향을 누르세요. 15문제의 정확도와 반응 속도로 점수를 얻어요.|제한 시간 안에 키패드로 이전 숫자를 기억하고 한 자리씩 추가하세요. 틀리면 패배!|모서리부터 인접한 칸으로 확장해요. 상대의 길을 막고 더 넓게 차지하세요.|공격자가 한 칸 이동하면 방어자가 장애물을 설치하거나 패스해요. 출구는 막을 수 없고 역할을 교대합니다.|상대 카드와 내 카드를 3번씩 교환해 합계를 30에 가깝게 만드세요.|원하는 비밀 단어를 정하고 상대가 말하도록 유도하세요. 공백·숫자·기호는 지뢰로 사용할 수 없어요. 지뢰가 터질 때까지 번갈아 대화하세요.|제시어를 그려 상대가 맞히면 둘 다 점수를 얻어요. 번갈아 도전하세요.|박동이 빨라지면 상대가 가까워요. 추격자는 12턴 안에 한 칸 이내로 접근하세요. 역할을 바꿔 재도전해요.|각자 한 칸을 바꿔요. 원본과 비교해 더 빨리 찾으세요.|상대가 하나를 치워요. 잠깐 본 물건 중 사라진 물건을 맞히세요.|계산에 필요한 시간을 입찰하세요. 짧게 부른 쪽이 성공하면 득점, 실패하면 상대 득점!|주변 한 칸만 보이는 미로에서 상대 위치를 먼저 찾아 이동하세요.".split(
    "|",
  );
Quartet.list.forEach((a,k)=>rules[88+k]=a[2]);
const panel = () => $(".panel"),
  btn = (s, c = "") => '<button class="' + c + '">' + s + "</button>",
  title = (s) => "<h2>" + s + "</h2>",
  txt = (s) => "<p>" + s + "</p>",
  show = (s = "") => {
    panel().innerHTML = DOMPurify.sanitize(s, {
      FORBID_TAGS: [
        "style",
        "iframe",
        "object",
        "embed",
        "math",
        "foreignObject",
      ],
    });
  },
  wait = (ms) => {
    let v = gen;
    return new Promise((r) =>
      setTimeout(() => {
        if (gen === v) r();
      }, ms),
    );
  },
  now = () => performance.now(),
  rnd = (n) => Math.floor(Math.random() * n),
  pick = (a) => a[rnd(a.length)],
  random = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  },
  shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i; i--) {
      let j = random(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
function choose(s, labels, cols = 0, ms = 0) {
  let v = gen;
  show(
    (ms?timeRail(ms):"")+s +
      '<div class="' +
      (cols ? "grid" : "choices") +
      '" style="grid-template-columns:repeat(' +
      cols +
      ',1fr)">' +
      labels
        .map((l, i) => btn(l, labels.length == 1 ? "primary" : ""))
        .join("") +
      "</div>",
  );
  return new Promise((r) => {
    let id;
    panel()
      .querySelectorAll("button")
      .forEach((b, i) => {
        b.onclick = () => {
          clearTimeout(id);
          if (gen === v) r(i);
        };
      });
    if (ms)
      id = setTimeout(() => {
        if (v === gen) r(-1);
      }, ms);
  });
}
const next = (s, l = "계속") => {if(panel().querySelector(".big,.tug,.field")||cat(g)===3)guard(1050);return choose(s,[l])},
  grid = (s, n, fn = (i) => i + 1) => choose(s, A(n * n).map(fn), n);
function input(s, hint = "", min = null, max = 100, ms = 0) {
  let v = gen;
  show(
    (ms?timeRail(ms):"")+s +
      '<form><input autocomplete="off" maxlength="70" required placeholder="' +
      esc(hint) +
      '" ' +
      (min == null ? "" : 'type="number" min="' + min + '" max="' + max + '"') +
      '><br><br><button class="primary">확인</button></form>',
  );
  let el = $("form input");
  el.focus();
  return new Promise((r) => {
    let t;
    $("form").onsubmit = (e) => {
      e.preventDefault();
      if (el.value.trim() && v === gen) {
        clearTimeout(t);
        r(min == null ? el.value.trim() : +el.value);
      }
    };
    if (ms)
      t = setTimeout(() => {
        if (v === gen) r(null);
      }, ms);
  });
}
function point(s, html = "", ratio = 1.5) {
  show(
    s +
      '<div class="field" style="aspect-ratio:' +
      ratio +
      '">' +
      html +
      "</div>",
  );
  let box = $(".field");
  return new Promise(
    (r) =>
      (box.onpointerdown = (e) => {
        let b = box.getBoundingClientRect();
        r([(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]);
      }),
  );
}
let duelClock=null;
function stopDuelClock(){
 if(!duelClock)return;
 clearInterval(duelClock.timer);
 duelClock.label.remove();
 duelClock=null
}
function updateDuelClock(c,data){
 if(!c||duelClock!==c||c.gen!==gen||c.room!==room)return false;
 if(!data){c.label.hidden=true;c.target=null;return false}
 const [target,winner,left]=data;
 c.target=target;c.deadline=performance.now()+left;c.winner=winner;
 if(left>0){c.paint();return false}
 stopDuelClock();
 gen++;
 panel().replaceWith(Object.assign(document.createElement("div"),{className:"panel"}));
 const won=winner===me;
 finish(winner===0?[1,0]:[0,1],lang==='en'?(won?'You win · Opponent timed out':'You lose · Time expired'):(won?'상대 시간 초과 · 승리':'내 시간 초과 · 패배'));
 return true
}
function startDuelClock(){
 stopDuelClock();
 if(!room||g===58||isSolo(g))return;
 const label=document.createElement('div');
 label.style.cssText='text-align:center;font-size:14px;font-weight:700;margin:6px auto;font-variant-numeric:tabular-nums';
 label.hidden=true;panel().before(label);
 const c=duelClock={label,room,gen,last:0,seq:0};
 c.paint=()=>{
  if(!c.target)return;
  const sec=Math.max(0,Math.ceil((c.deadline-performance.now())/1000)),mine=c.winner!==me;
  label.hidden=false;
  label.style.color=sec<=10?'#ffab88':'#63efd8';
  label.textContent=(lang==='en'?(mine?'Your time':'Opponent time'):(mine?'내 선택 시간':'상대 선택 시간'))+' · '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 };
 c.timer=setInterval(async()=>{
  if(duelClock!==c)return;
  if(c.gen!==gen||c.room!==room||!label.isConnected)return stopDuelClock();
  c.paint();
  if(c.busy||Date.now()-c.last<(c.target?1350:3500))return;
  const seq=c.seq;c.busy=true;c.last=Date.now();
  try{
   const data=g===26?await memberRequest('table',{action:'coins',room,round:0,seat:me,key:pointKey,value:[]}):await postGame(room,undefined,undefined,{});
   if(c.seq!==seq||Array.isArray(data)&&Array.isArray(data[0]))return;
   updateDuelClock(c,g===26?(data.timeout!=null?['bid',data.timeout,0]:data.clock):data)
  }catch{}finally{c.busy=false}
 },250)
}
function waitForMove(target){
 return api(room,undefined,undefined,{target,seat:me,key:pointKey})
}
async function api(channel, slot, payload, match) {
  let v = gen;
  for (;;) {
    try {
      const c=channel===room?duelClock:null;
      if(c){c.seq++;c.last=Date.now()}
      let rows=await postGame(channel,slot,payload,match);
      if(c&&v===gen&&Array.isArray(rows)){
        const clock=rows.at(-1)?.[0]===null?rows.pop()[1]:null;
        if(updateDuelClock(c,clock))return new Promise(()=>{})
      }
      if(v===gen){$(".retry")?.remove();return rows}
    } catch {}
    if (v !== gen) return new Promise(() => {});
    if(!$(".retry")){
      panel().insertAdjacentHTML('beforeend','<div class="retry">연결 재시도 중… <button>온라인 사이트에서 열기</button></div>');
      $(".retry button").onclick=()=>location.assign(service.replace("/api","/")+"#"+g+(me===1?"-"+room:""))
    }
    await wait(2000);
  }
}
function openGame(i, join = "") {
  if(!order.includes(i))return home(0);
  if (!history.state?.hpGame && !location.hash) {
    history.replaceState({hpList:true,nav,filter,q,y:scrollY}, "", location.href);
    history.pushState({hpGame:i}, "", "#"+i);
  }
  if(g!==i||!$(".stage"))recordView(i);
  gen++;
  g = i;
  room = "";
  me = -1;
  info = "";
  q = "";
  nicks = ["1P", "2P"];
  history.replaceState({hpGame:i}, "", "#" + i + (join ? "-" + join : ""));
  app.innerHTML =
    header() +
    '<div class="stage"><div class="row"><button onclick="home()">' +
    I("ArrowLeft") +
    " 목록</button><em>" +
    cats[cat(i)] +
    '</em><button onclick="openGame(g)">' +
    I("RotateCcw") +
    " 처음</button></div><h2>" +
    names[g] +
    '</h2><div class="panel"></div></div>';
  scrollTo(0, 0);
  $(".stage").dataset.kind=cat(i);$(".stage").dataset.game=i;
  $(".stage").style.setProperty("--hot",Arena.colors[(i+cat(i))%7]);
  if(i===58)$(".stage em").textContent="포인트오목";
  challenge="";
  if(!isSolo(i))installInvite(i,join);
  lobby(i,join)
}
async function copy(x, b) {
  try {
    await navigator.clipboard.writeText(x);
    b.textContent = "복사 완료";
  } catch {
    prompt("복사할 내용", x);
  }
}
let pointKey='',pointProof='';
async function registerPointSeat(){
 pointKey=uid();
 pointProof=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pointKey))),v=>v.toString(16).padStart(2,'0')).join('');
}
async function offerCode(target,matchId,game){
 if(!target)return;
 const en=lang==='en';
 target.disabled=true;
 try{
  const data=await memberRequest('table',{action:'create',room:matchId,game});
  if(!target.isConnected)return;
  target.innerHTML='<small>'+(en?'Invite code · 10 min':'초대 코드 · 10분 유효')+'</small><b data-no-localize>'+data.code+'</b><small>'+(en?'Tap to copy':'눌러서 복사')+'</small>';
  target.onclick=()=>copy(data.code,target.lastElementChild)
 }catch{
  target.textContent=en?'Retry invite code':'초대 코드 다시 받기';
  target.onclick=()=>offerCode(target,matchId,game)
 }finally{target.disabled=false}
}
function enterCode(){
 if(!ticket()||sessionStorage.getItem('hp-needs-nick'))return account();
 const d=document.createElement('dialog'),en=lang==='en';
 d.className='report codeDialog';
 d.setAttribute('data-no-localize','');
 d.innerHTML='<h2>'+(en?'Join with a code':'초대 코드로 입장')+'</h2><form><input aria-label="'+(en?'Invite code':'초대 코드')+'" placeholder="0123" maxlength="4" inputmode="numeric" autocomplete="off" required pattern="[0-9]{4}"><output role="status"></output><button class="hot">'+(en?'Join':'입장하기')+'</button></form><button>'+(en?'Cancel':'취소')+'</button>';
 document.body.append(d);d.onclose=()=>d.remove();d.lastElementChild.onclick=()=>d.close();d.showModal();
 const input=d.querySelector('input'),output=d.querySelector('output'),submit=d.querySelector('.hot');
 input.oninput=()=>input.value=input.value.replace(/[^0-9]/g,'');
 d.querySelector('form').onsubmit=async e=>{
  e.preventDefault();submit.disabled=true;
  try{
   const data=await memberRequest('table',{action:'join',code:input.value});
   if(!d.open)return;
   if(data.expired){d.close();account();return}
   if(data.limited){output.textContent=en?'Try again in a minute.':'1분 뒤 다시 시도해 주세요.';return}
   if(!order.includes(data.game)||!data.room){output.textContent=en?'Invalid, expired or full room.':'코드가 틀렸거나 만료 또는 입장 완료된 방이에요.';return}
   d.close();openGame(data.game,data.room);connect(data.room)
  }catch{output.textContent=en?'Please try again.':'연결을 확인하고 다시 시도해 주세요.'}
  finally{submit.disabled=false}
 }
}
async function connect(id, match = false,token) {
  if(isSolo(g))return;
  const generation=++gen;
  const name = profileName() || $("#nick")?.value.trim() || get("nick", "");
  leaveLobby();bot=false;
  if(g>=58){panel().replaceWith(Object.assign(document.createElement("div"),{className:"panel"}))}
  $(".invite button:first-child")?.remove();
  $(".invite output").textContent=match?"상대를 찾고 있어요.":id?"친구의 입장을 기다려요.":"친구에게 아래 링크를 보내세요.";
  if(match)$(".invite").hidden=true;

  save("nick", name);
  me = id ? 1 : 0;
  room = id || token || uid();
  show(txt("방을 준비하고 있어요…"));
  {await registerPointSeat();if(generation!==gen)return}
  if (match) {
    show(title("상대 찾는 중…") + txt("같은 게임에 참가한 상대를 기다려요."));
    while (true) {
      if ((await api(room)).some((a) => a[0] == "p1")) break;
      let r = await api("queue" + g, room, undefined, true);
      if (r.slot) {
        me = 1;
        room = r.slot;
        break;
      }
      await api(room, "p0", g===26?[name||"1P",pointProof,"coin1"]:[name || "1P", pointProof]);
      if ((await api(room)).some((a) => a[0] == "p1")) break;
      await wait(1400);
    }
  }
  let url = location.origin + location.pathname + "#" + g + "-" + room;
  if (!me && !match) {
    show(
      title("친구를 초대하세요") +
        '<button class="roomCode" disabled>초대 코드 준비 중…</button><canvas id="qr"></canvas><input readonly value="' +
        esc(url) +
        '">' +
        btn(I("Copy") + " 초대 링크 복사", "primary") +
        txt("상대가 들어오면 바로 시작해요."),
    );
    $(".panel button.primary").onclick = (e) => copy(url, e.currentTarget);
    if (window.QR) QR.toCanvas($("#qr"), url, { width: 175 });
    else $("#qr").remove();
  }
  const seat=pointProof;
  let rows = await api(room, "p" + me, [name || (me ? "2P" : "1P"), seat, g===58?"om3":g===26?"coin1":"v1"]);
  if(!me&&!match)offerCode($(".roomCode"),room,g);
  if (me && rows.find((r) => r[0] == "p1")?.[1]?.[1] !== seat) {
    show(title("이미 두 명이 입장한 방이에요."));
    return;
  }
  while (!["p0", "p1"].every((k) => rows.some((a) => a[0] == k))) {
    await wait(1100);
    rows = await api(room);
  }
  if((g===58||g===26)&&rows.some(([k,v])=>/^p[01]$/.test(k)&&v[2]!== (g===58?"om3":"coin1"))){
    show(txt("두 사람 모두 새로고침한 뒤 새 방에서 시작해 주세요."));return
  }
  nicks = [0, 1].map((i) => esc(rows.find((a) => a[0] == "p" + i)[1][0]));
  play();
}
async function play() {
  if(room)await api(room,"p"+me,(g===58||g===26)?[nicks[me],pointProof,g===58?"om3":"coin1"]:[nicks[me],pointProof]);
  clearResultAd();beginMatch();previousChoice=0;ammo=1;guesses=A(900).map(x=>String(x+100));
  recent=[g,...recent.filter(x=>x!==g)];save("recent",recent);
  if(g>=58&&!isSolo(g)){
    gen++;startDuelClock();$(".invite").hidden=true;
    panel().replaceWith(Object.assign(document.createElement("div"),{className:"panel"}));return (g>=77||g===63)?Survival.run(g):g===58?PointMatch(panel()):Arena.run(g-58,panel())
  }
  if(room)$(".invite").hidden=true;
  gen++;startDuelClock();
  recent = [g, ...recent.filter((i) => i != g)];
  save("recent", recent);
  if (!room && !ticket() && $("#nick")?.value.trim())
    nicks[0] = esc($("#nick").value.trim());
  seed = room ? parseInt(room.slice(0, 8), 16) : rnd(1e9);
  step = 0;
  info = "";
  show(txt("준비 중…"));
  if(isSolo(g)){bot=false;await solo()}
  else await duel();
}
const who = (i) => "<b>" + nicks[i] + "</b>",
  score = (a) => who(0) + "　" + a[0] + " : " + a[1] + "　" + who(1);
async function sync(values,keep=false) {
  let key = "s" + step++ + "_",
    rows = await api(room, key + me, values);
  if(!keep)show(title("상대방을 기다리는 중…") + txt("두 사람의 선택이 끝나면 공개돼요."));
  while (![0, 1].every((i) => rows.some((a) => a[0] == key + i))) {
    await wait(750);
    rows = await waitForMove(key+(1-me));
  }
  return [0, 1].map((i) => rows.find((a) => a[0] == key + i)[1]);
}
async function turn(i, fn, secret = true) {
  if(bot)return fn(i);
  if (room) {
    let val = me === i ? await fn(i) : null;
    return (await sync(val))[i];
  }
  if (secret)
    await next(
      title(who(i) + " 차례") +
        txt(info) +
        txt("화면을 넘긴 뒤 준비를 눌러 주세요."),
      "준비 완료",
    );
  return fn(i);
}
async function both(fn) {
  if(bot){
    const v=await fn(0);
    const cpu=g===53||g===57?await fn(1):opponent(v);
    return [v,cpu]
  }
  if (room) return sync(await fn(me));
  return [await turn(0, fn), await turn(1, fn)];
}
function end(message, sub = "", soloValue=null) {
  if(isSolo(g)){const saved=saveSoloRecord(g,soloValue);if(soloMetrics[g]&&soloValue!=null)sub+=(sub?"\n":"")+"나의 최고 기록 "+formatSolo(g,saved.best);}
  impact("lock");
  let records = get("results", {});
  records[g] = [message, sub]
    .join(" ")
    .replace(/<[^>]*>/g, " ")
    .slice(0, 240);
  save("results", records);
  show(
    I("Trophy") +
      title(message) +
      txt(sub) +
      '<div class="choices"><button class="primary" id="again">' +
      I("RotateCcw") +
      " " +
      (room ? "재대결" : "한 판 더") +
      '</button><button id="share">' +
      I("Share2") +
      ' 결과 공유</button><button id="saveimg">결과 이미지 저장</button><button id="exit">목록</button></div>',
  );
  complete(panel(),records[g]);
  $("#exit").onclick = () => home();
  $("#saveimg").onclick = () => resultImage(records[g]);
  $("#again").onclick = () => {
    if (!room) play();
    else {
      room =
        room.slice(0, 24) +
        ((parseInt(room.slice(-8), 16) + 1) >>> 0)
          .toString(16)
          .padStart(8, "0");
      play();
    }
  };
  $("#share").onclick = (e) =>
    copy(
      names[g] +
        " · " +
        records[g] +
        "\n" +
        location.origin +
        location.pathname +
        "#" +
        g,
      e.currentTarget,
    );
}
function finish(a, sub = "") {
  let w = a[0] == a[1] ? -1 : +(a[1] > a[0]);
  if(w===(room?me:0))recordVictory();
  if(practiceAI())return end(w<0?"무승부":who(w)+" 승리!",score(a)+"\n"+sub);
  let stats = get("stats" + g, [0, 0, 0]);
  if (!room || !get("seen" + room, false)) {
    stats[w + 1]++;
    save("stats" + g, stats);
    if (room) save("seen" + room, true);
  }
  end(
    w < 0 ? "무승부" : who(w) + " 승리!",
    score(a) +
      "\n" +
      sub +
      "\n이 기기 누적 · 1P " +
      stats[1] +
      "승 / 2P " +
      stats[2] +
      "승 / 무승부 " +
      stats[0],
  );
}

const qs =
  "짜장면 짬뽕|산 바다|여름 겨울|과거 미래|사랑 돈|아침 저녁|문자 통화|고양이 강아지|계획 즉흥|치킨 피자|단맛 짠맛|여행 집콕|커피 차|평생무료택시 평생무료배달|투명인간 순간이동|영화 드라마|눈 비|민초 반민초|번지점프 스카이다이빙|초능력 100억원"
    .split("|")
    .map((x) => x.split(" "));
const sum = (a) => a.reduce((s, x) => s + x, 0),
  count = (a, x) => a.filter((v) => v === x).length,
  dist = (a, b, n) =>
    Math.abs((a % n) - (b % n)) +
    Math.abs(Math.floor(a / n) - Math.floor(b / n)),
  num = (n) => A(n).map((i) => i + 1),
  pct = (x) => Math.round(100 * x) + "%",
  last = (a) => a[a.length - 1],
  elapsed = (t) =>
    Math.floor(t / 3600000) +
    "시간 " +
    (Math.floor(t / 60000) % 60) +
    "분 " +
    (Math.floor(t / 1000) % 60) +
    "초";
async function tap(label) {
  let n = 0;
  show(
    title(label) +
      '<b id="left"></b><progress max="80" value="0"></progress>' +
      btn("탭! 0", "big primary"),
  );
  let start = now();
  $(".big").onpointerdown = () => {
    $(".big").innerText = "탭! " + ++n;
    $("progress").value = n;
  };
  while (now() - start < 5000) {
    timeFill($("#left"),1-(now()-start)/5000);
    await wait(50);
  }
  return n;
}
async function stopwatch(t) {
  await next(
    '<div class="chrono">'+t+'s</div>' + title(t + "초 맞추기") + txt("시작을 누른 순간부터 시간을 세세요."),
    "시작",
  );
  let start = now();
  await choose('<div class="chrono">?</div>' + title(t + "초가 되면"), ["멈춰!"], 0, 30000);
  return Math.round(now() - start);
}
async function aim(type = 0) {
  let x = 0.32 + Math.random() * 0.36,
    y = 0.32 + Math.random() * 0.36,
    angle = 25 + rnd(125),
    shape =
      type == 2
        ? '<div style="position:absolute;bottom:50%;left:50%;width:40%;height:3px;background:#fff"></div>'
        : '<div style="position:absolute;left:' +
          pct(x - 0.28) +
          ";top:" +
          pct(y - (type ? 0 : 0.28)) +
          ";width:56%;height:" +
          (type ? "3px" : "56%") +
          ';border:2px solid #60efd3;border-radius:50%"></div>',
    [u, v] = await point(
      title(["원 중심 찍기", "선의 중점 찍기", angle + "° 지점 찍기"][type]) +
        txt(
          type == 2
            ? "오른쪽 선부터 반시계 방향으로 재세요."
            : "오차가 적을수록 고득점!",
        ),
      shape,
      1,
    );
  return Math.max(
    0,
    100 -
      Math.round(
        type == 2
          ? Math.abs(angle - (Math.atan2(0.5 - v, u - 0.5) * 180) / Math.PI)
          : Math.hypot(x - u, y - v) * 350,
      ),
  );
}
async function draw(s) {
  show(
    s +
      '<canvas width="360" height="220"></canvas><div class="choices">' +
      btn("지우기") +
      btn("완성", "primary") +
      "</div>",
  );
  let c = $("canvas"),
    ctx = c.getContext("2d"),
    p = [],
    down = false;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  function move(e, first) {
    if (p.length >= 680) return;
    let b = c.getBoundingClientRect(),
      x = Math.round(((e.clientX - b.left) * 360) / b.width),
      y = Math.round(((e.clientY - b.top) * 220) / b.height);
    p.push([x, y, +first]);
    if (first) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  c.onpointerdown = (e) => {
    c.setPointerCapture(e.pointerId);
    down = true;
    move(e, true);
  };
  c.onpointermove = (e) => {
    if (down) move(e, false);
  };
  c.onpointerup = c.onpointercancel = () => (down = false);
  $(".choices button").onclick = () => {
    ctx.clearRect(0, 0, 360, 220);
    p = [];
  };
  return new Promise(
    (r) =>
      ($(".primary").onclick = () => {
        if (p.length) r(p);
      }),
  );
}
const sketch = (p) =>
  '<svg viewBox="0 0 360 220" style="width:100%;max-width:360px;background:white"><path fill="none" stroke="black" stroke-width="4" stroke-linecap="round" d="' +
  p.map(([x, y, m]) => (m ? "M" : "L") + +x + " " + +y).join("") +
  '"/></svg>';
async function memoryAuction(){
 const round=gen,en=lang==='en';
 const count=await input(title("몇 자리까지 기억하나요?")+txt(en?"1.8s to memorize · 5s to enter":"암기 1.8초 · 입력 5초"),"3~15",3,15);
 if(gen!==round)return;
 const secret=A(count).map(()=>rnd(10)).join("");
 show('<section class="recallGame" data-no-localize>'+title(en?'Memorize the digits':'숫자를 기억하세요')+timeRail(1800)+'<canvas></canvas></section>');
 const canvas=panel().querySelector('.recallGame canvas');
 canvas.width=96*count;canvas.height=148;
 canvas.style.width=Math.min(1000,count*50)+'px';
 const ctx=canvas.getContext('2d');
 ctx.font='bold 112px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=0;i<count;i++){
  ctx.fillStyle=i%2?'#183744':'#112c38';ctx.fillRect(i*96+2,0,92,148);
  ctx.fillStyle='#edfffa';ctx.fillText(secret[i],i*96+48,79)
 }
 canvas.oncontextmenu=canvas.ondragstart=canvas.oncopy=e=>e.preventDefault();
 await wait(1800);
 if(round!==gen)return;
 canvas.width=0;
 show('<section class="recallGame" data-no-localize tabindex="-1">'+title(en?'Recall the digits':'숫자를 복원하세요')+
  '<div class="recallBar"><i></i></div><div class="recallTime"><span>0 / '+count+'</span><strong></strong></div><output></output><div class="recallKeys">'+
  ['1','2','3','4','5','6','7','8','9','Backspace','0','Enter'].map(key=>'<button type="button" data-key="'+key+'">'+(key==='Backspace'?'⌫':key==='Enter'?(en?'OK':'확인'):key)+'</button>').join('')+'</div></section>');
 const pad=panel().querySelector('.recallGame'),out=pad.querySelector('output'),clock=pad.querySelector('strong'),bar=pad.querySelector('i'),counter=pad.querySelector('span'),ok=pad.querySelector('[data-key="Enter"]');
 pad.focus();
 const deadline=now()+5000;
 let answer='',finished=false,interval;
 function paint(){
  out.textContent=answer+'·'.repeat(count-answer.length);
  counter.textContent=answer.length+' / '+count;
  ok.disabled=answer.length!==count;
 }
 function finish(){
  if(finished)return;
  finished=true;clearInterval(interval);document.removeEventListener('keydown',keyDown);
  if(gen!==round||!pad.isConnected)return;
  const correct=answer===secret;
  end(correct?count*100+"점":answer.length<count?(en?'Time up!':'시간 초과!'):"실패!",
    (en?'Answer ':'정답 ')+secret+'\n'+(en?'Your entry ':'내 답 ')+(answer||'—'),correct?count*100:0)
 }
 function press(key){
  if(finished||round!==gen||now()>=deadline)return finish();
  if(key==='Enter'){if(answer.length===count)finish();return}
  if(key==='Backspace')answer=answer.slice(0,-1);
  else if(/^\d$/.test(key)&&answer.length<count)answer+=key;
  paint()
 }
 function keyDown(e){
  if(e.ctrlKey||e.metaKey||e.altKey||!pad.contains(document.activeElement)||!/^([0-9]|Backspace|Enter)$/.test(e.key))return;
  e.preventDefault();if(!e.repeat)press(e.key)
 }
 pad.onclick=e=>{const button=e.target.closest('button[data-key]');if(button)press(button.dataset.key)};
 pad.onpaste=pad.ondrop=e=>e.preventDefault();
 document.addEventListener('keydown',keyDown);
 paint();
 interval=setInterval(()=>{
  const left=deadline-now();
  if(round!==gen||!pad.isConnected||left<=0)return finish();
  bar.style.width=left/50+'%';
  clock.hidden=true;
  if(left<1500)pad.classList.add('urgent')
 },40)
}

async function solo() {
  if(Quartet.has(g))return Quartet.run(g);
  if([37,42,46].includes(g)){const r=await Upgrades.solo(g);return end(r.score+"점",r.detail,r.score)}
  if(g===45){const v=await Upgrades.line();return end(v+"점","100%를 넘기지 않고 멈춘 기록",v)}
  let d = day(),
    ch = "game" + g + "_",
    all = async (k = "", val, slot = user) =>
      api(ch + k, val === undefined ? undefined : slot, val),
    values = (rows) => rows.map((a) => a[1]),
    a = [],
    n = 0;
  if (g == 0 || g == 2) {
    let pool = values((await api("game2_dna")).filter((r) => r[0] != user)),
      same = pool;
    if (!g && !pool.length) {
      await next(
        title("아직 비교할 응답이 없어요") +
          txt("오늘은 내 취향 20개로 첫 기준을 만들어 주세요."),
        "취향 DNA 시작",
      );
      openGame(2);
      return play();
    }
    for (let j = 0; j < 20; j++) {
      let x = await choose(
        title(j + 1 + " / 20") +
          txt(
            g
              ? "지금까지 같은 답 " + same.length + "명"
              : "다른 참가자가 더 많이 고른 쪽은?",
          ),
        qs[j],
      );
      a.push(x);
      same = same.filter((v) => v[j] == x);
      if (!g && pool.length) {
        let c = count(
          pool.map((v) => v[j]),
          x,
        );
        n += +(2 * c > pool.length);
        await next(
          title(
            2 * c == pool.length
              ? "동점"
              : 2 * c > pool.length
                ? "정답!"
                : "아쉽네요",
          ) + txt("같은 선택 " + c + " / " + pool.length + "명"),
        );
      }
    }
    if (g) await all("dna", a);
    return end(
      g
        ? "취향 DNA · " + a.join("")
        : pool.length
          ? n + " / 20개 적중"
          : "첫 참여자예요!",
      g
        ? "비교 대상 " +
            pool.length +
            "명 중 완전 일치 " +
            same.length +
            "명\n최다 일치 " +
            Math.max(
              0,
              ...pool.map((v) =>
                count(
                  v.map((x, i) => x == a[i]),
                  true,
                ),
              ),
            ) +
            "개"
        : "취향 DNA 참여자의 첫 응답을 기준으로 집계해요.",g?null:n,
    );
  }
  if (g == 1) {
    let locs = shuffle([
      ...gpsCities.map(([ko,en,c,z,x,y])=>["🏙️",ko,x,y,en,c,z]),
      ["🗼", "도쿄 타워", 139.745, 35.659],
      ["🗽", "자유의 여신상", -74.045, 40.689],
      ["🗿", "이스터섬", -109.35, -27.12],
      ["🕋", "메카", 39.83, 21.42],
      ["🏛️", "아테네", 23.73, 37.98],
      ["🎡", "런던 아이", -0.12, 51.503],
    ]);
    const facts={
      "도쿄 타워":["일본","Japan","도쿄의 방송탑으로, 파리 에펠탑에서 디자인 영감을 받았어요.","This Tokyo broadcasting tower was inspired by the Eiffel Tower in Paris."],
      "자유의 여신상":["미국","United States","프랑스가 미국에 선물한 동상으로 뉴욕항의 리버티섬에 있어요.","A gift from France, the statue stands on Liberty Island in New York Harbor."],
      "이스터섬":["칠레","Chile","남태평양에 있는 이 섬은 라파누이라고도 해요. 거대한 모아이 석상으로 유명해요.","Also called Rapa Nui, this South Pacific island is famous for its giant moai statues."],
      "메카":["사우디아라비아","Saudi Arabia","이슬람의 성지예요. 전 세계 무슬림들이 이곳의 카바 신전을 향해 기도해요.","Muslims around the world face the Kaaba in this holy city when praying."],
      "아테네":["그리스","Greece","그리스의 수도로, 아크로폴리스 언덕 위에 파르테논 신전이 있어요.","The Parthenon stands on the Acropolis above the Greek capital."],
      "런던 아이":["영국","United Kingdom","런던 템스강 남쪽 강변에 있는 대관람차예요. 강 건너편에는 영국 의회가 있어요.","This observation wheel sits on the south bank of the Thames, across from the Houses of Parliament."]
    };
    let trial=0;
    const recentGeo=get("gpsPoolV2",[]);
    const batch=locs.filter(a=>!recentGeo.includes(a[1])).concat(locs.filter(a=>recentGeo.includes(a[1]))).slice(0,4);
    for (let [pic,name,x,y,city,country,zone] of batch) {
      recentGeo.push(name);save("gpsPoolV2",recentGeo.slice(-120));
      const label=lang==='en'?(city||tr(name)):name;
      trial++;
      let [u, v] = await gpsPick(
        '<h2 data-no-localize>'+pic+" "+label+"</h2>",
      );
      let rad = Math.PI / 180,
        lat = 90 - 180 * v,
        km = Math.round(
          6371 *
            Math.acos(
              Math.min(
                1,
                Math.sin(y * rad) * Math.sin(lat * rad) +
                  Math.cos(y * rad) *
                    Math.cos(lat * rad) *
                    Math.cos((u * 360 - 180 - x) * rad),
              ),
            ),
        );
      n += km;
      $(".atlas").insertAdjacentHTML(
        "beforeend",
        '<span class="gpsGuess" style="left:'+(u*100)+'%;top:'+(v*100)+'%"></span>'+
        '<span class="gpsCorrect" role="img" aria-label="'+(lang==='en'?'Correct location':'정답 위치')+
        '" style="left:'+((x+180)/360*100)+'%;top:'+((90-y)/180*100)+'%"></span>',
      );
      const [ko,en,fact,english]=facts[name]||[],isEN=lang==='en',serial=gen;
      let nation=isEN?en:ko,detail=isEN?english:fact;
      if(city){
        nation=new Intl.DisplayNames([isEN?'en':'ko'],{type:'region'}).of(country);
        const coords=Math.abs(y).toFixed(2)+'°'+(y<0?'S':'N')+' · '+Math.abs(x).toFixed(2)+'°'+(x<0?'W':'E');
        let time='';
        try{time=new Intl.DateTimeFormat(isEN?'en-GB':'ko-KR',{timeZone:zone,hour:'2-digit',minute:'2-digit',timeZoneName:'short'}).format(new Date())}catch{}
        detail=coords+(time?(isEN?' · Local time ':' · 현지 시각 ')+time:'')
      }
      $(".field").onpointerdown=null;
      panel().insertAdjacentHTML("beforeend",'<section class="gpsAnswer" data-no-localize><small>'+trial+' / 4　·　'+(isEN?'Distance':'오차')+' '+km.toLocaleString()+' km</small><h3>'+label+' · '+nation+'</h3><p>' +detail+'</p><button class="primary">'+(trial<4?(isEN?'Next question':'다음 문제'):(isEN?'View result':'결과 보기'))+' →</button></section>');
      await new Promise(resolve=>$(".gpsAnswer button").onclick=()=>{if(serial===gen)resolve()});
    }
    return end("평균 오차 " + Math.round(n / 4) + " km","",Math.round(n/4));
  }
  if (g == 3) {
    let rows = await all();
    if (!rows.length) rows = await all("", 0, "start");
    let start = last(rows)[2],
      remaining = () => 86400000 - Date.now() + start;
    show(
      title("절대 누르지 마세요") +
        '<h2 id="ticker"></h2>' +
        btn("누르지 마세요", "red big") +
        txt("누적 초기화 " + (rows.length - 1) + "회"),
    );
    let pressed = false;
    $(".big").onclick = () => (pressed = true);
    for (let j = 0; !pressed; j++) {
      if (remaining() <= 0)
        return end("🌌 24시간 성공!", "숨겨진 별의 주인공은 여러분입니다.");
      timeFill($("#ticker"),remaining()/86400000);
      await wait(500);
      if (j % 8 == 7) start = last(await all())[2];
    }
    await all("", 1, uid());
    return end("다시 24시간!", "모두의 타이머를 초기화했어요.");
  }
  if (g == 4) {
    for(let i=0;i<3;i++)a.push(await olympicTarget(i));
    a.push(await olympicProjectile());
    a.push(await olympicCenter());
    return end(sum(a)+" / 500점", "종목별 점수 "+a.join(" · "),sum(a));
  }
  if (g == 5) {
    for (let j = 0; j < 3; j++) {
      await next(title(j + 1 + "번째 도전") + txt("모은 점수 " + n), "시작");
      let held = false,
        limit = 8 + rnd(80),
        v = 0;
      show('<div class="risk"><i></i></div>'+title("언제 멈출까?") + btn("챙기기", "big primary"));
      $(".big").onclick = () => (held = true);
      while (!held && v < limit) {
        $(".risk i").style.width=(v/87*100)+"%";
        $(".big").innerText = ++v * 10 + "점 챙기기";
        await wait(100);
      }
      if (held) n += v * 10;
      await next(title(held ? "+" + v * 10 + "점" : "파산! 0점"));
    }
    return end(n + "점 획득","",n);
  }
  if (g == 6 || g == 11) {
    let teams =
        g == 6
          ? "서울 경기 인천 강원 충청 영남 호남 제주".split(" ")
          : ["🔴 레드", "🔵 블루"],
      t = await choose(title("오늘의 진영 선택"), teams),
      v = await tap(teams[t]);
    if(bot)return end(teams[t]+" +"+v);
    let rows = values(await all(d, [t, v], uid())),
      scores = teams.map((s, i) =>
        sum(rows.filter((x) => x[0] == i).map((x) => x[1])),
      );
    return end(
      teams[t] + " +" + v,
      teams
        .map(
          (s, i) =>
            s +
            "　" +
            scores[i] +
            "점 · " +
            pct(scores[i] / (sum(scores) || 1)),
        )
        .join("\n"),v,
    );
  }
  if ([7, 14, 24].includes(g)) {
    let previous = await all(d - 1),
      rows = await all(d),
      mine = rows.find((r) => r[0] == user),
      options = g == 7 ? qs[d % 20] : num(100),
      res = (rows, final) => {
        let xs = values(rows),
          m = rows.find((r) => r[0] == user)?.[1],
          win = A(options.length).filter((i) =>
            g == 7 ? count(xs, i) < xs.length / 2 : count(xs, i) == 1,
          );
        if (g == 24) win = win.slice(0, 1);
        return (
          (final ? "어제" : "현재") +
          " " +
          xs.length +
          "명 · " +
          (m == null
            ? "미참여"
            : (g == 7 ? (final ? qs[(d - 1) % 20] : options)[m] : m + 1) +
              " 선택 · " +
              (win.includes(m) ? "승리" : "미승리")) +
          (g == 7
            ? " (" + count(xs, 0) + " : " + count(xs, 1) + ")"
            : "\n당첨 번호 " + (win.map((i) => i + 1).join(", ") || "없음"))
        );
      };
    if (!mine)
      rows = await all(
        d,
        await choose(
          title("오늘의 선택") + txt(rules[g]),
          options,
          g == 7 ? 0 : 10,
        ),
      );
    return end(
      "오늘 참여 완료",
      res(rows, false) + "\n한국 자정 마감\n" + res(previous, true),
    );
  }
  if (g == 8) {
    let samples = values((await all()).filter((r) => r[0] != user)),
      question = "오늘 기분을 한 문장으로 표현한다면?",
      answer = await input(title(question), "내 답변 남기기");
    await all("", answer);
    if (!samples.length)
      return end(
        "첫 답변을 남겼어요!",
        "다른 참가자의 답변이 모이면 구별 게임을 할 수 있어요.",
      );
    let x = rnd(2),
      opts = [
        esc(pick(samples)),
        pick([
          "배터리 12%인데 갈 길은 아직 멀다.",
          "어제보다 커피 한 잔만큼 괜찮아.",
          "하늘은 맑은데 머릿속은 안개야.",
        ]),
      ];
    if (!x) opts.reverse();
    return end(
      (await choose(title("AI가 쓴 문장은?"), opts)) === x
        ? "정답!"
        : "아쉬워요",
      opts[x],
    );
  }
  if (g == 9) {
    let stats = [0, 0, 0];
    for (let s of [
      "첫 월급|저축|여행|가족 선물",
      "토요일|부업|등산|친구 만나기",
      "새 직장|연봉|워라밸|동료",
      "휴가|투자 공부|세계 일주|동창회",
      "은퇴 후|창업|산책|봉사",
    ]) {
      let [h, ...opts] = s.split("|"),
        x = await choose(
          title(h) + txt("10초 안에 선택 · 미선택 시 무작위"),
          opts,
          0,
          10000,
        );
      stats[x < 0 ? rnd(3) : x]++;
    }
    return end(
      ["자산가", "자유로운 여행자", "인맥왕"][
        stats.indexOf(Math.max(...stats))
      ],
      "자산 · 자유 · 관계\n" + stats.join(" · "),
    );
  }
  if (g == 10) return memoryAuction();
  if (g == 12) {
    for (let [p, c] of shuffle([
      ["🍰 조각 케이크", 6500],
      ["🍕 피자", 22900],
      ["🧢 모자", 19900],
      ["🍜 라면", 1200],
      ["🧸 인형", 15900],
    ])) {
      let x = await input('<div class="storefront">'+p.split(" ")[0]+'</div>'+title(p.slice(p.indexOf(" ")+1)), "가상 판매가 (원)", 0, 999999);
      a.push(Math.abs(x - c) / c);
      await next(title(c + "원") + txt("오차 " + pct(last(a))));
    }
    return end("평균 오차 " + pct(sum(a) / 5),"",Math.round(sum(a)/5*10000));
  }
  if (g == 13) {
    let t = 5+rnd(11),
      x = await stopwatch(t);
    return end(
      x / 1000 + "초",
      "목표 " + t + "초 · 오차 " + Math.abs(x - 1000 * t) + "ms",Math.abs(x-1000*t),
    );
  }
  if (g == 15) {
    let rows = values(await all());
    for (;;) {
      let size = 50 + Math.min(160, rows.length * 4),
        food = Math.max(
          0,
          Math.min(100, 50 + sum(rows.map((v) => (v ? -8 : 12)))),
        ),
        x = await choose(
          '<img style="width:' +
            size +
            'px" src="7.webp">' +
            title("슬라임 Lv." + (1 + Math.floor(rows.length / 8))) +
            txt(
              "포만감 " +
                food +
                "% · " +
                (food > 85
                  ? "배불러요!"
                  : food < 25
                    ? "배고파요!"
                    : "행복해요!"),
            ),
          ["먹이 주기", "놀아주기", "마치기"],
        );
      if (x == 2) return end("다음에 또 만나요!");
      rows = values(await all("", x, uid()));
    }
  }
  if (g == 16) {
    let colors = ["🟩", "🟪", "🟦", "🟥", "🟨"],
      rows = await all(),
      board = () =>
        A(100).map(
          (i) => colors[rows.findLast((r) => r[1][0] == i)?.[1][1]] || "·",
        );
    if (!rows.some((r) => r[0] == user + d)) {
      let c = await choose(title("내 색상"), colors),
        x = await choose(title("한 칸을 선택하세요"), board(), 10);
      rows = await all("", [x, c], user + d);
    }
    await choose(
      title("오늘의 지도") + txt("내일 또 한 칸! 아무 칸을 눌러 종료"),
      board(),
      10,
    );
    return end("오늘 점령 완료");
  }
  if (g == 18) {
    let rows = await all();
    for (let j = 0; j < 5; j++) {
      let t = Math.floor(Date.now() / 5000),
        pos = 2;
      for (let z of new Set(rows.map((x) => x[1][0]))) {
        if (z < t)
          pos = Math.min(
            4,
            Math.max(
              0,
              pos +
                Math.sign(
                  sum(rows.filter((r) => r[1][0] == z).map((r) => r[1][1])),
                ),
            ),
          );
      }
      let x = await choose(
        title("공동 주행 " + (j + 1) + " / 5") +
          title(
            A(5)
              .map((i) => (i == pos ? "🚘" : "⬛"))
              .join(""),
          ) +
          txt("5초마다 다수결로 이동해요."),
        ["왼쪽", "직진", "오른쪽"],
        0,
        5000 - (Date.now() % 5000),
      );
      if (x >= 0) await all("", [t, x - 1], user + t);
      show(timeRail(Math.max(20,(t+1)*5000-Date.now()))+txt("다음 신호 대기 중…"));
      await wait(Math.max(20, (t + 1) * 5000 - Date.now()));
      rows = await all();
    }
    return end("주행 완료", rows.length + "표 참여");
  }
  if (g == 19) {
    let r = values(
        await all(
          "",
          await choose(title("절반을 피하세요"), ["🔴", "🔵"]),
          uid(),
        ),
      ),
      s = 0;
    let start = 0;
    for (let [i, v] of r.entries()) {
      s += v ? 1 : -1;
      if (!s && i < r.length - 1) start = i + 1;
    }
    return end(
      s ? "생존!" : "정확히 50% · 라운드 종료",
      count(r.slice(start), 0) + " : " + count(r.slice(start), 1),
    );
  }
  if (g == 20) {
    n = get("rock", 0);
    for (;;) {
      let k = Math.floor(Math.sqrt(n / 5)),
        x = await choose(
          '<img style="filter:hue-rotate(' +
            k * 49 +
            'deg)" src="18.webp">' +
            title(
              ["조약돌", "새싹돌", "보석돌", "용암돌", "우주돌"][
                Math.min(k, 4)
              ] +
                " Lv." +
                (k + 1),
            ) +
            txt(n + "회 · 다음 진화 " + 5 * (k + 1) ** 2 + "회"),
          ["쓰다듬기", "마치기"],
        );
      if (x) return end("돌멩이 Lv." + (k + 1),"",n);
      save("rock", ++n);
    }
  }
  if (g == 21) {
    let r = await all(), climbed=0;
    while (r.length < 1000000) {
      if (
        await choose(
          title("🛗 " + r.length + "층") +
            txt(
              r.length && r.length % 10 == 0
                ? "🎉 보너스! 한 번에 세 층"
                : "다음 이벤트까지 " + (10 - (r.length % 10)) + "층",
            ),
          ["올라가기", "마치기"],
        )
      )
        break;
      let k = r.length && r.length % 10 == 0 ? 3 : 1;
      while (k--) {r = await all("", 1, uid());climbed++}
    }
    return end(r.length + "층 도착","내가 올라간 층 "+climbed,climbed);
  }
  if (g == 23) {
    let r = await all(),
      record = 0,
      owner = "";
    r.forEach((x, i) => {
      let dt = (r[i + 1]?.[2] || Date.now()) - x[2];
      if (dt > record) {
        record = dt;
        owner = x[1];
      }
    });
    let s = await input(
      title(esc(last(r)?.[1] || "첫 문장을 남겨주세요")) +
        txt("최장 기록 " + elapsed(record) + " · " + esc(owner)),
      "공개 문장 입력",
    );
    await all("", s, uid());
    return end(esc(s), "새로운 마지막 한마디");
  }
}

const sides = [0, 1],
  winner = (i) => sides.map((j) => +(j === i)),
  winnerText = (i) => who(i) + " 승리!",
  compare = (a, low = false) =>
    a[0] == a[1] ? [0, 0] : winner(+(low ? a[1] < a[0] : a[1] > a[0]));
async function multi(
  s,
  n,
  k,
  mark = "✦",
  base = (i) => i + 1,
  valid = () => true,
) {
  let a = [];
  while (a.length < k) {
    let x = await choose(
      title(s) + txt(a.length + " / " + k),
      A(n).map((i) => (a.includes(i) ? mark : base(i))),
      n == 12 ? 4 : Math.sqrt(n),
    );
    if (valid(x, a) && !a.includes(x)) a.push(x);
  }
  return a;
}
async function duel() {
  if(Upgrades.games.has(g))return Upgrades.run(g);
  let pts = [0, 0],
    r = 0,
    other = (i) => 1 - i,
    add = (a) => (pts = pts.map((x, i) => x + a[i])),
    round = () => title("ROUND " + (r + 1)) + txt(score(pts)),
    report = async (s) => {
      info = s;
      await next(txt(s) + title(score(pts)));
    };
  if(g===25)return DuelTables.wine();
  if(g===26)return DuelTables.coins();
  if (g == 32) {
    let cash = [100, 100];
    for (; r < 5; r++) {
      let a = await both((i) =>
        input(
          round() + title("남은 " + cash[i] + ("점")),
          "제출할 수",
          0,
          100,
        ),
      );
      cash = cash.map((v, i) => v - a[i]);
      if (Math.min(...cash) < 0)
        return finish(
          cash.map((v) => +(v >= 0)),
          "한도 초과 · 잔액 " + cash.join(" / "),
        );
      add(compare(a));
      await report("제출 " + a.join(" : ") + "\n잔액 " + cash.join(" : "));
      if (Math.max(...pts) >= 3) break;
    }
    return finish(pts);
  }
  if (g == 28 || g == 36) {
    let stairs = g == 36;
    while (stairs ? Math.max(...pts) < 100 : r < 5) {
      let opts = ["협력", "배신"],
        a = await both(() => choose(round() + txt(rules[g]), opts));
      add(
        a.map((x, i) =>
          x
            ? a[1 - i]
              ? stairs
                ? -2
                : 1
              : 5
            : a[1 - i]
              ? stairs
                ? -3
                : 0
              : 3,
        ),
      );
      pts = pts.map((x) => Math.max(0, x));
      r++;
      await report(a.map((x) => opts[x]).join(" : "));
      if (stairs && r >= 100) break;
    }
    return finish(pts);
  }
  if (g == 29) {
    let remaining = 4500 + random(7000),
      i = random(2);
    while (remaining > 0) {
      let delay = 250 + 140 * r,
        local = remaining;
      let t = await turn(
        i,
        async () => {
          if(bot&&i===1){const t=Math.min(local,delay+fluctuate(660,360,185));show(title("AI가 폭탄을 넘겨요"));await wait(t);return t}
          let start = now();
          show(
            title(who(i) + " 폭탄을 넘겨요!") +
              btn("💣 " + delay + "ms", "big red"),
          );
          await wait(Math.min(delay, local));
          if (local <= delay) return local;
          let b = $(".big");
          b.textContent = "💣 넘기기";
          b.className = "primary big";
          return new Promise((resolve) => {
            let t = setTimeout(() => resolve(local), local - delay);
            b.onpointerdown = () => {
              clearTimeout(t);
              resolve(Math.max(delay, now() - start));
            };
          });
        },
        false,
      );
      remaining -= t;
      if (remaining > 0) i = 1 - i;
      r++;
    }
    return finish(winner(1 - i), "💥 " + nicks[i] + " 손에서 터졌어요.");
  }
  if (g == 30) {
    let hidden = await both(() => grid(title("내 칸을 숨기세요"), 10)),
      a = await both(() => multi("상대가 고른 칸 3번 추측", 100, 3));
    let err = a.map((x, i) =>
      Math.min(...x.map((j) => dist(j, hidden[1 - i], 10))),
    );
    return finish(
      compare(err, true),
      "숨긴 칸 " +
        hidden.map((x) => x + 1).join(" / ") +
        " · 거리 " +
        err.join(" / "),
    );
  }
  if (g == 31) {
    let bullets = [1, 1],
      opts = ["공격", "방어", "장전"];
    for (; r < 12; r++) {
      let a = await both(async (i) => {
        let x = await choose(
          title("탄약 " + bullets[i]),
          bullets[i] ? opts : opts.slice(1),
        );
        return bullets[i] ? x : x + 1;
      });
      if (a.includes(0) && a.includes(2))
        return finish(winner(a.indexOf(0)), a.map((x) => opts[x]).join(" / "));
      bullets = bullets.map((x, i) => x + a[i] - 1);
      await next(
        title(a.map((x) => opts[x]).join(" / ")) +
          txt("남은 탄약 " + bullets.join(" / ")),
      );
    }
    return finish(pts);
  }
  if (g == 33) {
    let enter = async (s) => String(await input(title(s), "100~999", 100, 999)),
      a = await both(() => enter("내 3자리 비밀번호")),
      hist = ["", ""];
    for (; r < 8; r++) {
      let b = await both((i) =>
          enter("상대 암호 추측 " + (r + 1) + "/8<br>" + hist[i]),
        ),
        c = b.map((s, i) => sum([...s].map((x, j) => +(x == a[1 - i][j]))));
      if(bot)guesses=guesses.filter(v=>sum([...v].map((x,j)=>+(x===b[1][j])))===c[1]);
      hist = hist.map((s, i) => s + b[i] + " · " + c[i] + "자리 일치<br>");
      if (c.includes(3)) return finish(compare(c), "암호 " + a.join(" / "));
    }
    return finish(pts, "암호 " + a.join(" / "));
  }
  if (g == 34) {
    let traps = await both(() => multi("함정 3개 설치", 25, 3, "💣")),
      paths = await both(async () => {
        let p = [];
        for (let j = 0; j < 5;) {
          let x = await grid(
            title(j + 1 + "행을 선택하세요") +
              txt("앞이나 대각선으로 이동하세요."),
            5,
            (k) => (p.includes(k) ? "🚩" : Math.floor(k / 5) == j ? "·" : ""),
          );
          if (
            Math.floor(x / 5) == j &&
            (!j || Math.abs((last(p) % 5) - (x % 5)) <= 1)
          ) {
            p.push(x);
            j++;
          }
        }
        return p;
      });
    return finish(
      paths.map((p, i) => 5 - p.filter((x) => traps[1 - i].includes(x)).length),
      "안전하게 지나간 칸 수",
    );
  }
  if (g == 35) {
    let list = shuffle(qs).slice(0, 10),
      answers = await both(async () => {
        let a = [];
        for (let [j, opts] of list.entries()) {
          let x = await choose(title(j + 1 + " / 10 · 나의 선택"), opts),
            y = await choose(title("상대가 선택할 답은?"), opts);
          a.push([x, y]);
        }
        return a;
      });
    let sc = answers.map((a, i) =>
      sum(a.map(([x, y], j) => +(y == answers[1 - i][j][0]))),
    );
    return finish(
      sc,
      "취향 일치율 " +
        sum(answers[0].map(([x], i) => +(x == answers[1][i][0]))) * 10 +
        "%",
    );
  }
  if (g <= 46) return physical();
  return mind();
}
async function physical() {
  if (g == 41) return chase();
  if (g == 38 && !room && !bot) {
    await next(
      title("양쪽에서 동시에 눌러요!") +
        txt("터치 또는 키보드 A와 L을 사용하세요."),
      "시작",
    );
    show(
      '<h2 id="secs"></h2><progress max="100" value="50"></progress><div class="tug">' +
        btn("1P · A", "red") +
        btn("2P · L", "primary") +
        "</div>",
    );
    let score = [0, 0],
      start = now(),
      b = [...panel().querySelectorAll("button")],
      v = gen,
      hit = (i) => {
        if (v != gen || now() - start > 5000) return;
        b[i].innerText = i + 1 + "P · " + ++score[i];
        $("progress").value = Math.max(
          0,
          Math.min(100, 50 + (score[1] - score[0]) * 3),
        );
      };
    b.forEach((e, i) => (e.onpointerdown = () => hit(i)));
    let handle = (e) => {
      if (!e.repeat && ["KeyA", "KeyL"].includes(e.code))
        hit(+(e.code == "KeyL"));
    };
    window.addEventListener("keydown", handle);
    setTimeout(() => window.removeEventListener("keydown", handle), 5100);
    while (now() - start < 5000) {
      timeFill($("#secs"),1-(now()-start)/5000);
      await wait(45);
    }
    return finish(score, "5초 줄다리기");
  }
  if (g == 44) {
    let pattern = async (s) => {
      let a = [];
      for (let j = 0; j < 5; j++) {
        await choose(title(s) + txt("총 5번 · " + j + " / 5"), ["🥁 탭"]);
        a.push(now());
        tone(260, 0.1);
      }
      return a.slice(1).map((x, i) => Math.min(2000, Math.round(x - a[i])));
    };
    let originals = await both(() => pattern("내 박자 만들기")),
      scores = await both(async (i) => {
        show(
          title("🥁 상대 박자 듣기") + txt("효과음을 켜거나 화면을 보세요."),
        );
        await wait(600);
        for (let t of [0, ...originals[1 - i]]) {
          await wait(t);
          tone(350, 0.1);
          panel().animate(
            [{ background: "#60efd3" }, { background: "#1b1d23" }],
            180,
          );
        }
        await wait(500);
        let p = await pattern("박자 따라 하기");
        return sum(p.map((x, j) => Math.abs(x - originals[1 - i][j])));
      });
    return finish(
      compare(scores, true),
      "총 오차 " + scores.join(" / ") + " ms",
    );
  }
  let target = 5 + random(6),
    arr = await both(async (i) => {
      if (g == 37) {
        await next(title("민트색에 누르세요"), "준비");
        show(btn("기다리세요", "big red"));
        let start = null;
        return new Promise((resolve) => {
          let b = $(".big"),
            t = setTimeout(
              () => {
                b.className = "big primary";
                b.textContent = "지금!";
                start = now();
              },
              1300 + rnd(2800),
            );
          b.onpointerdown = () => {
            clearTimeout(t);
            resolve(start == null ? 99999 : Math.round(now() - start));
          };
        });
      }
      if (g == 38) return tap("줄을 당겨요!");
      if (g == 39) return Math.abs((await stopwatch(target)) - target * 1000);
      if (g == 40) return aim();
      if (g == 42) {
        let x = 50,
          v = 0.04,
          start = now();
        show(
          title("균형 잡기") +
            '<progress max="100"></progress><div class="choices">' +
            btn("◀ 왼쪽") +
            btn("오른쪽 ▶") +
            "</div>",
        );
        panel()
          .querySelectorAll("button")
          .forEach((b, j) => (b.onpointerdown = () => (v += j ? 0.95 : -0.95)));
        while (x > 0 && x < 100 && now() - start < 15000) {
          $("progress").value = x;
          v += (x - 50) * 0.001 + Math.sin((now() - start) / 470) * 0.035;
          x += v;
          await wait(23);
        }
        return Math.round(now() - start);
      }
      if (g == 43) {
        let pts = 0;
        for (let j = 0; j < 3; j++) {
          let k = rnd(5);
          show(
            title("민트색 공을 따라가세요") +
              '<div class="field">' +
              A(5)
                .map(
                  (_, l) =>
                    '<span style="top:50%;left:' +
                    (10 + l * 20) +
                    '%">' +
                    (k == l ? "🟢" : "⚪") +
                    "</span>",
                )
                .join("") +
              "</div>",
          );
          let dots = [...panel().querySelectorAll("span")];
          await wait(950);
          dots[k].textContent = "⚪";
          for (let t = 0; t < 5 + j; t++) {
            let a = rnd(5),
              b = (a + 1 + rnd(4)) % 5;
            for (let l of [a, b]) {
              let el = dots[l];
              el.style.transition = "all .27s linear";
              el.style.top = l == a ? "22%" : "78%";
              el.style.left = 10 + (l == a ? b : a) * 20 + "%";
            }
            await wait(290);
            dots[a].style.top = dots[b].style.top = "50%";
            [dots[a], dots[b]] = [dots[b], dots[a]];
            await wait(180);
          }
          let ans = dots.indexOf(panel().querySelectorAll("span")[k]);
          pts += +((await choose(title("몇 번째 공일까요?"), num(5))) == ans);
        }
        return pts;
      }
      if (g == 45) {
        await next(title("100% 직전에 멈추세요"));
        show('<progress max="100"></progress>' + btn("정지", "big primary"));
        let stop = false,
          start = now(),
          x = 0;
        $(".big").onpointerdown = () => (stop = true);
        while (!stop && x < 100) {
          x = (now() - start) / 24;
          $("progress").value = x;
          await wait(12);
        }
        return x >= 100 ? 0 : Math.round(x * 100) / 100;
      }
      if (g == 46) {
        let start = now(),
          pen = 0,
          keys = ["⬆", "➡", "⬇", "⬅"];
        for (let j = 0; j < 7; j++) {
          let x = rnd(4);
          if (
            (await choose(
              "<h1>" +
                keys[x] +
                "</h1>" +
                txt("반대 방향! " + (j + 1) + " / 7"),
              keys,
            )) !=
            (x + 2) % 4
          )
            pen += 1000;
        }
        return Math.round(now() - start) + pen;
      }
    });
  let lower = [37, 39, 46].includes(g);
  return finish(
    compare(arr, lower),
    arr
      .map((x) =>
        x == 99999
          ? "부정 출발"
          : x + ([37, 39, 42, 46].includes(g) ? " ms" : g == 45 ? "%" : "점"),
      )
      .join(" / "),
  );
}
async function chase() {
  let scores = [0, 0];
  for (let i of sides) {
    let path = bot&&i===1?botTrail():await turn(i, async () => {
      await next(
        title("🐈 도망자") + txt("8초 동안 고양이를 드래그해 추격을 피하세요."),
        "시작",
      );
      show('<b id="left"></b><div class="field"><span>🐈</span></div>');
      let b = $(".field"),
        x = 50,
        y = 50,
        tx = 50,
        ty = 50,
        p = [];
      b.onpointermove = b.onpointerdown = (e) => {
        let r = b.getBoundingClientRect();
        tx = Math.min(94, Math.max(6, (100 * (e.clientX - r.x)) / r.width));
        ty = Math.min(90, Math.max(10, (100 * (e.clientY - r.y)) / r.height));
      };
      for (let j = 0; j < 160; j++) {
        x += Math.max(-5, Math.min(5, tx - x));
        y += Math.max(-7, Math.min(7, ty - y));
        p.push([Math.round(x), Math.round(y)]);
        $(".field span").style.cssText = "left:" + x + "%;top:" + y + "%";
        timeFill($("#left"),1-j/160);
        await wait(50);
      }
      return p;
    });
    scores[1 - i] = bot&&i===0?fluctuate(5,10,16):await turn(1 - i, async () => {
      await next(
        title("🐈‍⬛ 추격자") +
          txt("상대가 움직인 경로를 따라가는 고양이를 직접 눌러 잡아요!"),
        "시작",
      );
      show('<b id="hits">0</b><div class="field"><span>🐈</span></div>');
      let n = 0,
        cool = 0;
      $(".field span").onpointerdown = () => {
        if (now() > cool) {
          $("#hits").textContent = ++n;
          cool = now() + 300;
          tone(900);
        }
      };
      for (let [x, y] of path) {
        $(".field span").style.cssText =
          "left:" + Number(x) + "%;top:" + Number(y) + "%";
        await wait(50);
      }
      return n;
    });
  }
  return finish(scores, "잡은 횟수");
}

function reach(walls) {
  let queue = [0];
  for (let x of queue)
    for (let y of A(36))
      if (dist(x, y, 6) == 1 && !walls.includes(y) && !queue.includes(y))
        queue.push(y);
  return queue.includes(35);
}
const fruit = [
  "🍉",
  "🍊",
  "🍇",
  "🍎",
  "🍌",
  "🍐",
  "🍋",
  "🍑",
  "🥝",
  "🍓",
  "🍒",
  "🥕",
  "🌽",
  "🍆",
  "🥑",
  "🍍",
];
async function mind() {
  let pts = [0, 0],
    a = [],
    n = 0;
  if (g == 47) {
    let s = "";
    for (let j = 0; j < 24; j++) {
      let i = j % 2,
        t = await turn(i, async () => {
          if(bot&&i===1)return j>tier(3,7,13)&&Math.random()<.48?null:rnd(10);
          let x = s.length
            ? await input(title("이전 " + s.length + "자리 입력"))
            : "";
          if (x !== s) return null;
          return await input(title("한 자리 더하기"), "0~9", 0, 9);
        });
      if (t === null) return finish(winner(1 - i), "정답 " + s);
      s += t;
      await next(
        title(who(i) + " 숫자 " + t + " 추가!") +
          txt("누적 " + s.length + "자리 · 기억하세요!"),
        "가리기",
      );
    }
    return finish(pts, "모두 기억했어요!");
  }
  if (g == 48) {
    let owned = [[0], [35]],
      colors = ["🟩", "🟪"];
    for (let j = 0; j < 68; j++) {
      let i = j % 2,
        valid = A(36).filter(
          (x) =>
            !owned.flat().includes(x) &&
            owned[i].some((y) => dist(x, y, 6) == 1),
        );
      if (!valid.length) continue;
      if(bot&&i===1){owned[i].push(difficulty?valid.sort((x,y)=>dist(x,0,6)-dist(y,0,6))[0]:pick(valid));continue}
      let t = await turn(
        i,
        async () => {
          for (;;) {
            let t = await grid(
              title(who(i) + " " + colors[i] + " · + 칸을 선택하세요"),
              6,
              (k) =>
                owned[0].includes(k)
                  ? colors[0]
                  : owned[1].includes(k)
                    ? colors[1]
                    : valid.includes(k)
                      ? "+"
                      : "",
            );
            if (valid.includes(t)) return t;
          }
        },
        false,
      );
      owned[i].push(t);
    }
    return finish(
      owned.map((x) => x.length),
      "점령한 칸",
    );
  }
  if (g == 49) {
    let walls = await both(async () => {
        let w = [];
        while (w.length < 8) {
          let t = await grid(
            title("벽 설치 " + w.length + " / 8") +
              txt("탈출 경로를 막을 수 없어요. 🏁를 누르면 완성!"),
            6,
            (k) =>
              k == 0 ? "🚶" : k == 35 ? "🏁" : w.includes(k) ? "🧱" : "·",
          );
          if (t == 35) break;
          if (!t) continue;
          if (w.includes(t)) w = w.filter((x) => x != t);
          else if (reach([...w, t])) w.push(t);
        }
        return w;
      }),
      times = await both(async (i) => {
        await next(
          title("미로 탈출") + txt("상하좌우 인접한 칸을 눌러 이동하세요."),
        );
        let start = now(),
          p = 0;
        while (p !== 35) {
          let t = await grid(title("도착지까지 이동"), 6, (k) =>
            k == p
              ? "🚶"
              : k == 35
                ? "🏁"
                : walls[1 - i].includes(k)
                  ? "🧱"
                  : dist(k, p, 6) == 1
                    ? "+"
                    : "",
          );
          if (dist(t, p, 6) == 1 && !walls[1 - i].includes(t)) p = t;
        }
        return Math.round(now() - start);
      });
    return finish(compare(times, true), times.join(" / ") + " ms");
  }
  if (g == 50) {
    let cards = shuffle(num(12)),
      hands = [cards.slice(0, 4), cards.slice(4, 8)];
    for (let j = 0; j < 6; j++) {
      let i = j % 2,
        [x, y] = bot&&i===1?cpuCard(hands):await turn(
          i,
          async () => [
            await choose(
              title(who(i) + " 내 카드 · " + sum(hands[i])),
              hands[i],
            ),
            await choose(title("가져올 상대 카드"), hands[1 - i]),
          ],
          false,
        );
      [hands[i][x], hands[1 - i][y]] = [hands[1 - i][y], hands[i][x]];
    }
    return finish(
      compare(
        hands.map((h) => Math.abs(sum(h) - 30)),
        true,
      ),
      "최종 합 " + hands.map(sum).join(" / "),
    );
  }
  if (g == 51) {
    let words = await both(() => input(title("상대가 말하면 터지는 단어"))),
      log = [];
    for (let j = 0; j < 12; j++) {
      let i = j % 2,
        x = bot&&i===1?words[1]+' 하면 뭐가 생각나? 나는 '+pick(['주말','친구','게임','공원','하늘','간식'])+'!':await turn(
          i,
          () =>
            input(
              txt(log.slice(-5).join("\n")) +
                title(who(i) + " 발언 " + (j + 1) + "/12"),
              "메시지",
            ),
          false,
        );
      if (x.toLowerCase().includes(words[1 - i].toLowerCase()))
        return finish(winner(1 - i), "지뢰 단어 ‘" + esc(words[1 - i]) + "’");
      log.push(nicks[i] + " · " + esc(x));
    }
    return finish(pts, words.map(esc).join(" / "));
  }
  if (g == 52) {
    if(bot)return artDuel();
    for (let j = 0; j < 4; j++) {
      let i = j % 2,
        opts = shuffle(
          "사과 모자 자동차 수박 축구공 고양이 거북이 안경 선풍기 물고기 코끼리 나무 집 우산 비행기 별".split(
            " ",
          ),
        ).slice(0, 5),
        answer = random(5),
        p = await turn(i, () => draw(title("그려주세요 · " + opts[answer]))),
        x = await turn(1 - i, () =>
          choose(sketch(p) + txt("무엇을 그렸을까요?"), opts),
        );
      if (x == answer) n++;
      await next(title((x == answer ? "정답! " : "아쉬워요! ") + opts[answer]));
    }
    return end("둘이서 " + n + " / 4개 성공!");
  }
  if (g == 53 || g == 57) {
    let hunt = g == 53,
      walls = [9, 10, 11, 15, 19, 22, 26, 29, 33, 37, 38, 39];
    for (let h = 0; h < (hunt ? 2 : 1); h++) {
      let p = [0, 48],
        caught = false,
        radar = true,
        decoy = true,
        fake = -1;
      for (let j = 0; j < (hunt ? 12 : 20); j++) {
        let prev = [...p],
          moves = await both(async (i) => {
            if(bot&&i===1)return cpuMove(p,walls,h,hunt);
            let found = dist(p[i], p[1 - i], 7),
              enemy = fake >= 0 && h == i ? fake : p[1 - i],
              scan = false,
              ghost = -1;
            if (hunt) {
              let pulse = dist(p[i], enemy, 7);
              if (pulse < 10) {
                tone(140, 0.15);
                await wait(110 + pulse * 50);
                tone(140, 0.14);
              }
              if (i == h && radar)
                scan = !!(await choose(title("추격자 · 거리 신호 " + pulse), [
                  "이동",
                  "탐색 1회",
                ]));
              if (
                i != h &&
                decoy &&
                (await choose(title("도망자 · 거리 신호 " + found), [
                  "이동",
                  "가짜 발소리",
                ]))
              )
                ghost = await grid(title("소리를 낼 칸"), 7);
            }
            for (;;) {
              let x = await grid(
                title(
                  who(i) +
                    " " +
                    (hunt ? (i == h ? "추격" : "도망") : "탐색") +
                    " · " +
                    (j + 1),
                ) +
                  txt(
                    "인접한 한 칸으로 이동하거나 제자리에 머무르세요." +
                      (hunt ? " 거리 신호 " + dist(p[i], enemy, 7) : ""),
                  ),
                7,
                (k) =>
                  k == p[i]
                    ? "😺"
                    : k == p[1 - i] && (scan || found == 1)
                      ? "👻"
                      : !hunt && dist(k, p[i], 7) > 1
                        ? "▪"
                        : walls.includes(k)
                          ? "🧱"
                          : dist(k, p[i], 7) == 1
                            ? "+"
                            : "",
              );
              if (dist(x, p[i], 7) <= 1 && !walls.includes(x))
                return [x, scan, ghost];
            }
          });
        if (moves[h][1]) radar = false;
        fake = moves[1 - h][2];
        if (fake >= 0) decoy = false;
        p = moves.map((x) => x[0]);
        if (hunt && dist(p[h], p[1 - h], 7) <= 1) {
          pts[h] += 13 - j;
          caught = true;
          break;
        }
        if (!hunt && (p[0] == prev[1] || p[1] == prev[0] || p[0] == p[1]))
          return finish(
            sides.map((i) => +(p[i] == prev[1 - i])),
            "서로 발견했어요!",
          );
      }
      if (hunt)
        await next(
          title(caught ? "추격 성공!" : "탈출 성공!") + txt(score(pts)),
        );
    }
    return finish(pts, hunt ? "남은 턴에 따른 추격 점수" : "탐색 종료");
  }
  if (g == 54 || g == 55) {
    let orig = shuffle(fruit),
      changes = await both(() =>
        choose(title(g == 54 ? "다른 과일로 바꿀 칸" : "치울 물건"), orig, 4),
      ),
      t = await both(async (i) => {
        let k = changes[1 - i],
          copy = [...orig];
        await next(title("원본을 3초간 보여 드려요."));
        show(
          "<h2>" +
            A(4)
              .map((j) => orig.slice(4 * j, 4 * j + 4).join("　"))
              .join("<br><br>") +
            "</h2>",
        );
        await wait(3000);
        let x,
          start = now();
        if (g == 54) {
          copy[k] = orig[(k + 5) % 16];
          x = await choose(title("바뀐 위치를 찾으세요"), copy, 4);
        } else {
          x = await choose(
            title("어떤 물건이 없어졌나요?") +
              txt(copy.filter((_, j) => j != k).join(" ")),
            fruit,
            4,
          );
          x = orig.indexOf(fruit[x]);
        }
        return x == k ? Math.round(now() - start) : 999999;
      });
    return finish(
      compare(t, true),
      t.map((x) => (x == 999999 ? "오답" : x + "ms")).join(" / "),
    );
  }
  if (g == 56) {
    for (let j = 0; j < 5; j++) {
      let bids = await both(() =>
          input(
            title("시간 입찰 · " + (j + 1) + "/5") +
              txt("두 자리 수 × 한 자리 수 + 두 자리 수"),
            "1~15초",
            1,
            15,
          ),
        ),
        i = bids[0] == bids[1] ? j % 2 : +(bids[1] < bids[0]),
        x = 10 + random(80),
        y = 2 + random(8),
        z = 10 + random(90),
        v = bot&&i===1?(Math.random()<tier(.4,.7,.92)?x*y+z:-1):await turn(i, () =>
          input(
            title(x + " × " + y + " + " + z) + txt(bids[i] + "초 안에 입력"),
            "정답",
            0,
            1000,
            bids[i] * 1000,
          ),
        );
      pts[v === x * y + z ? i : 1 - i]++;
      await next(title("정답 " + (x * y + z)) + txt(score(pts)));
    }
    return finish(pts);
  }
}
function resultImage(str) {
  let canvas = document.createElement("canvas"),
    c = canvas.getContext("2d"),
    pic = new Image();
  canvas.width = 1000;
  canvas.height = 900;
  pic.onload = () => {
    c.fillStyle = "#16181d";
    c.fillRect(0, 0, 1000, 900);
    if(g===58&&panel().saveBoard)panel().saveBoard(c);
    else c.drawImage(pic, 0, 0, 1000, 460);
    c.textAlign = "center";
    c.fillStyle = "#60efd3";
    c.font = "bold 32px sans-serif";
    c.fillText(tr("한판각") + "   /   " + tr(names[g]), 500, 550);
    c.fillStyle = "white";
    c.font = "bold 44px sans-serif";
    let label = new DOMParser().parseFromString(str, "text/html").body
      .textContent;
    label=tr(label);
    for (let [i, line] of (label.match(/.{1,22}/gu) || [])
      .slice(0, 4)
      .entries())
      c.fillText(line, 500, 640 + i * 60, 930);
    let a = document.createElement("a");
    a.download = tr("한판각")+"-" + tr(names[g]) + ".png";
    a.href = canvas.toDataURL();
    a.click();
  };
  pic.src = poster(g);
}
function init() {
  let m = location.hash.match(/^#(\d+)(?:-([a-f0-9]{32}))?$/);
  if(m && order.includes(+m[1])){
    if(history.state?.hpGame==null){
      const url=location.href;
      history.replaceState({hpList:true,nav:0},"",location.pathname+location.search);
      history.pushState({hpGame:+m[1]},"",url);
    }
    openGame(+m[1],m[2]);
  }else{
    const state=history.state;
    home(state?.nav??0,state?.hpList?state:null);
  }
}
history.scrollRestoration="manual";
window.addEventListener("popstate",init);
init();
startLocalization();
readyExperience();
scores();
loadViews();
