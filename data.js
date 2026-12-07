// ─────────────────────────────────────────────────────────────
//  자료실 설정과 자료 목록 — 이 파일만 고치면 사이트가 바뀝니다.
//  index.html 은 건드리지 않아도 됩니다.
// ─────────────────────────────────────────────────────────────

// 1) 내 정보 — 머리글과 바닥글, 「제안하기」 메일에 쓰입니다.
const SITE = {
  owner: "내 이름",                       // 예: "홍길동 선생님"
  badge: "📚 우리 반 수업 자료실",          // 맨 위 작은 이름표
  titleA: "수업이 쌓이는",                  // 제목 앞부분
  titleB: "자료 아카이브",                  // 제목 뒷부분(색이 들어갑니다)
  subtitle: "웹교과서, 수업 교안, 실습 웹앱, 활동지를 한곳에 모았습니다. 카드를 누르면 새 탭에서 열립니다.",
  email: "",                               // 문의·제안 받을 메일 (비워 두면 제안 단추가 숨겨집니다)
  github: "",                              // 예: "https://github.com/내아이디" (비우면 숨김)
  license: "학교 수업 목적이면 자유롭게 쓰세요. 재배포·상업적 이용은 먼저 문의해 주세요.",
  newDays: 21,                             // 업데이트가 이 날수 안이면 NEW 표시
};

// 2) 자료 종류 — 카드 오른쪽 위 이름표. 마음대로 더하거나 바꿔도 됩니다.
const KINDS = {
  textbook: { label: "웹교과서", icon: "📘" },
  note:     { label: "교안 노트", icon: "📝" },
  app:      { label: "웹앱",     icon: "🧪" },
  sheet:    { label: "활동지",   icon: "🗂️" },
  slide:    { label: "슬라이드", icon: "🎞️" },
  tool:     { label: "교실 도구", icon: "🧰" },
};

// 3) 영역(칸) — 화면에 이 순서대로 나옵니다.
//    id: 영문 짧은 이름 · name: 칸 제목 · chip: 거르기 단추 글자 · color: 칸 색
const CATEGORIES = [
  { id: "textbook",  name: "웹교과서",             chip: "웹교과서",      color: "#2f6b5a", desc: "과목별 온라인 교과서" },
  { id: "note",      name: "수업 교안 노트",        chip: "교안 노트",     color: "#7a4fc4", desc: "차시별 수업 흐름과 판서 노트" },
  { id: "system",    name: "컴퓨팅 시스템",         chip: "컴퓨팅 시스템", color: "#1f7a8c", desc: "하드웨어·운영체제·네트워크" },
  { id: "data",      name: "데이터",               chip: "데이터",        color: "#d0662f", desc: "데이터 표현·수집·분석·시각화" },
  { id: "algo",      name: "알고리즘과 프로그래밍", chip: "프로그래밍",    color: "#3b5bdb", desc: "문제 해결과 파이썬 실습" },
  { id: "ai",        name: "인공지능",             chip: "인공지능",      color: "#c2417a", desc: "머신러닝·생성형 AI 실습" },
  { id: "culture",   name: "디지털 문화",          chip: "디지털 문화",   color: "#5f7a1f", desc: "정보 윤리·보안·개인정보" },
  { id: "class",     name: "교실·학급 운영",        chip: "교실·학급",     color: "#8a6d3b", desc: "자리 뽑기, 진로, 학급 활동" },
];

// 4) 자료 목록 — 한 줄에 하나씩 더하면 됩니다.
//    cat: 위 CATEGORIES 의 id · kind: 위 KINDS 의 키
//    updated: "YYYY-MM-DD" (고친 날짜를 적으면 NEW 표시와 최신순 정렬에 쓰입니다)
//    tags: 검색에 걸릴 낱말 · grade: 대상(선택) · extra: 추가 링크(선택, 예: 교사용 사본)
//    ⚠ 아래는 보기용 예시입니다. 내 자료로 바꿔 주세요.
const ITEMS = [
  { cat: "textbook", kind: "textbook", icon: "📊", title: "데이터 과학 웹교과서",
    desc: "데이터 과학 과목 전 단원을 웹 페이지로 정리한 온라인 교과서",
    url: "https://example.com/", updated: "2026-11-30", tags: ["데이터 과학", "고2"], grade: "고2" },

  { cat: "note", kind: "note", icon: "🧠", title: "인공지능 기초 수업 노트",
    desc: "차시별 수업 흐름, 발문, 판서를 정리한 교사용 노트",
    url: "https://example.com/", updated: "2026-10-12", tags: ["인공지능", "교안"] },

  { cat: "system", kind: "app", icon: "🔢", title: "10진수 ↔ 2진수 변환기",
    desc: "자릿값 카드를 뒤집으며 진법 변환 원리를 익히는 학습 도구",
    url: "https://example.com/", updated: "2026-09-03", tags: ["진법", "자료 표현"] },

  { cat: "data", kind: "app", icon: "🌐", title: "공공 API 실습실",
    desc: "주소를 부르면 자료가 온다 — 공공 API로 데이터 수집해 보기",
    url: "https://example.com/", updated: "2026-11-25", tags: ["API", "데이터 수집"] },

  { cat: "data", kind: "sheet", icon: "🐧", title: "펭귄 데이터 전처리 활동지",
    desc: "결측치·이상치 처리와 정규화를 단계별로 기록하는 제출형 활동지",
    url: "https://example.com/", updated: "2026-08-20", tags: ["전처리", "판다스"],
    extra: { label: "교사용 사본 만들기", url: "https://example.com/" } },

  { cat: "algo", kind: "app", icon: "🐍", title: "파이썬 예외 처리 실습",
    desc: "일부러 오류를 내 보고 try·except 로 막아 보는 실습 웹앱",
    url: "https://example.com/", updated: "2026-12-01", tags: ["파이썬", "예외 처리"] },

  { cat: "ai", kind: "app", icon: "🤖", title: "머신러닝 빈칸 실습",
    desc: "scikit-learn 코드의 빈칸을 채우며 분류·회귀 흐름 익히기",
    url: "https://example.com/", updated: "2026-07-15", tags: ["머신러닝", "sklearn"] },

  { cat: "culture", kind: "app", icon: "🔐", title: "내 계정 지킴이",
    desc: "안전한 비밀번호 만들기와 계정 관리 습관을 점검하는 웹앱",
    url: "https://example.com/", updated: "2026-06-02", tags: ["보안", "개인정보"] },

  { cat: "class", kind: "tool", icon: "🪑", title: "랜덤 자리 뽑기",
    desc: "교실 배치를 그려 두고 버튼 하나로 자리를 뽑는 학급 도구",
    url: "https://example.com/", updated: "2026-03-02", tags: ["학급", "자리"] },
];
