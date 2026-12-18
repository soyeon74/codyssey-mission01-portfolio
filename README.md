# Soyeon Portfolio | Codyssey Mission 01

순수 HTML, CSS, JavaScript로 작성한 자기소개 웹사이트입니다. 사용자 이벤트 → 상태 변화 → DOM 업데이트를 학습하고 설명하는 것이 핵심입니다.

- 저장소: https://github.com/soyeon74/codyssey-mission01-portfolio
- 배포 예정 URL: https://soyeon74.github.io/codyssey-mission01-portfolio/
- 현재 배포 상태: GitHub 저장소 쓰기 권한 오류(403)로 업로드 및 Pages 배포 확인 대기 중입니다. 위 주소는 배포 목표이며 현재 정상 동작한다고 확인하지 않았습니다.

## 실행 방법

1. 이 프로젝트의 압축을 풀고 VS Code에서 index.html이 있는 폴더를 엽니다.
2. VS Code Extensions(Ctrl+Shift+X)에서 Live Server 확장을 설치합니다.
3. index.html 우클릭 → Open with Live Server를 선택합니다.
4. Chrome에 표시되는 페이지를 확인합니다. 또는 index.html을 더블클릭해 열 수 있지만, 로컬 서버 이용을 권장합니다.
5. 별도의 패키지 설치, 빌드, GitHub API 키가 필요하지 않습니다.

## 사용 기술

- HTML5: 시맨틱 태그, 앵커, alt, label, 접근성 속성
- CSS3: :root 변수, data-theme, Flexbox, Grid, 모바일 퍼스트, 미디어 쿼리, transition
- JavaScript ES6+: DOM, 이벤트, 구조분해, 템플릿 리터럴, map/filter/forEach, fetch, async/await, try/catch, localStorage, Intersection Observer
- GitHub REST API 및 GitHub Pages(배포 예정)

## 폴더 구성

```
index.html
css/style.css
js/main.js
images/profile.png
docs/PEER_REVIEW.md
docs/TEST_REPORT.md
screenshots/README.md
tests/logic.test.cjs
README.md
.nojekyll
```

## 주요 기능

- Hero / About / Skills / Projects / Contact / Footer
- 모바일 햄버거 메뉴 및 앵커 부드러운 스크롤
- 60px 이상 스크롤에서 헤더 배경 변경, 300px 이상에서 맨 위 버튼
- 다크 모드와 시스템 설정 감지, 사용자가 선택한 테마 로컬스토리지 저장
- Intersection Observer threshold 0.2. 매우 긴 영역은 20% 노출이 어려울 수 있어 애니메이션을 생략합니다.
- Projects: 네 가지 대표 프로젝트의 제목, 공개용 소개 및 기술 태그 표시 + GitHub 공개 저장소 동적 렌더링 (최근 업데이트 순, 최대 100개)
- 소스 저장소 공개 예정: 유튜브 자동화프로그램 제작, 디자인허브 요소 연구소. 비공개 예정: 자금세탁방지 의심거래보고서 작성 도우미, 체크카드 AI허브. 개별 프로젝트 저장소는 아직 생성되지 않았으므로 해당 배지는 예정 상태를 뜻합니다. 공개 포트폴리오에는 업무용 소스코드, 내부 자료 및 고객 정보는 포함하지 않습니다.
- API 로딩 / 성공 / 빈 데이터 / 에러 + 재시도, 언어별 필터
- Contact: 필수값 및 이메일 형식 검사, 필드별 에러 표시, 제출 성공 표시. 실제 전송하지 않는 데모입니다.
- 미디어 쿼리: 768px, 1024px (모바일 퍼스트)
- API에 실패해도 대표 프로젝트 소개는 표시됩니다.

## API

GET https://api.github.com/users/soyeon74/repos?sort=updated&per_page=100

공개 저장소만 요청하며 인증 키를 저장하지 않습니다. 과제에서 언급한 비인증 요청 제한과 접근 제한(403/429)을 오류 UI로 처리합니다. 외부 문자열은 HTML 이스케이프 처리하고 링크는 https://github.com으로 제한합니다.

## 검증

- 테스트: Node.js가 설치된 환경에서 `node tests/logic.test.cjs` 실행 (별도 의존성 없음).
- 이 검증은 모의 DOM, 모의 API 응답으로 로직을 검사합니다. 실제 브라우저 화면이나 실제 GitHub API 호출이 검증된 것은 아닙니다.
- 상세 확인 결과와 실제 브라우저 점검표: [테스트 보고서](docs/TEST_REPORT.md)
- 동료평가용 코드 해설: [동료평가 학습자료](docs/PEER_REVIEW.md)

## GitHub Pages 배포

1. GitHub 저장소에 폴더 내부의 파일을 올립니다. ZIP 파일 자체가 아니라 압축을 푼 파일 및 폴더를 업로드해야 합니다.
2. 저장소 Settings → Pages → Build and deployment → Source에서 Deploy from a branch를 선택합니다.
3. Branch에서 main 및 /(root)를 선택하고 Save합니다.
4. 배포 완료 후 위 URL을 열어 화면, 상호작용 및 API를 확인합니다.

## 스크린샷

현재 실행 환경에 실제 Chromium 실행 파일이 없어 스크린샷을 생성하지 못했습니다. 제출 전 Chrome에서 [스크린샷 안내](screenshots/README.md)에 따라 desktop.png, mobile.png, dark.png를 만들고 아래 위치에 추가해야 합니다.

- 데스크톱: screenshots/desktop.png
- 모바일: screenshots/mobile.png
- 다크 모드: screenshots/dark.png

프로필에 사용한 이미지는 실제 얼굴 사진이 아닌 이니셜 기반 대표 이미지입니다. 프로젝트 설명은 공개 가능한 일반적 수준으로 작성했으며, 공개 전에 본인이 검토하고 수정할 수 있습니다.
