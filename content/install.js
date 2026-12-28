LESSONS["install"] = {
  summary: "설치 전에 준비할 것과 설치 유형, 설치 뒤 확인할 설정을 정리합니다. 설치 유형별 차이와 부팅 타깃 번호를 확실히 익혀 두세요.",

  sections: [
    { title: "설치 준비", html: String.raw`
<table>
<tr><th>순서</th><th>할 일</th></tr>
<tr><td>1</td><td>CPU, 메모리, 디스크가 최소 사양을 만족하는지 확인</td></tr>
<tr><td>2</td><td>배포판의 ISO 파일을 받고 체크섬으로 손상 여부 확인</td></tr>
<tr><td>3</td><td>USB나 DVD로 설치 매체 만들기</td></tr>
<tr><td>4</td><td>BIOS나 UEFI에서 설치 매체로 먼저 부팅하도록 순서 변경</td></tr>
<tr><td>5</td><td>설치 프로그램 실행</td></tr>
</table>
<pre>$ sha256sum Rocky-8.8-x86_64-dvd1.iso      # 배포처에 적힌 값과 비교</pre>
<p class="point">윈도와 함께 쓰는 멀티 부팅은 보통 <b>윈도를 먼저</b> 설치합니다. 나중에 설치하는 리눅스의 부트 매니저가 두 운영체제를 모두 표시해 줍니다.</p>` },

    { title: "설치 유형", html: String.raw`
<p>레드햇 계열 8 버전에서 고르는 기본 환경입니다.</p>
<table>
<tr><th>유형</th><th>포함하는 것</th></tr>
<tr><td>Server with GUI</td><td>서버 구성에 그래픽 환경 추가. 기본 선택</td></tr>
<tr><td>Server</td><td>그래픽 환경 없는 서버</td></tr>
<tr><td>Minimal Install</td><td>꼭 필요한 기능만 설치</td></tr>
<tr><td>Workstation</td><td>개인용 데스크톱, 노트북에 알맞은 환경</td></tr>
<tr><td>Virtualization Host</td><td>가상 머신을 운영하는 서버</td></tr>
<tr><td>Custom Operating System</td><td>직접 골라 구성</td></tr>
</table>
<p class="point">서버에는 <b>필요한 것만 설치</b>하는 편이 좋습니다. 불필요한 프로그램이 적을수록 자원을 아끼고 보안 위험도 줄어듭니다.</p>` },

    { title: "설치하면서 정하는 것", html: String.raw`
<table>
<tr><th>항목</th><th>내용</th></tr>
<tr><td>언어, 키보드</td><td>설치 화면과 시스템에서 쓸 언어</td></tr>
<tr><td>날짜와 시간</td><td>시간대. 한국은 <code>Asia/Seoul</code></td></tr>
<tr><td>설치 대상</td><td>디스크 선택과 파티션 구성</td></tr>
<tr><td>네트워크</td><td>IP 주소, 호스트 이름</td></tr>
<tr><td>root 암호</td><td>관리자 계정의 암호</td></tr>
<tr><td>사용자 생성</td><td>평소에 쓸 일반 계정</td></tr>
</table>` },

    { title: "설치 프로그램과 자동 설치", html: String.raw`
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>아나콘다(Anaconda)</td><td>레드햇 계열의 설치 프로그램</td></tr>
<tr><td>킥스타트(Kickstart)</td><td>설치 답변을 파일에 적어 두고 <b>자동으로 설치</b>하는 방식</td></tr>
<tr><td><code>/root/anaconda-ks.cfg</code></td><td>설치할 때 고른 내용이 저장된 킥스타트 파일</td></tr>
</table>
<table>
<tr><th>부팅 옵션</th><th>뜻</th></tr>
<tr><td><code>inst.text</code></td><td>텍스트 화면으로 설치</td></tr>
<tr><td><code>inst.ks=주소</code></td><td>킥스타트 파일의 위치 지정</td></tr>
<tr><td><code>inst.vnc</code></td><td>원격 화면(VNC)으로 설치</td></tr>
</table>` },

    { title: "런레벨과 타깃", html: String.raw`
<p>부팅했을 때 어떤 상태로 시작할지 정합니다. 예전에는 런레벨, systemd에서는 타깃이라고 부릅니다.</p>
<table>
<tr><th>런레벨</th><th>systemd 타깃</th><th>상태</th></tr>
<tr><td>0</td><td><code>poweroff.target</code></td><td>종료</td></tr>
<tr><td>1</td><td><code>rescue.target</code></td><td>단일 사용자(복구)</td></tr>
<tr><td>2, 3, 4</td><td><code>multi-user.target</code></td><td>다중 사용자, <b>텍스트</b> 화면</td></tr>
<tr><td>5</td><td><code>graphical.target</code></td><td>다중 사용자, <b>그래픽</b> 화면</td></tr>
<tr><td>6</td><td><code>reboot.target</code></td><td>재부팅</td></tr>
</table>
<pre>$ systemctl get-default                        # 기본 타깃 보기
# systemctl set-default multi-user.target      # 기본 타깃 바꾸기 (다음 부팅부터)
# systemctl isolate graphical.target           # 지금 바로 전환</pre>` },

    { title: "설치 뒤 확인하기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>hostnamectl set-hostname server1</code></td><td>호스트 이름 바꾸기</td></tr>
<tr><td><code>timedatectl set-timezone Asia/Seoul</code></td><td>시간대 바꾸기</td></tr>
<tr><td><code>localectl</code></td><td>언어와 키보드 설정 보기</td></tr>
<tr><td><code>cat /etc/os-release</code></td><td>배포판과 버전 확인</td></tr>
<tr><td><code>uname -r</code></td><td>커널 버전 확인</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "그래픽 환경 없이 다중 사용자로 부팅하는 런레벨은?",
      options: ["0","1","3","5"], answer: 2,
      why: "3은 텍스트 화면, 5는 그래픽 화면입니다. 1은 단일 사용자, 0은 종료입니다." },
    { q: "꼭 필요한 기능만 설치하는 유형은?",
      options: ["Minimal Install","Server with GUI","Workstation","Virtualization Host"], answer: 0,
      why: "Minimal Install입니다. 필요한 패키지는 설치한 뒤에 추가합니다." },
    { q: "레드햇 계열에서 설치 답변을 파일에 적어 자동으로 설치하는 방식은?",
      options: ["Anaconda","GRUB","YaST","Kickstart"], answer: 3,
      why: "킥스타트입니다. 아나콘다는 설치 프로그램 자체의 이름입니다." },
    { q: "systemd에서 그래픽 화면으로 부팅하는 타깃은?",
      options: ["rescue.target","graphical.target","multi-user.target","reboot.target"], answer: 1,
      why: "graphical.target이며 런레벨 5에 해당합니다." },
    { q: "내려받은 ISO 파일이 손상되지 않았는지 확인하는 명령은?",
      options: ["uname","hostnamectl","sha256sum","localectl"], answer: 2,
      why: "계산한 체크섬을 배포처에 적힌 값과 비교합니다." },
  ],
};
