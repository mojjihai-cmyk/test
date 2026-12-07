# 프로젝트: 조선시대 내 직업 테스트
8개 질문에 답하면 조선시대 직업 결과 카드가 나오는 정적 웹페이지. 서버와 API 없음.

## 규칙
- 순수 HTML, CSS, JavaScript만 사용. 외부 라이브러리와 외부 폰트, 외부 이미지 금지.
- import/export(ES 모듈) 금지. 일반 script 태그를 index.html에서 순서대로 불러온다.
- 파일: index.html, style.css, app.js, i18n.js, data/questions.js, data/jobs.js
- 데이터는 .json이 아니라 .js 파일에 window.QUESTIONS, window.JOBS 같은 전역 변수로 둔다.
- 모바일(폭 400px) 우선 디자인.
- 지원 언어: ko, en, ja, es. 화면에 보이는 모든 글자는 i18n.js의 사전에서 가져온다. 글자를 코드에 직접 쓰지 않는다.
- localStorage를 쓸 때는 try/catch로 감싼다.
- 요청받은 파일만 수정하고, 기존 기능은 깨뜨리지 않는다.

## 점수 방식
- 축 4개: S(학문), M(무예), C(수완), A(예술)
- 각 질문의 선택지는 축별 점수(0~2)를 가진다.
- 직업마다 4개 축의 프로필 점수가 있고, 사용자 총점과 프로필을 곱해서 합한 값이 가장 큰 직업이 결과다. 동점이면 jobs 배열에서 앞선 직업.