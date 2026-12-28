LESSONS["process-util"] = {
  summary: "프로세스를 살펴보고, 종료하고, 우선순위를 바꾸고, 예약하는 명령입니다. NI 값의 방향과 crontab의 필드 순서를 확실히 익혀 두세요.",

  sections: [
    { title: "ps: 프로세스 목록 보기", html: `
<pre>$ ps              # 현재 터미널의 내 프로세스
$ ps aux          # 전체를 CPU, 메모리 사용률과 함께 (BSD 방식, - 없음)
$ ps -ef          # 전체를 PPID와 함께 (유닉스 방식)
$ ps -ef | grep sshd</pre>
<table>
<tr><th>항목</th><th>뜻</th><th>aux</th><th>-ef</th></tr>
<tr><td><code>PID</code></td><td>프로세스 번호</td><td>있음</td><td>있음</td></tr>
<tr><td><code>PPID</code></td><td>부모 프로세스 번호</td><td>없음</td><td>있음</td></tr>
<tr><td><code>%CPU</code>, <code>%MEM</code></td><td>CPU, 메모리 사용률</td><td>있음</td><td>없음</td></tr>
<tr><td><code>VSZ</code>, <code>RSS</code></td><td>가상 메모리, 실제 메모리 크기(KB)</td><td>있음</td><td>없음</td></tr>
<tr><td><code>STAT</code></td><td>프로세스 상태</td><td>있음</td><td>없음</td></tr>
<tr><td><code>TTY</code></td><td>연결된 터미널. <code>?</code>는 터미널 없음</td><td>있음</td><td>있음</td></tr>
</table>` },

    { title: "top, pstree, pgrep", html: `
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>top</code></td><td>프로세스와 시스템 상태를 <b>실시간</b>으로 표시</td></tr>
<tr><td><code>pstree</code></td><td>부모, 자식 관계를 <b>트리</b>로 표시. <code>-p</code>는 PID도 표시</td></tr>
<tr><td><code>pgrep sshd</code></td><td>이름으로 PID 찾기</td></tr>
</table>
<p><code>top</code> 화면에서 쓰는 키입니다. 대문자와 소문자를 구분합니다.</p>
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><code>P</code></td><td>CPU 사용률 순으로 정렬</td></tr>
<tr><td><code>M</code></td><td>메모리 사용률 순으로 정렬</td></tr>
<tr><td><code>k</code></td><td>프로세스에 시그널 보내기(kill)</td></tr>
<tr><td><code>r</code></td><td>NI 값 바꾸기(renice)</td></tr>
<tr><td>스페이스바</td><td>바로 새로고침</td></tr>
<tr><td><code>q</code></td><td>끝내기</td></tr>
</table>` },

    { title: "kill, killall, pkill: 시그널 보내기", html: `
<table>
<tr><th>명령</th><th>대상을 정하는 방법</th></tr>
<tr><td><code>kill</code></td><td><b>PID</b> 또는 작업 번호(<code>%1</code>)</td></tr>
<tr><td><code>killall</code></td><td>프로세스 <b>이름</b></td></tr>
<tr><td><code>pkill</code></td><td>이름의 <b>일부(패턴)</b>, 사용자 등의 조건</td></tr>
</table>
<pre>$ kill 1234            # 기본값 15(SIGTERM), 정상 종료 요청
$ kill -9 1234         # 강제 종료. kill -KILL 1234 와 같음
$ kill %1              # 1번 작업 종료
# kill -HUP 1234       # 데몬에게 설정을 다시 읽게 함
# killall httpd        # httpd 프로세스 모두 종료
# pkill -u yuni        # yuni 사용자의 프로세스 모두 종료</pre>
<p class="point">먼저 기본값(15)으로 종료해 보고, 끝나지 않을 때만 <code>-9</code>를 씁니다. 강제 종료하면 프로그램이 정리할 기회가 없습니다.</p>` },

    { title: "nice, renice: 우선순위 바꾸기", html: `
<p>NI 값의 범위는 <b>-20부터 19</b>까지이고 기본값은 0입니다. <b>값이 작을수록 우선순위가 높습니다.</b></p>
<table>
<tr><th>명령</th><th>쓰는 때</th><th>대상</th></tr>
<tr><td><code>nice</code></td><td>새로 실행할 때. 기존 NI 값에 <b>더함</b></td><td>명령</td></tr>
<tr><td><code>renice</code></td><td>이미 실행 중일 때. 지정한 값으로 <b>바꿈</b></td><td>PID, 사용자, 그룹</td></tr>
</table>
<pre>$ nice -n 5 ./backup.sh       # NI를 5 높여 실행 (우선순위는 낮아짐)
$ nice -5 ./backup.sh         # 위와 같은 뜻. -5는 음수가 아님
$ nice ./backup.sh            # 값을 생략하면 10
# nice -n -5 ./urgent.sh      # NI를 5 낮춰 실행 (우선순위는 높아짐)
# renice -5 1234              # 1234번의 NI를 -5로 변경
# renice 10 -u yuni           # yuni의 모든 프로세스를 10으로</pre>
<p class="point"><code>nice -5</code>는 <b>+5</b>이고 <code>renice -5</code>는 <b>-5</b>입니다. 일반 사용자는 보통 NI를 높일 수만 있고, 낮추는 것은 <b>root</b>만 할 수 있습니다.</p>` },

    { title: "nohup: 로그아웃해도 계속 실행", html: `
<pre>$ nohup ./long-job.sh &amp;
$ nohup ./long-job.sh > job.log 2>&amp;1 &amp;     # 출력 파일 지정</pre>
<p>터미널이 끊길 때 오는 SIGHUP을 무시하게 합니다. 출력 위치를 정하지 않으면 현재 디렉터리의 <code>nohup.out</code>에 저장됩니다.</p>
<p class="point"><code>nohup</code>이 자동으로 백그라운드로 보내 주지는 않습니다. 끝에 <code>&amp;</code>를 직접 붙여야 합니다.</p>` },

    { title: "crontab: 반복 예약", html: `
<pre>분  시  일  월  요일  명령
30  2   *   *   1     /home/yuni/backup.sh     # 매주 월요일 2시 30분</pre>
<table>
<tr><th>필드</th><th>값</th></tr>
<tr><td>1. 분</td><td>0~59</td></tr>
<tr><td>2. 시</td><td>0~23</td></tr>
<tr><td>3. 일</td><td>1~31</td></tr>
<tr><td>4. 월</td><td>1~12</td></tr>
<tr><td>5. 요일</td><td>0~7 (0과 7은 일요일, 1은 월요일)</td></tr>
<tr><td>6. 명령</td><td>실행할 명령</td></tr>
</table>
<table>
<tr><th>기호</th><th>뜻</th><th>예</th></tr>
<tr><td><code>*</code></td><td>모든 값</td><td>시 필드의 <code>*</code>는 매시</td></tr>
<tr><td><code>,</code></td><td>나열</td><td><code>1,15</code>는 1과 15</td></tr>
<tr><td><code>-</code></td><td>범위</td><td><code>1-5</code>는 월요일부터 금요일</td></tr>
<tr><td><code>/</code></td><td>간격</td><td>분 필드의 <code>*/10</code>은 10분마다</td></tr>
</table>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>crontab -e</code></td><td>편집(edit)</td></tr>
<tr><td><code>crontab -l</code></td><td>목록 보기(list)</td></tr>
<tr><td><code>crontab -r</code></td><td><b>모두 삭제</b>(remove)</td></tr>
<tr><td><code>crontab -u yuni -l</code></td><td>root가 다른 사용자의 예약 보기</td></tr>
</table>
<p>시스템용 파일인 <code>/etc/crontab</code>에는 요일과 명령 사이에 <b>실행할 사용자 이름</b> 필드가 하나 더 있습니다.</p>
<p class="point">사용 제한은 <code>/etc/cron.allow</code>를 먼저 봅니다. 이 파일이 있으면 <b>적힌 사용자만</b> 쓸 수 있고, 없으면 <code>/etc/cron.deny</code>에 적힌 사용자가 쓸 수 없습니다.</p>` },

    { title: "at: 한 번만 예약", html: `
<pre>$ at 15:30                 # 입력 후 Ctrl+D로 마침
at> ./report.sh
$ at now + 10 minutes      # 10분 뒤</pre>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>atq</code> 또는 <code>at -l</code></td><td>예약 목록 보기</td></tr>
<tr><td><code>atrm 3</code> 또는 <code>at -d 3</code></td><td>3번 예약 삭제</td></tr>
</table>
<p class="point"><b>반복</b>은 <code>cron</code>, <b>한 번</b>은 <code>at</code>입니다. 각각 <code>crond</code>, <code>atd</code> 데몬이 실행 중이어야 합니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "매월 1일 새벽 4시 정각에 실행하는 crontab 설정은?",
      options: ["4 0 1 * * 명령", "0 4 1 * * 명령", "0 4 * 1 * 명령", "0 4 * * 1 명령"], answer: 1,
      why: "분, 시, 일, 월, 요일 순서입니다. 0분, 4시, 1일이므로 0 4 1 * * 입니다." },
    { q: "우선순위가 가장 높은 NI 값은?",
      options: ["19", "0", "10", "-20"], answer: 3,
      why: "값이 작을수록 우선순위가 높고, 범위는 -20부터 19까지입니다." },
    { q: "실행 중인 1234번 프로세스의 NI 값을 -5로 바꾸는 명령은?",
      options: ["renice -5 1234", "nice -5 1234", "nice -n -5 1234", "kill -5 1234"], answer: 0,
      why: "실행 중인 프로세스는 renice로 바꿉니다. nice는 명령을 새로 실행할 때 씁니다." },
    { q: "PID 대신 프로세스 이름을 지정해 종료하는 명령은?",
      options: ["kill", "pstree", "killall", "jobs"], answer: 2,
      why: "killall은 이름, kill은 PID로 대상을 지정합니다." },
    { q: "로그아웃한 뒤에도 백그라운드에서 계속 실행되게 하는 것은?",
      options: ["nice ./job.sh &", "nohup ./job.sh &", "fg ./job.sh", "at ./job.sh"], answer: 1,
      why: "nohup은 SIGHUP을 무시하게 하고, &는 백그라운드로 실행합니다." },
    { q: "현재 사용자의 crontab 내용을 모두 삭제하는 명령은?",
      options: ["crontab -e", "crontab -l", "crontab -d", "crontab -r"], answer: 3,
      why: "-r이 삭제입니다. -e는 편집, -l은 목록 보기입니다." },
    { q: "top에서 메모리 사용률 순으로 정렬하는 키는?",
      options: ["M", "P", "k", "r"], answer: 0,
      why: "M은 메모리, P는 CPU 순입니다. k는 시그널 보내기, r은 NI 값 바꾸기입니다." },
  ],
};
