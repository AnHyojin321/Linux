LESSONS["process"] = {
  summary: "프로세스는 실행 중인 프로그램입니다. fork와 exec의 차이, 작업 전환 명령, 주요 시그널 번호를 확실히 익혀 두세요.",

  sections: [
    { title: "프로세스와 PID", html: `
<p>프로그램을 실행하면 커널이 프로세스를 만들고 고유 번호인 <b>PID</b>를 붙입니다.</p>
<table>
<tr><th>용어</th><th>뜻</th></tr>
<tr><td>PID</td><td>프로세스 번호</td></tr>
<tr><td>PPID</td><td>부모 프로세스의 번호</td></tr>
<tr><td>PID 1</td><td>부팅할 때 처음 실행되어 다른 프로세스의 조상이 되는 프로세스. 예전에는 <code>init</code>, 요즘은 대부분 <code>systemd</code></td></tr>
<tr><td><code>/proc</code></td><td>프로세스와 커널 정보를 담은 가상 파일 시스템. <code>/proc/PID</code>에 프로세스별 정보가 있음</td></tr>
</table>` },

    { title: "fork와 exec: 프로세스를 만드는 방식", html: `
<table>
<tr><th>구분</th><th>fork</th><th>exec</th></tr>
<tr><td>하는 일</td><td>자신을 <b>복제</b>해 자식 프로세스를 만듦</td><td>현재 프로세스를 새 프로그램으로 <b>교체</b></td></tr>
<tr><td>PID</td><td>자식에게 새 PID가 생김</td><td>그대로 유지</td></tr>
<tr><td>원래 프로세스</td><td>계속 남아 있음</td><td>새 프로그램으로 바뀌어 사라짐</td></tr>
</table>
<p class="point">셸에서 <code>ls</code>를 입력하면 셸이 <b>fork</b>로 자식을 만들고, 그 자식이 <b>exec</b>로 <code>ls</code>가 됩니다. 그래서 <code>ls</code>가 끝나도 셸은 남아 있습니다.</p>` },

    { title: "포그라운드와 백그라운드", html: `
<table>
<tr><th>구분</th><th>특징</th></tr>
<tr><td>포그라운드</td><td>끝날 때까지 터미널을 차지함</td></tr>
<tr><td>백그라운드</td><td>뒤에서 실행되어 다른 명령을 바로 입력할 수 있음. 명령 끝에 <code>&amp;</code>를 붙임</td></tr>
</table>
<table>
<tr><th>입력</th><th>하는 일</th></tr>
<tr><td><code>명령 &amp;</code></td><td>백그라운드로 실행</td></tr>
<tr><td><code>Ctrl</code>+<code>Z</code></td><td>포그라운드 작업을 <b>일시 중지</b></td></tr>
<tr><td><code>Ctrl</code>+<code>C</code></td><td>포그라운드 작업을 <b>종료</b></td></tr>
<tr><td><code>jobs</code></td><td>현재 셸의 작업 목록 보기. <code>-l</code>은 PID도 표시</td></tr>
<tr><td><code>bg %1</code></td><td>중지된 1번 작업을 백그라운드에서 계속 실행</td></tr>
<tr><td><code>fg %1</code></td><td>1번 작업을 포그라운드로 가져오기</td></tr>
</table>
<pre>$ sleep 100 &amp;
[1] 2345              # [작업 번호] PID
$ jobs
[1]+  Running                 sleep 100 &amp;
$ fg %1</pre>
<p class="point"><code>jobs</code>에서 <code>+</code>는 현재 작업, <code>-</code>는 그다음 작업입니다. 번호 없이 <code>fg</code>를 입력하면 <code>+</code> 작업이 선택됩니다.</p>` },

    { title: "시그널: 프로세스에 보내는 신호", html: `
<table>
<tr><th>번호</th><th>이름</th><th>뜻</th></tr>
<tr><td>1</td><td><code>SIGHUP</code></td><td>터미널 연결이 끊김. 데몬에게는 보통 설정을 다시 읽으라는 뜻</td></tr>
<tr><td>2</td><td><code>SIGINT</code></td><td>인터럽트. <code>Ctrl</code>+<code>C</code></td></tr>
<tr><td>3</td><td><code>SIGQUIT</code></td><td>코어 덤프를 남기고 종료. <code>Ctrl</code>+<code>&#92;</code></td></tr>
<tr><td>9</td><td><code>SIGKILL</code></td><td><b>강제 종료</b></td></tr>
<tr><td>15</td><td><code>SIGTERM</code></td><td><b>정상 종료 요청</b>. <code>kill</code>의 기본값</td></tr>
<tr><td>18</td><td><code>SIGCONT</code></td><td>중지된 프로세스를 계속 실행</td></tr>
<tr><td>19</td><td><code>SIGSTOP</code></td><td>중지</td></tr>
<tr><td>20</td><td><code>SIGTSTP</code></td><td>터미널에서 보낸 중지. <code>Ctrl</code>+<code>Z</code></td></tr>
</table>
<p>전체 목록은 <code>kill -l</code>로 봅니다.</p>
<p class="point">프로세스는 대부분의 시그널을 무시하거나 다르게 처리할 수 있지만, <b>SIGKILL(9)과 SIGSTOP(19)</b>은 그럴 수 없습니다.</p>` },

    { title: "프로세스 상태", html: `
<p><code>ps</code>의 STAT 항목에 나오는 글자입니다.</p>
<table>
<tr><th>글자</th><th>상태</th></tr>
<tr><td><code>R</code></td><td>실행 중이거나 실행을 기다림</td></tr>
<tr><td><code>S</code></td><td>잠자는 중. 이벤트를 기다림</td></tr>
<tr><td><code>D</code></td><td>깨울 수 없는 대기. 주로 디스크 입출력</td></tr>
<tr><td><code>T</code></td><td>중지됨</td></tr>
<tr><td><code>Z</code></td><td>좀비</td></tr>
</table>
<table>
<tr><th>이름</th><th>뜻</th></tr>
<tr><td>좀비 프로세스</td><td>실행은 끝났지만 부모가 종료 상태를 거두지 않아 목록에 남은 프로세스</td></tr>
<tr><td>고아 프로세스</td><td>부모가 먼저 끝난 프로세스. 보통 PID 1이 새 부모가 됨</td></tr>
</table>` },

    { title: "데몬: 서비스를 제공하는 프로세스", html: `
<p>백그라운드에서 계속 실행되며 요청을 처리합니다. 이름이 보통 <code>d</code>로 끝납니다. 예: <code>sshd</code>, <code>httpd</code>, <code>crond</code></p>
<table>
<tr><th>방식</th><th>특징</th><th>알맞은 곳</th></tr>
<tr><td>standalone</td><td>항상 메모리에 떠 있음. <b>응답이 빠르지만</b> 자원을 계속 사용</td><td>웹처럼 요청이 잦은 서비스</td></tr>
<tr><td>inetd(xinetd)</td><td>슈퍼 데몬이 대신 기다리다가 요청이 오면 실행. <b>자원을 아끼지만</b> 응답이 느림</td><td>telnet처럼 요청이 드문 서비스</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "exec에 대한 설명으로 알맞은 것은?",
      options: ["자식 프로세스를 복제하고 새 PID를 준다", "부모 프로세스를 좀비로 만든다", "현재 프로세스를 새 프로그램으로 바꾸고 PID는 유지한다", "프로세스를 백그라운드로 보낸다"], answer: 2,
      why: "exec는 교체, fork는 복제입니다. 새 PID가 생기는 것은 fork입니다." },
    { q: "포그라운드 작업을 일시 중지하는 키는?",
      options: ["Ctrl+Z", "Ctrl+C", "Ctrl+D", "Ctrl+L"], answer: 0,
      why: "Ctrl+Z는 중지(SIGTSTP), Ctrl+C는 종료(SIGINT)입니다." },
    { q: "중지된 2번 작업을 백그라운드에서 계속 실행하는 명령은?",
      options: ["fg %2", "jobs %2", "kill %2", "bg %2"], answer: 3,
      why: "bg는 백그라운드에서 계속 실행, fg는 포그라운드로 가져오기입니다." },
    { q: "프로세스가 무시할 수 없는 강제 종료 시그널은?",
      options: ["SIGTERM(15)", "SIGKILL(9)", "SIGHUP(1)", "SIGINT(2)"], answer: 1,
      why: "SIGKILL입니다. SIGTERM은 정상 종료를 요청하는 것이라 프로세스가 무시할 수 있습니다." },
    { q: "실행은 끝났지만 부모가 종료 상태를 거두지 않아 남아 있는 프로세스는?",
      options: ["데몬 프로세스", "고아 프로세스", "좀비 프로세스", "백그라운드 프로세스"], answer: 2,
      why: "좀비 프로세스이고 ps에서 Z로 표시됩니다. 고아 프로세스는 부모가 먼저 끝난 경우입니다." },
    { q: "standalone 방식의 데몬에 대한 설명으로 알맞은 것은?",
      options: ["항상 메모리에 떠 있어 응답이 빠르다", "슈퍼 데몬이 요청을 받아 실행한다", "요청이 드문 서비스에 알맞다", "요청이 끝날 때마다 종료된다"], answer: 0,
      why: "나머지는 inetd(xinetd) 방식의 특징입니다." },
  ],
};
