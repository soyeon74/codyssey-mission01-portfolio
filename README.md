# Soyeon Portfolio | Codyssey Mission 01

순수 HTML, CSS, JavaScript로 작성한 반응형 자기소개 웹사이트입니다. 사용자 이벤트 → 상태 변경 → DOM 업데이트의 흐름을 이해하고 동료에게 설명하는 것이 미션의 핵심입니다.

- **GitHub 저장소:** https://github.com/soyeon74/codyssey-mission01-portfolio
- **배포 URL:** https://soyeon74.github.io/codyssey-mission01-portfolio/
- **배포 방식:** GitHub Pages (main 브랜치, 루트)
- **실제 접속 및 공개 저장소 목록 확인:** 2026-12-18

## 실행 방법

1. 프로젝트를 내려받아 VS Code에서 `index.html`이 있는 폴더를 엽니다.
2. VS Code 확장 메뉴(Ctrl+Shift+X)에서 Live Server 확장을 설치합니다.
3. `index.html` 우클릭 → Open with Live Server를 선택합니다.
4. Chrome에서 페이지를 확인합니다.
5. 별도의 패키지 설치, 빌드 또는 GitHub API 인증 키는 필요하지 않습니다.

## 사용 기술

- **HTML5:** 시맨틱 태그, 앵커 링크, 이미지 alt, label과 입력 필드 연결, 접근성 속성
- **CSS3:** :root CSS 변수, dark-mode 클래스 및 data-theme, Flexbox, Grid, 모바일 퍼스트, 미디어 쿼리, hover/transition, box-shadow
- **JavaScript ES6+:** const/let, DOM, 이벤트, 화살표 함수, 구조분해 할당, 템플릿 리터럴, map/filter/forEach, fetch, async/await, try/catch, localStorage, Intersection Observer
- **Git/GitHub:** 버전 관리, GitHub REST API, GitHub Pages 배포

## 폴더 구성

```text
index.html
css/
  style.css
js/
  main.js
images/
  profile.png
docs/
  PEER_REVIEW.md
  TEST_REPORT.md
screenshots/
  README.md
  desktop.jpg
  desktop-full.jpg
  mobile.webp
  dark.jpg
tests/
  logic.test.cjs
README.md
.nojekyll
```

## 주요 기능 및 구현 기준

| 기능 | 구현 |
|---|---|
| 페이지 구조 | Hero / About / Skills / Projects / Contact / Footer |
| 반응형 | 모바일 우선, 768px 태블릿·1024px 데스크톱 기준 |
| 모바일 메뉴 | 햄버거 버튼, 메뉴 열기/닫기, 메뉴 선택 후 닫기 |
| 스크롤 | 부드러운 앵커 이동, 60px 이상에서 헤더 배경 변경, 300px 이상에서 맨 위 버튼 |
| 스크롤 애니메이션 | Intersection Observer threshold 0.2. 매우 긴 영역 및 움직임 감소 설정에서는 숨김을 생략 |
| 테마 | 다크 모드 클래스 토글, data-theme 속성 변경, 시스템 테마 감지, localStorage 저장 |
| 프로젝트 | 대표 프로젝트 소개 4개 및 GitHub 공개 저장소 동적 렌더링 |
| API 상태 | 로딩 / 성공 / 빈 데이터 / 오류 + 재시도 버튼 |
| 언어별 필터 | GitHub 목록을 선택한 개발 언어별로 표시 |
| 문의 폼 | 이름·이메일·메시지 필수값 검사, 이메일 형식 검사, 오류 및 성공 메시지 |

## 설계 근거 및 주요 코드

### 1. 파일 분리와 시맨틱 태그

- `index.html`: 화면의 의미와 구조, 제목·이미지·입력 요소를 정의합니다. header/nav는 상단 메뉴, main은 본문, section은 Hero/About/Skills/Projects/Contact, article은 독립적인 기술·프로젝트 카드, footer는 저작권과 GitHub 링크를 나타냅니다.
- `css/style.css`: 색상·폰트·간격 변수, 레이아웃, 반응형 미디어 쿼리 및 시각 효과를 담당합니다. HTML의 내용과 디자인을 분리합니다.
- `js/main.js`: DOM 선택, 이벤트 등록, 테마·API·폼 상태 관리, 비동기 요청 및 렌더링을 담당합니다.
- `images/`: 실제 얼굴 대신 사용한 대표 프로필 이미지 등 시각 자료를 보관합니다. `tests/`는 모의 환경에서 기능을 확인합니다.

역할을 분리하면 HTML 구조를 변경하지 않고 디자인을 수정할 수 있고, 이벤트 처리 코드도 한 파일 안에서 쉽게 찾을 수 있습니다.

### 2. 모바일 퍼스트와 반응형 설계 이유

모바일 퍼스트(Mobile First)는 작은 화면을 기본으로 설계한 뒤, 넓은 화면에 필요한 스타일을 추가하는 점진적 확장 방식입니다. 모바일에서 먼저 필요한 콘텐츠와 조작 요소를 선택하므로 화면이 단순해지고 핵심 기능에 빠르게 접근할 수 있습니다. 화면별로 HTML을 복제하거나 PC용 스타일을 일일이 덮어쓰지 않고, 단 하나의 `index.html` 진입점과 공통 CSS로 관리해 구조 및 유지보수를 단순화했습니다.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

viewport 메타 태그는 모바일 브라우저의 레이아웃 기준 폭을 기기의 CSS 픽셀 너비에 맞추고 초기 확대 배율을 1로 설정합니다. CSS의 모바일 기본 스타일과 `@media (min-width: 768px)`, `@media (min-width: 1024px)`가 실제 너비에 따라 레이아웃을 확장합니다.

- 기본 모바일: 단일 열, 햄버거 메뉴, 세로 카드 배치.
- 768px 이상: 상단 메뉴를 가로로 배치하고 Hero/Contact 레이아웃을 넓힙니다.
- 1024px 이상: 데스크톱 여백과 프로젝트 카드 배치를 확장합니다.
- Flexbox는 로고·메뉴 등 한 축에서 크기와 간격을 유연하게 배치하고, Grid는 프로젝트 목록처럼 행·열의 격자 정렬을 유지하면서 카드 열 수를 조정하는 데 적합합니다. `auto-fit`과 `minmax()`를 이용해 가용 공간에 맞게 열 수와 최소·최대 크기를 결정합니다.

성능 관점에서도 화면마다 별도 마크업을 만들거나 JavaScript로 장치를 구분해 레이아웃을 전환하지 않고 CSS 미디어 쿼리로 해결하여 불필요한 중복 DOM 구조와 코드 복잡도를 줄였습니다. 외부 프레임워크 없이 정적 파일을 사용하고, 스크립트는 `defer`로 연결하고, About 이미지는 `loading="lazy"`로 처리합니다. 이는 초기 화면의 불필요한 부담을 줄이려는 설계입니다. 다만 모바일 퍼스트 자체가 CSS 다운로드량을 자동으로 줄이거나 실제 속도 개선을 보장하는 것은 아니며 별도 성능 수치 측정은 하지 않았습니다.

### 3. CSS 변수와 다크 모드 클래스 전환

`:root`의 CSS 변수를 밝은 테마 기본값으로 정의합니다. 색상(`--bg`, `--surface`, `--text`, `--accent` 등), 타이포그래피(`--font`), 간격과 레이아웃(`--gap`, `--max-width`, `--nav-height`), 모서리와 효과(`--radius`, `--shadow`)를 구분해 재사용합니다.

테마는 JavaScript의 `theme`을 단일 기준 상태로 관리합니다. `renderTheme()`에서 `root.classList.toggle('dark-mode', isDark)`로 HTML 루트 요소의 클래스를 추가/제거하고, 필수 과제에서 지정한 `data-theme` 속성도 같은 상태로 갱신합니다. CSS에는 `:root.dark-mode`와 `[data-theme="dark"]` 선택자가 있어 두 방식 모두 동일한 다크 모드 변수군을 적용합니다. 사용자 클릭 → theme 변경 → localStorage 저장 → 클래스/속성/아이콘 갱신 → CSS 테마 변경 흐름입니다.

두 번째 인자 `isDark`를 지정하면 현재 클래스 유무와 관계없이 의도한 상태에 맞춰 적용할 수 있어 저장값 복원이나 시스템 설정 변경 시 상태 불일치를 방지합니다. 사용자 설정이 없으면 시스템 `prefers-color-scheme`을 따르고, 선택한 값이 있으면 이를 우선합니다.

### 4. addEventListener를 선택한 이유

`addEventListener()`는 HTML의 인라인 onclick 없이 JS에서 이벤트와 핸들러를 연결할 수 있어 구조와 동작을 분리합니다. 하나의 요소에 여러 종류의 이벤트나 독립적인 핸들러를 등록할 수 있으며, 이름 있는 함수는 재사용 및 필요 시 동일한 참조를 이용한 `removeEventListener()` 삭제에 유리합니다.

실제 문의 폼은 `form.addEventListener('input', handleFormInput)`으로 부모 폼에 한 번만 등록하고, 버블링으로 올라온 입력 이벤트의 `event.target`에서 이름/이메일/메시지 필드를 구별하는 **이벤트 위임(event delegation)** 방식을 사용합니다. 필드마다 입력 리스너를 추가할 필요가 없고, 공통 유효성 로직을 한 곳에서 관리할 수 있습니다.

중복 등록 제어를 위해 등록 작업을 초기화 시점 한 번만 수행하고, `renderProjects()`, `renderField()`, `renderTheme()` 등 렌더링 함수 내부에서는 이벤트를 다시 등록하지 않습니다. 예를 들어 재시도 버튼의 `addEventListener('click', loadProjects)`는 데이터가 재렌더링되어도 새로 등록되지 않습니다. 같은 이벤트 종류·함수 참조·캡처 조건은 중복 등록되지 않지만, 매번 새로운 익명 함수를 만들어 등록하면 중복 실행될 수 있습니다. 본 프로젝트처럼 한 번 등록한 이름 있는 핸들러를 재사용하고, 해제할 필요가 있을 경우 같은 참조로 제거하는 것이 유지보수에 유리합니다.

### 5. 스크롤 감지와 애니메이션

`scroll` 이벤트에서 `window.scrollY`가 60px 이상이면 헤더의 scrolled 클래스를 적용하고, 300px 이상이면 위로 이동 버튼을 표시합니다. 버튼은 scrollTo와 smooth 동작으로 최상단으로 이동하며, 모션 감소 설정에서는 즉시 이동합니다. 스크롤 리스너에 `passive: true`를 지정합니다.

Intersection Observer는 .reveal 요소의 노출 여부를 관찰하며 threshold는 0.2입니다. 관찰 시 pending 클래스를 부여하고 교차가 감지되는 콜백에서 클래스를 제거해 CSS opacity/transform 전환을 적용한 뒤 관찰을 해제합니다. 최초 관찰 통지에서도 교차 상태에 따라 표시될 수 있습니다. 매우 긴 섹션은 관찰 시작 시 높이를 확인해 숨김을 생략하며, 움직임 감소 설정 또한 존중합니다.

## 대표 프로젝트 소개

| 프로젝트 | 개별 소스 저장소 계획 |
|---|---|
| 자금세탁방지 의심거래보고서 작성 도우미 | 비공개 예정 |
| 유튜브 자동화프로그램 제작 | 공개 예정 |
| 체크카드 AI허브 | 비공개 예정 |
| 디자인허브 요소 연구소 | 공개 예정 |

개별 프로젝트 저장소가 아직 만들어지지 않았으므로 공개/비공개 배지는 계획 상태를 뜻합니다. 이 공개 포트폴리오에는 업무용 소스코드, 내부 자료, 고객 정보 대신 공개 가능한 일반적 소개만 표시합니다.

## GitHub API

```text
GET https://api.github.com/users/soyeon74/repos?sort=updated&per_page=100
```

인증 키 없이 공개 저장소를 요청하며 최근 업데이트 순 최대 100개를 가져옵니다. 403/429 또는 네트워크 오류, 응답 시간 초과를 처리하고, 실패해도 대표 프로젝트 소개는 유지됩니다. 외부 문자열은 HTML 이스케이프하고 링크는 HTTPS GitHub 주소로 제한합니다. 2026-12-18 배포 페이지에서 13개의 공개 프로젝트를 확인했습니다(저장소 목록은 변동될 수 있습니다).

### API 상태별 UI

| 상태 | 화면 표시 | 사용자 행동 |
|---|---|---|
| loading | 프로젝트를 불러오는 중입니다… | 응답을 기다림; 이전 카드와 재시도 버튼 숨김 |
| success | 공개 프로젝트 개수와 카드 목록, 언어 선택 | 프로젝트 탐색·필터 선택 |
| empty | 표시할 프로젝트가 없습니다. | 빈 화면이 아닌 안내 메시지 확인 |
| error | 프로젝트를 불러올 수 없습니다. 및 상세 이유 | 다시 시도 버튼으로 재호출 |

요청 시작 시 `repoState.status = 'loading'`으로 설정합니다. `await fetch()`가 반환한 응답의 `response.ok`를 검사하고 `await response.json()`으로 해석합니다. JSON이 배열이고 항목이 존재하면 success, 빈 배열이면 empty입니다. HTTP 403/429 등 오류, 네트워크 실패, 제한 시간 초과, 잘못된 형식을 catch로 처리한 뒤 finally에서 렌더링합니다. 필터링은 `filter()`로 대상 저장소만 남긴 후 `map()`으로 각 객체를 카드 HTML 문자열로 변환하고 `join('')`하여 표시하는 순서입니다.

## 상태 변경과 화면 업데이트

- 테마 버튼 클릭 → theme 변경 → localStorage 저장 → renderTheme()에서 dark-mode 클래스/data-theme 및 버튼 아이콘 갱신 → CSS 색상 변경
- API 요청 → loading/success/empty/error 변경 → Projects 상태 메시지 및 카드 갱신
- 입력/제출 이벤트 → 필드 오류 상태 변경 → 오류 메시지 표시 또는 숨김
- 언어 선택 → 선택 언어 상태 변경 → filter/map을 통한 카드 목록 갱신

모든 API 화면은 `repoState`(status, repos, language, error)와 `renderProjects()`의 단일 경로를 사용합니다. 데이터와 상태를 중앙에서 관리하고 화면 표현을 한 함수로 집중하면 성공·오류·빈 상태가 서로 섞이지 않으며, 재시도 시에도 일관되게 카드를 비우고 다시 렌더링할 수 있습니다.

문의 폼은 입력 이벤트가 부모 폼으로 전달될 때 해당 필드만 검사해 `formState` 및 오류 메시지를 즉시 갱신합니다. 제출 시 preventDefault()로 기본 이동을 막고 모든 필드를 재검사합니다. 오류가 있으면 첫 오류 필드에 포커스를 주며, 유효하면 성공 메시지를 표시하고 폼을 초기화합니다.

문의 폼은 유효성 검사 실습용입니다. 실제 이메일 발송 및 데이터 저장은 하지 않습니다. 프로필은 실제 얼굴 사진 대신 이니셜 기반 대표 이미지를 사용했습니다.

## 테스트

Node.js가 설치된 환경에서는 별도 의존성 없이 아래 명령으로 모의 DOM과 API 응답에 대한 로직 테스트를 실행할 수 있습니다.

```sh
node --check js/main.js
node tests/logic.test.cjs
```

- [테스트 보고서](docs/TEST_REPORT.md) — 실제 배포 브라우저 검증과 모의 로직 검사 결과, 추가 확인 항목
- [동료평가 학습자료](docs/PEER_REVIEW.md) — 코드 해설 및 예상 질문

## 스크린샷

클래스 전환 및 문서 보완 이전에 실제로 배포된 포트폴리오의 캡처입니다. 보완은 동일한 CSS 변수군을 사용하므로 디자인을 바꾸지 않았습니다. 모바일은 Chrome의 Galaxy Z Fold 6 기기 에뮬레이션에서 촬영한 사용자 제공 이미지입니다.

### 데스크톱

![데스크톱 라이트 모드](screenshots/desktop.jpg)

[전체 페이지 (Hero부터 Footer까지)](screenshots/desktop-full.jpg)

### 모바일

![모바일 반응형 화면](screenshots/mobile.webp)

### 다크 모드

![새로고침 후 유지된 다크 모드](screenshots/dark.jpg)

[스크린샷 안내 및 촬영 조건](screenshots/README.md)

## GitHub Pages 배포 방법

1. 프로젝트 파일을 GitHub 저장소의 main 브랜치에 올립니다.
2. Settings → Pages → Build and deployment에서 Deploy from a branch, main, /(root)를 선택합니다.
3. 배포 완료 후 위 사이트 URL에서 확인합니다.
