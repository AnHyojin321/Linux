LESSONS["file"] = {
  summary: "디렉터리를 오가며 파일을 만들고, 찾고, 내용을 다루는 명령입니다. 링크의 차이와 find 조건, 텍스트 처리 명령을 확실히 익혀 두세요.",

  sections: [
    { title: "경로와 디렉터리", html: String.raw`
<table>
<tr><th>표기</th><th>뜻</th></tr>
<tr><td><code>/home/yuni</code></td><td><b>절대 경로</b>. <code>/</code>부터 시작</td></tr>
<tr><td><code>../docs</code></td><td><b>상대 경로</b>. 현재 위치가 기준</td></tr>
<tr><td><code>.</code> / <code>..</code></td><td>현재 디렉터리 / 상위 디렉터리</td></tr>
<tr><td><code>~</code> / <code>-</code></td><td>홈 디렉터리 / 직전에 있던 디렉터리(<code>cd -</code>)</td></tr>
</table>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>pwd</code></td><td>현재 위치 보기</td></tr>
<tr><td><code>cd</code></td><td>이동. 인자가 없으면 홈으로</td></tr>
<tr><td><code>mkdir -p a/b/c</code></td><td>상위 디렉터리까지 한 번에 만들기</td></tr>
<tr><td><code>mkdir -m 700 secret</code></td><td>권한을 정해 만들기</td></tr>
<tr><td><code>rmdir dir</code></td><td><b>비어 있는</b> 디렉터리 삭제</td></tr>
</table>` },

    { title: "ls: 목록 보기", html: String.raw`
<table>
<tr><th>옵션</th><th>뜻</th></tr>
<tr><td><code>-a</code></td><td><code>.</code>으로 시작하는 숨김 파일까지</td></tr>
<tr><td><code>-l</code></td><td>자세히</td></tr>
<tr><td><code>-h</code></td><td><code>-l</code>과 함께 써서 크기를 읽기 쉽게</td></tr>
<tr><td><code>-i</code></td><td>아이노드 번호</td></tr>
<tr><td><code>-t</code> / <code>-S</code></td><td>수정 시각 순 / 크기 순</td></tr>
<tr><td><code>-r</code></td><td>순서 뒤집기</td></tr>
<tr><td><code>-R</code></td><td>하위 디렉터리까지</td></tr>
<tr><td><code>-d</code></td><td>디렉터리 안이 아니라 디렉터리 자체의 정보</td></tr>
<tr><td><code>-F</code></td><td>종류를 기호로 표시. <code>/</code> 디렉터리, <code>*</code> 실행 파일, <code>@</code> 링크</td></tr>
</table>` },

    { title: "복사, 이동, 삭제", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>cp a b</code></td><td>파일 복사</td></tr>
<tr><td><code>cp -r dir1 dir2</code></td><td>디렉터리 복사</td></tr>
<tr><td><code>cp -p a b</code></td><td>권한, 소유자, 시각을 유지하며 복사</td></tr>
<tr><td><code>cp -a dir1 dir2</code></td><td>링크와 속성까지 그대로 복사</td></tr>
<tr><td><code>mv a b</code></td><td>이동하거나 이름 바꾸기</td></tr>
<tr><td><code>rm file</code></td><td>파일 삭제</td></tr>
<tr><td><code>rm -r dir</code></td><td>디렉터리와 안의 내용 삭제</td></tr>
<tr><td><code>touch file</code></td><td>빈 파일 만들기. 이미 있으면 <b>시각만 갱신</b></td></tr>
<tr><td><code>file name</code></td><td>파일의 종류 확인</td></tr>
</table>
<p>세 명령 모두 <code>-i</code>는 하나씩 확인, <code>-f</code>는 묻지 않고 처리합니다.</p>
<p class="point"><code>rm -rf</code>는 확인 없이 모두 지웁니다. 휴지통도 없으므로 경로를 꼭 확인하세요.</p>` },

    { title: "하드 링크와 심볼릭 링크", html: String.raw`
<table>
<tr><th>구분</th><th>하드 링크</th><th>심볼릭 링크</th></tr>
<tr><td>만들기</td><td><code>ln 원본 링크</code></td><td><code>ln -s 원본 링크</code></td></tr>
<tr><td>아이노드</td><td>원본과 <b>같음</b></td><td>원본과 <b>다름</b></td></tr>
<tr><td>원본을 지우면</td><td>내용이 남아 있음</td><td>연결이 끊김</td></tr>
<tr><td>다른 파일 시스템</td><td>불가능</td><td>가능</td></tr>
<tr><td>디렉터리</td><td>보통 불가능</td><td>가능</td></tr>
<tr><td>표시</td><td>링크 수가 늘어남</td><td>첫 글자가 <code>l</code>, 이름 뒤에 <code>-&gt;</code></td></tr>
</table>
<p class="point">심볼릭 링크는 윈도의 <b>바로 가기</b>와 비슷합니다. 원본의 경로만 가지고 있습니다.</p>` },

    { title: "파일 내용 보기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>cat file</code></td><td>전체 출력. <code>-n</code>은 줄 번호 표시</td></tr>
<tr><td><code>more file</code></td><td>한 화면씩. 주로 앞으로 이동</td></tr>
<tr><td><code>less file</code></td><td>한 화면씩. <b>앞뒤로</b> 자유롭게 이동하고 검색 가능</td></tr>
<tr><td><code>head -n 5 file</code></td><td>앞 5줄. 기본값은 10줄</td></tr>
<tr><td><code>tail -n 5 file</code></td><td>뒤 5줄. 기본값은 10줄</td></tr>
<tr><td><code>tail -f file</code></td><td>추가되는 내용을 <b>계속</b> 출력. 로그 확인에 사용</td></tr>
</table>` },

    { title: "find: 조건으로 파일 찾기", html: String.raw`
<pre>$ find 위치 조건 동작
$ find /etc -name "*.conf"</pre>
<table>
<tr><th>조건</th><th>뜻</th></tr>
<tr><td><code>-name "*.txt"</code></td><td>이름. <code>-iname</code>은 대소문자 구분 안 함</td></tr>
<tr><td><code>-type f</code> / <code>d</code> / <code>l</code></td><td>일반 파일 / 디렉터리 / 심볼릭 링크</td></tr>
<tr><td><code>-size +10M</code></td><td>10MB보다 큰 파일. <code>-10M</code>은 작은 파일</td></tr>
<tr><td><code>-user yuni</code></td><td>소유자</td></tr>
<tr><td><code>-perm 644</code></td><td>권한이 정확히 644</td></tr>
<tr><td><code>-perm -4000</code></td><td>SetUID가 설정된 파일</td></tr>
<tr><td><code>-mtime -7</code> / <code>+7</code></td><td>7일 안에 수정 / 7일보다 오래전에 수정</td></tr>
<tr><td><code>-empty</code></td><td>빈 파일이나 디렉터리</td></tr>
</table>
<pre>$ find . -name "*.log" -exec rm {} \;      # 찾은 파일마다 명령 실행
$ find . -name "*.log" -ok rm {} \;        # 실행 전에 하나씩 확인
# find / -perm -4000 -type f               # SetUID 파일 찾기</pre>
<p class="point"><code>{}</code>는 찾은 파일의 자리이고, 명령 끝에는 <code>\;</code>를 붙입니다.</p>` },

    { title: "텍스트 처리", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>grep word file</code></td><td>word가 있는 줄 출력</td></tr>
<tr><td><code>sort file</code></td><td>줄 정렬. <code>-r</code> 역순, <code>-n</code> 숫자 순, <code>-k 2</code> 두 번째 필드 기준</td></tr>
<tr><td><code>uniq file</code></td><td><b>연속으로</b> 중복된 줄 제거. <code>-c</code>는 횟수 표시</td></tr>
<tr><td><code>cut -d: -f1 /etc/passwd</code></td><td><code>:</code>로 나눠 첫 번째 필드만 출력</td></tr>
<tr><td><code>wc file</code></td><td>줄, 단어, 바이트 수. 각각 <code>-l</code>, <code>-w</code>, <code>-c</code></td></tr>
<tr><td><code>tr a-z A-Z</code></td><td>글자 바꾸기</td></tr>
<tr><td><code>diff a b</code></td><td>두 파일의 차이를 <b>줄 단위로</b> 비교</td></tr>
<tr><td><code>cmp a b</code></td><td>두 파일이 처음 달라지는 위치</td></tr>
<tr><td><code>split -l 100 file</code></td><td>100줄씩 나누기</td></tr>
</table>
<table>
<tr><th>grep 옵션</th><th>뜻</th></tr>
<tr><td><code>-i</code></td><td>대소문자 구분 안 함</td></tr>
<tr><td><code>-v</code></td><td>word가 <b>없는</b> 줄</td></tr>
<tr><td><code>-n</code></td><td>줄 번호 표시</td></tr>
<tr><td><code>-c</code></td><td>일치하는 줄 수</td></tr>
<tr><td><code>-r</code></td><td>하위 디렉터리까지 검색</td></tr>
<tr><td><code>-w</code></td><td>단어 전체가 일치할 때만</td></tr>
</table>
<p class="point"><code>uniq</code>는 떨어져 있는 중복은 지우지 못합니다. 그래서 보통 <code>sort file | uniq</code>처럼 <b>먼저 정렬</b>합니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "심볼릭 링크에 대한 설명으로 알맞은 것은?",
      options: ["원본과 아이노드 번호가 같다","원본을 지워도 내용을 볼 수 있다","다른 파일 시스템의 파일도 연결할 수 있다","ln 명령에 옵션 없이 만든다"], answer: 2,
      why: "심볼릭 링크는 경로만 가지고 있어 다른 파일 시스템도 연결할 수 있습니다. 나머지는 하드 링크의 특징입니다." },
    { q: "상위 디렉터리가 없어도 a/b/c를 한 번에 만드는 명령은?",
      options: ["mkdir -p a/b/c","mkdir -m a/b/c","mkdir -r a/b/c","rmdir -p a/b/c"], answer: 0,
      why: "-p(parents)가 필요한 상위 디렉터리까지 만듭니다." },
    { q: "로그 파일에 추가되는 내용을 실시간으로 보는 명령은?",
      options: ["head -f","cat -n","less -r","tail -f"], answer: 3,
      why: "tail -f는 파일 끝에 추가되는 내용을 계속 출력합니다." },
    { q: "/home에서 7일 안에 수정된 일반 파일을 찾는 명령은?",
      options: ["find /home -type d -mtime -7","find /home -type f -mtime -7","find /home -type f -mtime +7","find /home -size -7"], answer: 1,
      why: "-mtime -7은 7일 안, +7은 7일보다 오래전을 뜻합니다. 일반 파일은 -type f입니다." },
    { q: "/etc/passwd에서 사용자 이름만 출력하는 명령은?",
      options: ["cut -f1 /etc/passwd","sort -k 1 /etc/passwd","cut -d: -f1 /etc/passwd","grep -v : /etc/passwd"], answer: 2,
      why: "구분 문자를 -d로, 필드 번호를 -f로 지정합니다. cut의 기본 구분 문자는 탭입니다." },
    { q: "error가 들어 있지 않은 줄만 출력하는 명령은?",
      options: ["grep -i error log","grep -c error log","grep -n error log","grep -v error log"], answer: 3,
      why: "-v는 일치하지 않는 줄을 출력합니다." },
  ],
};
