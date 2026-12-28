LESSONS["permission"] = {
  summary: "파일마다 누가 읽고, 쓰고, 실행할 수 있는지 정하는 방법입니다. 숫자 계산과 특수 권한을 확실히 익혀 두세요.",

  sections: [
    { title: "ls -l 결과 읽기", html: `
<pre>$ ls -l report.txt
-rw-r--r-- 1 yuni staff 120 Dec 28 10:00 report.txt</pre>
<p>맨 앞 10글자를 <b>1 + 3 + 3 + 3</b>으로 끊어 읽습니다.</p>
<table>
<tr><th>글자</th><th>뜻</th></tr>
<tr><td><code>-</code></td><td>파일 종류. <code>-</code> 일반 파일, <code>d</code> 디렉터리, <code>l</code> 심볼릭 링크, <code>b</code> 블록 장치, <code>c</code> 문자 장치</td></tr>
<tr><td><code>rw-</code></td><td>소유자(user): 읽기, 쓰기</td></tr>
<tr><td><code>r--</code></td><td>그룹(group): 읽기만</td></tr>
<tr><td><code>r--</code></td><td>그 외 사용자(other): 읽기만</td></tr>
</table>
<p>그 뒤로 링크 수, 소유자(<code>yuni</code>), 그룹(<code>staff</code>), 크기, 수정 시각, 이름이 이어집니다.</p>` },

    { title: "r, w, x의 뜻", html: `
<table>
<tr><th>권한</th><th>숫자</th><th>파일</th><th>디렉터리</th></tr>
<tr><td><code>r</code></td><td>4</td><td>내용 읽기</td><td>안의 목록 보기</td></tr>
<tr><td><code>w</code></td><td>2</td><td>내용 수정</td><td>안에 파일 만들기, 지우기</td></tr>
<tr><td><code>x</code></td><td>1</td><td>실행</td><td>안으로 들어가기(<code>cd</code>)</td></tr>
</table>
<p class="point">파일을 <b>지울 수 있는지</b>는 파일이 아니라 그 파일이 든 <b>디렉터리</b>의 <code>w</code>와 <code>x</code> 권한으로 정해집니다.</p>` },

    { title: "권한 계산기", html: `
<p>체크해 보면서 숫자와 기호가 어떻게 바뀌는지 확인하세요.</p>
<div id="calc"></div>` },

    { title: "chmod: 권한 바꾸기", html: `
<p><b>숫자 방식</b>은 권한 전체를 새로 정합니다. r=4, w=2, x=1을 더합니다.</p>
<pre>$ chmod 755 run.sh     # rwxr-xr-x
$ chmod 640 memo.txt   # rw-r-----</pre>
<p><b>기호 방식</b>은 대상, 연산자, 권한 순으로 씁니다.</p>
<table>
<tr><th>구분</th><th>기호</th></tr>
<tr><td>대상</td><td><code>u</code> 소유자, <code>g</code> 그룹, <code>o</code> 그 외, <code>a</code> 전체</td></tr>
<tr><td>연산자</td><td><code>+</code> 추가, <code>-</code> 제거, <code>=</code> 지정한 것만 남김</td></tr>
</table>
<pre>$ chmod u+x run.sh       # 소유자에게 실행 추가
$ chmod go-w memo.txt    # 그룹과 그 외에서 쓰기 제거
$ chmod -R 755 mydir     # 하위까지 모두 적용</pre>` },

    { title: "chown, chgrp: 소유자와 그룹 바꾸기", html: `
<pre># chown yuni memo.txt          # 소유자만
# chown yuni:staff memo.txt    # 소유자와 그룹
# chown :staff memo.txt        # 그룹만
# chgrp staff memo.txt         # 그룹만
# chown -R yuni:staff mydir    # 하위까지 모두</pre>
<p class="point">소유자를 바꾸는 일은 보통 <b>root</b>만 할 수 있습니다. 일반 사용자는 자기 파일의 그룹을 자신이 속한 그룹으로만 바꿀 수 있습니다.</p>` },

    { title: "umask: 기본 권한 정하기", html: `
<p>새로 만드는 파일과 디렉터리에서 <b>빼 둘 권한</b>입니다. 시작값은 파일 <code>666</code>, 디렉터리 <code>777</code>입니다.</p>
<table>
<tr><th>umask</th><th>새 파일</th><th>새 디렉터리</th></tr>
<tr><td><code>022</code></td><td><code>644</code></td><td><code>755</code></td></tr>
<tr><td><code>002</code></td><td><code>664</code></td><td><code>775</code></td></tr>
<tr><td><code>027</code></td><td><code>640</code></td><td><code>750</code></td></tr>
<tr><td><code>077</code></td><td><code>600</code></td><td><code>700</code></td></tr>
</table>
<pre>$ umask        # 현재 값 보기
$ umask -S     # 기호로 보기
$ umask 027    # 현재 셸에서 바꾸기</pre>
<p class="point">단순 뺄셈이 아니라 <b>해당 권한을 끄는 것</b>입니다. 파일에 <code>027</code>을 적용하면 그 외 사용자는 6에서 7을 빼는 것이 아니라 0이 됩니다.</p>` },

    { title: "특수 권한: SetUID, SetGID, Sticky bit", html: `
<table>
<tr><th>이름</th><th>숫자</th><th>표시</th><th>하는 일</th><th>예</th></tr>
<tr><td>SetUID</td><td>4000</td><td><code>rwsr-xr-x</code></td><td>실행하는 동안 파일 <b>소유자</b>의 권한을 가짐</td><td><code>/usr/bin/passwd</code></td></tr>
<tr><td>SetGID</td><td>2000</td><td><code>rwxr-sr-x</code></td><td>실행하는 동안 파일 <b>그룹</b>의 권한을 가짐. 디렉터리에서는 새 파일이 그 디렉터리의 그룹을 물려받음</td><td>공유 디렉터리</td></tr>
<tr><td>Sticky bit</td><td>1000</td><td><code>rwxrwxrwt</code></td><td>누구나 파일을 만들 수 있지만, 삭제는 파일 소유자, 디렉터리 소유자, root만 가능</td><td><code>/tmp</code></td></tr>
</table>
<pre># chmod 4755 prog     또는  chmod u+s prog
# chmod 2775 share    또는  chmod g+s share
# chmod 1777 public   또는  chmod o+t public</pre>
<p class="point">대문자 <code>S</code>나 <code>T</code>로 보이면 그 자리에 <b>실행 권한(x)이 없다</b>는 뜻입니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "권한이 rwxr-x--- 인 파일을 숫자로 나타내면?",
      options: ["755", "740", "750", "640"], answer: 2,
      why: "rwx=7, r-x=5, ---=0 이므로 750입니다." },
    { q: "umask가 027일 때 새로 만든 일반 파일의 권한은?",
      options: ["640", "750", "650", "644"], answer: 0,
      why: "파일의 시작값 666에서 그룹의 w와 그 외의 rwx를 끄면 640입니다. 750은 디렉터리일 때입니다." },
    { q: "/tmp처럼 모두가 쓸 수 있지만 남의 파일은 지우지 못하게 하는 권한은?",
      options: ["SetUID", "SetGID", "umask", "Sticky bit"], answer: 3,
      why: "Sticky bit(1000)입니다. 그 외 사용자의 실행 자리에 t로 표시됩니다." },
    { q: "memo.txt의 소유자를 yuni, 그룹을 staff로 한 번에 바꾸는 명령은?",
      options: ["chgrp yuni:staff memo.txt", "chown yuni:staff memo.txt", "chmod yuni:staff memo.txt", "chown staff:yuni memo.txt"], answer: 1,
      why: "chown 소유자:그룹 파일 순서로 씁니다." },
    { q: "ls -l 결과가 -rwSr--r-- 일 때 알맞은 설명은?",
      options: ["SetGID가 설정되었고 실행 권한이 있다", "Sticky bit가 설정되었다", "SetUID가 설정되었지만 소유자의 실행 권한이 없다", "SetUID가 설정되었고 소유자의 실행 권한이 있다"], answer: 2,
      why: "소유자 자리의 S는 SetUID이고, 대문자는 그 자리에 x가 없다는 뜻입니다." },
    { q: "그룹과 그 외 사용자에게서 쓰기 권한만 제거하는 명령은?",
      options: ["chmod go-w file", "chmod go=w file", "chmod u-w file", "chmod a-w file"], answer: 0,
      why: "g와 o가 대상이고 -w가 쓰기 제거입니다. a-w는 소유자의 쓰기까지 제거합니다." },
  ],
};
