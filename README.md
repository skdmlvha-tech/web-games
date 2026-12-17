# 무료 웹게임 2종 (web-games)

설치·결제·외부 API 없이 동작하는 **단일 HTML 파일** 게임 2개와 포털 랜딩 페이지입니다.
모든 그래픽은 Canvas 2D로 절차적으로 그리고, 모든 소리는 Web Audio API로 합성합니다.
외부 이미지·폰트·스크립트·CDN 요청이 **0건**이라 오프라인에서도 그대로 동작합니다.

```
web-games/
├─ index.html                  포털(랜딩) 페이지 — 두 게임으로 연결
├─ alggagi/index.html          게임 1: 물리 알까기 (1P 스테이지 8종 / 2P 로컬 대전)
├─ hex-tetris/index.html       게임 2: 헥사 테트리스 (육각 벌집 3축 퍼즐)
├─ preview-alggagi.png         실제 플레이 스크린샷 (포털 카드용)
├─ preview-hex-tetris.png      실제 플레이 스크린샷 (포털 카드용)
└─ README.md                   이 문서
```

전체 용량은 약 **640KB** 수준입니다(스크린샷 2장 포함, 이 중 520KB가 이미지). 빌드 과정이 없습니다.

---

## 0. 배포 완료 — 라이브 주소 (2026-12-17)

**GitHub Pages로 배포 중**입니다(저장소 `skdmlvha-tech/web-games`, `main` / `/ (root)` → 자동 배포).

- 포털: https://skdmlvha-tech.github.io/web-games/
- 물리 알까기: https://skdmlvha-tech.github.io/web-games/alggagi/
- 헥사 테트리스: https://skdmlvha-tech.github.io/web-games/hex-tetris/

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

### 공통
- 최고 기록·음소거 설정은 `localStorage`(`alggagi.*`, `hexa.*`)에 저장됩니다.
- 결과 카드의 **기록 복사 / 공유하기**는 `navigator.share`와 `navigator.clipboard`를 사용합니다.
  (HTTPS에서만 동작하므로 GitHub Pages로 배포해야 공유 기능이 정상 작동합니다.)

---

## 5. 검증한 내용 (2026-12-17)

Chromium(Playwright) 실브라우저로 데스크톱 1280×900 / 520×940, 모바일 390×844(터치 이벤트)에서 확인했습니다.

- 콘솔 에러 **0건** (양쪽 게임)
- 알까기: 드래그 조준 → 발사 → 충돌 → 장외 낙하 → 턴 진행 → 스테이지 클리어/결과 카드까지 실제 플레이 확인.
  2인 대전 교대, 취소(짧은 당김·취소 영역), 바위·나무 장애물 충돌 확인.
- 헥사: 이동·회전(6방)·소프트/하드 드롭·홀드·고스트·3축 클리어·연쇄 콤보·레벨업·게임오버 확인.
  무작위 90조각 플레이에서 클리어 45회, 콤보 ×2 발생, 에러 0건.
- 두 게임 모두 터치(모바일) 드래그/버튼 입력 확인.

## 6. 브라우저 지원

Chrome · Edge · Safari · Firefox 최신 버전, iOS/Android 모바일 브라우저.
`Canvas 2D`, `Web Audio API`, `ResizeObserver`, Pointer Events 사용.
