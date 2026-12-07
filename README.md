# 배론 PASS & MORE

Figma 데스크톱(167:5608), 모바일(217:408)을 HTML, CSS, JavaScript로 구현했습니다. 별도 설치나 빌드 없이 `index.html`을 브라우저에서 열 수 있습니다.

- 768px 미만은 모바일 레이아웃을 사용합니다.
- 모든 디자인 이미지는 `assets/`에 저장되어 있습니다.
- 댓글 등록, 빈 값 검사, 페이지 이동을 제공합니다. 댓글은 localStorage에만 저장되는 시연 기능이며 실제 이벤트 응모가 아닙니다. 운영 시 인증·댓글 API를 연결해야 합니다.
- Figma 과정 링크는 `https:///corp/...`처럼 도메인이 누락되어 있습니다. `data-course-link`의 주소 및 `script.js`의 안내 처리를 실제 운영 주소로 교체해야 합니다. 일부 과정도 같은 주소로 지정되어 있으므로 개별 확인이 필요합니다.
- 본문과 타이틀은 `assets/fonts/`에 저장된 Paperlogy 웹폰트를 사용합니다.
- 서비스 파일은 `index.html`, `styles.css`, `responsive.css`, `script.js`, `assets/`입니다.
