LESSONS["user"] = {
  summary: "사용자와 그룹을 만들고 관리하는 명령과 파일입니다. /etc/passwd와 /etc/shadow의 필드 순서, usermod 옵션을 확실히 익혀 두세요.",

  sections: [
    { title: "사용자의 종류", html: String.raw`
<table>
<tr><th>종류</th><th>UID</th><th>설명</th></tr>
<tr><td>root</td><td>0</td><td>모든 권한을 가진 관리자</td></tr>
<tr><td>시스템 계정</td><td>1~999</td><td>서비스 실행용. 보통 로그인하지 않음</td></tr>
<tr><td>일반 사용자</td><td>1000부터</td><td>사람이 쓰는 계정</td></tr>
</table>
<p class="point">이름이 root가 아니어도 <b>UID가 0이면</b> 관리자 권한을 가집니다. 보안 점검에서 확인하는 항목입니다.</p>` },

    { title: "/etc/passwd: 사용자 정보", html: String.raw`
<pre>yuni:x:1000:1000:Yuni:/home/yuni:/bin/bash</pre>
<table>
<tr><th>필드</th><th>예</th><th>뜻</th></tr>
<tr><td>1</td><td><code>yuni</code></td><td>사용자 이름</td></tr>
<tr><td>2</td><td><code>x</code></td><td>암호. <code>x</code>는 <code>/etc/shadow</code>에 있다는 뜻</td></tr>
<tr><td>3</td><td><code>1000</code></td><td>UID</td></tr>
<tr><td>4</td><td><code>1000</code></td><td>기본 그룹의 GID</td></tr>
<tr><td>5</td><td><code>Yuni</code></td><td>설명(이름 등)</td></tr>
<tr><td>6</td><td><code>/home/yuni</code></td><td>홈 디렉터리</td></tr>
<tr><td>7</td><td><code>/bin/bash</code></td><td>로그인 셸</td></tr>
</table>
<p>로그인을 막으려면 셸을 <code>/sbin/nologin</code>이나 <code>/bin/false</code>로 지정합니다.</p>` },

    { title: "/etc/shadow: 암호 정보", html: String.raw`
<pre>yuni:$6$...:20450:0:99999:7:::</pre>
<table>
<tr><th>필드</th><th>뜻</th></tr>
<tr><td>1</td><td>사용자 이름</td></tr>
<tr><td>2</td><td>암호화된 암호. <code>$6$</code>은 SHA-512 방식</td></tr>
<tr><td>3</td><td>마지막으로 암호를 바꾼 날. <b>1970년 1월 1일부터 센 날수</b></td></tr>
<tr><td>4</td><td>암호를 다시 바꿀 수 있을 때까지의 최소 날수</td></tr>
<tr><td>5</td><td>암호를 쓸 수 있는 최대 날수</td></tr>
<tr><td>6</td><td>만료 며칠 전부터 경고할지</td></tr>
<tr><td>7</td><td>만료 뒤 계정을 잠그기까지의 날수</td></tr>
<tr><td>8</td><td>계정이 만료되는 날</td></tr>
<tr><td>9</td><td>예약</td></tr>
</table>
<p class="point"><code>/etc/passwd</code>는 누구나 읽을 수 있지만 <code>/etc/shadow</code>는 <b>root만</b> 읽을 수 있습니다.</p>` },

    { title: "사용자 만들기, 바꾸기, 지우기", html: String.raw`
<pre># useradd -m -s /bin/bash -G wheel yuni
# passwd yuni</pre>
<table>
<tr><th>useradd, usermod 옵션</th><th>뜻</th></tr>
<tr><td><code>-u</code></td><td>UID 지정</td></tr>
<tr><td><code>-g</code></td><td><b>기본</b> 그룹 지정</td></tr>
<tr><td><code>-G</code></td><td><b>추가</b> 그룹 지정</td></tr>
<tr><td><code>-d</code></td><td>홈 디렉터리 지정</td></tr>
<tr><td><code>-m</code></td><td>useradd는 홈 디렉터리 생성, usermod는 <code>-d</code>와 함께 써서 내용 이동</td></tr>
<tr><td><code>-s</code></td><td>로그인 셸 지정</td></tr>
<tr><td><code>-c</code></td><td>설명</td></tr>
<tr><td><code>-e</code></td><td>계정 만료일</td></tr>
</table>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>usermod -aG docker yuni</code></td><td>기존 추가 그룹을 유지하며 docker 그룹에 추가</td></tr>
<tr><td><code>usermod -l new old</code></td><td>사용자 이름을 old에서 new로 변경</td></tr>
<tr><td><code>usermod -L yuni</code> / <code>-U</code></td><td>계정 잠금 / 잠금 해제</td></tr>
<tr><td><code>userdel yuni</code></td><td>계정만 삭제</td></tr>
<tr><td><code>userdel -r yuni</code></td><td><b>홈 디렉터리와 메일까지</b> 삭제</td></tr>
</table>
<p class="point"><code>usermod -G</code>를 <code>-a</code> 없이 쓰면 기존 추가 그룹에서 <b>모두 빠집니다.</b> 추가할 때는 <code>-aG</code>를 씁니다.</p>` },

    { title: "계정 생성의 기본값", html: String.raw`
<table>
<tr><th>파일</th><th>역할</th></tr>
<tr><td><code>/etc/default/useradd</code></td><td>useradd의 기본값. <code>useradd -D</code>로 확인</td></tr>
<tr><td><code>/etc/login.defs</code></td><td>UID 범위, 암호 사용 기간 등</td></tr>
<tr><td><code>/etc/skel/</code></td><td>새 사용자의 홈 디렉터리에 <b>복사될</b> 파일 모음</td></tr>
</table>` },

    { title: "암호 관리", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>passwd</code></td><td>내 암호 바꾸기</td></tr>
<tr><td><code>passwd -l yuni</code> / <code>-u</code></td><td>암호 잠금 / 잠금 해제</td></tr>
<tr><td><code>passwd -d yuni</code></td><td>암호 삭제</td></tr>
<tr><td><code>passwd -e yuni</code></td><td>다음 로그인 때 암호를 바꾸게 함</td></tr>
<tr><td><code>passwd -S yuni</code></td><td>암호 상태 보기</td></tr>
<tr><td><code>chage -l yuni</code></td><td>암호 사용 기간 보기</td></tr>
<tr><td><code>chage -M 90 yuni</code></td><td>최대 사용 기간을 90일로</td></tr>
<tr><td><code>chage -m 1 yuni</code></td><td>최소 사용 기간을 1일로</td></tr>
<tr><td><code>chage -W 7 yuni</code></td><td>만료 7일 전부터 경고</td></tr>
<tr><td><code>chage -E 2027-12-31 yuni</code></td><td>계정 만료일 지정</td></tr>
</table>` },

    { title: "그룹 관리", html: String.raw`
<p><code>/etc/group</code>의 필드는 <b>그룹 이름, 암호, GID, 구성원</b> 순서입니다.</p>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>groupadd -g 2000 dev</code></td><td>GID 2000으로 dev 그룹 만들기</td></tr>
<tr><td><code>groupmod -n team dev</code></td><td>그룹 이름을 dev에서 team으로 변경</td></tr>
<tr><td><code>groupdel team</code></td><td>그룹 삭제</td></tr>
<tr><td><code>gpasswd -a yuni dev</code></td><td>그룹에 사용자 추가</td></tr>
<tr><td><code>gpasswd -d yuni dev</code></td><td>그룹에서 사용자 제외</td></tr>
<tr><td><code>groups</code>, <code>id</code></td><td>내가 속한 그룹 보기</td></tr>
</table>
<p class="point">어떤 사용자의 <b>기본 그룹</b>으로 쓰이는 그룹은 삭제할 수 없습니다.</p>` },

    { title: "사용자 전환과 접속 확인", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>su yuni</code></td><td>사용자 전환. 이전 환경을 대체로 유지</td></tr>
<tr><td><code>su - yuni</code></td><td>새로 로그인한 것처럼 전환(환경 변수까지)</td></tr>
<tr><td><code>sudo 명령</code></td><td>허용된 사용자가 관리자 권한으로 한 명령만 실행</td></tr>
<tr><td><code>visudo</code></td><td><code>/etc/sudoers</code>를 문법 검사와 함께 편집</td></tr>
<tr><td><code>whoami</code></td><td>현재 사용자 이름</td></tr>
<tr><td><code>who</code></td><td>접속 중인 사용자</td></tr>
<tr><td><code>w</code></td><td>접속 중인 사용자와 <b>실행 중인 작업</b></td></tr>
<tr><td><code>last</code></td><td>로그인 기록</td></tr>
<tr><td><code>lastb</code></td><td>로그인 <b>실패</b> 기록</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "/etc/passwd의 네 번째 필드에 들어 있는 정보는?",
      options: ["UID","기본 그룹의 GID","홈 디렉터리","로그인 셸"], answer: 1,
      why: "이름, 암호, UID, GID, 설명, 홈 디렉터리, 셸 순서입니다." },
    { q: "사용자 yuni를 홈 디렉터리까지 함께 삭제하는 명령은?",
      options: ["userdel yuni","userdel -d yuni","usermod -r yuni","userdel -r yuni"], answer: 3,
      why: "-r을 붙여야 홈 디렉터리와 메일함도 삭제됩니다." },
    { q: "새 사용자를 만들 때 홈 디렉터리에 복사될 파일을 두는 곳은?",
      options: ["/etc/skel","/etc/default","/etc/login.defs","/home"], answer: 0,
      why: "/etc/skel에 파일을 넣어 두면 이후에 만드는 사용자에게 복사됩니다." },
    { q: "yuni의 기존 추가 그룹을 유지하면서 docker 그룹에 추가하는 명령은?",
      options: ["usermod -g docker yuni","usermod -G docker yuni","usermod -aG docker yuni","groupadd docker yuni"], answer: 2,
      why: "-a(append) 없이 -G만 쓰면 기존 추가 그룹에서 빠집니다." },
    { q: "로그인에 실패한 기록을 보는 명령은?",
      options: ["last","lastb","who","w"], answer: 1,
      why: "last는 성공한 로그인 기록, lastb는 실패한 기록입니다." },
    { q: "암호 최대 사용 기간을 90일로 정하는 명령은?",
      options: ["chage -m 90 yuni","chage -W 90 yuni","chage -E 90 yuni","chage -M 90 yuni"], answer: 3,
      why: "대문자 -M이 최대, 소문자 -m이 최소 사용 기간입니다." },
  ],
};
