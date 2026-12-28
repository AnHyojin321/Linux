LESSONS["editor"] = {
  summary: "리눅스에서 쓰는 텍스트 편집기입니다. 편집기마다 만든 사람과 특징, 저장하고 끝내는 키를 확실히 익혀 두세요.",

  sections: [
    { title: "에디터의 종류", html: `
<table>
<tr><th>에디터</th><th>만든 곳</th><th>특징</th></tr>
<tr><td><code>vi</code></td><td>빌 조이</td><td>유닉스의 대표 편집기. 모드를 바꿔 가며 사용</td></tr>
<tr><td><code>vim</code></td><td>브람 무레나르</td><td>vi를 개선(Vi IMproved). 문법 강조, 여러 번 되돌리기 등을 추가</td></tr>
<tr><td><code>emacs</code></td><td>리처드 스톨먼</td><td>LISP로 기능을 확장할 수 있는 편집기. GNU 프로젝트의 GNU Emacs가 대표적</td></tr>
<tr><td><code>pico</code></td><td>워싱턴 대학교</td><td>메일 프로그램 Pine에 포함된 간단한 편집기</td></tr>
<tr><td><code>nano</code></td><td>GNU 프로젝트</td><td>pico를 대신하려고 만든 자유 소프트웨어. 화면 아래에 단축키가 표시됨</td></tr>
<tr><td><code>gedit</code></td><td>GNOME</td><td>X 윈도에서 쓰는 그래픽 편집기</td></tr>
</table>
<p class="point"><b>gedit</b>는 X 윈도가 필요하고, 나머지는 <b>터미널</b>에서도 쓸 수 있습니다.</p>` },

    { title: "편집 방식에 따른 구분", html: `
<table>
<tr><th>구분</th><th>방식</th><th>예</th></tr>
<tr><td>라인 편집기</td><td>줄 단위로 명령을 내려 편집</td><td><code>ed</code>, <code>ex</code></td></tr>
<tr><td>화면 편집기</td><td>화면을 보며 커서를 움직여 편집</td><td><code>vi</code>, <code>emacs</code>, <code>nano</code></td></tr>
<tr><td>스트림 편집기</td><td>파일을 열지 않고 명령으로 내용을 변환</td><td><code>sed</code></td></tr>
</table>
<pre>$ sed 's/old/new/g' memo.txt      # 바꾼 결과를 화면에 출력. 원본은 그대로</pre>` },

    { title: "vi의 세 가지 모드", html: `
<table>
<tr><th>모드</th><th>하는 일</th><th>들어가는 방법</th></tr>
<tr><td>명령 모드</td><td>이동, 삭제, 복사, 붙여넣기</td><td>vi를 시작하면 바로 이 모드. 다른 모드에서는 <code>Esc</code></td></tr>
<tr><td>입력 모드</td><td>글자 입력</td><td><code>i</code>, <code>a</code>, <code>o</code> 등</td></tr>
<tr><td>ex 모드</td><td>저장, 종료, 치환, 설정</td><td>명령 모드에서 <code>:</code></td></tr>
</table>
<pre>입력 모드  ←  i, a, o  ←  명령 모드  →  :  →  ex 모드
입력 모드  →   Esc     →  명령 모드</pre>
<p class="point">입력 모드에서 ex 모드로 바로 갈 수 없습니다. <code>Esc</code>로 <b>명령 모드를 거쳐야</b> 합니다. 지금 모드를 모르겠다면 <code>Esc</code>부터 누르세요.</p>` },

    { title: "nano와 emacs의 기본 키", html: `
<table>
<tr><th>하는 일</th><th>nano</th><th>emacs</th></tr>
<tr><td>저장</td><td><code>Ctrl+O</code></td><td><code>Ctrl+X</code> <code>Ctrl+S</code></td></tr>
<tr><td>끝내기</td><td><code>Ctrl+X</code></td><td><code>Ctrl+X</code> <code>Ctrl+C</code></td></tr>
<tr><td>찾기</td><td><code>Ctrl+W</code></td><td><code>Ctrl+S</code></td></tr>
<tr><td>잘라내기</td><td><code>Ctrl+K</code> (한 줄)</td><td><code>Ctrl+K</code> (커서부터 줄 끝까지)</td></tr>
<tr><td>붙여넣기</td><td><code>Ctrl+U</code></td><td><code>Ctrl+Y</code></td></tr>
<tr><td>명령 취소</td><td><code>Ctrl+C</code></td><td><code>Ctrl+G</code></td></tr>
</table>
<p>emacs 설명서에서 <code>C-x</code>는 <code>Ctrl+X</code>, <code>M-x</code>는 <code>Alt+X</code>를 뜻합니다. M은 Meta 키입니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "vi를 개선해 vim을 만든 사람은?",
      options: ["빌 조이", "리처드 스톨먼", "브람 무레나르", "리누스 토르발스"], answer: 2,
      why: "vim은 브람 무레나르가 만들었습니다. 원래의 vi는 빌 조이가 만들었습니다." },
    { q: "LISP로 기능을 확장할 수 있고 리처드 스톨먼이 개발한 편집기는?",
      options: ["emacs", "pico", "nano", "gedit"], answer: 0,
      why: "emacs입니다. GNU 프로젝트의 GNU Emacs가 대표적입니다." },
    { q: "X 윈도 환경에서만 쓸 수 있는 편집기는?",
      options: ["nano", "vi", "pico", "gedit"], answer: 3,
      why: "gedit는 GNOME의 그래픽 편집기입니다. 나머지는 터미널에서 씁니다." },
    { q: "vi의 입력 모드에서 저장하려고 할 때 가장 먼저 누르는 키는?",
      options: [":", "Esc", "w", "Enter"], answer: 1,
      why: "Esc로 명령 모드에 돌아간 뒤 :w 를 입력합니다. 입력 모드에서 :를 누르면 글자로 입력됩니다." },
    { q: "파일을 열어 커서를 움직이는 대신 명령으로 내용을 변환하는 스트림 편집기는?",
      options: ["ed", "ex", "sed", "vi"], answer: 2,
      why: "sed(stream editor)입니다. ed와 ex는 라인 편집기입니다." },
  ],
};
