LESSONS["shell"] = {
  summary: "셸은 사용자가 입력한 명령을 해석해 커널에 전달하는 프로그램입니다. 셸의 종류와 리다이렉션, 히스토리 기호를 확실히 익혀 두세요.",

  sections: [
    { title: "셸이 하는 일", html: `
<p>사용자와 커널 사이에서 <b>명령어 해석기</b> 역할을 합니다. 로그인하면 실행되어 명령을 기다립니다.</p>
<pre>사용자  →  셸(명령 해석)  →  커널  →  하드웨어</pre>
<p>명령을 하나씩 실행하는 것 외에, 여러 명령을 파일에 적어 한 번에 실행하는 <b>셸 스크립트</b> 기능도 있습니다.</p>
<p>프롬프트 끝의 기호로 사용자를 구분합니다. 보통 <code>$</code>는 일반 사용자, <code>#</code>는 root입니다.</p>` },

    { title: "셸의 종류", html: `
<table>
<tr><th>셸</th><th>만든 사람</th><th>특징</th></tr>
<tr><td><code>sh</code></td><td>스티븐 본</td><td>본 셸(Bourne Shell). 유닉스의 초기 표준 셸</td></tr>
<tr><td><code>csh</code></td><td>빌 조이</td><td>C 셸. C 언어와 비슷한 문법, 히스토리와 별칭 기능 도입</td></tr>
<tr><td><code>tcsh</code></td><td>켄 그리어 등</td><td>csh에 자동 완성과 명령행 편집을 추가</td></tr>
<tr><td><code>ksh</code></td><td>데이비드 콘</td><td>콘 셸. sh와 호환되며 csh의 편리한 기능을 더함</td></tr>
<tr><td><code>bash</code></td><td>브라이언 폭스</td><td>GNU 프로젝트의 셸. sh와 호환되며 csh, ksh의 장점을 반영. 많은 리눅스의 기본 셸</td></tr>
<tr><td><code>zsh</code></td><td>폴 팔스타드</td><td>bash, ksh, tcsh의 기능을 모아 확장</td></tr>
</table>
<p class="point">크게 <b>본 셸 계열</b>(sh, ksh, bash, zsh)과 <b>C 셸 계열</b>(csh, tcsh)로 나눕니다.</p>` },

    { title: "셸 확인하고 바꾸기", html: `
<pre>$ echo $SHELL          # 내 로그인 셸
$ cat /etc/shells      # 쓸 수 있는 셸 목록
$ chsh -l              # 목록 보기 (레드햇 계열)
$ chsh -s /bin/zsh     # 로그인 셸 바꾸기
# usermod -s /bin/bash yuni     # 관리자가 다른 사용자의 셸 바꾸기</pre>
<p>로그인 셸은 <code>/etc/passwd</code>의 <b>일곱 번째(마지막) 필드</b>에 저장됩니다.</p>
<pre>yuni:x:1000:1000::/home/yuni:/bin/bash</pre>
<p class="point"><code>chsh</code>로 바꾼 셸은 <b>다시 로그인해야</b> 적용됩니다. 지금만 잠깐 쓰려면 <code>zsh</code>처럼 셸 이름을 입력하고, 끝낼 때 <code>exit</code>를 입력합니다.</p>` },

    { title: "리다이렉션: 입출력 방향 바꾸기", html: `
<table>
<tr><th>번호</th><th>이름</th><th>기본 장치</th></tr>
<tr><td>0</td><td>표준 입력(stdin)</td><td>키보드</td></tr>
<tr><td>1</td><td>표준 출력(stdout)</td><td>화면</td></tr>
<tr><td>2</td><td>표준 에러(stderr)</td><td>화면</td></tr>
</table>
<table>
<tr><th>기호</th><th>하는 일</th></tr>
<tr><td><code>&gt;</code></td><td>출력을 파일에 저장. 기존 내용은 <b>덮어씀</b></td></tr>
<tr><td><code>&gt;&gt;</code></td><td>출력을 파일 끝에 <b>덧붙임</b></td></tr>
<tr><td><code>&lt;</code></td><td>파일 내용을 입력으로 사용</td></tr>
<tr><td><code>&lt;&lt; 끝표시</code></td><td>끝표시가 나올 때까지 입력받음</td></tr>
<tr><td><code>2&gt;</code></td><td>에러만 파일에 저장</td></tr>
<tr><td><code>&gt; file 2&gt;&amp;1</code></td><td>출력과 에러를 같은 파일에 저장</td></tr>
</table>
<pre>$ ls > list.txt
$ date >> list.txt
$ find / -name "*.conf" 2> /dev/null     # 에러 메시지 버리기
$ make > build.log 2>&amp;1</pre>` },

    { title: "파이프와 명령 연결", html: `
<table>
<tr><th>기호</th><th>뜻</th></tr>
<tr><td><code>A | B</code></td><td>A의 출력을 B의 입력으로 전달</td></tr>
<tr><td><code>A ; B</code></td><td>A가 끝나면 성공 여부와 상관없이 B 실행</td></tr>
<tr><td><code>A &amp;&amp; B</code></td><td>A가 <b>성공하면</b> B 실행</td></tr>
<tr><td><code>A || B</code></td><td>A가 <b>실패하면</b> B 실행</td></tr>
<tr><td><code>A &amp;</code></td><td>A를 백그라운드로 실행</td></tr>
</table>
<pre>$ ls -l /etc | wc -l
$ mkdir work && cd work
$ ls | tee list.txt       # 화면에 보이면서 파일에도 저장</pre>` },

    { title: "특수 문자와 따옴표", html: `
<table>
<tr><th>문자</th><th>뜻</th><th>예</th></tr>
<tr><td><code>*</code></td><td>0개 이상의 아무 글자</td><td><code>ls *.txt</code></td></tr>
<tr><td><code>?</code></td><td>아무 글자 1개</td><td><code>ls a?.txt</code></td></tr>
<tr><td><code>[ ]</code></td><td>안의 글자 중 1개</td><td><code>ls file[1-3]</code></td></tr>
<tr><td><code>{ }</code></td><td>나열한 것을 각각 펼침</td><td><code>touch {a,b}.txt</code></td></tr>
<tr><td><code>~</code></td><td>홈 디렉터리</td><td><code>cd ~</code></td></tr>
</table>
<table>
<tr><th>따옴표</th><th>안의 내용</th><th>예</th></tr>
<tr><td>작은따옴표 <code>' '</code></td><td>$변수도 글자 그대로</td><td><code>echo '$HOME'</code> → <code>$HOME</code></td></tr>
<tr><td>큰따옴표 <code>" "</code></td><td>$변수가 값으로 바뀜</td><td><code>echo "$HOME"</code> → <code>/home/yuni</code></td></tr>
<tr><td>역따옴표 <code>&#96; &#96;</code></td><td>명령의 실행 결과로 바뀜</td><td><code>echo &#96;date&#96;</code></td></tr>
</table>
<p>역따옴표는 <code>$(date)</code>로도 쓸 수 있습니다. 문자 하나만 그대로 쓰려면 앞에 역슬래시(<code>&#92;</code>)를 붙입니다.</p>` },

    { title: "히스토리: 이전 명령 다시 쓰기", html: `
<table>
<tr><th>입력</th><th>하는 일</th></tr>
<tr><td><code>history</code></td><td>명령 목록 보기. <code>history 5</code>는 최근 5개</td></tr>
<tr><td><code>!!</code></td><td>바로 앞 명령 다시 실행</td></tr>
<tr><td><code>!10</code></td><td>10번 명령 실행</td></tr>
<tr><td><code>!-3</code></td><td>뒤에서 세 번째 명령 실행</td></tr>
<tr><td><code>!ls</code></td><td><code>ls</code>로 <b>시작하는</b> 가장 최근 명령 실행</td></tr>
<tr><td><code>!?conf?</code></td><td><code>conf</code>를 <b>포함하는</b> 가장 최근 명령 실행</td></tr>
<tr><td><code>^old^new</code></td><td>바로 앞 명령의 old를 new로 바꿔 실행</td></tr>
</table>
<p>bash의 기록은 로그아웃할 때 <code>~/.bash_history</code>에 저장됩니다. <kbd>Ctrl</kbd>+<kbd>R</kbd>로 검색하고, <kbd>Tab</kbd>으로 명령어와 파일 이름을 자동 완성합니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "빌 조이가 만들었고 C 언어와 비슷한 문법을 쓰는 셸은?",
      options: ["ksh", "csh", "bash", "zsh"], answer: 1,
      why: "csh(C 셸)입니다. ksh는 데이비드 콘, bash는 브라이언 폭스가 만들었습니다." },
    { q: "사용자의 로그인 셸 정보가 저장된 파일은?",
      options: ["/etc/shells", "/etc/profile", "/etc/passwd", "/etc/bashrc"], answer: 2,
      why: "/etc/passwd의 마지막 필드에 있습니다. /etc/shells는 쓸 수 있는 셸의 목록입니다." },
    { q: "date의 결과를 log.txt의 기존 내용을 지우지 않고 끝에 덧붙이는 명령은?",
      options: ["date >> log.txt", "date > log.txt", "date < log.txt", "date | log.txt"], answer: 0,
      why: ">>는 덧붙이기, >는 덮어쓰기입니다." },
    { q: "앞 명령이 실패했을 때만 뒤 명령을 실행하는 기호는?",
      options: [";", "&&", "|", "||"], answer: 3,
      why: "||는 실패했을 때, &&는 성공했을 때 뒤 명령을 실행합니다." },
    { q: "conf라는 글자를 포함하는 가장 최근 명령을 다시 실행하는 것은?",
      options: ["!conf", "!!conf", "!?conf?", "^conf^"], answer: 2,
      why: "!?문자열?은 포함하는 명령, !문자열은 그 문자열로 시작하는 명령을 찾습니다." },
    { q: "echo '$HOME' 을 실행했을 때 출력되는 것은?",
      options: ["$HOME", "홈 디렉터리 경로", "빈 줄", "에러 메시지"], answer: 0,
      why: "작은따옴표 안의 변수는 값으로 바뀌지 않고 글자 그대로 출력됩니다." },
  ],
};
