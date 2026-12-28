LESSONS["device-use"] = {
  summary: "연결한 프린터, 사운드 카드, 스캐너를 명령으로 쓰는 방법입니다. BSD 계열과 System V 계열의 인쇄 명령을 확실히 구분해 두세요.",

  sections: [
    { title: "인쇄 명령의 두 계열", html: String.raw`
<table>
<tr><th>하는 일</th><th>BSD 계열</th><th>System V 계열</th></tr>
<tr><td>인쇄</td><td><code>lpr</code></td><td><code>lp</code></td></tr>
<tr><td>대기열 확인</td><td><code>lpq</code></td><td><code>lpstat</code></td></tr>
<tr><td>인쇄 취소</td><td><code>lprm</code></td><td><code>cancel</code></td></tr>
<tr><td>프린터 제어</td><td><code>lpc</code></td><td><code>lpadmin</code> 등</td></tr>
</table>
<p class="point">BSD 계열은 모두 <b>lp + 한두 글자</b>(r, q, rm, c)이고, System V 계열은 <code>lp</code>, <code>lpstat</code>, <code>cancel</code>입니다. CUPS에서는 두 계열을 모두 쓸 수 있습니다.</p>` },

    { title: "BSD 계열 사용법", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>lpr file</code></td><td>기본 프린터로 인쇄</td></tr>
<tr><td><code>lpr -P hp file</code></td><td>hp 프린터로 인쇄</td></tr>
<tr><td><code>lpr -#3 file</code></td><td>3부 인쇄</td></tr>
<tr><td><code>lpq</code></td><td>대기 중인 작업 보기</td></tr>
<tr><td><code>lpq -P hp</code></td><td>hp 프린터의 작업 보기</td></tr>
<tr><td><code>lprm 12</code></td><td>12번 작업 취소</td></tr>
<tr><td><code>lprm -</code></td><td>내 작업 모두 취소</td></tr>
<tr><td><code>lpc status</code></td><td>프린터 상태 보기</td></tr>
</table>` },

    { title: "System V 계열 사용법", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>lp file</code></td><td>기본 프린터로 인쇄</td></tr>
<tr><td><code>lp -d hp file</code></td><td>hp 프린터로 인쇄</td></tr>
<tr><td><code>lp -n 3 file</code></td><td>3부 인쇄</td></tr>
<tr><td><code>lpstat -p</code></td><td>프린터 상태</td></tr>
<tr><td><code>lpstat -t</code></td><td>전체 상태 정보</td></tr>
<tr><td><code>cancel 12</code></td><td>12번 작업 취소</td></tr>
<tr><td><code>cancel -a</code></td><td>모든 작업 취소</td></tr>
</table>
<p class="point">프린터를 고르는 옵션은 <code>lpr</code>이 <b>-P</b>, <code>lp</code>가 <b>-d</b>입니다. 부수는 <code>lpr</code>이 <b>-#</b>, <code>lp</code>가 <b>-n</b>입니다.</p>` },

    { title: "사운드 관련 명령", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>alsamixer</code></td><td>터미널에서 음량 조절</td></tr>
<tr><td><code>alsactl store</code></td><td>현재 사운드 설정 저장</td></tr>
<tr><td><code>alsactl restore</code></td><td>저장한 설정 불러오기</td></tr>
<tr><td><code>aplay a.wav</code></td><td>소리 파일 재생</td></tr>
<tr><td><code>arecord a.wav</code></td><td>녹음</td></tr>
<tr><td><code>cdparanoia</code></td><td>음악 CD의 곡을 파일로 추출</td></tr>
</table>` },

    { title: "스캐너 관련 명령", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>sane-find-scanner</code></td><td>연결된 SCSI, USB 스캐너 찾기</td></tr>
<tr><td><code>scanimage -L</code></td><td>쓸 수 있는 이미지 장치 목록</td></tr>
<tr><td><code>scanimage &gt; a.pnm</code></td><td>스캔한 결과를 파일로 저장</td></tr>
<tr><td><code>scanadf</code></td><td>자동 문서 공급 장치(ADF)로 여러 장 스캔</td></tr>
<tr><td><code>xsane</code></td><td>그래픽 스캔 프로그램</td></tr>
<tr><td><code>xcam</code></td><td>SANE 장치에서 영상을 가져오는 그래픽 프로그램</td></tr>
</table>` },

    { title: "이동식 저장 장치", html: String.raw`
<pre># lsblk                          # 장치 이름 확인
# mount /dev/sdb1 /mnt/usb       # 연결
# umount /mnt/usb                # 분리하기 전에 해제
# eject /dev/cdrom               # CD/DVD 꺼내기</pre>
<p class="point">USB 메모리는 <code>umount</code>한 뒤에 뽑아야 합니다. 바로 뽑으면 아직 저장되지 않은 내용이 사라질 수 있습니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "System V 계열의 인쇄 명령은?",
      options: ["lpr","lpq","lp","lprm"], answer: 2,
      why: "lp, lpstat, cancel이 System V 계열입니다. 나머지는 BSD 계열입니다." },
    { q: "lpr로 report.txt를 3부 인쇄하는 명령은?",
      options: ["lpr -#3 report.txt","lpr -n 3 report.txt","lpr -P 3 report.txt","lpr -d 3 report.txt"], answer: 0,
      why: "lpr의 부수 옵션은 -#입니다. -n은 lp 명령의 옵션입니다." },
    { q: "BSD 계열에서 대기 중인 인쇄 작업을 확인하는 명령은?",
      options: ["lpstat","lprm","cancel","lpq"], answer: 3,
      why: "lpq(queue)입니다. lpstat은 System V 계열입니다." },
    { q: "현재 사운드 설정을 저장하는 명령은?",
      options: ["alsamixer","alsactl store","aplay","cdparanoia"], answer: 1,
      why: "alsactl store로 저장하고 alsactl restore로 불러옵니다." },
    { q: "쓸 수 있는 스캐너의 목록을 보는 명령은?",
      options: ["scanadf","xcam","scanimage -L","lsblk"], answer: 2,
      why: "scanimage -L이 SANE에서 쓸 수 있는 장치 목록을 보여 줍니다." },
  ],
};
