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
- **CSS3:** :root CSS 변수, data-theme, Flexbox, Grid, 모바일 퍼스트, 미디어 쿼리, hover/transition, box-shadow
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
| 테마 | 다크 모드 전환, 시스템 테마 감지, localStorage 저장 |
| 프로젝트 | 대표 프로젝트 소개 4개 및 GitHub 공개 저장소 동적 렌더링 |
| API 상태 | 로딩 / 성공 / 빈 데이터 / 오류 + 재시도 버튼 |
| 언어별 필터 | GitHub 목록을 선택한 개발 언어별로 표시 |
| 문의 폼 | 이름·이메일·메시지 필수값 검사, 이메일 형식 검사, 오류 및 성공 메시지 |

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

## 상태 변경과 화면 업데이트

- 테마 버튼 클릭 → theme 변경 → data-theme 및 아이콘 갱신 → localStorage 저장
- API 요청 → loading/success/empty/error 변경 → Projects 상태 메시지 및 카드 갱신
- 입력/제출 이벤트 → 필드 오류 상태 변경 → 오류 메시지 표시 또는 숨김
- 언어 선택 → 선택 언어 상태 변경 → filter/map을 통한 카드 목록 갱신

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

실제로 배포된 포트폴리오의 캡처입니다. 모바일은 Chrome의 Galaxy Z Fold 6 기기 에뮬레이션에서 촬영한 사용자 제공 이미지입니다.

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
