LESSONS["device"] = {
  summary: "리눅스가 하드웨어를 인식하고 연결하는 방법입니다. 커널 모듈 명령과 프린터, 사운드, 스캐너의 관련 프로그램을 확실히 익혀 두세요.",

  sections: [
    { title: "장치 파일", html: String.raw`
<p>리눅스는 장치를 <code>/dev</code> 아래의 파일로 다룹니다.</p>
<table>
<tr><th>종류</th><th>표시</th><th>특징</th><th>예</th></tr>
<tr><td>블록 장치</td><td><code>b</code></td><td>블록 단위로 읽고 씀. 임의 위치에 접근</td><td>하드 디스크, USB 메모리</td></tr>
<tr><td>문자 장치</td><td><code>c</code></td><td>글자 단위로 차례대로 처리</td><td>키보드, 터미널, 프린터</td></tr>
</table>
<table>
<tr><th>장치 파일</th><th>대상</th></tr>
<tr><td><code>/dev/sda</code></td><td>첫 번째 디스크</td></tr>
<tr><td><code>/dev/sr0</code>, <code>/dev/cdrom</code></td><td>CD/DVD 드라이브</td></tr>
<tr><td><code>/dev/lp0</code></td><td>병렬 포트 프린터</td></tr>
<tr><td><code>/dev/usb/lp0</code></td><td>USB 프린터</td></tr>
<tr><td><code>/dev/ttyS0</code></td><td>첫 번째 직렬 포트</td></tr>
<tr><td><code>/dev/null</code></td><td>버리는 곳. 쓴 내용이 모두 사라짐</td></tr>
<tr><td><code>/dev/zero</code></td><td>0으로 채워진 데이터를 계속 내보냄</td></tr>
</table>
<p><code>udev</code>는 장치를 연결하거나 분리할 때 <code>/dev</code>의 장치 파일을 <b>자동으로</b> 만들고 지웁니다. 규칙은 <code>/etc/udev/rules.d/</code>에 둡니다.</p>` },

    { title: "하드웨어 확인", html: String.raw`
<table>
<tr><th>명령</th><th>보여 주는 것</th></tr>
<tr><td><code>lspci</code></td><td>PCI 장치(그래픽 카드, 랜카드 등)</td></tr>
<tr><td><code>lsusb</code></td><td>USB 장치</td></tr>
<tr><td><code>lsblk</code></td><td>디스크와 파티션</td></tr>
<tr><td><code>lscpu</code></td><td>CPU 정보</td></tr>
<tr><td><code>dmesg</code></td><td>커널 메시지. 장치를 인식한 기록 확인</td></tr>
</table>` },

    { title: "커널 모듈", html: String.raw`
<p>모듈은 커널을 다시 컴파일하거나 재부팅하지 않고 <b>필요할 때 붙이고 떼는</b> 기능입니다. 장치 드라이버가 대표적입니다.</p>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>lsmod</code></td><td>현재 올라온 모듈 목록</td></tr>
<tr><td><code>insmod 파일</code></td><td>모듈 올리기. <b>의존성을 해결하지 않음</b></td></tr>
<tr><td><code>modprobe 이름</code></td><td>모듈 올리기. <b>의존성까지 자동으로</b> 해결</td></tr>
<tr><td><code>modprobe -r 이름</code></td><td>모듈 내리기. 쓰이지 않는 의존 모듈도 함께</td></tr>
<tr><td><code>rmmod 이름</code></td><td>모듈 내리기</td></tr>
<tr><td><code>modinfo 이름</code></td><td>모듈 정보</td></tr>
<tr><td><code>depmod</code></td><td>모듈의 의존성 정보(<code>modules.dep</code>) 만들기</td></tr>
</table>
<p>모듈 파일은 <code>/lib/modules/커널버전/</code>에 있고 확장자는 <code>.ko</code>입니다. 설정은 <code>/etc/modprobe.d/</code>에 둡니다.</p>` },

    { title: "프린터", html: String.raw`
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>LPRng</td><td>예전에 쓰던 인쇄 시스템. BSD의 <code>lpr</code> 방식을 개선</td></tr>
<tr><td>CUPS</td><td>현재 널리 쓰는 인쇄 시스템. <b>IPP</b> 프로토콜을 기반으로 하며 포트는 <b>631</b></td></tr>
</table>
<table>
<tr><th>CUPS 관련</th><th>역할</th></tr>
<tr><td><code>/etc/cups/cupsd.conf</code></td><td>서버 설정 파일</td></tr>
<tr><td><code>/etc/cups/printers.conf</code></td><td>등록된 프린터 정보</td></tr>
<tr><td><code>cupsd</code></td><td>인쇄 데몬</td></tr>
<tr><td><code>lpadmin</code></td><td>명령행에서 프린터를 등록하고 관리</td></tr>
<tr><td><code>http://localhost:631</code></td><td>웹 브라우저로 관리하는 주소</td></tr>
<tr><td><code>system-config-printer</code></td><td>그래픽 프린터 설정 도구</td></tr>
</table>` },

    { title: "사운드 카드", html: String.raw`
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>OSS</td><td>초기의 사운드 시스템. 유닉스 계열에서 공통으로 사용</td></tr>
<tr><td>ALSA</td><td>OSS를 대신해 커널에 포함된 사운드 시스템. OSS와의 호환 기능 제공</td></tr>
</table>` },

    { title: "스캐너", html: String.raw`
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>SANE</td><td>스캐너, 카메라 같은 이미지 장치를 쓰기 위한 <b>공통 인터페이스(API)</b></td></tr>
<tr><td>XSANE</td><td>SANE을 바탕으로 한 <b>그래픽</b> 스캔 프로그램</td></tr>
</table>
<p class="point">프린터는 <b>CUPS</b>, 사운드는 <b>ALSA</b>, 스캐너는 <b>SANE</b>으로 짝지어 외우세요.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "의존성까지 해결하며 커널 모듈을 올리는 명령은?",
      options: ["insmod","lsmod","modprobe","modinfo"], answer: 2,
      why: "insmod는 지정한 모듈만 올리고 의존성을 해결하지 않습니다." },
    { q: "CUPS가 사용하는 포트 번호는?",
      options: ["631","515","80","25"], answer: 0,
      why: "CUPS는 IPP 프로토콜을 쓰고 포트는 631입니다. 515는 예전 LPD 방식의 포트입니다." },
    { q: "스캐너를 쓰기 위한 공통 인터페이스는?",
      options: ["ALSA","CUPS","OSS","SANE"], answer: 3,
      why: "SANE(Scanner Access Now Easy)입니다. XSANE은 이를 바탕으로 한 그래픽 프로그램입니다." },
    { q: "블록 장치에 해당하는 것은?",
      options: ["키보드","하드 디스크","터미널","직렬 포트"], answer: 1,
      why: "하드 디스크는 블록 단위로 읽고 씁니다. 나머지는 문자 장치입니다." },
    { q: "장치를 연결하면 /dev에 장치 파일을 자동으로 만들어 주는 것은?",
      options: ["depmod","dmesg","udev","lspci"], answer: 2,
      why: "udev입니다. depmod는 모듈의 의존성 정보를 만듭니다." },
  ],
};
