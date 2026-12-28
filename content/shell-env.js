// 역슬래시(\u, \h 등)를 그대로 쓰기 위해 일부 본문은 String.raw 를 사용합니다.
LESSONS["shell-env"] = {
  summary: "변수, 별칭, 설정 파일로 셸의 동작을 내게 맞추는 방법입니다. 주요 환경 변수와 설정 파일의 적용 범위를 확실히 익혀 두세요.",

  sections: [
    { title: "셸 변수와 환경 변수", html: `
<table>
<tr><th>구분</th><th>쓸 수 있는 범위</th><th>목록 보기</th></tr>
<tr><td>셸 변수</td><td><b>현재 셸</b>에서만</td><td><code>set</code> (환경 변수도 함께 표시)</td></tr>
<tr><td>환경 변수</td><td>현재 셸과 거기서 실행한 <b>자식 프로세스</b>까지</td><td><code>env</code>, <code>printenv</code></td></tr>
</table>
<pre>$ CITY=seoul           # 셸 변수 만들기
$ echo $CITY           # 값 보기
$ export CITY          # 환경 변수로 바꾸기
$ export LANG=C        # 만들면서 바로 환경 변수로
$ unset CITY           # 변수 지우기</pre>
<p class="point"><code>=</code> 양쪽에 <b>공백이 없어야</b> 합니다. 값을 정할 때는 <code>$</code>를 붙이지 않고, 꺼내 쓸 때만 붙입니다.</p>` },

    { title: "주요 환경 변수", html: `
<table>
<tr><th>변수</th><th>뜻</th></tr>
<tr><td><code>PATH</code></td><td>명령어를 찾을 디렉터리 목록. <code>:</code>로 구분</td></tr>
<tr><td><code>HOME</code></td><td>홈 디렉터리</td></tr>
<tr><td><code>SHELL</code></td><td>로그인 셸</td></tr>
<tr><td><code>USER</code></td><td>사용자 이름</td></tr>
<tr><td><code>PWD</code></td><td>현재 디렉터리</td></tr>
<tr><td><code>LANG</code></td><td>언어와 문자 설정</td></tr>
<tr><td><code>TERM</code></td><td>터미널 종류</td></tr>
<tr><td><code>DISPLAY</code></td><td>X 윈도 프로그램을 표시할 위치</td></tr>
<tr><td><code>PS1</code></td><td>기본 프롬프트 모양</td></tr>
<tr><td><code>PS2</code></td><td>명령이 다음 줄로 이어질 때의 프롬프트. 기본값 <code>&gt;</code></td></tr>
<tr><td><code>HISTSIZE</code></td><td>현재 셸이 기억하는 명령 개수</td></tr>
<tr><td><code>HISTFILESIZE</code></td><td>히스토리 <b>파일</b>에 저장하는 최대 줄 수</td></tr>
<tr><td><code>HISTFILE</code></td><td>히스토리 파일의 위치</td></tr>
<tr><td><code>TMOUT</code></td><td>입력이 없을 때 자동으로 로그아웃할 시간(초)</td></tr>
</table>
<p>기존 <code>PATH</code>에 디렉터리를 더할 때는 원래 값을 꼭 함께 적습니다.</p>
<pre>$ export PATH=$PATH:/opt/tool/bin</pre>` },

    { title: "PS1: 프롬프트 바꾸기", html: String.raw`
<pre>$ PS1='[\u@\h \W]\$ '
[yuni@server work]$</pre>
<table>
<tr><th>기호</th><th>표시되는 것</th></tr>
<tr><td><code>\u</code></td><td>사용자 이름</td></tr>
<tr><td><code>\h</code></td><td>호스트 이름(첫 번째 점 앞까지)</td></tr>
<tr><td><code>\w</code></td><td>현재 디렉터리의 <b>전체 경로</b></td></tr>
<tr><td><code>\W</code></td><td>현재 디렉터리의 <b>마지막 이름만</b></td></tr>
<tr><td><code>\d</code></td><td>날짜</td></tr>
<tr><td><code>\t</code></td><td>24시간 형식의 시각</td></tr>
<tr><td><code>\!</code></td><td>히스토리 번호</td></tr>
<tr><td><code>\$</code></td><td>일반 사용자는 <code>$</code>, root는 <code>#</code></td></tr>
</table>` },

    { title: "alias: 명령에 별칭 붙이기", html: String.raw`
<pre>$ alias                    # 별칭 목록 보기
$ alias ll='ls -l'         # 별칭 만들기
$ unalias ll               # 별칭 지우기
$ unalias -a               # 모두 지우기
$ \rm memo.txt             # 별칭을 무시하고 원래 명령 실행</pre>
<p class="point">명령줄에서 만든 별칭과 변수는 <b>셸을 끝내면 사라집니다.</b> 계속 쓰려면 <code>~/.bashrc</code> 같은 설정 파일에 적어야 합니다.</p>` },

    { title: "bash 설정 파일", html: `
<table>
<tr><th>파일</th><th>적용 대상</th><th>언제</th></tr>
<tr><td><code>/etc/profile</code></td><td>모든 사용자</td><td>로그인할 때</td></tr>
<tr><td><code>/etc/bashrc</code></td><td>모든 사용자</td><td>셸을 새로 열 때(별칭, 함수)</td></tr>
<tr><td><code>~/.bash_profile</code></td><td>해당 사용자</td><td>로그인할 때</td></tr>
<tr><td><code>~/.bashrc</code></td><td>해당 사용자</td><td>셸을 새로 열 때(별칭, 함수)</td></tr>
<tr><td><code>~/.bash_logout</code></td><td>해당 사용자</td><td>로그아웃할 때</td></tr>
<tr><td><code>~/.bash_history</code></td><td>해당 사용자</td><td>명령 기록이 저장되는 파일</td></tr>
</table>
<p>레드햇 계열 기준입니다. 우분투는 <code>/etc/bashrc</code> 대신 <code>/etc/bash.bashrc</code>를, <code>~/.bash_profile</code> 대신 보통 <code>~/.profile</code>을 씁니다.</p>
<p>고친 내용을 다시 로그인하지 않고 바로 적용하는 방법입니다.</p>
<pre>$ source ~/.bashrc
$ . ~/.bashrc          # 위와 같은 뜻</pre>
<p class="point"><b>/etc</b>에 있으면 모든 사용자, <b>홈 디렉터리(~)</b>에 있으면 그 사용자에게만 적용됩니다.</p>` },

    { title: "특수 변수", html: `
<table>
<tr><th>변수</th><th>뜻</th></tr>
<tr><td><code>$?</code></td><td>바로 앞 명령의 종료 값. <b>0은 성공</b>, 그 외는 실패</td></tr>
<tr><td><code>$$</code></td><td>현재 셸의 프로세스 번호(PID)</td></tr>
<tr><td><code>$!</code></td><td>마지막으로 백그라운드에서 실행한 프로세스의 PID</td></tr>
<tr><td><code>$0</code></td><td>스크립트 이름</td></tr>
<tr><td><code>$1</code>, <code>$2</code></td><td>첫 번째, 두 번째 인자</td></tr>
<tr><td><code>$#</code></td><td>인자의 개수</td></tr>
<tr><td><code>$@</code>, <code>$*</code></td><td>인자 전체</td></tr>
</table>
<pre>$ ls /none
ls: cannot access '/none': No such file or directory
$ echo $?
2</pre>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "셸 변수를 자식 프로세스에서도 쓸 수 있는 환경 변수로 바꾸는 명령은?",
      options: ["set", "unset", "alias", "export"], answer: 3,
      why: "export입니다. set은 변수 목록 보기, unset은 변수 지우기에 씁니다." },
    { q: "명령어를 찾을 디렉터리 목록이 들어 있는 변수는?",
      options: ["PATH", "PWD", "HOME", "SHELL"], answer: 0,
      why: "PATH에 디렉터리가 콜론(:)으로 구분되어 들어 있습니다." },
    { q: "프롬프트에 현재 디렉터리의 전체 경로를 표시하는 PS1 기호는?",
      options: ["\\W", "\\u", "\\w", "\\h"], answer: 2,
      why: "소문자 \\w는 전체 경로, 대문자 \\W는 마지막 디렉터리 이름만 표시합니다." },
    { q: "한 사용자에게만 적용할 별칭을 계속 쓰려고 할 때 적기에 알맞은 파일은?",
      options: ["/etc/profile", "~/.bashrc", "/etc/bashrc", "~/.bash_history"], answer: 1,
      why: "홈 디렉터리의 ~/.bashrc입니다. /etc의 파일은 모든 사용자에게 적용됩니다." },
    { q: "일정 시간 입력이 없으면 자동으로 로그아웃되게 하는 변수는?",
      options: ["HISTSIZE", "PS2", "TERM", "TMOUT"], answer: 3,
      why: "TMOUT에 초 단위로 시간을 지정합니다. TMOUT=300이면 5분입니다." },
    { q: "바로 앞 명령이 성공했을 때 echo $? 의 출력은?",
      options: ["1", "0", "true", "프로세스 번호"], answer: 1,
      why: "종료 값 0이 성공입니다. 프로세스 번호는 $$로 확인합니다." },
  ],
};
