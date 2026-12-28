LESSONS["xwindow"] = {
  summary: "리눅스에서 그래픽 화면을 보여 주는 X 윈도의 구조입니다. X 서버와 클라이언트의 역할, 데스크톱 환경별 라이브러리를 확실히 익혀 두세요.",

  sections: [
    { title: "X 윈도란", html: String.raw`
<p>1984년 <b>MIT의 아테나 프로젝트</b>에서 시작한 유닉스 계열의 그래픽 사용자 환경입니다. 로버트 셰이플러와 짐 게티스 등이 개발했습니다.</p>
<table>
<tr><th>특징</th><th>설명</th></tr>
<tr><td>네트워크 투명성</td><td>다른 컴퓨터에서 실행한 프로그램을 내 화면에 표시할 수 있음</td></tr>
<tr><td>서버/클라이언트 구조</td><td>화면을 담당하는 쪽과 프로그램을 나눔</td></tr>
<tr><td>장치 독립성</td><td>하드웨어 종류와 상관없이 같은 프로그램을 쓸 수 있음</td></tr>
<tr><td>구성 분리</td><td>창의 모양과 동작은 윈도 매니저가 따로 담당</td></tr>
</table>
<p>현재 리눅스는 <b>X.Org</b> 재단이 만드는 X 서버를 씁니다. 그전에는 <b>XFree86</b>을 썼습니다. 최근 배포판에서는 X 윈도를 대신하는 <b>Wayland</b>도 많이 씁니다.</p>` },

    { title: "X 서버와 X 클라이언트", html: String.raw`
<table>
<tr><th>구분</th><th>역할</th><th>예</th></tr>
<tr><td>X 서버</td><td><b>화면, 키보드, 마우스</b>를 관리하고 그림을 그림</td><td>X.Org</td></tr>
<tr><td>X 클라이언트</td><td>X 서버에 그려 달라고 요청하는 <b>응용 프로그램</b></td><td>터미널, 웹 브라우저</td></tr>
<tr><td>X 프로토콜</td><td>서버와 클라이언트가 주고받는 규칙</td><td>X11</td></tr>
</table>
<p class="point">일반적인 서버와 느낌이 반대입니다. 원격 서버의 프로그램을 내 PC 화면에 띄울 때, <b>화면이 있는 내 PC가 X 서버</b>입니다.</p>` },

    { title: "라이브러리", html: String.raw`
<table>
<tr><th>이름</th><th>역할</th></tr>
<tr><td>Xlib</td><td>X 프로토콜을 쓰기 위한 기본 C 라이브러리</td></tr>
<tr><td>XCB</td><td>Xlib을 대신하려고 만든 가벼운 라이브러리</td></tr>
<tr><td>Xt</td><td>Xlib 위에서 위젯을 다루는 툴킷</td></tr>
<tr><td>GTK+</td><td>GIMP를 만들면서 시작된 툴킷. <b>GNOME</b>이 사용</td></tr>
<tr><td>Qt</td><td>C++ 기반 툴킷. <b>KDE</b>가 사용</td></tr>
<tr><td>Motif</td><td>상용 유닉스에서 널리 쓰던 툴킷</td></tr>
</table>` },

    { title: "윈도 매니저와 데스크톱 환경", html: String.raw`
<table>
<tr><th>구분</th><th>역할</th><th>예</th></tr>
<tr><td>윈도 매니저</td><td>창의 배치, 크기, 테두리 관리</td><td>twm, fvwm, Window Maker, Enlightenment, Metacity, Mutter, KWin</td></tr>
<tr><td>데스크톱 환경</td><td>윈도 매니저에 패널, 파일 관리자, 기본 프로그램까지 묶은 것</td><td>GNOME, KDE, Xfce, LXDE</td></tr>
<tr><td>디스플레이 매니저</td><td>그래픽 <b>로그인</b> 화면</td><td>xdm, gdm(GNOME), kdm과 sddm(KDE), lightdm</td></tr>
</table>
<table>
<tr><th>비교</th><th>GNOME</th><th>KDE</th></tr>
<tr><td>라이브러리</td><td><b>GTK+</b></td><td><b>Qt</b></td></tr>
<tr><td>파일 관리자</td><td>Nautilus</td><td>Dolphin, Konqueror</td></tr>
<tr><td>터미널</td><td>gnome-terminal</td><td>Konsole</td></tr>
<tr><td>처음 만든 사람</td><td>미겔 데 이카사</td><td>마티아스 에트리히</td></tr>
</table>
<p><b>Xfce</b>와 <b>LXDE</b>는 GTK+를 쓰는 가벼운 데스크톱 환경이라 사양이 낮은 컴퓨터에 알맞습니다.</p>` },

    { title: "시작과 설정", html: String.raw`
<table>
<tr><th>이름</th><th>역할</th></tr>
<tr><td><code>startx</code></td><td>텍스트 화면에서 X 윈도 시작. 내부에서 <code>xinit</code> 실행</td></tr>
<tr><td><code>~/.xinitrc</code></td><td><code>startx</code>로 시작할 때 실행할 프로그램 설정</td></tr>
<tr><td><code>/etc/X11/xorg.conf</code></td><td>X 서버 설정 파일. 요즘은 대부분 자동으로 설정되어 없을 수 있음</td></tr>
<tr><td><code>graphical.target</code></td><td>부팅할 때부터 그래픽 화면으로 시작(런레벨 5)</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "X 서버의 역할로 알맞은 것은?",
      options: ["화면 출력과 키보드, 마우스 입력을 담당한다","웹 페이지를 제공한다","창을 그려 달라고 요청하는 응용 프로그램이다","파일을 다른 컴퓨터와 공유한다"], answer: 0,
      why: "X 서버는 화면과 입력 장치를 관리합니다. 요청하는 응용 프로그램은 X 클라이언트입니다." },
    { q: "KDE가 사용하는 라이브러리는?",
      options: ["GTK+","Motif","Xt","Qt"], answer: 3,
      why: "KDE는 Qt, GNOME은 GTK+를 씁니다." },
    { q: "윈도 매니저가 아닌 것은?",
      options: ["fvwm","Window Maker","gdm","Mutter"], answer: 2,
      why: "gdm은 그래픽 로그인 화면을 보여 주는 디스플레이 매니저입니다." },
    { q: "텍스트 화면에서 X 윈도를 시작하는 명령은?",
      options: ["xhost","startx","xauth","xterm"], answer: 1,
      why: "startx입니다. xhost와 xauth는 접근 제어에 쓰고, xterm은 터미널 프로그램입니다." },
    { q: "GTK+를 사용하는 가벼운 데스크톱 환경은?",
      options: ["KDE","twm","sddm","Xfce"], answer: 3,
      why: "Xfce와 LXDE가 해당합니다. KDE는 Qt를 쓰고, twm은 윈도 매니저입니다." },
  ],
};
