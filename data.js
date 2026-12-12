// ─────────────────────────────────────────────────────────────
//  자료실 설정과 자료 목록 — 이 파일만 고치면 사이트가 바뀝니다.
//  index.html 은 건드리지 않아도 됩니다.
// ─────────────────────────────────────────────────────────────

// 1) 내 정보 — 머리글과 바닥글, 「제안하기」 메일에 쓰입니다.
const SITE = {
  owner: "Yoonho Ji",
  badge: "📚 Yoonho Ji의 수업 자료실",
  titleA: "수업이 쌓이는",
  titleB: "자료 아카이브",
  subtitle: "정보·인공지능 수업에서 직접 만들어 쓴 웹 교안, 실습 웹앱, 수업 게임, 교사 업무 도구를 한곳에 모았습니다. 카드를 누르면 새 탭에서 열립니다.",
  email: "yoonhojiji@gmail.com",
  github: "https://github.com/unono915",
  issues: "https://github.com/unono915/class-archive/issues",   // 「제안」이 이슈로 쌓이는 곳 (비우면 이슈 단추를 숨김)
  tagline: "정보교육 웹 자료 모음",           // 바닥글 첫 줄 « © 이름 · 여기 »
  hosting: "자료는 GitHub Pages(unono915.github.io)로 제공되며, 제안은 GitHub Issues에 기록됩니다.",
  license: "학교 수업 목적이면 자유롭게 쓰세요. 재배포·상업적 이용은 먼저 문의해 주세요.",
  newDays: 21,                             // 업데이트가 이 날수 안이면 NEW 표시
};

// 2) 자료 종류 — 카드 오른쪽 위 이름표. 마음대로 더하거나 바꿔도 됩니다.
const KINDS = {
  deck:     { label: "웹 교안",   icon: "🎞️" },
  app:      { label: "웹앱",     icon: "🧪" },
  game:     { label: "수업 게임", icon: "🎮" },
  program:  { label: "윈도우 앱", icon: "💾" },
  guide:    { label: "연수 자료", icon: "📝" },
  gallery:  { label: "갤러리",   icon: "🖼️" },
  tool:     { label: "도구·스킬", icon: "🛠️" },
};

// 3) 영역(칸) — 화면에 이 순서대로 나옵니다.
//    id: 영문 짧은 이름 · name: 칸 제목 · chip: 거르기 단추 글자 · color: 칸 색
const CATEGORIES = [
  { id: "deck",    name: "웹 교안",              chip: "웹 교안",     color: "#7a4fc4", desc: "발표용으로 움직이는 웹 슬라이드 교안" },
  { id: "ai",      name: "인공지능",             chip: "인공지능",    color: "#c2417a", desc: "생성형 AI·프롬프트·머신러닝·탐색" },
  { id: "algo",    name: "프로그래밍",           chip: "프로그래밍",  color: "#3b5bdb", desc: "파이썬·VPython 실습" },
  { id: "teacher", name: "교사 업무 도구·연수",   chip: "교사 도구",   color: "#8a6d3b", desc: "선생님의 시간을 아끼는 도구와 연수 자료" },
  { id: "student", name: "학생 작품·활동",        chip: "학생 활동",   color: "#2f6b5a", desc: "학생 작품 갤러리와 사고력 활동" },
  { id: "vibe",    name: "바이브코딩",           chip: "바이브코딩",  color: "#d9480f", desc: "말로 만드는 코딩 — 스킬과 웹 실험" },
  { id: "misc",    name: "잡동사니 게임",        chip: "잡동사니 게임", color: "#495057", desc: "수업 밖에서 만든 잡다한 게임 실험" },
];

// 4) 자료 목록 — 한 줄에 하나씩 더하면 됩니다.
//    cat: 위 CATEGORIES 의 id · kind: 위 KINDS 의 키
//    updated: "YYYY-MM-DD" (고친 날짜를 적으면 NEW 표시와 최신순 정렬에 쓰입니다)
//    tags: 검색에 걸릴 낱말 · extra: 추가 링크(선택)
const ITEMS = [
  // ── 웹 교안
  { cat: "deck", kind: "deck", icon: "🚀", title: "나도 해보자! 바이브 코딩",
    desc: "말로 만드는 코딩, 바이브 코딩을 10차시로 배우는 발표용 움직이는 웹 교안",
    url: "https://unono915.github.io/vibe-coding-web-deck/", updated: "2026-11-30", tags: ["바이브 코딩", "10차시", "생성형 AI"] },
  { cat: "deck", kind: "deck", icon: "🧠", title: "암묵지 AI",
    desc: "말로 다 설명하기 어려운 '암묵지'와 AI를 다룬 발표용 웹 교안",
    url: "https://unono915.github.io/tacit-ai-deck/", updated: "2026-11-26", tags: ["암묵지", "발표"] },

  // ── 인공지능
  { cat: "ai", kind: "game", icon: "🔭", title: "예측 관측소",
    desc: "기울기와 결정 경계를 직접 맞춰 보며 회귀·분류와 과적합을 체험하는 브라우저 학습 게임",
    url: "https://unono915.github.io/ml-observatory/", updated: "2026-12-08", tags: ["회귀", "분류", "과적합", "머신러닝"] },
  { cat: "ai", kind: "app", icon: "📈", title: "프롬프트 레벨업",
    desc: "말로 설명하고, 실행해 보고, 고쳐 가며 키우는 프롬프트 실력",
    url: "https://prompt-levelup.vercel.app", updated: "2026-12-05", tags: ["프롬프트", "생성형 AI"] },
  { cat: "ai", kind: "game", icon: "⚔️", title: "프롬프트 아레나",
    desc: "프롬프트 6요소로 AI를 움직이는 인공지능 기초 수업용 게임. 파이썬 디버그 아레나도 함께",
    url: "https://prompt-arena-sigma.vercel.app/", updated: "2026-11-21", tags: ["프롬프트", "인공지능 기초", "Solar", "디버깅"] },
  { cat: "ai", kind: "app", icon: "🎯", title: "Roboflow 프로젝트 — 객체 인식 직캠 만들기",
    desc: "Roboflow로 특정 인물을 찾는 객체 탐지 모델을 만들고 탐지 좌표를 직캠 제작에 연결하는 실습. 2026 AI교육 연수 포트폴리오에 기록",
    url: "https://2026school-six.vercel.app", updated: "2026-10-16", tags: ["Roboflow", "객체 탐지", "연수"] },
  { cat: "ai", kind: "app", icon: "🦾", title: "AI 로봇팔 컨트롤러",
    desc: "Teachable Machine 이미지 모델로 아두이노 로봇팔을 움직이는 피지컬 AI 수업용 웹앱",
    url: "https://unono915.github.io/teachable_arduino/", updated: "2026-07-16", tags: ["아두이노", "Web Serial", "피지컬 컴퓨팅"] },
  { cat: "ai", kind: "app", icon: "📷", title: "티처블 머신 행동 설정 도우미",
    desc: "Teachable Machine 이미지 분류 모델의 라벨별 행동을 정하고 웹캠으로 바로 테스트",
    url: "https://unono915.github.io/teachable_agent/", updated: "2026-06-24", tags: ["Teachable Machine", "이미지 분류", "웹캠"] },
  { cat: "ai", kind: "game", icon: "🦓", title: "아인슈타인 퍼즐",
    desc: "단서를 하나씩 따져 얼룩말을 키우는 집을 찾는 추론 퍼즐 (2학년 인공지능 기초)",
    url: "https://unono915.github.io/Einstein_puzzle/", updated: "2025-10-29", tags: ["추론", "논리", "인공지능 기초"] },
  { cat: "ai", kind: "game", icon: "🐺", title: "늑대, 양, 양배추 강 건너기",
    desc: "고전 강 건너기 문제로 상태와 탐색을 체험하는 퍼즐",
    url: "https://unono915.github.io/Wolf_Sheep_Cabbage/", updated: "2025-10-29", tags: ["탐색", "상태 공간", "문제 해결"] },
  { cat: "ai", kind: "app", icon: "🧭", title: "워드투벡터 시각화 탐험기",
    desc: "단어가 벡터 공간에 어떻게 놓이는지 눈으로 보며 Word2Vec 원리를 탐험",
    url: "https://unono915.github.io/word2vec-simulator/", updated: "2025-06-05", tags: ["Word2Vec", "임베딩", "자연어 처리"] },

  // ── 프로그래밍
  { cat: "algo", kind: "game", icon: "🔧", title: "버그빌 수리공 — 파이썬으로 고치는 마을",
    desc: "진짜 파이썬 코드를 고쳐 마을을 되살리는 고1 파이썬 문법 복습·응용 게임. 학생 코드는 브라우저에서 실제 파이썬(Pyodide)으로 실행됩니다",
    url: "https://unono915.github.io/bugville-python/", updated: "2026-12-08", tags: ["파이썬", "문법 복습", "디버깅", "Pyodide"] },
  { cat: "algo", kind: "app", icon: "⌨️", title: "VPython 코드 타자 연습",
    desc: "VPython 코드에 실제로 나오는 단어와 기호로 영타를 연습. 연습 기록이 선생님께 전달됩니다",
    url: "https://unono915.github.io/VPython_Typing_Lab/", updated: "2026-08-21", tags: ["타자", "VPython", "코딩 기초"] },
  { cat: "algo", kind: "app", icon: "🧪", title: "VPython 시뮬레이션 스튜디오",
    desc: "설치 없이 브라우저에서 Web VPython 3D 시뮬레이션을 만들고 실행·저장·공유",
    url: "https://unono915.github.io/AI_E_LAP_Simulation/", updated: "2026-08-13", tags: ["VPython", "3D", "시뮬레이션", "물리"] },
  { cat: "algo", kind: "app", icon: "🐍", title: "파이비쥬얼 — 파이썬 시각화 도구",
    desc: "코드를 실행하며 변수 변화와 실행 흐름을 한눈에 보는 파이썬 문법 학습 도구",
    url: "https://unono915.github.io/py_visualize/", updated: "2026-04-15", tags: ["파이썬", "변수", "실행 흐름"] },

  // ── 교사 업무 도구·연수
  { cat: "teacher", kind: "program", icon: "✂️", title: "UtoV — 유튜브 구간 저장",
    desc: "유튜브 주소를 넣고 시작과 끝을 집으면 그 구간만 잘라 저장하는 무료 윈도우 프로그램",
    url: "https://unono915.github.io/UtoV/", updated: "2026-11-30", tags: ["유튜브", "영상 편집", "윈도우"] },
  { cat: "teacher", kind: "program", icon: "☎️", title: "쌤서치 — 교직원 내선 검색",
    desc: "왼쪽 Alt 두 번으로 여는 우리 학교 내선 검색. 엑셀 명단을 한 번 등록하면 이름·부서·번호로 바로 찾기",
    url: "https://ssemsearch.vercel.app", updated: "2026-10-06", tags: ["내선", "업무", "윈도우"] },
  { cat: "teacher", kind: "program", icon: "📎", title: "senDock — 윈도우 파일 첨부 도우미",
    desc: "폴더를 오가며 찾은 자료를 펠리컨 바구니에 잠깐 모아 두고 필요한 순간 꺼내 쓰는, 선생님 곁의 작은 파일 바구니 (Windows용, 미리보기 0.1.2)",
    url: "https://sendock.vercel.app", updated: "2026-10-02", tags: ["윈도우", "파일 첨부", "Electron"] },

  // ── 학생 작품·활동
  { cat: "student", kind: "gallery", icon: "🏆", title: "2025 정보·AI 윤리 포스터 갤러리",
    desc: "생성형 AI를 활용한 정보·AI 윤리 포스터 제작 대회 수상작과 참여작 갤러리",
    url: "https://2025-ai-ethics-poster-gallery.vercel.app", updated: "2026-01-07", tags: ["AI 윤리", "포스터", "대회"] },

  // ── 바이브코딩
  { cat: "vibe", kind: "tool", icon: "🧩", title: "Animated Web Deck — 움직이는 웹 교안 스킬",
    desc: "일러스트와 모션이 있는 브라우저 발표 교안을 제작하는 에이전트 스킬. Codex·Claude Code에 설치해 씁니다",
    url: "https://github.com/unono915/animated-web-deck", updated: "2026-11-26", tags: ["바이브 코딩", "스킬", "웹 교안", "Claude Code"] },
  { cat: "vibe", kind: "app", icon: "✨", title: "Shaders Showcase — WebGPU 셰이더 예제",
    desc: "WebGPU 셰이더 이펙트를 React 컴포넌트로 조합한 11가지 활용 패턴을 한 페이지에 모은 예제",
    url: "https://shaders-showcase-kappa.vercel.app", updated: "2026-10-08", tags: ["WebGPU", "셰이더", "React", "Vite"] },

  // ── 잡동사니 게임
  { cat: "misc", kind: "game", icon: "🌆", title: "Neon Deadzone — 3D 생존 슈터",
    desc: "Three.js와 TypeScript로 만든 PC 브라우저용 3D 생존 슈팅 게임. 드론이 점령한 도시에서 중계기를 복구하고 중앙 제어 AI에 도전",
    url: "https://unono915.github.io/neon-deadzone/", updated: "2026-11-11", tags: ["Three.js", "3D", "슈팅", "TypeScript"] },
  { cat: "misc", kind: "game", icon: "🏫", title: "Campus 404 — 3D 캠퍼스 홈페이지",
    desc: "3D 학교 공간을 직접 이동하며 수업·공지·프로젝트·자료실을 탐색하는 인터랙티브 홈페이지",
    url: "https://unono915.github.io/threejs_game_homepage_design/", updated: "2026-06-22", tags: ["Three.js", "3D", "홈페이지"] },
];
