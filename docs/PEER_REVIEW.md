# 동료평가 대비 — 실제 코드로 설명하기

## 1. 폴더별 역할
- index.html : 화면의 구조와 내용 (HTML, 에이치티엠엘)
- css/style.css : 화면의 색상, 배치, 크기 (CSS, 씨에스에스)
- js/main.js : 사용자의 동작에 반응하고 데이터를 불러오는 코드 (JavaScript, 자바스크립트)
- images/profile.png : 프로필 대표 이미지

## 2. HTML 시맨틱 구조
Semantic(시맨틱, 의미가 있는): 태그 자체가 역할을 나타낸다.
header(헤더)는 페이지 상단, nav(내브)는 메뉴, main(메인)은 본문, section(섹션)은 주제별 묶음, article(아티클)은 독립적인 콘텐츠, footer(푸터)는 하단 영역이다. 브라우저와 보조기기가 구조를 파악하는 데 도움이 된다. div는 특별한 의미 없이 요소들을 묶는다.

예상 질문: 왜 section과 article을 구분했나요?
답변: About, Skills, Projects처럼 주제별로 나누는 곳에는 section을 쓰고 독립적으로 읽을 수 있는 프로젝트 카드에는 article을 사용했습니다.

실제 코드 대응: `<header class="site-header">` 안의 `<nav>`는 메뉴, `<main id="main">`은 본문, `<section id="projects">`는 Projects 영역, `<article class="project-card">`는 개별 카드, `<footer class="site-footer">`는 저작권과 GitHub 링크이다. 의미와 역할에 맞추어 구조를 선택했기 때문에 브라우저·보조기기 및 유지보수 담당자가 페이지 역할을 이해하기 쉽다.

## 3. CSS 레이아웃
Flexbox(플렉스박스, 유연한 상자): 한 방향의 배치에 강하다. nav에서 로고, 메뉴, 테마 버튼을 가로로 정렬할 때 사용했다.
Grid(그리드, 격자): 행과 열을 이용한 카드 배치에 편리하다. project-grid에 repeat(auto-fit, minmax(...))로 가용 폭에 따라 열 수가 바뀌도록 했다.
Responsive(리스폰시브, 반응형): 화면 크기에 맞게 배치가 달라진다. 모바일 기본 스타일에서 768px, 1024px 이상으로 확장했다.
CSS variable(씨에스에스 배리어블, CSS 변수): 색상/간격 같은 값을 재사용하는 이름. :root에 기본 변수, :root.dark-mode와 [data-theme="dark"]에 다크 변수군을 설정한다. 색상(--bg, --surface, --text, --accent), 글꼴(--font), 간격과 레이아웃(--gap, --max-width, --nav-height), 시각 효과(--radius, --shadow)를 묶어서 관리한다.

Flexbox는 한 축에서 항목의 크기와 간격을 유연하게 조정할 때 적합하고, Grid는 행과 열의 관계를 동시에 정렬하며 여러 카드의 규칙적인 배치를 만들 때 적합하다. 화면 크기에 따라 Grid 열의 수가 달라지는 프로젝트 카드, Flexbox로 양끝을 정렬하는 메뉴가 실제 대응 사례이다.

### 모바일 퍼스트를 선택한 이유 (#1, #15)

Viewport(뷰포트): 브라우저에서 웹문서가 표시되는 영역. `<meta name="viewport" content="width=device-width, initial-scale=1">`는 모바일 레이아웃 기준을 기기 CSS 픽셀 너비로 맞춘다. Media Query(미디어 쿼리)는 화면 조건에 따라 CSS를 적용하는 규칙이며, Breakpoint(브레이크포인트)는 레이아웃을 변경하는 기준 폭이다.

모바일 화면은 작은 공간에서 한눈에 필요한 내용과 버튼을 찾을 수 있어야 한다. 작은 화면의 기본 배치를 먼저 구현한 뒤 768px, 1024px 이상에서 필요한 가로 배치와 여백을 추가하면 작은 화면에 큰 화면 스타일을 다시 복잡하게 수정할 필요가 없다. 하나의 index.html과 공통 CSS를 유지하기 때문에 화면별 HTML을 따로 만들지 않으며 진입점과 유지보수가 단순해진다. 기기 판별 JavaScript나 중복 DOM 구조를 피하고 CSS만으로 배치를 전환하며, 외부 라이브러리 없는 구성, defer 및 About 이미지 lazy loading으로 초기 화면 최적화를 고려한다. 모바일 퍼스트 자체가 다운로드나 로딩 속도 향상을 자동 보장하는 것은 아니므로 실제 성능 수치를 측정하지 않은 상태에서 개선율을 주장하지 않는다.

예상 질문: 왜 데스크톱부터가 아니라 모바일 퍼스트를 선택했나요?
답변: 모바일에서 필요한 기능과 정보를 우선 배치하고 공통 구조를 만든 후 화면이 넓어질 때 스타일을 확장했습니다. HTML 진입점을 하나로 유지하고 중복 마크업과 레이아웃용 JavaScript를 피할 수 있어 구조와 유지보수, 성능 부담을 줄이는 데 유리합니다.

## 4. DOM과 이벤트
DOM(돔, Document Object Model): 브라우저가 HTML을 해석해 만든 객체 구조.
querySelector(쿼리 셀렉터): CSS 선택자에 일치하는 첫 요소 선택. querySelectorAll은 일치 요소 목록을 선택.
addEventListener(애드 이벤트 리스너): 이벤트가 발생할 때 실행할 함수를 등록한다. add(애드)는 추가, event(이벤트)는 사건, listener(리스너)는 감지하는 대상을 뜻한다.

### addEventListener를 선택한 이유 (#9)

1. 역할 분리: HTML에 onclick을 작성하면 구조와 동작이 섞인다. JS에서 addEventListener로 연결하면 HTML은 구조에 집중하고 JS는 기능을 관리하므로 유지보수(Maintenance, 메인터넌스)가 쉬워진다.
2. 유연성: 한 요소에 여러 이벤트 종류와 여러 독립적인 핸들러(Handler, 핸들러: 이벤트를 처리할 함수)를 등록할 수 있다.
3. 이벤트 위임(Event Delegation, 이벤트 델리게이션): 자식 요소의 이벤트가 부모로 전달되는 버블링(Bubbling, 버블링)을 이용한다. 실제 코드에서는 `form.addEventListener('input', handleFormInput)`으로 부모 폼에 하나의 입력 리스너를 연결하고 `event.target`으로 실제로 입력된 필드를 구분한다. 우체국 창구마다 별도의 민원 배정 담당자를 두지 않고 접수 담당자가 들어오는 민원의 담당 창구를 구분하는 것과 비슷하다.
4. 중복 등록 제어: 이벤트를 등록하는 코드와 렌더링 코드를 분리하고 초기화 때 한 번 연결한다. 실제 `retryButton.addEventListener('click', loadProjects)`를 renderProjects 밖에 두었으므로 카드가 다시 그려져도 이벤트를 다시 붙이지 않는다. 동일 이벤트 종류·같은 함수 참조·같은 캡처 조건은 중복 등록되지 않지만 새로운 익명 함수를 반복 생성하면 별도 등록될 수 있다. 이름 있는 함수는 필요할 경우 동일한 참조로 removeEventListener를 호출하기 쉽다. 본 코드에서는 화면 수명 동안 계속 필요한 리스너라 별도 해제하지 않는다.

예상 질문: onclick 대신 addEventListener를 사용한 가장 큰 이유는?
답변: HTML의 구조와 JavaScript 동작을 분리해 코드를 찾고 수정하기 쉽게 하며, 하나의 요소에 여러 종류의 이벤트를 등록하거나 부모 요소에 이벤트를 위임할 수 있기 때문입니다. 실제 문의 폼의 input 리스너는 부모 폼에 한 번 등록하고 event.target으로 필드를 구분합니다. 렌더링 중 리스너를 반복 등록하지 않아 중복 실행도 예방합니다.
classList.toggle(클래스 리스트 토글): 클래스가 없으면 추가하고 있으면 제거. 강제 여부를 두 번째 인자로 넘겨 명시적으로 상태 반영 가능.
textContent(텍스트 콘텐츠): 요소의 텍스트 변경. innerHTML(이너 에이치티엠엘): HTML 문자열을 요소로 해석하므로 외부 데이터는 이스케이프한다.

### 다크 모드 클래스 전환 (#2)

```javascript
const isDark = theme === 'dark';
root.classList.toggle('dark-mode', isDark);
root.dataset.theme = theme;
```

Class(클래스)는 요소에 붙이는 이름표이며 Toggle(토글)은 추가와 제거 또는 두 상태의 전환을 뜻한다. 실제 코드는 theme 값이 dark이면 HTML 루트에 dark-mode 클래스를 추가하고 light이면 제거한다. `root.dataset.theme`도 동일한 theme으로 갱신한다. CSS의 `:root.dark-mode, [data-theme="dark"]`는 동일한 다크 모드 색상 변수를 적용한다. 데이터 속성은 과제에서 명시한 방식을 유지하며, 클래스 전환도 실제 스타일 반영에 사용한다.

Theme(테마)는 화면의 색상 체계를 나타내는 상태값이다. LocalStorage(로컬 스토리지)는 브라우저에 데이터를 보존하는 저장소이다. 선택한 테마는 portfolio-theme 키에 저장하며, 새로고침 시 저장값을 읽어 renderTheme()으로 클래스와 속성을 복원한다. 저장 선택이 없으면 시스템 다크 모드를 따른다.

예상 질문: 다크 모드의 클래스·상태·저장값은 어떻게 연결되나요?
답변: 버튼 클릭으로 theme을 반대로 바꾸고 선택값을 localStorage에 저장합니다. renderTheme()이 classList.toggle의 두 번째 인자로 isDark를 사용해 클래스가 현재 상태와 일치하도록 지정하고 data-theme 및 아이콘도 같은 상태로 갱신합니다. CSS 변수에 따라 색상이 달라지고, 새로고침 후에도 저장값으로 테마가 복원됩니다.

### 스크롤
scrollY가 60px 이상이면 헤더 scrolled 클래스를 적용하고 300px 이상이면 위로 이동 버튼을 표시한다. Intersection Observer(인터섹션 옵저버, 교차 관찰자)는 threshold(스레시홀드, 임계값) 0.2로 .reveal 영역을 관찰하고 교차 감지 콜백에서 pending 클래스를 제거해 나타나는 효과를 준 뒤 관찰을 해제한다. 최초 관찰 통지에서도 교차 여부에 따라 표시될 수 있다. 움직임 감소 설정 및 매우 긴 초기 영역에는 숨김을 생략한다.

예상 질문: 모바일에서 햄버거 메뉴 버튼이 어떻게 동작하나요?
답변: querySelector로 요소를 찾고 addEventListener로 클릭을 감지합니다. classList.toggle('active')로 열림 상태를 바꾸면 CSS에서 active 메뉴를 표시합니다.

## 5. ES6+ 문법
- const(콘스트): 다시 대입하지 않는 변수 선언. let(렛): 재대입할 수 있는 변수 선언.
- Arrow function(애로 함수): 화살표 함수. renderTheme 등에서 사용.
- Destructuring(디스트럭처링): 구조분해 할당. 카드 함수의 객체에서 name, description 등을 꺼낸다.
- filter(필터): 먼저 선택 언어에 해당하는 저장소만 남긴다. 전체 선택이면 모두 통과한다.
- map(맵): 필터를 통과한 각 저장소 객체를 구조분해 할당과 템플릿 리터럴을 이용해 HTML 카드 문자열로 변환한다. 마지막에 join('')으로 합쳐 repoGrid.innerHTML에 반영한다. 순수 JavaScript로 데이터 → 카드 UI를 생성하는 구현이다.
- forEach(포 이치): 요소를 순회해 이벤트를 등록하거나 옵션을 추가.
- Template literal(템플릿 리터럴): 백틱 문자열에 변수를 삽입.

## 6. 클라이언트, 서버와 API
Client(클라이언트, 요청하는 쪽)는 사용자의 브라우저다. Server(서버, 제공하는 쪽)는 GitHub API 서비스다.
Browser(브라우저)는 HTML을 읽고 CSS를 적용하고 JS를 실행하며 API로 요청을 보낸다.
API(에이피아이, Application Programming Interface)는 프로그램 간 데이터를 주고받기 위한 약속이다.
fetch(페치)는 네트워크 요청을 시작하고, async/await(어싱크/어웨이트)는 비동기 작업 결과를 기다리는 코드 표현이다. await는 해당 async 함수의 진행을 기다리게 할 뿐 브라우저 전체를 정지시키지 않는다.
JSON(제이슨, JavaScript Object Notation)은 데이터를 문자열로 표현하는 형식이다. response.json()으로 해석한다.
try/catch(트라이/캐치)는 예외를 처리한다. HTTP 오류는 fetch가 자동 예외를 던지지 않을 수 있으므로 response.ok를 직접 확인했다.

실제 요청 흐름: loadProjects()에서 로딩 문구를 표시하고 fetch의 결과를 기다린다. response.ok가 false이면 403/429 등 HTTP 오류 이유를 만든 뒤 throw한다. 정상 응답은 response.json()으로 해석하고 배열 검사를 거쳐 데이터 유무로 success/empty를 결정한다. 네트워크 오류, HTTP 오류, 시간 초과 또는 잘못된 형식은 catch에서 error로 관리하고 finally에서 UI를 변경한다. 로딩(안내 메시지), 성공(카드/개수/언어 선택), 빈 데이터(표시할 프로젝트 없음), 에러(오류 메시지와 재시도 버튼) 상태는 서로 다른 화면을 제공한다.

예상 질문: GitHub 서버가 응답에 실패하면?
답변: response.ok를 확인하고 잘못된 응답이면 예외를 발생시킵니다. catch에서 error 상태를 설정하고 화면을 렌더링하여 오류 안내와 재시도 버튼을 표시합니다.

## 7. 상태 → 렌더링 흐름
State(스테이트, 상태)는 특정 시점의 값이다. Rendering(렌더링)은 화면에 그리는 과정이다.
- 테마 버튼 → theme 변경 → localStorage 저장 → renderTheme에서 dark-mode 클래스, data-theme, 버튼 아이콘을 갱신 → CSS 색상 변화
- API 호출 → repoState.status 변경 → renderProjects() → 로딩, 성공, 실패, 빈 상태 UI
- 이메일 입력/폼 제출 → formState 변경 → renderField() → 에러 텍스트와 클래스 변경
- 언어 필터 → repoState.language 변경 → 배열 filter → 카드 재렌더링

상태를 중앙에서 관리하는 이유는 바뀐 데이터와 화면이 서로 다른 상태로 남는 것을 방지하기 위해서이다. repoState에 status, repos, language, error를 두고 renderProjects()에서 모든 경우를 처리하므로 재시도하거나 언어를 바꾸어도 같은 규칙으로 화면이 갱신된다.

입력 시와 제출 시의 차이: 부모 폼 input 핸들러는 실제 입력된 필드만 검증하며 오류 표시를 즉시 바꾼다. submit 핸들러는 전체 필드를 다시 검사한다. 오류가 남아 있으면 첫 오류 필드에 포커스를 주고, 모두 맞으면 성공 메시지를 표시하고 폼을 초기화한다.

예상 질문: 폼에서 preventDefault()를 사용하는 이유는?
답변: 브라우저 기본 폼 제출로 페이지가 새로 열리는 동작을 막고 JS로 입력값을 검사하기 위해서입니다. 유효하면 실습 성공 메시지만 표시하고 실제 전송은 하지 않습니다.

## 8. 스스로 해보기
1. CSS의 --accent 값만 바꾸면 어느 요소가 변하는지 확인한다.
2. 스크롤 버튼 기준 300을 500으로 바꿔 본다.
3. node tests/logic.test.cjs로 GitHub API 오류·빈 응답·재시도 모의 테스트를 실행한다. 실서비스 API 제한을 일부러 발생시키지 않는다.
4. 이메일 정규표현식의 역할을 말로 설명한다.
5. 실제 Chrome에서 Network 패널로 요청과 응답을 관찰한다.
