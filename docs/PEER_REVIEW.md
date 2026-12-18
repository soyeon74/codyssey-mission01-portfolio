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

## 3. CSS 레이아웃
Flexbox(플렉스박스, 유연한 상자): 한 방향의 배치에 강하다. nav에서 로고, 메뉴, 테마 버튼을 가로로 정렬할 때 사용했다.
Grid(그리드, 격자): 행과 열을 이용한 카드 배치에 편리하다. project-grid에 repeat(auto-fit, minmax(...))로 가용 폭에 따라 열 수가 바뀌도록 했다.
Responsive(리스폰시브, 반응형): 화면 크기에 맞게 배치가 달라진다. 모바일 기본 스타일에서 768px, 1024px 이상으로 확장했다.
CSS variable(씨에스에스 배리어블, CSS 변수): 색상/간격 같은 값을 재사용하는 이름. :root와 data-theme="dark"에서 공통 변수를 설정해 전체 테마를 변경한다.

## 4. DOM과 이벤트
DOM(돔, Document Object Model): 브라우저가 HTML을 해석해 만든 객체 구조.
querySelector(쿼리 셀렉터): CSS 선택자에 일치하는 첫 요소 선택. querySelectorAll은 일치 요소 목록을 선택.
addEventListener(애드 이벤트 리스너): 이벤트가 발생할 때 실행할 함수를 등록한다.
classList.toggle(클래스 리스트 토글): 클래스가 없으면 추가하고 있으면 제거. 강제 여부를 두 번째 인자로 넘겨 명시적으로 상태 반영 가능.
textContent(텍스트 콘텐츠): 요소의 텍스트 변경. innerHTML(이너 에이치티엠엘): HTML 문자열을 요소로 해석하므로 외부 데이터는 이스케이프한다.

예상 질문: 모바일에서 햄버거 메뉴 버튼이 어떻게 동작하나요?
답변: querySelector로 요소를 찾고 addEventListener로 클릭을 감지합니다. classList.toggle('active')로 열림 상태를 바꾸면 CSS에서 active 메뉴를 표시합니다.

## 5. ES6+ 문법
- const(콘스트): 다시 대입하지 않는 변수 선언. let(렛): 재대입할 수 있는 변수 선언.
- Arrow function(애로 함수): 화살표 함수. renderTheme 등에서 사용.
- Destructuring(디스트럭처링): 구조분해 할당. 카드 함수의 객체에서 name, description 등을 꺼낸다.
- map(맵): 각 저장소 객체를 HTML 카드 문자열로 변환.
- filter(필터): 선택 언어인 저장소만 남긴다.
- forEach(포 이치): 요소를 순회해 이벤트를 등록하거나 옵션을 추가.
- Template literal(템플릿 리터럴): 백틱 문자열에 변수를 삽입.

## 6. 클라이언트, 서버와 API
Client(클라이언트, 요청하는 쪽)는 사용자의 브라우저다. Server(서버, 제공하는 쪽)는 GitHub API 서비스다.
Browser(브라우저)는 HTML을 읽고 CSS를 적용하고 JS를 실행하며 API로 요청을 보낸다.
API(에이피아이, Application Programming Interface)는 프로그램 간 데이터를 주고받기 위한 약속이다.
fetch(페치)는 네트워크 요청을 시작하고, async/await(어싱크/어웨이트)는 비동기 작업 결과를 기다리는 코드 표현이다. await는 해당 async 함수의 진행을 기다리게 할 뿐 브라우저 전체를 정지시키지 않는다.
JSON(제이슨, JavaScript Object Notation)은 데이터를 문자열로 표현하는 형식이다. response.json()으로 해석한다.
try/catch(트라이/캐치)는 예외를 처리한다. HTTP 오류는 fetch가 자동 예외를 던지지 않을 수 있으므로 response.ok를 직접 확인했다.

예상 질문: GitHub 서버가 응답에 실패하면?
답변: response.ok를 확인하고 잘못된 응답이면 예외를 발생시킵니다. catch에서 error 상태를 설정하고 화면을 렌더링하여 오류 안내와 재시도 버튼을 표시합니다.

## 7. 상태 → 렌더링 흐름
State(스테이트, 상태)는 특정 시점의 값이다. Rendering(렌더링)은 화면에 그리는 과정이다.
- 테마 버튼 → theme 변경 → localStorage 저장 → renderTheme에서 data-theme 변경 → CSS 색상 변화
- API 호출 → repoState.status 변경 → renderProjects() → 로딩, 성공, 실패, 빈 상태 UI
- 이메일 입력/폼 제출 → formState 변경 → renderField() → 에러 텍스트와 클래스 변경
- 언어 필터 → repoState.language 변경 → 배열 filter → 카드 재렌더링

예상 질문: 폼에서 preventDefault()를 사용하는 이유는?
답변: 브라우저 기본 폼 제출로 페이지가 새로 열리는 동작을 막고 JS로 입력값을 검사하기 위해서입니다. 유효하면 실습 성공 메시지만 표시하고 실제 전송은 하지 않습니다.

## 8. 스스로 해보기
1. CSS의 --accent 값만 바꾸면 어느 요소가 변하는지 확인한다.
2. 스크롤 버튼 기준 300을 500으로 바꿔 본다.
3. GitHub API URL에 존재하지 않는 사용자명을 잠시 입력하여 오류 화면을 확인하고 원복한다.
4. 이메일 정규표현식의 역할을 말로 설명한다.
5. 실제 Chrome에서 Network 패널로 요청과 응답을 관찰한다.
