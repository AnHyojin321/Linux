LESSONS["overview"] = {
  summary: "리눅스가 어떻게 만들어졌고 무엇이 특징인지 정리합니다. 인물과 연도, 라이선스별 소스 공개 의무, 배포판 계열을 확실히 익혀 두세요.",

  sections: [
    { title: "리눅스란", html: String.raw`
<p>1991년 핀란드 헬싱키 대학교의 학생이던 <b>리누스 토르발스</b>가 교육용 운영체제 미닉스(MINIX)에서 자극을 받아 만든 <b>유닉스 계열 운영체제 커널</b>입니다.</p>
<table>
<tr><th>구분</th><th>뜻</th></tr>
<tr><td>커널</td><td>하드웨어와 자원을 관리하는 운영체제의 핵심. 엄밀히 말하면 리눅스는 커널의 이름</td></tr>
<tr><td>셸</td><td>사용자의 명령을 해석해 커널에 전달</td></tr>
<tr><td>배포판</td><td>커널에 셸, 유틸리티, 설치 프로그램을 묶어 바로 쓸 수 있게 만든 것</td></tr>
</table>` },

    { title: "유닉스에서 리눅스까지", html: String.raw`
<table>
<tr><th>시기</th><th>일어난 일</th></tr>
<tr><td>1969년</td><td>AT&amp;T 벨 연구소에서 켄 톰프슨, 데니스 리치 등이 유닉스 개발 시작</td></tr>
<tr><td>1973년</td><td>유닉스를 <b>C 언어</b>로 다시 작성. 다른 컴퓨터로 옮기기 쉬워짐</td></tr>
<tr><td>1983년</td><td>리처드 스톨먼이 <b>GNU 프로젝트</b> 발표</td></tr>
<tr><td>1985년</td><td>자유 소프트웨어 재단(<b>FSF</b>) 설립</td></tr>
<tr><td>1987년</td><td>앤드루 타넨바움이 교육용 미닉스 공개</td></tr>
<tr><td>1991년</td><td>리누스 토르발스가 리눅스 커널 공개</td></tr>
<tr><td>1994년</td><td>리눅스 커널 1.0 발표</td></tr>
</table>
<p class="point">유닉스는 크게 AT&amp;T의 <b>System V 계열</b>과 버클리 대학교의 <b>BSD 계열</b>로 나뉩니다. 리눅스는 둘의 특징을 모두 받아들였습니다.</p>` },

    { title: "리눅스의 특징", html: String.raw`
<table>
<tr><th>특징</th><th>설명</th></tr>
<tr><td>다중 사용자</td><td>여러 사용자가 동시에 접속해 사용</td></tr>
<tr><td>다중 작업</td><td>여러 프로그램을 동시에 실행</td></tr>
<tr><td>이식성</td><td>대부분 C 언어로 작성되어 다양한 하드웨어에서 동작</td></tr>
<tr><td>계층적 파일 구조</td><td>최상위 <code>/</code>에서 시작하는 하나의 트리 구조</td></tr>
<tr><td>장치의 파일화</td><td>디스크, 프린터 같은 장치도 파일로 다룸</td></tr>
<tr><td>가상 메모리</td><td>디스크 일부를 메모리처럼 사용(스왑)</td></tr>
<tr><td>공개 소스</td><td>소스 코드를 보고, 고치고, 배포할 수 있음</td></tr>
</table>
<p class="point">유닉스의 철학은 <b>한 가지 일을 잘하는 작은 프로그램</b>을 만들고, 파이프로 <b>연결</b>해 쓰는 것입니다. 리눅스도 이를 따릅니다.</p>` },

    { title: "GNU와 자유 소프트웨어", html: String.raw`
<p>GNU는 <b>GNU's Not Unix</b>의 줄임말로, 유닉스와 호환되는 자유 운영체제를 만들려는 프로젝트입니다. gcc, bash, emacs 등을 만들었고, 직접 개발한 커널의 이름은 <b>허드(Hurd)</b>입니다.</p>
<p>자유 소프트웨어의 자유는 무료가 아니라 <b>실행, 연구와 수정, 재배포, 수정본 배포</b>의 자유를 뜻합니다.</p>
<p class="point"><b>카피레프트(Copyleft)</b>는 받은 자유를 다음 사람에게도 그대로 보장하게 하는 방식입니다. 대표적인 라이선스가 GPL입니다.</p>` },

    { title: "오픈 소스 라이선스", html: String.raw`
<table>
<tr><th>라이선스</th><th>수정한 코드를 배포할 때</th><th>특징</th></tr>
<tr><td>GPL</td><td>소스 공개, 같은 GPL 적용</td><td>가장 대표적인 카피레프트. 리눅스 커널은 GPLv2</td></tr>
<tr><td>LGPL</td><td>라이브러리를 고친 부분은 공개</td><td>라이브러리를 <b>가져다 쓰기만</b> 한 프로그램은 공개하지 않아도 됨</td></tr>
<tr><td>AGPL</td><td>소스 공개</td><td><b>네트워크로 서비스</b>만 해도 사용자에게 소스를 제공</td></tr>
<tr><td>MPL</td><td>고친 <b>파일</b>만 공개</td><td>다른 라이선스의 코드와 섞기 쉬움</td></tr>
<tr><td>BSD, MIT</td><td>공개 의무 없음</td><td>저작권 표시만 유지하면 됨</td></tr>
<tr><td>Apache 2.0</td><td>공개 의무 없음</td><td>특허 사용 허가 조항이 있음</td></tr>
</table>
<p class="point">"소스를 공개하지 않아도 되는 것"을 물으면 <b>BSD, MIT, Apache</b>를 떠올리세요.</p>` },

    { title: "배포판의 계열", html: String.raw`
<table>
<tr><th>계열</th><th>배포판</th><th>패키지</th></tr>
<tr><td>슬랙웨어</td><td>Slackware, (초기) SUSE</td><td>tgz, txz</td></tr>
<tr><td>데비안</td><td>Debian, Ubuntu, Linux Mint, Kali Linux</td><td><code>.deb</code></td></tr>
<tr><td>레드햇</td><td>RHEL, Fedora, CentOS, Rocky Linux, AlmaLinux</td><td><code>.rpm</code></td></tr>
<tr><td>독자 계열</td><td>Arch Linux, Gentoo</td><td>pacman, Portage</td></tr>
</table>
<table>
<tr><th>배포판</th><th>기억할 점</th></tr>
<tr><td>Slackware</td><td>패트릭 볼커딩이 만든, 지금까지 유지되는 가장 오래된 배포판</td></tr>
<tr><td>Debian</td><td>이언 머독이 시작. 커뮤니티가 운영</td></tr>
<tr><td>Ubuntu</td><td>캐노니컬이 데비안을 바탕으로 개발</td></tr>
<tr><td>Kali Linux</td><td>모의 해킹과 보안 점검용</td></tr>
<tr><td>Fedora</td><td>레드햇이 후원하는 커뮤니티 배포판. 새 기술을 먼저 적용</td></tr>
<tr><td>SUSE</td><td>처음에는 슬랙웨어 기반이었고 현재는 rpm을 사용. 관리 도구는 YaST</td></tr>
</table>` },

    { title: "커널 버전 읽기", html: String.raw`
<pre>$ uname -r
4.18.0-348.el8.x86_64</pre>
<table>
<tr><th>부분</th><th>뜻</th></tr>
<tr><td><code>4</code></td><td>주 버전</td></tr>
<tr><td><code>18</code></td><td>부 버전</td></tr>
<tr><td><code>0</code></td><td>패치 수준</td></tr>
<tr><td><code>348.el8</code></td><td>배포판이 붙인 번호. el8은 RHEL 8 계열</td></tr>
<tr><td><code>x86_64</code></td><td>하드웨어 구조</td></tr>
</table>
<p class="point">2.6 이전에는 부 버전이 <b>짝수면 안정 버전, 홀수면 개발 버전</b>이었습니다. 지금은 이 규칙을 쓰지 않습니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "1991년에 리눅스 커널을 처음 공개한 사람은?",
      options: ["리처드 스톨먼","데니스 리치","앤드루 타넨바움","리누스 토르발스"], answer: 3,
      why: "스톨먼은 GNU 프로젝트, 타넨바움은 미닉스, 데니스 리치는 유닉스와 C 언어로 알려져 있습니다." },
    { q: "수정한 소스를 배포할 때 소스 코드를 공개할 의무가 없는 라이선스는?",
      options: ["GPL","BSD","LGPL","AGPL"], answer: 1,
      why: "BSD는 저작권 표시만 유지하면 됩니다. LGPL도 라이브러리 자체를 고쳤다면 공개해야 합니다." },
    { q: "데비안 계열이 아닌 배포판은?",
      options: ["Ubuntu","Linux Mint","Rocky Linux","Kali Linux"], answer: 2,
      why: "Rocky Linux는 레드햇 계열이고 rpm 패키지를 씁니다." },
    { q: "GNU 프로젝트에서 직접 개발한 커널의 이름은?",
      options: ["Hurd","MINIX","Mach","BSD"], answer: 0,
      why: "허드(Hurd)입니다. 리눅스 배포판의 구성 요소가 아닙니다." },
    { q: "유닉스를 다른 하드웨어로 옮기기 쉬워진 가장 큰 이유는?",
      options: ["셸을 추가해서","GPL을 적용해서","X 윈도를 포함해서","C 언어로 다시 작성해서"], answer: 3,
      why: "1973년에 어셈블리어 대신 C 언어로 다시 작성하면서 이식성이 높아졌습니다." },
    { q: "여러 사용자가 동시에 한 시스템에 접속해 쓸 수 있는 특징은?",
      options: ["다중 작업","다중 사용자","이식성","가상 메모리"], answer: 1,
      why: "다중 사용자(multi-user)입니다. 다중 작업은 여러 프로그램을 동시에 실행하는 특징입니다." },
  ],
};
