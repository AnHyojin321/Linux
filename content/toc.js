// 목차. KAIT 공식 출제기준(과목 > 검정항목 > 검정내용)을 따름.
// https://www.ihd.or.kr/introducesubject1.do (2026-12-28 확인)
//
// 단원을 새로 쓰면: content/이름.js 를 만들고, 여기 id 를 같은 이름으로 맞춘 뒤
// index.html 에 <script src="content/이름.js"></script> 를 추가하면 됩니다.
const LESSONS = {};

const TOC = [
  { subject: "리눅스 일반", groups: [
    { name: "리눅스의 이해", items: [
      { id: "overview", title: "개요, 역사, 철학" } ] },
    { name: "리눅스 설치", items: [
      { id: "install", title: "기본 설치 및 유형" },
      { id: "partition", title: "파티션과 파일 시스템" },
      { id: "bootmanager", title: "부트 매니저" } ] },
    { name: "기본 명령어", items: [
      { id: "user", title: "사용자 생성 및 계정 관리" },
      { id: "file", title: "디렉터리 및 파일" },
      { id: "etc-command", title: "기타 명령어" } ] },
  ] },
  { subject: "리눅스 운영 및 관리", groups: [
    { name: "파일 시스템 관련 명령어", items: [
      { id: "permission", title: "권한 및 그룹 설정" },
      { id: "filesystem", title: "파일 시스템의 관리" } ] },
    { name: "셸(Shell)", items: [
      { id: "shell", title: "개념 및 종류" },
      { id: "shell-env", title: "환경 설정" } ] },
    { name: "프로세스 관리", items: [
      { id: "process", title: "개념 및 유형" },
      { id: "process-util", title: "프로세스 유틸리티" } ] },
    { name: "에디터", items: [
      { id: "editor", title: "에디터의 종류" },
      { id: "editor-use", title: "에디터 활용" } ] },
    { name: "소프트웨어 설치", items: [
      { id: "package", title: "개념 및 사용법" },
      { id: "package-use", title: "설치 및 삭제" } ] },
    { name: "장치 설정", items: [
      { id: "device", title: "주변장치 연결 및 설정" },
      { id: "device-use", title: "주변장치 활용" } ] },
  ] },
  { subject: "리눅스 활용", groups: [
    { name: "X 윈도", items: [
      { id: "xwindow", title: "개념 및 사용법" },
      { id: "xwindow-use", title: "X 윈도 활용" } ] },
    { name: "인터넷 활용", items: [
      { id: "network", title: "네트워크의 개념" },
      { id: "service", title: "인터넷 서비스의 종류" },
      { id: "service-config", title: "인터넷 서비스의 설정" } ] },
    { name: "응용분야", items: [
      { id: "trend", title: "기술동향" },
      { id: "tech", title: "활용기술" } ] },
  ] },
];
