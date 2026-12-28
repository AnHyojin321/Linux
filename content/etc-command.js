LESSONS["etc-command"] = {
  summary: "도움말, 시스템 정보, 날짜, 메시지 관련 명령을 모았습니다. 명령어의 위치를 찾는 네 가지 방법과 man 섹션 번호를 확실히 익혀 두세요.",

  sections: [
    { title: "도움말 보기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>man ls</code></td><td>설명서 보기</td></tr>
<tr><td><code>man 5 passwd</code></td><td>5번 섹션의 passwd 설명서</td></tr>
<tr><td><code>man -k word</code></td><td>설명에 word가 있는 항목 검색. <code>apropos</code>와 같음</td></tr>
<tr><td><code>man -f ls</code></td><td>한 줄 설명. <code>whatis</code>와 같음</td></tr>
<tr><td><code>info ls</code></td><td>GNU 프로그램의 자세한 설명서</td></tr>
<tr><td><code>ls --help</code></td><td>간단한 사용법</td></tr>
<tr><td><code>help cd</code></td><td>셸 <b>내장</b> 명령의 도움말</td></tr>
</table>
<table>
<tr><th>man 섹션</th><th>내용</th></tr>
<tr><td>1</td><td>일반 명령어</td></tr>
<tr><td>2</td><td>시스템 호출</td></tr>
<tr><td>3</td><td>라이브러리 함수</td></tr>
<tr><td>4</td><td>장치 파일</td></tr>
<tr><td>5</td><td><b>설정 파일의 형식</b></td></tr>
<tr><td>6</td><td>게임</td></tr>
<tr><td>7</td><td>기타</td></tr>
<tr><td>8</td><td><b>시스템 관리</b> 명령어</td></tr>
</table>
<p class="point"><code>man passwd</code>는 명령어(1번), <code>man 5 passwd</code>는 <code>/etc/passwd</code> 파일 형식의 설명입니다.</p>` },

    { title: "명령어와 파일의 위치 찾기", html: String.raw`
<table>
<tr><th>명령</th><th>찾는 방법</th></tr>
<tr><td><code>which ls</code></td><td><code>PATH</code>에서 실행 파일의 위치</td></tr>
<tr><td><code>whereis ls</code></td><td>실행 파일, 소스, <b>설명서</b>의 위치</td></tr>
<tr><td><code>locate name</code></td><td>미리 만든 <b>데이터베이스</b>에서 빠르게 검색. <code>updatedb</code>로 갱신</td></tr>
<tr><td><code>find</code></td><td>디스크를 직접 검색. 느리지만 정확하고 조건이 다양</td></tr>
<tr><td><code>type cd</code></td><td>내장 명령인지, 별칭인지, 파일인지 표시</td></tr>
</table>
<p class="point">방금 만든 파일이 <code>locate</code>에 안 나오면 <code>updatedb</code>를 실행해 데이터베이스를 갱신해야 합니다.</p>` },

    { title: "시스템 정보", html: String.raw`
<table>
<tr><th>명령</th><th>보여 주는 것</th></tr>
<tr><td><code>uname -a</code></td><td>커널과 시스템 정보 전체</td></tr>
<tr><td><code>uname -r</code> / <code>-m</code></td><td>커널 버전 / 하드웨어 구조</td></tr>
<tr><td><code>hostname</code></td><td>호스트 이름</td></tr>
<tr><td><code>uptime</code></td><td>켜진 뒤 지난 시간, 접속자 수, 평균 부하</td></tr>
<tr><td><code>free -h</code></td><td>메모리와 스왑 사용량</td></tr>
<tr><td><code>cat /proc/cpuinfo</code></td><td>CPU 정보</td></tr>
<tr><td><code>cat /proc/meminfo</code></td><td>메모리 정보</td></tr>
<tr><td><code>tty</code></td><td>현재 터미널의 장치 파일</td></tr>
</table>
<p><code>uptime</code>의 평균 부하(load average) 세 값은 차례로 최근 <b>1분, 5분, 15분</b>의 평균입니다.</p>` },

    { title: "날짜와 시간", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>date</code></td><td>현재 날짜와 시각</td></tr>
<tr><td><code>date +%Y-%m-%d</code></td><td>형식을 정해 출력. 예: 2026-12-28</td></tr>
<tr><td><code>date +%H:%M:%S</code></td><td>시:분:초</td></tr>
<tr><td><code>date -s "2026-12-28 10:00"</code></td><td>시각 바꾸기(root)</td></tr>
<tr><td><code>cal</code></td><td>이번 달 달력</td></tr>
<tr><td><code>cal 2027</code></td><td>2027년 전체 달력</td></tr>
<tr><td><code>cal 3 2027</code></td><td>2027년 3월 달력</td></tr>
<tr><td><code>hwclock</code></td><td>메인보드의 하드웨어 시계 보기</td></tr>
<tr><td><code>time 명령</code></td><td>명령의 실행 시간 측정</td></tr>
</table>
<p class="point">date 형식에서 <code>%m</code>은 <b>월</b>, <code>%M</code>은 <b>분</b>입니다. <code>%Y</code>는 네 자리, <code>%y</code>는 두 자리 연도입니다.</p>` },

    { title: "메시지 보내기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>write yuni</code></td><td>접속 중인 한 사용자에게 메시지 보내기</td></tr>
<tr><td><code>wall "점검 예정"</code></td><td>접속 중인 <b>모든</b> 사용자에게 보내기</td></tr>
<tr><td><code>mesg y</code> / <code>mesg n</code></td><td>메시지 받기 허용 / 거부</td></tr>
<tr><td><code>/etc/motd</code></td><td>로그인한 뒤 보여 줄 알림</td></tr>
<tr><td><code>/etc/issue</code></td><td>로그인하기 <b>전에</b> 보여 줄 문구</td></tr>
</table>` },

    { title: "그 밖의 명령", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>echo</code></td><td>글자나 변수 값 출력. <code>-n</code>은 줄바꿈 없이</td></tr>
<tr><td><code>clear</code></td><td>화면 지우기</td></tr>
<tr><td><code>sleep 5</code></td><td>5초 기다리기</td></tr>
<tr><td><code>seq 1 5</code></td><td>1부터 5까지 출력</td></tr>
<tr><td><code>bc</code></td><td>계산기</td></tr>
<tr><td><code>tee file</code></td><td>입력을 화면과 파일에 함께 출력. <code>-a</code>는 덧붙이기</td></tr>
<tr><td><code>xargs</code></td><td>입력받은 내용을 다른 명령의 <b>인자</b>로 전달</td></tr>
<tr><td><code>exit</code>, <code>logout</code></td><td>셸 끝내기, 로그아웃</td></tr>
</table>
<pre>$ find . -name "*.tmp" | xargs rm</pre>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "설정 파일의 형식을 설명하는 man 섹션 번호는?",
      options: ["1","5","3","8"], answer: 1,
      why: "5번이 파일 형식입니다. 1은 일반 명령어, 8은 시스템 관리 명령어입니다." },
    { q: "미리 만든 데이터베이스에서 파일을 빠르게 찾는 명령은?",
      options: ["find","which","whereis","locate"], answer: 3,
      why: "locate입니다. 새로 만든 파일은 updatedb로 데이터베이스를 갱신해야 나옵니다." },
    { q: "접속 중인 모든 사용자에게 메시지를 보내는 명령은?",
      options: ["wall","write","mesg","echo"], answer: 0,
      why: "wall(write all)입니다. write는 한 사용자에게 보냅니다." },
    { q: "날짜를 2026-12-28 형식으로 출력하는 명령은?",
      options: ["date +%y-%m-%d","date +%Y-%M-%d","date +%Y-%m-%d","date -s %Y-%m-%d"], answer: 2,
      why: "%Y는 네 자리 연도, %m은 월, %d는 일입니다. %M은 분입니다." },
    { q: "실행 파일과 함께 설명서의 위치까지 찾는 명령은?",
      options: ["which","whereis","type","whatis"], answer: 1,
      why: "whereis는 실행 파일, 소스, 설명서의 위치를 보여 줍니다. whatis는 한 줄 설명을 보여 줍니다." },
    { q: "uptime의 평균 부하 세 값이 뜻하는 시간은?",
      options: ["1초, 5초, 15초","1시간, 5시간, 15시간","5분, 10분, 15분","1분, 5분, 15분"], answer: 3,
      why: "차례로 최근 1분, 5분, 15분의 평균입니다." },
  ],
};
