LESSONS["xwindow-use"] = {
  summary: "원격 컴퓨터의 프로그램을 내 화면에 띄우는 방법과 자주 나오는 응용 프로그램입니다. DISPLAY와 xhost, 프로그램별 용도를 확실히 익혀 두세요.",

  sections: [
    { title: "DISPLAY 변수", html: String.raw`
<p>X 클라이언트가 <b>어느 X 서버에</b> 화면을 그릴지 정하는 환경 변수입니다.</p>
<pre>export DISPLAY=192.168.0.10:0.0</pre>
<table>
<tr><th>부분</th><th>뜻</th></tr>
<tr><td><code>192.168.0.10</code></td><td>X 서버의 주소. 비우면 내 컴퓨터</td></tr>
<tr><td>앞의 <code>0</code></td><td>디스플레이 번호</td></tr>
<tr><td>뒤의 <code>0</code></td><td>스크린(모니터) 번호. 생략 가능</td></tr>
</table>` },

    { title: "접근 허용하기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>xhost</code></td><td>현재 설정 보기</td></tr>
<tr><td><code>xhost + 192.168.0.20</code></td><td>이 <b>호스트</b>의 접근 허용</td></tr>
<tr><td><code>xhost - 192.168.0.20</code></td><td>이 호스트의 접근 거부</td></tr>
<tr><td><code>xhost +</code></td><td><b>모든</b> 호스트 허용. 보안에 취약</td></tr>
<tr><td><code>xhost -</code></td><td>접근 제어 켜기. 목록에 있는 호스트만 허용</td></tr>
<tr><td><code>xauth list</code></td><td>인증 키(MIT-MAGIC-COOKIE) 목록 보기</td></tr>
</table>
<p><code>xhost</code>는 <b>호스트 단위</b>, <code>xauth</code>는 <code>~/.Xauthority</code>에 저장된 <b>키</b>로 허용하므로 xauth가 더 안전합니다.</p>` },

    { title: "원격 프로그램을 내 화면에 띄우기", html: String.raw`
<p>내 PC(192.168.0.10)에서 원격 서버(192.168.0.20)의 프로그램을 띄우는 순서입니다.</p>
<pre>[내 PC]   $ xhost + 192.168.0.20
[원격]    $ export DISPLAY=192.168.0.10:0.0
[원격]    $ firefox &amp;</pre>
<p class="point"><b>xhost는 화면이 있는 쪽(X 서버)</b>, <b>DISPLAY는 프로그램을 실행하는 쪽(X 클라이언트)</b>에서 설정합니다. 요즘은 암호화되는 <code>ssh -X 사용자@서버</code>를 주로 씁니다.</p>` },

    { title: "사무용 프로그램", html: String.raw`
<table>
<tr><th>LibreOffice</th><th>용도</th><th>비슷한 MS 프로그램</th></tr>
<tr><td>Writer</td><td>문서 작성</td><td>Word</td></tr>
<tr><td>Calc</td><td>표 계산</td><td>Excel</td></tr>
<tr><td>Impress</td><td>발표 자료</td><td>PowerPoint</td></tr>
<tr><td>Base</td><td>데이터베이스</td><td>Access</td></tr>
<tr><td>Draw</td><td>그림, 도형</td><td>Visio</td></tr>
<tr><td>Math</td><td>수식 편집</td><td>수식 편집기</td></tr>
</table>` },

    { title: "그래픽과 문서", html: String.raw`
<table>
<tr><th>프로그램</th><th>용도</th></tr>
<tr><td>GIMP</td><td>사진 편집과 합성. 포토샵과 비슷</td></tr>
<tr><td>ImageMagick</td><td>명령으로 이미지 변환, 편집. <code>convert</code>, <code>display</code> 등</td></tr>
<tr><td>Inkscape</td><td>벡터 그래픽 편집</td></tr>
<tr><td>eog</td><td>GNOME의 이미지 보기</td></tr>
<tr><td>Gwenview</td><td>KDE의 이미지 보기</td></tr>
<tr><td>gThumb</td><td>이미지 보기와 정리</td></tr>
<tr><td>KolourPaint</td><td>KDE의 그림판</td></tr>
<tr><td>Evince</td><td>GNOME의 PDF 문서 보기</td></tr>
<tr><td>Okular</td><td>KDE의 PDF 문서 보기</td></tr>
</table>` },

    { title: "멀티미디어와 그 밖의 프로그램", html: String.raw`
<table>
<tr><th>프로그램</th><th>용도</th></tr>
<tr><td>Totem</td><td>GNOME의 동영상 재생</td></tr>
<tr><td>VLC</td><td>여러 형식을 지원하는 미디어 재생</td></tr>
<tr><td>Rhythmbox</td><td>GNOME의 음악 재생</td></tr>
<tr><td>Audacity</td><td>소리 녹음과 편집</td></tr>
<tr><td>Cheese</td><td>웹캠으로 사진과 영상 찍기</td></tr>
<tr><td>Firefox, Chrome</td><td>웹 브라우저</td></tr>
<tr><td>Lynx</td><td><b>텍스트</b> 웹 브라우저. X 윈도 없이 사용</td></tr>
<tr><td>Thunderbird, Evolution</td><td>메일 프로그램</td></tr>
<tr><td>Eclipse</td><td>통합 개발 환경(IDE)</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "X 클라이언트가 그림을 그릴 X 서버를 지정하는 환경 변수는?",
      options: ["TERM","XTERM","DISPLAY","SHELL"], answer: 2,
      why: "DISPLAY입니다. 주소:디스플레이번호.스크린번호 형식입니다." },
    { q: "192.168.0.20 호스트의 X 서버 접근을 허용하는 명령은?",
      options: ["xhost + 192.168.0.20","xhost - 192.168.0.20","xauth + 192.168.0.20","export DISPLAY=192.168.0.20"], answer: 0,
      why: "xhost에서 +는 허용, -는 거부입니다. 화면이 있는 쪽에서 실행합니다." },
    { q: "LibreOffice에서 발표 자료를 만드는 프로그램은?",
      options: ["Writer","Calc","Draw","Impress"], answer: 3,
      why: "Impress는 파워포인트와 비슷합니다. Calc은 표 계산, Writer는 문서 작성입니다." },
    { q: "사진을 편집하고 합성하는 프로그램은?",
      options: ["Evince","GIMP","Totem","Audacity"], answer: 1,
      why: "GIMP입니다. Evince는 문서 보기, Totem은 동영상 재생, Audacity는 소리 편집입니다." },
    { q: "X 윈도 없이 텍스트 화면에서 쓸 수 있는 웹 브라우저는?",
      options: ["Firefox","Konqueror","Lynx","Chrome"], answer: 2,
      why: "Lynx는 텍스트 기반 웹 브라우저입니다." },
  ],
};
