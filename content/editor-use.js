LESSONS["editor-use"] = {
  summary: "vi에서 이동하고, 고치고, 저장하는 키를 모았습니다. 대문자와 소문자의 차이, 치환 명령의 형식을 확실히 익혀 두세요.",

  sections: [
    { title: "vi 시작하기", html: `
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>vi memo.txt</code></td><td>파일 열기. 없으면 저장할 때 새로 만듦</td></tr>
<tr><td><code>vi +10 memo.txt</code></td><td>10번째 줄에 커서를 두고 열기</td></tr>
<tr><td><code>vi + memo.txt</code></td><td>마지막 줄에 커서를 두고 열기</td></tr>
<tr><td><code>vi +/word memo.txt</code></td><td>word가 처음 나오는 줄에서 열기</td></tr>
<tr><td><code>vi -R memo.txt</code></td><td>읽기 전용으로 열기. <code>view</code>와 같음</td></tr>
<tr><td><code>vi -r memo.txt</code></td><td>비정상 종료된 파일을 스왑 파일로 복구</td></tr>
</table>` },

    { title: "입력 모드로 들어가기", html: `
<table>
<tr><th>소문자</th><th>입력 위치</th><th>대문자</th><th>입력 위치</th></tr>
<tr><td><code>i</code></td><td>커서 앞</td><td><code>I</code></td><td>줄의 맨 앞</td></tr>
<tr><td><code>a</code></td><td>커서 뒤</td><td><code>A</code></td><td>줄의 맨 끝</td></tr>
<tr><td><code>o</code></td><td>아래에 새 줄</td><td><code>O</code></td><td>위에 새 줄</td></tr>
</table>
<p class="point">i는 insert, a는 append, o는 open line으로 외우세요. <code>I</code>는 줄 앞의 공백을 건너뛴 첫 글자 앞에서 시작합니다.</p>` },

    { title: "커서 이동", html: `
<table>
<tr><th>키</th><th>이동</th></tr>
<tr><td><code>h</code> <code>j</code> <code>k</code> <code>l</code></td><td>왼쪽, 아래, 위, 오른쪽</td></tr>
<tr><td><code>0</code> / <code>$</code></td><td>줄의 맨 앞 / 맨 끝</td></tr>
<tr><td><code>^</code></td><td>줄에서 공백이 아닌 첫 글자</td></tr>
<tr><td><code>w</code> / <code>b</code></td><td>다음 단어 / 이전 단어의 앞</td></tr>
<tr><td><code>e</code></td><td>단어의 끝</td></tr>
<tr><td><code>gg</code> / <code>G</code></td><td>파일의 첫 줄 / 마지막 줄</td></tr>
<tr><td><code>10G</code> 또는 <code>:10</code></td><td>10번째 줄</td></tr>
<tr><td><code>H</code> / <code>M</code> / <code>L</code></td><td>화면의 맨 위 / 가운데 / 맨 아래</td></tr>
<tr><td><code>Ctrl+F</code> / <code>Ctrl+B</code></td><td>한 화면 아래 / 위</td></tr>
<tr><td><code>Ctrl+D</code> / <code>Ctrl+U</code></td><td>반 화면 아래 / 위</td></tr>
</table>` },

    { title: "삭제, 복사, 붙여넣기", html: `
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><code>x</code> / <code>X</code></td><td>커서 위치의 글자 / 커서 앞의 글자 삭제</td></tr>
<tr><td><code>dd</code></td><td>한 줄 삭제(잘라내기)</td></tr>
<tr><td><code>3dd</code></td><td>현재 줄부터 3줄 삭제</td></tr>
<tr><td><code>dw</code></td><td>커서부터 다음 단어 앞까지 삭제</td></tr>
<tr><td><code>D</code></td><td>커서부터 줄 끝까지 삭제</td></tr>
<tr><td><code>yy</code></td><td>한 줄 복사. <code>3yy</code>는 3줄</td></tr>
<tr><td><code>yw</code></td><td>커서부터 다음 단어 앞까지 복사</td></tr>
<tr><td><code>p</code> / <code>P</code></td><td>커서 뒤(아랫줄) / 커서 앞(윗줄)에 붙여넣기</td></tr>
</table>
<p class="point"><b>숫자 + 명령</b>은 그만큼 반복한다는 뜻입니다. <code>dd</code>로 지운 줄은 보관되므로 <code>p</code>로 붙여넣을 수 있습니다.</p>` },

    { title: "고치기와 되돌리기", html: `
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><code>r</code></td><td>글자 하나만 바꾸기</td></tr>
<tr><td><code>R</code></td><td><code>Esc</code>를 누를 때까지 덮어쓰기</td></tr>
<tr><td><code>cw</code></td><td>커서부터 단어 끝까지 지우고 입력</td></tr>
<tr><td><code>cc</code></td><td>한 줄을 지우고 입력</td></tr>
<tr><td><code>J</code></td><td>아랫줄을 현재 줄 끝에 이어 붙이기</td></tr>
<tr><td><code>u</code></td><td>되돌리기(undo)</td></tr>
<tr><td><code>Ctrl+R</code></td><td>되돌린 것을 다시 실행(vim)</td></tr>
<tr><td><code>.</code></td><td>마지막 편집 반복</td></tr>
</table>` },

    { title: "저장과 종료", html: `
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>:w</code></td><td>저장</td></tr>
<tr><td><code>:w new.txt</code></td><td>다른 이름으로 저장</td></tr>
<tr><td><code>:q</code></td><td>종료. 고친 내용이 있으면 종료되지 않음</td></tr>
<tr><td><code>:q!</code></td><td>저장하지 않고 <b>강제 종료</b></td></tr>
<tr><td><code>:wq</code></td><td>저장하고 종료</td></tr>
<tr><td><code>:x</code> 또는 <code>ZZ</code></td><td>고친 내용이 있으면 저장하고 종료</td></tr>
<tr><td><code>:e other.txt</code></td><td>다른 파일 열기</td></tr>
<tr><td><code>:r other.txt</code></td><td>다른 파일의 내용을 커서 아래에 넣기</td></tr>
<tr><td><code>:!ls</code></td><td>vi를 끝내지 않고 셸 명령 실행</td></tr>
</table>
<p><code>ZZ</code>는 콜론 없이 명령 모드에서 바로 누릅니다.</p>` },

    { title: "찾기와 바꾸기", html: `
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><code>/word</code></td><td>아래 방향으로 찾기</td></tr>
<tr><td><code>?word</code></td><td>위 방향으로 찾기</td></tr>
<tr><td><code>n</code> / <code>N</code></td><td>같은 방향 / 반대 방향으로 계속 찾기</td></tr>
</table>
<p>바꾸기는 <b>:범위s/찾을 말/바꿀 말/옵션</b> 형식입니다.</p>
<table>
<tr><th>명령</th><th>바꾸는 범위</th></tr>
<tr><td><code>:s/old/new/</code></td><td>현재 줄의 첫 번째만</td></tr>
<tr><td><code>:s/old/new/g</code></td><td>현재 줄 전체</td></tr>
<tr><td><code>:1,10s/old/new/g</code></td><td>1~10번째 줄</td></tr>
<tr><td><code>:%s/old/new/g</code></td><td><b>파일 전체</b></td></tr>
<tr><td><code>:%s/old/new/gc</code></td><td>파일 전체를 하나씩 확인하며</td></tr>
<tr><td><code>:%s/^old/new/</code></td><td>old로 <b>시작하는</b> 줄</td></tr>
<tr><td><code>:%s/old$/new/</code></td><td>old로 <b>끝나는</b> 줄</td></tr>
</table>
<p class="point"><code>%</code>는 파일 전체이고 <code>1,$</code>와 같습니다. 끝의 <code>g</code>가 없으면 <b>줄마다 첫 번째만</b> 바뀝니다.</p>` },

    { title: "환경 설정", html: `
<table>
<tr><th>명령</th><th>하는 일</th><th>끄기</th></tr>
<tr><td><code>:set nu</code></td><td>줄 번호 표시(number)</td><td><code>:set nonu</code></td></tr>
<tr><td><code>:set ic</code></td><td>찾을 때 대소문자 구분 안 함(ignorecase)</td><td><code>:set noic</code></td></tr>
<tr><td><code>:set ai</code></td><td>자동 들여쓰기(autoindent)</td><td><code>:set noai</code></td></tr>
<tr><td><code>:set list</code></td><td>탭, 줄 끝 같은 보이지 않는 문자 표시</td><td><code>:set nolist</code></td></tr>
<tr><td><code>:set ts=4</code></td><td>탭 너비를 4칸으로(tabstop)</td><td></td></tr>
<tr><td><code>:set sw=4</code></td><td>자동 들여쓰기 너비를 4칸으로(shiftwidth)</td><td></td></tr>
</table>
<p class="point"><code>:set</code>은 지금 연 vi에만 적용됩니다. 계속 쓰려면 홈 디렉터리의 <code>~/.vimrc</code>(vi는 <code>~/.exrc</code>)에 적습니다.</p>
<pre>set nu
set ai
set ts=4</pre>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "현재 줄의 아래에 새 줄을 만들고 입력 모드로 들어가는 키는?",
      options: ["O", "a", "I", "o"], answer: 3,
      why: "소문자 o는 아래, 대문자 O는 위에 새 줄을 만듭니다." },
    { q: "고친 내용을 저장하지 않고 강제로 종료하는 명령은?",
      options: [":wq", ":q!", ":x", "ZZ"], answer: 1,
      why: ":q!입니다. 나머지는 모두 고친 내용을 저장하고 종료합니다." },
    { q: "파일 전체에서 old를 모두 new로 바꾸는 명령은?",
      options: [":%s/old/new/g", ":s/old/new/g", ":%s/old/new/", ":1s/old/new/g"], answer: 0,
      why: "%는 파일 전체, g는 한 줄 안의 모든 곳을 뜻합니다. g가 없으면 줄마다 첫 번째만 바뀝니다." },
    { q: "현재 줄부터 3줄을 복사하는 키는?",
      options: ["3dd", "3p", "3yy", "y3p"], answer: 2,
      why: "yy가 한 줄 복사이고 앞의 숫자는 줄 수입니다. 3dd는 3줄 삭제입니다." },
    { q: "파일의 마지막 줄로 이동하는 키는?",
      options: ["gg", "L", "$", "G"], answer: 3,
      why: "G는 파일의 마지막 줄입니다. L은 화면의 맨 아래 줄, $는 현재 줄의 끝입니다." },
    { q: "vi에서 줄 번호를 표시하는 명령은?",
      options: [":set nu", ":set ic", ":set ai", ":set list"], answer: 0,
      why: "nu는 number의 줄임입니다. 끌 때는 :set nonu를 입력합니다." },
    { q: "비정상 종료된 memo.txt를 스왑 파일로 복구하는 명령은?",
      options: ["vi -R memo.txt", "vi + memo.txt", "vi -r memo.txt", "view memo.txt"], answer: 2,
      why: "소문자 -r은 복구(recover), 대문자 -R은 읽기 전용입니다." },
  ],
};
