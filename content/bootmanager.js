LESSONS["bootmanager"] = {
  summary: "전원을 켠 뒤 리눅스가 시작되기까지의 과정과 GRUB 설정입니다. 부팅 순서, GRUB 2의 설정 파일과 적용 방법을 확실히 익혀 두세요.",

  sections: [
    { title: "부팅 순서", html: String.raw`
<table>
<tr><th>순서</th><th>단계</th><th>하는 일</th></tr>
<tr><td>1</td><td>BIOS / UEFI</td><td>하드웨어 점검(POST), 부팅 장치 선택</td></tr>
<tr><td>2</td><td>부트 로더(GRUB)</td><td>부팅할 운영체제를 고르고 커널을 메모리에 올림</td></tr>
<tr><td>3</td><td>커널</td><td>하드웨어 초기화. <code>initramfs</code>의 임시 루트로 필요한 드라이버 준비</td></tr>
<tr><td>4</td><td>systemd(PID 1)</td><td>첫 번째 프로세스로 실행</td></tr>
<tr><td>5</td><td>기본 타깃</td><td>필요한 서비스를 시작하고 로그인 화면 표시</td></tr>
</table>
<p>부팅할 때 나온 커널 메시지는 <code>dmesg</code>로 다시 볼 수 있습니다.</p>` },

    { title: "MBR의 구조", html: String.raw`
<p>BIOS 방식에서 디스크의 맨 앞 <b>512바이트</b>입니다.</p>
<table>
<tr><th>크기</th><th>내용</th></tr>
<tr><td>446바이트</td><td>부트 로더의 첫 부분</td></tr>
<tr><td>64바이트</td><td>파티션 테이블(16바이트 × 4개)</td></tr>
<tr><td>2바이트</td><td>MBR임을 알리는 표시</td></tr>
</table>
<p class="point">파티션 테이블에 자리가 4개뿐이라 주 파티션을 <b>4개까지만</b> 만들 수 있습니다.</p>` },

    { title: "부트 매니저의 종류", html: String.raw`
<table>
<tr><th>이름</th><th>특징</th></tr>
<tr><td>LILO</td><td>초기에 쓰던 부트 로더. 설정 파일은 <code>/etc/lilo.conf</code>이고, 고친 뒤 <code>lilo</code> 명령을 실행해야 적용</td></tr>
<tr><td>GRUB Legacy</td><td>GNU 프로젝트의 부트 로더. 부팅 화면에서 직접 명령을 편집할 수 있음</td></tr>
<tr><td>GRUB 2</td><td>현재 대부분의 배포판이 사용. 스크립트로 설정을 만들고 UEFI, GPT 지원</td></tr>
</table>` },

    { title: "GRUB 2 설정", html: String.raw`
<table>
<tr><th>파일</th><th>역할</th></tr>
<tr><td><code>/etc/default/grub</code></td><td><b>사용자가 고치는</b> 설정 파일</td></tr>
<tr><td><code>/etc/grub.d/</code></td><td>메뉴를 만드는 스크립트 모음</td></tr>
<tr><td><code>/boot/grub2/grub.cfg</code></td><td>부팅할 때 읽는 최종 파일. <b>직접 고치지 않음</b></td></tr>
</table>
<p>데비안 계열에서는 최종 파일이 <code>/boot/grub/grub.cfg</code>입니다.</p>
<table>
<tr><th>설정 항목</th><th>뜻</th></tr>
<tr><td><code>GRUB_DEFAULT</code></td><td>기본으로 선택할 메뉴. <code>0</code>은 첫 번째, <code>saved</code>는 저장된 항목</td></tr>
<tr><td><code>GRUB_TIMEOUT</code></td><td>자동으로 부팅하기 전에 기다릴 시간(초)</td></tr>
<tr><td><code>GRUB_CMDLINE_LINUX</code></td><td>커널에 넘길 옵션</td></tr>
</table>
<pre># vi /etc/default/grub
# grub2-mkconfig -o /boot/grub2/grub.cfg     # 레드햇 계열
# update-grub                                # 데비안 계열</pre>
<p class="point">설정 파일을 고친 다음 <b>grub.cfg를 다시 만들어야</b> 적용됩니다.</p>` },

    { title: "GRUB의 디스크 표기", html: String.raw`
<table>
<tr><th>표기</th><th>GRUB Legacy</th><th>GRUB 2</th></tr>
<tr><td>첫 번째 디스크의 첫 번째 파티션</td><td><code>(hd0,0)</code></td><td><code>(hd0,1)</code></td></tr>
<tr><td>디스크 번호</td><td>0부터</td><td>0부터</td></tr>
<tr><td>파티션 번호</td><td><b>0부터</b></td><td><b>1부터</b></td></tr>
<tr><td>설정 파일</td><td><code>/boot/grub/grub.conf</code> 또는 <code>menu.lst</code></td><td><code>/boot/grub2/grub.cfg</code></td></tr>
</table>` },

    { title: "부팅 메뉴에서 쓰는 키", html: String.raw`
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><code>e</code></td><td>선택한 메뉴를 편집</td></tr>
<tr><td><code>c</code></td><td>GRUB 명령행으로 들어가기</td></tr>
<tr><td><code>Ctrl+X</code></td><td>편집한 내용으로 부팅</td></tr>
<tr><td><code>Esc</code></td><td>이전 화면으로</td></tr>
</table>
<p>메뉴에서 고친 내용은 <b>이번 부팅에만</b> 적용됩니다. 레드햇 계열 8에서 root 암호를 잊었을 때 이 방법을 씁니다.</p>
<pre>e 를 누르고 linux 로 시작하는 줄 끝에 rd.break 추가 후 Ctrl+X
# mount -o remount,rw /sysroot
# chroot /sysroot
# passwd root
# touch /.autorelabel      # SELinux 표시를 다시 붙이게 함
# exit                     # chroot 나가기, 한 번 더 입력하면 부팅 계속</pre>` },

    { title: "종료와 재부팅", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>shutdown -h now</code></td><td>지금 종료</td></tr>
<tr><td><code>shutdown -r +10</code></td><td>10분 뒤 재부팅</td></tr>
<tr><td><code>shutdown -h 22:00</code></td><td>22시에 종료</td></tr>
<tr><td><code>shutdown -c</code></td><td>예약 취소</td></tr>
<tr><td><code>reboot</code>, <code>init 6</code></td><td>재부팅</td></tr>
<tr><td><code>poweroff</code>, <code>init 0</code></td><td>종료</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "GRUB 2에서 사용자가 직접 고치는 설정 파일은?",
      options: ["/boot/grub2/grub.cfg","/etc/lilo.conf","/etc/default/grub","/etc/fstab"], answer: 2,
      why: "grub.cfg는 grub2-mkconfig가 만드는 파일이라 직접 고치지 않습니다." },
    { q: "부팅 과정을 순서대로 나열한 것은?",
      options: ["BIOS → GRUB → 커널 → systemd","GRUB → BIOS → 커널 → systemd","BIOS → 커널 → GRUB → systemd","BIOS → GRUB → systemd → 커널"], answer: 0,
      why: "부트 로더가 커널을 메모리에 올리고, 커널이 첫 프로세스인 systemd를 실행합니다." },
    { q: "GRUB 부팅 메뉴에서 선택한 항목을 편집하는 키는?",
      options: ["c","b","Esc","e"], answer: 3,
      why: "e는 편집(edit), c는 명령행(command)입니다." },
    { q: "10분 뒤에 재부팅하도록 예약하는 명령은?",
      options: ["shutdown -h +10","shutdown -r +10","shutdown -c 10","reboot 10"], answer: 1,
      why: "-r은 재부팅, -h는 종료, -c는 예약 취소입니다." },
    { q: "MBR에서 파티션 테이블이 차지하는 크기는?",
      options: ["2바이트","446바이트","64바이트","512바이트"], answer: 2,
      why: "512바이트 중 부트 로더 446, 파티션 테이블 64, 표시 2바이트입니다." },
    { q: "GRUB_TIMEOUT 설정의 뜻은?",
      options: ["커널에 넘길 옵션","기본으로 선택할 메뉴 번호","메뉴를 편집할 수 있는 횟수","자동 부팅 전까지 기다리는 시간"], answer: 3,
      why: "초 단위로 적으며, 이 시간이 지나면 기본 메뉴로 부팅합니다." },
  ],
};
