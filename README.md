# 수업 자료 아카이브

내 수업 자료(웹교과서 · 교안 노트 · 실습 웹앱 · 활동지)를 영역별로 모아 보여 주는 한 페이지 자료실입니다.
설치나 빌드 없이 파일 두 개로 돌아갑니다.

| 파일 | 하는 일 |
|---|---|
| `data.js` | **내 정보와 자료 목록** — 평소에는 이 파일만 고칩니다 |
| `index.html` | 화면(디자인·검색·거르기). 건드리지 않아도 됩니다 |

## 1. 내 정보 바꾸기

`data.js` 맨 위 `SITE` 에서 이름, 제목, 메일, 깃허브 주소를 바꿉니다.
`email` 을 적으면 카드마다 **💡 제안** 단추가 생기고, 누르면 쓰기 틀이 채워진 메일 창이 열립니다.

## 2. 자료 더하기

`ITEMS` 에 한 덩어리를 복사해 붙이고 고칩니다.

```js
{ cat: "data", kind: "app", icon: "🌐", title: "공공 API 실습실",
  desc: "공공 API로 데이터 수집해 보기",
  url: "https://내아이디.github.io/api-practice/", updated: "2026-12-07",
  tags: ["API", "데이터 수집"] },
```

- `cat` — `CATEGORIES` 의 `id` (영역 칸)
- `kind` — `KINDS` 의 키 (`textbook`, `note`, `app`, `sheet`, `slide`, `tool`)
- `updated` — 고친 날짜. 최근 `newDays`(기본 21일) 안이면 **NEW** 가 붙고 「최근 업데이트순」에 위로 옵니다
- `extra` — 추가 단추(선택). 예: `extra: { label: "교사용 사본 만들기", url: "…/copy" }`

영역이나 종류를 새로 만들려면 `CATEGORIES`, `KINDS` 에 한 줄 더하면 됩니다. 자료가 없는 영역은 화면에 나오지 않습니다.

## 3. 미리 보기

`index.html` 을 더블클릭하면 브라우저에서 바로 열립니다.

## 4. 인터넷에 올리기 (GitHub Pages)

1. GitHub 에서 새 저장소를 만듭니다 (예: `class-archive`, Public).
2. 이 폴더의 `index.html`, `data.js`, `README.md` 를 올립니다 (웹에서 **Add file → Upload files**).
3. 저장소 **Settings → Pages → Branch: `main` / `(root)`** 를 고르고 Save.
4. 1~2분 뒤 `https://내아이디.github.io/class-archive/` 에서 열립니다.

> 저장소 이름을 `내아이디.github.io` 로 하면 주소가 `https://내아이디.github.io/` 로 짧아집니다.

## 편의 기능

- `/` 키 → 검색창, `Esc` → 검색어 지우기
- 거르기·검색 상태가 주소(`#cat=data&q=파이썬`)에 남아, 그 주소를 그대로 공유할 수 있습니다
- 인쇄하면 도구 줄 없이 자료 목록만 깔끔하게 나옵니다
