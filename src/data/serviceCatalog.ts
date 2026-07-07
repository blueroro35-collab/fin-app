import type { CatalogEntry } from '../types';

/**
 * Service catalog (~100 entries).
 * `iconSlug` values are simple-icons slugs CONFIRMED to exist in the
 * installed simple-icons@16 package. Korean-only brands without a
 * simple-icons entry use hasLogo:false + a brand-appropriate fallbackColor.
 */
export const serviceCatalog: CatalogEntry[] = [
  // ── OTT ──
  { id: 'netflix', name: 'Netflix', category: '구독', hasLogo: true, iconSlug: 'netflix', defaultPrice: 17000, keywords: ['넷플릭스', '넷플'] },
  { id: 'youtube-premium', name: 'YouTube Premium', category: '구독', hasLogo: true, iconSlug: 'youtube', defaultPrice: 14900, keywords: ['유튜브', '유튜브프리미엄'] },
  { id: 'disneyplus', name: 'Disney+', category: '구독', hasLogo: false, fallbackColor: '#113CCF', defaultPrice: 9900, keywords: ['디즈니', '디즈니플러스'] },
  { id: 'wavve', name: 'Wavve', category: '구독', hasLogo: false, fallbackColor: '#1976FF', defaultPrice: 10900, keywords: ['웨이브'] },
  { id: 'tving', name: 'Tving', category: '구독', hasLogo: false, fallbackColor: '#FF153C', defaultPrice: 13900, keywords: ['티빙'] },
  { id: 'coupang-play', name: 'Coupang Play', category: '구독', hasLogo: false, fallbackColor: '#EF2528', defaultPrice: 7890, keywords: ['쿠팡플레이'] },
  { id: 'watcha', name: 'Watcha', category: '구독', hasLogo: false, fallbackColor: '#FF0558', defaultPrice: 7900, keywords: ['왓챠'] },
  { id: 'appletv', name: 'Apple TV+', category: '구독', hasLogo: true, iconSlug: 'appletv', defaultPrice: 6500, keywords: ['애플티비'] },
  { id: 'paramountplus', name: 'Paramount+', category: '구독', hasLogo: true, iconSlug: 'paramountplus', defaultPrice: 8900, keywords: ['파라마운트'] },
  { id: 'laftel', name: '라프텔', category: '구독', hasLogo: false, fallbackColor: '#6C5CE7', defaultPrice: 9900, keywords: ['laftel', '애니'] },

  // ── 음악 ──
  { id: 'spotify', name: 'Spotify', category: '구독', hasLogo: true, iconSlug: 'spotify', defaultPrice: 10900, keywords: ['스포티파이'] },
  { id: 'apple-music', name: 'Apple Music', category: '구독', hasLogo: true, iconSlug: 'applemusic', defaultPrice: 8900, keywords: ['애플뮤직'] },
  { id: 'youtube-music', name: 'YouTube Music', category: '구독', hasLogo: true, iconSlug: 'youtubemusic', defaultPrice: 8690, keywords: ['유튜브뮤직'] },
  { id: 'melon', name: 'Melon', category: '구독', hasLogo: false, fallbackColor: '#00CD3C', defaultPrice: 10900, keywords: ['멜론'] },
  { id: 'genie', name: 'Genie', category: '구독', hasLogo: false, fallbackColor: '#3A3AF5', defaultPrice: 8400, keywords: ['지니', '지니뮤직'] },
  { id: 'flo', name: 'FLO', category: '구독', hasLogo: false, fallbackColor: '#3D1DFF', defaultPrice: 7900, keywords: ['플로'] },
  { id: 'vibe', name: 'VIBE', category: '구독', hasLogo: false, fallbackColor: '#FF3162', defaultPrice: 8500, keywords: ['바이브', '네이버바이브'] },
  { id: 'bugs', name: 'Bugs', category: '구독', hasLogo: false, fallbackColor: '#FF5A2C', defaultPrice: 8690, keywords: ['벅스'] },
  { id: 'tidal', name: 'TIDAL', category: '구독', hasLogo: true, iconSlug: 'tidal', defaultPrice: 10990, keywords: ['타이달'] },
  { id: 'deezer', name: 'Deezer', category: '구독', hasLogo: true, iconSlug: 'deezer', defaultPrice: 10990, keywords: ['디저'] },

  // ── AI ──
  { id: 'chatgpt-plus', name: 'ChatGPT Plus', category: '구독', hasLogo: false, fallbackColor: '#10A37F', defaultPrice: 29000, keywords: ['챗지피티', 'gpt', 'openai', '오픈에이아이'] },
  { id: 'claude-pro', name: 'Claude Pro', category: '구독', hasLogo: true, iconSlug: 'claude', defaultPrice: 29000, keywords: ['클로드', 'anthropic'] },
  { id: 'gemini-advanced', name: 'Gemini Advanced', category: '구독', hasLogo: true, iconSlug: 'googlegemini', defaultPrice: 29000, keywords: ['제미나이', '제미니', 'google'] },
  { id: 'perplexity-pro', name: 'Perplexity Pro', category: '구독', hasLogo: true, iconSlug: 'perplexity', defaultPrice: 29000, keywords: ['퍼플렉시티'] },
  { id: 'copilot-pro', name: 'Microsoft Copilot Pro', category: '구독', hasLogo: true, iconSlug: 'githubcopilot', defaultPrice: 29000, keywords: ['코파일럿', 'copilot'] },
  { id: 'github-copilot', name: 'GitHub Copilot', category: '구독', hasLogo: true, iconSlug: 'githubcopilot', defaultPrice: 13000, keywords: ['깃허브코파일럿'] },
  { id: 'wrtn', name: '뤼튼', category: '구독', hasLogo: false, fallbackColor: '#5C4EFF', defaultPrice: 14900, keywords: ['wrtn', '뤼튼'] },

  // ── 생산성 / 클라우드 ──
  { id: 'google-one', name: 'Google One', category: '구독', hasLogo: true, iconSlug: 'google', defaultPrice: 2400, keywords: ['구글원'] },
  { id: 'google-drive', name: 'Google Drive', category: '구독', hasLogo: true, iconSlug: 'googledrive', defaultPrice: 2400, keywords: ['구글드라이브'] },
  { id: 'icloud', name: 'iCloud+', category: '구독', hasLogo: true, iconSlug: 'icloud', defaultPrice: 1100, keywords: ['아이클라우드'] },
  { id: 'ms365', name: 'Microsoft 365', category: '구독', hasLogo: false, fallbackColor: '#D83B01', defaultPrice: 8900, keywords: ['마이크로소프트365', '오피스365', 'office'] },
  { id: 'adobe-cc', name: 'Adobe Creative Cloud', category: '구독', hasLogo: false, fallbackColor: '#DA1F26', defaultPrice: 24000, keywords: ['어도비', 'adobe', '포토샵'] },
  { id: 'notion', name: 'Notion', category: '구독', hasLogo: true, iconSlug: 'notion', defaultPrice: 11000, keywords: ['노션'] },
  { id: 'notion-ai', name: 'Notion AI', category: '구독', hasLogo: true, iconSlug: 'notion', defaultPrice: 13000, keywords: ['노션에이아이'] },
  { id: 'dropbox', name: 'Dropbox', category: '구독', hasLogo: true, iconSlug: 'dropbox', defaultPrice: 11900, keywords: ['드롭박스'] },
  { id: 'figma', name: 'Figma', category: '구독', hasLogo: true, iconSlug: 'figma', defaultPrice: 16000, keywords: ['피그마'] },
  { id: 'evernote', name: 'Evernote', category: '구독', hasLogo: true, iconSlug: 'evernote', defaultPrice: 10900, keywords: ['에버노트'] },
  { id: 'todoist', name: 'Todoist', category: '구독', hasLogo: true, iconSlug: 'todoist', defaultPrice: 5000, keywords: ['투두이스트'] },
  { id: 'grammarly', name: 'Grammarly', category: '구독', hasLogo: true, iconSlug: 'grammarly', defaultPrice: 16000, keywords: ['그래머리'] },
  { id: 'naver-cloud', name: '네이버 MYBOX', category: '구독', hasLogo: true, iconSlug: 'naver', defaultPrice: 3300, keywords: ['네이버클라우드', '마이박스'] },

  // ── 커머스 멤버십 ──
  { id: 'coupang-wow', name: '쿠팡 와우', category: '구독', hasLogo: false, fallbackColor: '#EF2528', defaultPrice: 7890, keywords: ['쿠팡와우', 'coupang'] },
  { id: 'naver-plus', name: '네이버플러스 멤버십', category: '구독', hasLogo: true, iconSlug: 'naver', defaultPrice: 4900, keywords: ['네이버플러스', '멤버십'] },
  { id: 'baemin-club', name: '배민클럽', category: '구독', hasLogo: false, fallbackColor: '#2AC1BC', defaultPrice: 3990, keywords: ['배민', '배달의민족'] },
  { id: 'ssg-universe', name: '신세계 유니버스', category: '구독', hasLogo: false, fallbackColor: '#E60012', defaultPrice: 4900, keywords: ['신세계', 'ssg'] },

  // ── 교육 / 독서 ──
  { id: 'class101', name: '클래스101', category: '교육', hasLogo: false, fallbackColor: '#FF5A5F', defaultPrice: 19900, keywords: ['클래스101', 'class101'] },
  { id: 'millie', name: '밀리의 서재', category: '교육', hasLogo: false, fallbackColor: '#1D3EFF', defaultPrice: 9900, keywords: ['밀리', '밀리의서재'] },
  { id: 'ridi-select', name: '리디셀렉트', category: '교육', hasLogo: false, fallbackColor: '#1F8CE6', defaultPrice: 9900, keywords: ['리디', '리디셀렉트'] },
  { id: 'willa', name: '윌라', category: '교육', hasLogo: false, fallbackColor: '#00A98F', defaultPrice: 9900, keywords: ['윌라', '오디오북'] },
  { id: 'speak', name: 'Speak (스픽)', category: '교육', hasLogo: false, fallbackColor: '#5B21B6', defaultPrice: 19900, keywords: ['스픽', 'speak', '영어'] },
  { id: 'santa-toeic', name: '산타토익', category: '교육', hasLogo: false, fallbackColor: '#FF6B00', defaultPrice: 33000, keywords: ['산타', '토익'] },
  { id: 'yanadoo', name: '야나두', category: '교육', hasLogo: false, fallbackColor: '#00C4B3', defaultPrice: 19900, keywords: ['야나두', '영어'] },
  { id: 'siwonschool', name: '시원스쿨', category: '교육', hasLogo: false, fallbackColor: '#1B62F6', defaultPrice: 29900, keywords: ['시원스쿨'] },
  { id: 'udemy', name: 'Udemy', category: '교육', hasLogo: true, iconSlug: 'udemy', defaultPrice: 19000, keywords: ['유데미'] },
  { id: 'coursera', name: 'Coursera', category: '교육', hasLogo: true, iconSlug: 'coursera', defaultPrice: 59000, keywords: ['코세라'] },
  { id: 'audible', name: 'Audible', category: '교육', hasLogo: true, iconSlug: 'audible', defaultPrice: 14900, keywords: ['오디블'] },
  { id: 'inflearn', name: '인프런', category: '교육', hasLogo: false, fallbackColor: '#00C471', defaultPrice: 33000, keywords: ['인프런', 'inflearn'] },

  // ── 통신 ──
  { id: 'skt', name: 'SKT', category: '통신', hasLogo: false, fallbackColor: '#EA1917', defaultPrice: 55000, keywords: ['에스케이텔레콤', 'skt', 'sk텔레콤'] },
  { id: 'kt', name: 'KT', category: '통신', hasLogo: false, fallbackColor: '#E60012', defaultPrice: 55000, keywords: ['케이티', 'kt', '올레'] },
  { id: 'lgu', name: 'LG U+', category: '통신', hasLogo: false, fallbackColor: '#E6007E', defaultPrice: 55000, keywords: ['엘지유플러스', 'lgu', 'uplus'] },
  { id: 'kt-internet', name: 'KT 인터넷', category: '통신', hasLogo: false, fallbackColor: '#E60012', defaultPrice: 33000, keywords: ['케이티인터넷', 'kt인터넷', '기가인터넷'] },
  { id: 'skb-internet', name: 'SK브로드밴드', category: '통신', hasLogo: false, fallbackColor: '#EA1917', defaultPrice: 33000, keywords: ['sk브로드밴드', '인터넷'] },
  { id: 'lg-internet', name: 'LG U+ 인터넷', category: '통신', hasLogo: false, fallbackColor: '#E6007E', defaultPrice: 33000, keywords: ['엘지인터넷', '인터넷'] },
  { id: 'kt-mmobile', name: 'KT M모바일', category: '통신', hasLogo: false, fallbackColor: '#E60012', defaultPrice: 19000, keywords: ['알뜰폰', 'ktm모바일'] },
  { id: 'sk-7mobile', name: 'SK 7모바일', category: '통신', hasLogo: false, fallbackColor: '#EA1917', defaultPrice: 19000, keywords: ['알뜰폰', '7모바일'] },
  { id: 'u-mobile', name: '유모바일', category: '통신', hasLogo: false, fallbackColor: '#E6007E', defaultPrice: 15000, keywords: ['알뜰폰', 'u모바일'] },
  { id: 'mobing', name: '모빙', category: '통신', hasLogo: false, fallbackColor: '#5B8DEF', defaultPrice: 9900, keywords: ['알뜰폰', 'mobing'] },
  { id: 'freet', name: '프리티', category: '통신', hasLogo: false, fallbackColor: '#7C5CFF', defaultPrice: 8900, keywords: ['알뜰폰', 'freet'] },

  // ── 보험 ──
  { id: 'ins-health', name: '실손의료보험', category: '보험', hasLogo: false, fallbackColor: '#0F62FE', defaultPrice: 35000, keywords: ['실비', '실손', '의료'] },
  { id: 'ins-cancer', name: '암보험', category: '보험', hasLogo: false, fallbackColor: '#1155CC', defaultPrice: 45000, keywords: ['암', '진단'] },
  { id: 'ins-life', name: '종신보험', category: '보험', hasLogo: false, fallbackColor: '#0B4F9E', defaultPrice: 90000, keywords: ['종신', '생명'] },
  { id: 'ins-car', name: '자동차보험', category: '보험', hasLogo: false, fallbackColor: '#2E5AAC', defaultPrice: 65000, keywords: ['자동차', '차보험'] },
  { id: 'ins-dental', name: '치아보험', category: '보험', hasLogo: false, fallbackColor: '#3D7EBF', defaultPrice: 22000, keywords: ['치아', '치과'] },
  { id: 'ins-pet', name: '펫보험', category: '보험', hasLogo: false, fallbackColor: '#5A9BD8', defaultPrice: 25000, keywords: ['펫', '반려동물'] },
  { id: 'ins-fire', name: '화재/주택보험', category: '보험', hasLogo: false, fallbackColor: '#1F5FA6', defaultPrice: 15000, keywords: ['화재', '주택'] },
  { id: 'ins-travel', name: '여행자보험', category: '보험', hasLogo: false, fallbackColor: '#4A86C7', defaultPrice: 12000, keywords: ['여행'] },

  // ── 렌탈 ──
  { id: 'coway', name: '코웨이', category: '렌탈', hasLogo: false, fallbackColor: '#00A0E9', defaultPrice: 32900, keywords: ['coway', '정수기', '공기청정기'] },
  { id: 'chungho', name: '청호나이스', category: '렌탈', hasLogo: false, fallbackColor: '#0072BC', defaultPrice: 29900, keywords: ['청호', '정수기'] },
  { id: 'skmagic', name: 'SK매직', category: '렌탈', hasLogo: false, fallbackColor: '#EA1917', defaultPrice: 27900, keywords: ['sk매직', '정수기', '식기세척기'] },
  { id: 'cuckoo', name: '쿠쿠', category: '렌탈', hasLogo: false, fallbackColor: '#E4002B', defaultPrice: 26900, keywords: ['쿠쿠', '정수기', '밥솥'] },
  { id: 'lg-care', name: 'LG 케어솔루션', category: '렌탈', hasLogo: false, fallbackColor: '#A50034', defaultPrice: 35900, keywords: ['엘지', '케어솔루션', '가전'] },
  { id: 'bodyfriend', name: '바디프랜드', category: '렌탈', hasLogo: false, fallbackColor: '#111111', defaultPrice: 49900, keywords: ['안마의자', 'bodyfriend'] },
  { id: 'hyundai-rental', name: '현대렌탈케어', category: '렌탈', hasLogo: false, fallbackColor: '#002C5F', defaultPrice: 28900, keywords: ['현대', '렌탈'] },

  // ── 운동 / 헬스 ──
  { id: 'gym', name: '헬스장', category: '운동', hasLogo: false, fallbackColor: '#FF6B35', defaultPrice: 79000, keywords: ['헬스', '피트니스', 'gym'] },
  { id: 'pilates', name: '필라테스', category: '운동', hasLogo: false, fallbackColor: '#E8639A', defaultPrice: 150000, keywords: ['필라테스'] },
  { id: 'yoga', name: '요가', category: '운동', hasLogo: false, fallbackColor: '#8E7CC3', defaultPrice: 120000, keywords: ['요가'] },
  { id: 'crossfit', name: '크로스핏', category: '운동', hasLogo: false, fallbackColor: '#111111', defaultPrice: 180000, keywords: ['크로스핏'] },
  { id: 'swimming', name: '수영', category: '운동', hasLogo: false, fallbackColor: '#00A9CE', defaultPrice: 90000, keywords: ['수영'] },
  { id: 'climbing', name: '클라이밍', category: '운동', hasLogo: false, fallbackColor: '#F2A900', defaultPrice: 99000, keywords: ['클라이밍', '암벽'] },
  { id: 'golf-lesson', name: '골프 레슨', category: '운동', hasLogo: false, fallbackColor: '#2E7D32', defaultPrice: 250000, keywords: ['골프', '스크린골프'] },
  { id: 'pt', name: 'PT (개인레슨)', category: '운동', hasLogo: false, fallbackColor: '#FF6B35', defaultPrice: 220000, keywords: ['pt', '퍼스널트레이닝'] },
  { id: 'twenty', name: '트웬티(홈트)', category: '운동', hasLogo: false, fallbackColor: '#7B61FF', defaultPrice: 14900, keywords: ['홈트', '홈트레이닝'] },

  // ── 주거 ──
  { id: 'rent-monthly', name: '월세', category: '주거', hasLogo: false, fallbackColor: '#3E4C59', defaultPrice: 500000, keywords: ['월세', '임대료'] },
  { id: 'management-fee', name: '관리비', category: '주거', hasLogo: false, fallbackColor: '#52616B', defaultPrice: 150000, keywords: ['관리비', '아파트'] },
  { id: 'electricity', name: '전기요금', category: '주거', hasLogo: false, fallbackColor: '#FFB300', defaultPrice: 45000, keywords: ['전기', '한전'] },
  { id: 'gas', name: '가스요금', category: '주거', hasLogo: false, fallbackColor: '#FB8C00', defaultPrice: 35000, keywords: ['가스', '도시가스'] },
  { id: 'water', name: '수도요금', category: '주거', hasLogo: false, fallbackColor: '#039BE5', defaultPrice: 18000, keywords: ['수도', '상수도'] },
  { id: 'loan', name: '대출 상환', category: '주거', hasLogo: false, fallbackColor: '#455A64', defaultPrice: 600000, keywords: ['대출', '이자', '상환'] },

  // ── 기타 ──
  { id: 'twitch', name: 'Twitch 구독', category: '기타', hasLogo: true, iconSlug: 'twitch', defaultPrice: 6900, keywords: ['트위치'] },
  { id: 'discord-nitro', name: 'Discord Nitro', category: '기타', hasLogo: true, iconSlug: 'discord', defaultPrice: 13000, keywords: ['디스코드', '니트로'] },
  { id: 'nordvpn', name: 'NordVPN', category: '기타', hasLogo: true, iconSlug: 'nordvpn', defaultPrice: 5000, keywords: ['노드vpn', 'vpn'] },
  { id: 'expressvpn', name: 'ExpressVPN', category: '기타', hasLogo: true, iconSlug: 'expressvpn', defaultPrice: 13000, keywords: ['익스프레스vpn', 'vpn'] },
  { id: 'surfshark', name: 'Surfshark', category: '기타', hasLogo: true, iconSlug: 'surfshark', defaultPrice: 3500, keywords: ['서프샤크', 'vpn'] },
  { id: 'newspaper', name: '신문 구독', category: '기타', hasLogo: false, fallbackColor: '#37474F', defaultPrice: 20000, keywords: ['신문'] },
  { id: 'coffee-subscription', name: '커피 구독', category: '기타', hasLogo: false, fallbackColor: '#795548', defaultPrice: 39000, keywords: ['커피', '구독'] },
  { id: 'flower-subscription', name: '꽃 구독', category: '기타', hasLogo: false, fallbackColor: '#EC407A', defaultPrice: 25000, keywords: ['꽃', '플라워'] },
  { id: 'etc-custom', name: '기타 (직접 입력)', category: '기타', hasLogo: false, fallbackColor: '#8B95A1', defaultPrice: 0, keywords: ['기타', '직접입력', '커스텀'] },
];

/** brand-appropriate fallback color used when nothing else is known */
export const DEFAULT_FALLBACK_COLOR = '#8B95A1';
