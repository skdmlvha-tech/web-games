# 무료 웹게임 3종 (web-games)

설치·결제·외부 API 없이 동작하는 **단일 HTML 파일** 게임 3개와 포털 랜딩 페이지입니다.
모든 그래픽은 Canvas 2D로 절차적으로 그리거나 CSS로 구성하고, 모든 소리는 Web Audio API로 합성합니다.
외부 이미지·폰트·스크립트·CDN 요청이 **0건**이라 오프라인에서도 그대로 동작합니다.

```
web-games/
├─ index.html                      포털(랜딩) 페이지 — 세 게임으로 연결
├─ alggagi/index.html              게임 1: 물리 알까기 (테마 3종 · 1P 스테이지 8종 / 2P 로컬 대전)
├─ hex-tetris/index.html           게임 2: 헥사 테트리스 (칼퇴 모드 ↔ 네온 아케이드 · 엑셀 위장)
├─ night-switchboard/              게임 3: The Night Switchboard (1994 심야 전화 교환대 · 무료 데모 = 1~2일차)
│  ├─ index.html                   무료 데모 빌드 (Night 1~2 · 테이프 3개 · localStorage 저장)
│  ├─ preview.jpg                  포털 카드용 실제 플레이 화면 (1600×1000)
│  ├─ promo.md                     itch.io / Reddit / X / Shorts 영문 홍보 카피
│  └─ .build/                      소스 + 빌드/테스트 스크립트 (아래 7번)
├─ preview-alggagi.jpg             실제 플레이 스크린샷 (포털 카드용, 직장인 테마)
├─ preview-hex-tetris.jpg          실제 플레이 스크린샷 (포털 카드용, 칼퇴 모드)
└─ README.md                       이 문서
```

전체 용량은 약 **360KB** 수준입니다(스크린샷 2장 포함, 이 중 240KB가 이미지). 빌드 과정이 없습니다.

---

## 0-1. 직장인 바이럴 테마 (2026-12-17 추가)

두 게임 모두 **테마(스킨) 토글**을 갖추었습니다. 테마 선택은 `localStorage`(`alggagi.theme`, `hexa.theme`)에
저장되어 다시 열어도 유지됩니다. 게임성·물리·판정 로직은 테마와 무관하게 동일합니다.

### 물리 알까기 — 스킨 3종
| 테마 | 내용 |
|---|---|
| 💼 **팀장 vs 신입** (기본·추천) | 내 돌=신입(흰 사원증·이름표), 상대=팀장(안경·커피잔·이름표). 타격/아웃 시 말풍선 토스트("확인했습니다!", "회의 소집!", "칼퇴!", "연차 씁니다!"), 결과·공유 문구에 "오늘 팀장님 N번 날리고 칼퇴 성공!" |
| 🖤 **클래식 흑백** | 기존 오리지널 흑돌/백돌 그대로 (말풍선 없음) |
| 🐱 **냥 vs 멍** | 고양이(수염·분홍 코·냥 태그) vs 강아지(처진 귀·혀·멍 태그) |

- 테마 선택 위치: **시작 화면**(스테이지 그리드 아래)와 **일시정지 화면**(계속하기 위).
- 돌 그림은 `makeStoneSprite()` + `drawCharacter()`가 Canvas2D로 직접 그립니다(외부 이미지 0장).
- 말풍선 문구·결과 문구는 `THEMES` 객체의 `hitMe/hitFoe/outMe/outFoe/combo/flavor/share`에서 수정합니다.

### 헥사 테트리스 — 칼퇴 모드 ↔ 네온 아케이드
| 모드 | 내용 |
|---|---|
| 💼 **칼퇴 모드** (기본) | 줄 클리어/콤보 시 직장인 멘트 팝업("보고서 순삭!", "회의 캔슬!", "칼퇴 콤보 ×2!", "월급루팡 성공!"), 레벨 대신 **직급**(인턴→사원→대리→과장→칼퇴요정)과 **퇴근 게이지**, 결과 카드·공유 문구에 "처리한 업무량 · 칼퇴 등급" |
| ⚡ **네온 아케이드** | 기존 오리지널 모드 (SCORE / LEVEL / COMBO) |

- 상단 **💼/⚡ 버튼**으로 토글합니다.
- **보스 키 (사장님 몰래 하기)**: 칼퇴 모드에서 상단 **📊 버튼** 또는 **B 키**를 누르면
  화면 전체가 `2026_Q4_매출실적_최종_v3.xlsx` **엑셀 실적표**로 순식간에 바뀌며 게임이 일시정지됩니다.
  다시 누르거나 `ESC`, 시트 하단의 `B · 복귀` 버튼으로 게임에 돌아옵니다(탭 제목도 엑셀 파일명으로 바뀜).
  엑셀 표의 빈 행은 화면 높이에 맞춰 자동으로 채워집니다(`fillBossRows()`).
- 표 수치는 예시 데이터입니다(합계·달성률 계산은 실제로 맞아떨어지게 넣었습니다). 수정은 `#boss` 내부 표에서.

---

## 0. 배포 완료 — 라이브 주소 (2026-12-17)

**GitHub Pages로 배포 중**입니다(저장소 `skdmlvha-tech/web-games`, `main` / `/ (root)` → 자동 배포).

- 포털: https://skdmlvha-tech.github.io/web-games/
- 물리 알까기: https://skdmlvha-tech.github.io/web-games/alggagi/
- 헥사 테트리스: https://skdmlvha-tech.github.io/web-games/hex-tetris/
- The Night Switchboard (무료 데모): https://skdmlvha-tech.github.io/web-games/night-switchboard/
  - 풀버전($2.99, 7 Nights · 12 Tapes · 4 Endings): https://skdmlvha.gumroad.com/l/night-switchboard

`main`에 푸시하면 1분 안에 자동 반영됩니다. 아래 2번은 저장소를 새로 만들거나 옮길 때를 위한 절차입니다.

---

## 1. 로컬에서 확인하기

```bash
cd web-games
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

`index.html`을 파일로 바로 열어도 게임은 실행되지만, GitHub Pages 배포를 기준으로 만들어졌으니
로컬 서버로 확인하는 편이 안전합니다. **확인 후 서버는 반드시 종료하세요** (`Ctrl+C`).

---

## 2. GitHub Pages 무료 배포 (권장, 비용 0원)

### 2-1. 새 공개 저장소 만들기 (이미 완료됨)
1. GitHub에서 **New repository** → 이름 `web-games` → **Public** → Create.
2. README·gitignore·license는 추가하지 않아도 됩니다(이 폴더에 이미 README가 있음).

### 2-2. 이 폴더를 그대로 올리기
```bash
cd web-games
git init
git add .
git commit -m "무료 웹게임 2종: 알까기, 헥사 테트리스"
git branch -M main
git remote add origin https://github.com/<본인계정>/web-games.git
git push -u origin main
```

### 2-3. Pages 켜기
저장소 → **Settings → Pages** →
- Source: **Deploy from a branch**
- Branch: **main** / 폴더 **/ (root)** → **Save**

1~2분 뒤 아래 주소로 열립니다(첫 배포는 최대 몇 분 소요):
```
https://<본인계정>.github.io/web-games/
https://<본인계정>.github.io/web-games/alggagi/
https://<본인계정>.github.io/web-games/hex-tetris/
```

> 저장소 이름을 `web-games`가 아닌 `<계정>.github.io`로 만들면 주소가 `https://<계정>.github.io/`가 됩니다.
> 나중에 커스텀 도메인을 붙이려면 Settings → Pages → Custom domain 에서 설정합니다.

### 2-4. 수정한 뒤 다시 올리기
```bash
git add . && git commit -m "수정" && git push
```
푸시하면 1분 안에 자동 반영됩니다(캐시 때문에 안 보이면 강력 새로고침 `Ctrl+Shift+R`).

---

## 3. 광고 자리 넣기 (애드센스 / 카카오 애드핏)

가짜 광고 문구는 넣지 않았고, **빈 여백만** 예약해 두었습니다.
각 HTML에서 `data-ad-slot` 주석을 찾아 그 안에 광고 코드를 붙이면 됩니다.

- `index.html` — `<div class="ad-slot" data-ad-slot="bottom">`
- `alggagi/index.html` — `.ad-slot.top`(상단), `.ad-slot.bottom`(하단, `min-height:96px`)
- `hex-tetris/index.html` — `.ad-slot.top`, `.ad-slot.bottom`(`min-height:64px`)

예시(애드센스 반응형):
```html
<div class="ad-slot bottom" data-ad-slot="bottom">
  <ins class="adsbygoogle" style="display:block"
       data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
       data-ad-slot="0000000000"
       data-ad-format="auto"
       data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>
```
- 광고는 **게임 조작부와 겹치지 않는 위치**에만 두었습니다. 손가락 오터치로 인한 무효 클릭을 줄이기 위한 배치입니다.
- 애드핏/애드센스 모두 **사이트 심사·도메인 등록**이 먼저 필요합니다. 배포 후 발급받은 코드를 위 자리에 넣으면 됩니다.
- 광고 높이를 바꾸려면 `.ad-slot.bottom { min-height: ... }` 값만 수정하세요.

---

## 4. 게임별 조정 포인트

### 알까기 (`alggagi/index.html`)
| 위치 | 의미 |
|---|---|
| `const STAGES = [...]` | 8개 스테이지의 적 배치(`enemies` 그리드 좌표), 돌 수(`shots`), 바위(`rocks`), 나무장애물(`woods`), AI 실력(`skill` 0~1) |
| `MAXPULL`, `MAXSPD` | 당김 최대 거리 / 최대 발사 속도 |
| `E_STONE`, `E_ROCK`, `E_WOOD`, `DAMP` | 반발계수(돌·바위·나무), 감쇠 |
| `playerRow(n)` | 내 돌 시작 위치 |
| `THEMES` | 테마 3종의 이름·말풍선 문구·결과/공유 문구 (`office` / `classic` / `pets`) |
| `makeStoneSprite()`, `drawCharacter()` | 테마별 돌 캐릭터(얼굴·이름표·소품) Canvas 드로잉 |
| `MIN_RUN` | (없음) |

그리드 좌표는 15열 × 20행이며 `gp(열, 행)`으로 픽셀 좌표가 됩니다.

### 헥사 테트리스 (`hex-tetris/index.html`)
| 위치 | 의미 |
|---|---|
| `const S=45` | 육각 크기(키우면 판이 커짐, CSS 비율도 함께 조정) |
| `COLS=9`, `ROWS=11` | 판 크기 |
| `MIN_RUN=5` | 클리어에 필요한 최소 연속 칸 수 |
| `SHAPES` | 조각 8종의 육각 좌표(axial). 추가·수정 가능 |
| `dropInterval()` | 레벨별 낙하 속도 |
| `startClear()` | 점수 계산식 |
| `RANKS`, `OFFICE_MENT` | 칼퇴 모드의 직급 5단계와 클리어 멘트 문구 |
| `applyTheme()`, `toggleBoss()` | 테마 전환 / 엑셀 위장 전환 |

### 공통
- 최고 기록·음소거 설정은 `localStorage`(`alggagi.*`, `hexa.*`)에 저장됩니다.
  테마 선택도 같은 저장소에 보관합니다(`alggagi.theme`, `hexa.theme`).
- 결과 카드의 **기록 복사 / 공유하기**는 `navigator.share`와 `navigator.clipboard`를 사용합니다.
  (HTTPS에서만 동작하므로 GitHub Pages로 배포해야 공유 기능이 정상 작동합니다.)

---

## 5. 검증한 내용 (2026-12-17)

Chromium(Playwright) 실브라우저로 데스크톱 1280×900 / 520×940, 모바일 390×844(터치 이벤트)에서 확인했습니다.

- 콘솔 에러 **0건** (양쪽 게임, 모든 테마/모드)·렌더러 에러 0건
- 알까기: 드래그 조준 → 발사 → 충돌 → 장외 낙하 → 턴 진행 → 스테이지 클리어/결과 카드까지 실제 플레이 확인.
  2인 대전 교대, 취소(짧은 당김·취소 영역), 바위·나무 장애물 충돌 확인.
- 알까기 테마: 3종 모두 전환·저장 확인, 말풍선 토스트(타격 시 양 팀), 팀장 아웃 시 "칼퇴!" 문구,
  결과 카드("오늘 팀장님 2번 날리고 칼퇴 성공!")와 공유 문구 확인. 일시정지 화면에서 바꿔도 즉시 반영.
- 헥사: 이동·회전(6방)·소프트/하드 드롭·홀드·고스트·3축 클리어·연쇄 콤보·레벨업·게임오버 확인.
  무작위 90조각 플레이에서 클리어 45회, 콤보 ×2 발생, 에러 0건.
- 헥사 칼퇴 모드: 직급 인턴→사원→대리→과장→칼퇴요정 진행과 퇴근 게이지 문구, 클리어 멘트 팝업,
  게임오버 결과 카드("처리한 업무량 / 칼퇴 등급") 확인. **B 키·📊 버튼**으로 엑셀 위장 진입/복귀,
  위장 중 입력·일시정지 차단, ESC 복귀, 모바일 탭 복귀까지 확인.
- 두 게임 모두 터치(모바일) 드래그/버튼 입력 확인. 3개 뷰포트에서 가로 넘침 0.

## 6. 브라우저 지원

Chrome · Edge · Safari · Firefox 최신 버전, iOS/Android 모바일 브라우저.
`Canvas 2D`, `Web Audio API`, `ResizeObserver`, Pointer Events 사용.

---

## 7. The Night Switchboard (게임 3)

**1994년 심야 전화 교환대 호러 × 인크리멘털.** 영문 게임. 무료 데모(1~2일차)는 이 저장소에서, 풀버전(7 Nights · 12 Tapes · 4 Endings)은 Gumroad $2.99.

### 구조
| 파일 | 내용 |
|---|---|
| `night-switchboard/index.html` | 무료 데모 빌드 (단일 파일, 93 KB) |
| `night-switchboard/.build/src/` | 소스: `styles.css` `body.html` `story.js`(대사·테이프·엔딩) `game.js`(엔진) `shell.html` |
| `night-switchboard/.build/build.py` | 데모·풀버전 **동시 빌드** (같은 소스, `__CONFIG__.demo` 플래그만 다름) |
| `night-switchboard/.build/shots/` | Playwright 테스트·캡처·이미지 생성 스크립트와 결과 |
| `night-switchboard/promo.md` | itch.io / Reddit / X / Shorts 홍보 카피(영문) |

### 빌드
```bash
cd night-switchboard/.build
python3 build.py     # 데모 → web-games/night-switchboard/index.html
                     # 풀버전 → gumroad/product-04-night-switchboard/full-build/index.html
```
구매 링크는 `night-switchboard/.build/buy-url.txt` 한 줄로 관리합니다(빌드 시 데모에 주입).

### 테스트 (실브라우저)
```bash
python3 shots/test_demo.py     # 데모: 콜 연결·업그레이드·테이프·야간 전환·모바일
python3 shots/test_full.py     # 풀버전: 7일차 자동 플레이 → 진엔딩 → NG+
python3 shots/test_zip.py      # 판매 zip을 file:// 로 실행 (서버·네트워크 없이)
python3 shots/test_portal.py   # 포털 카드 3개·이미지·링크
```
`?debug=1`로 열면 `window.__ns`(테스트용 상태 주입 API)가 열립니다. 일반 플레이에는 노출되지 않습니다.

### 게임 규칙 요약
- **호박색 콜** = 사람. 무료 회선에 연결하면 통화가 끝날 때 수익. 이익으로 회선·증폭기·야간 오퍼레이터·라디오/TV 광고 구매.
- **붉은 콜** = 번호 없는 회선. static을 주고 dread를 올림. dread 100% → 정전(보드 다운).
- static으로 **테이프 12개** 해독(전임 교환원 Mara Vance의 기록). 해독할 때마다 호박색 수익 +2%.
- **7일차 3시 33분** 최종 선택 → 엔딩 4종. 진엔딩은 테이프 12개 + 스토리 콜에서 그녀를 2번 이상 믿었을 때만 열림.
- NG+ 는 업그레이드·테이프 유지, 할당량 ×1.55. Endless Shift는 엔딩 후 무한 연장.
