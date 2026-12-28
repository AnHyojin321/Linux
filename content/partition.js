LESSONS["partition"] = {
  summary: "디스크를 나누는 방식과 그 위에 올리는 파일 시스템의 구조입니다. 파티션 번호 규칙, 디렉터리의 용도, RAID 종류를 확실히 익혀 두세요.",

  sections: [
    { title: "파티션의 종류", html: String.raw`
<p>파티션은 하나의 디스크를 여러 구역으로 나눈 것입니다. MBR 방식의 규칙입니다.</p>
<table>
<tr><th>종류</th><th>설명</th><th>번호</th></tr>
<tr><td>주 파티션(Primary)</td><td>부팅할 수 있는 기본 파티션. 확장 파티션을 포함해 <b>최대 4개</b></td><td>1~4</td></tr>
<tr><td>확장 파티션(Extended)</td><td>논리 파티션을 담는 틀. 디스크에 <b>1개만</b> 만들 수 있고 데이터를 직접 저장하지 못함</td><td>1~4</td></tr>
<tr><td>논리 파티션(Logical)</td><td>확장 파티션 안에 만드는 파티션</td><td><b>5번부터</b></td></tr>
</table>
<p class="point">주 파티션이 1개뿐이어도 첫 번째 논리 파티션은 항상 <b>5번</b>입니다.</p>` },

    { title: "MBR과 GPT", html: String.raw`
<table>
<tr><th>구분</th><th>MBR</th><th>GPT</th></tr>
<tr><td>디스크 크기</td><td>보통 최대 2TB</td><td>2TB보다 큰 디스크도 지원</td></tr>
<tr><td>파티션 수</td><td>주 파티션 4개</td><td>기본 128개</td></tr>
<tr><td>펌웨어</td><td>BIOS</td><td>UEFI</td></tr>
<tr><td>분할 도구</td><td><code>fdisk</code></td><td><code>gdisk</code>, <code>parted</code>, 최근의 <code>fdisk</code></td></tr>
</table>` },

    { title: "디스크 장치 이름", html: String.raw`
<table>
<tr><th>이름</th><th>대상</th></tr>
<tr><td><code>/dev/sda</code></td><td>첫 번째 SATA, SCSI, USB 디스크</td></tr>
<tr><td><code>/dev/sdb3</code></td><td>두 번째 디스크의 세 번째 파티션</td></tr>
<tr><td><code>/dev/hda</code></td><td>예전 IDE 디스크</td></tr>
<tr><td><code>/dev/nvme0n1p1</code></td><td>첫 번째 NVMe 디스크의 첫 번째 파티션</td></tr>
<tr><td><code>/dev/vda</code></td><td>가상 머신의 virtio 디스크</td></tr>
</table>` },

    { title: "스왑 영역", html: String.raw`
<p>메모리가 부족할 때 디스크를 <b>메모리처럼</b> 쓰는 공간입니다. RHEL 8의 권장 크기입니다.</p>
<table>
<tr><th>메모리</th><th>권장 스왑(최대 절전 미사용)</th></tr>
<tr><td>2GB 이하</td><td>메모리의 2배</td></tr>
<tr><td>2GB 초과 ~ 8GB</td><td>메모리와 같은 크기</td></tr>
<tr><td>8GB 초과 ~ 64GB</td><td>4GB 이상</td></tr>
</table>
<p class="point">예전 교재와 문제에서는 간단히 <b>메모리의 2배</b>를 권장한다고 설명하는 경우가 많습니다.</p>` },

    { title: "주요 디렉터리", html: String.raw`
<table>
<tr><th>디렉터리</th><th>들어 있는 것</th></tr>
<tr><td><code>/</code></td><td>최상위 디렉터리</td></tr>
<tr><td><code>/bin</code>, <code>/sbin</code></td><td>기본 명령어, 시스템 관리 명령어</td></tr>
<tr><td><code>/boot</code></td><td>커널과 부트 로더 파일</td></tr>
<tr><td><code>/dev</code></td><td>장치 파일</td></tr>
<tr><td><code>/etc</code></td><td>시스템 <b>설정</b> 파일</td></tr>
<tr><td><code>/home</code></td><td>일반 사용자의 홈 디렉터리</td></tr>
<tr><td><code>/root</code></td><td>root의 홈 디렉터리</td></tr>
<tr><td><code>/lib</code></td><td>공유 라이브러리와 커널 모듈</td></tr>
<tr><td><code>/proc</code></td><td>프로세스와 커널 정보. 디스크에 없는 <b>가상</b> 파일 시스템</td></tr>
<tr><td><code>/tmp</code></td><td>임시 파일. 누구나 쓸 수 있음</td></tr>
<tr><td><code>/usr</code></td><td>응용 프로그램과 관련 파일</td></tr>
<tr><td><code>/var</code></td><td><b>로그</b>, 메일, 인쇄 대기열처럼 계속 변하는 데이터</td></tr>
<tr><td><code>/mnt</code>, <code>/media</code></td><td>임시 마운트, 이동식 장치 마운트</td></tr>
<tr><td><code>/opt</code></td><td>추가로 설치한 프로그램</td></tr>
</table>
<p class="point">따로 파티션으로 나누기 좋은 곳은 <code>/boot</code>, <code>/home</code>, <code>/var</code>, <code>/usr</code> 등입니다. <code>/etc</code>, <code>/bin</code>, <code>/sbin</code>, <code>/lib</code>, <code>/dev</code>는 부팅에 필요하므로 <code>/</code>와 <b>같은 파티션</b>에 둡니다.</p>` },

    { title: "ext 파일 시스템의 구조", html: String.raw`
<table>
<tr><th>구성</th><th>담는 정보</th></tr>
<tr><td>슈퍼 블록</td><td>파일 시스템 전체 정보. 블록 크기, 전체와 남은 블록 수</td></tr>
<tr><td>그룹 디스크립터</td><td>각 블록 그룹의 정보</td></tr>
<tr><td>아이노드(inode)</td><td>파일의 권한, 소유자, 크기, 시각, 데이터 위치</td></tr>
<tr><td>데이터 블록</td><td>파일의 실제 내용</td></tr>
</table>
<p class="point"><b>파일 이름은 아이노드에 없습니다.</b> 이름과 아이노드 번호는 디렉터리가 짝지어 보관합니다. 번호는 <code>ls -i</code>로 봅니다.</p>` },

    { title: "LVM: 여러 디스크를 묶어 유연하게", html: String.raw`
<table>
<tr><th>용어</th><th>뜻</th><th>만드는 명령</th></tr>
<tr><td>PV(물리 볼륨)</td><td>LVM에서 쓰도록 준비한 디스크나 파티션</td><td><code>pvcreate</code></td></tr>
<tr><td>VG(볼륨 그룹)</td><td>PV를 묶은 저장 공간</td><td><code>vgcreate</code></td></tr>
<tr><td>LV(논리 볼륨)</td><td>VG를 나눠 실제로 쓰는 공간</td><td><code>lvcreate</code></td></tr>
<tr><td>PE(물리 확장)</td><td>PV를 나눈 일정한 크기의 조각. 기본 4MB</td><td></td></tr>
</table>
<pre># pvcreate /dev/sdb1 /dev/sdc1
# vgcreate data /dev/sdb1 /dev/sdc1
# lvcreate -L 10G -n docs data
# mkfs -t ext4 /dev/data/docs</pre>
<p class="point">순서는 <b>PV → VG → LV</b>입니다. 나중에 <code>vgextend</code>와 <code>lvextend</code>로 공간을 늘릴 수 있습니다.</p>` },

    { title: "RAID: 여러 디스크로 속도와 안정성 높이기", html: String.raw`
<table>
<tr><th>종류</th><th>방식</th><th>최소 디스크</th><th>쓸 수 있는 용량(n개)</th><th>고장 허용</th></tr>
<tr><td>RAID 0</td><td>나눠 저장(스트라이핑)</td><td>2</td><td>n개 전부</td><td>없음</td></tr>
<tr><td>RAID 1</td><td>똑같이 저장(미러링)</td><td>2</td><td>1개분</td><td>1개만 남아도 됨</td></tr>
<tr><td>RAID 5</td><td>패리티를 분산 저장</td><td>3</td><td>n-1개분</td><td>1개</td></tr>
<tr><td>RAID 6</td><td>패리티를 두 벌 분산 저장</td><td>4</td><td>n-2개분</td><td>2개</td></tr>
<tr><td>RAID 10</td><td>미러링한 묶음을 스트라이핑</td><td>4</td><td>절반</td><td>묶음마다 1개</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "MBR 방식에서 첫 번째 논리 파티션의 번호는?",
      options: ["1","4","5","확장 파티션 번호의 다음 번호"], answer: 2,
      why: "1~4는 주 파티션과 확장 파티션의 번호라서 논리 파티션은 항상 5번부터 시작합니다." },
    { q: "아이노드에 저장되지 않는 정보는?",
      options: ["소유자","파일 이름","접근 권한","파일 크기"], answer: 1,
      why: "파일 이름은 디렉터리에 저장됩니다." },
    { q: "로그나 메일처럼 계속 변하는 데이터를 저장하는 디렉터리는?",
      options: ["/etc","/usr","/proc","/var"], answer: 3,
      why: "/var(variable)입니다. /etc는 설정 파일, /proc은 가상 파일 시스템입니다." },
    { q: "디스크 4개로 RAID 5를 구성했을 때 쓸 수 있는 용량은 디스크 몇 개분인가?",
      options: ["3개분","2개분","4개분","1개분"], answer: 0,
      why: "RAID 5는 패리티에 1개분을 쓰므로 n-1개분입니다." },
    { q: "LVM을 구성하는 순서로 알맞은 것은?",
      options: ["LV → VG → PV","VG → PV → LV","PV → VG → LV","PV → LV → VG"], answer: 2,
      why: "물리 볼륨을 만들고, 볼륨 그룹으로 묶고, 논리 볼륨으로 나눕니다." },
    { q: "확장 파티션에 대한 설명으로 알맞은 것은?",
      options: ["디스크마다 4개까지 만들 수 있다","논리 파티션을 담는 틀이며 1개만 만들 수 있다","데이터를 직접 저장한다","5번부터 번호가 붙는다"], answer: 1,
      why: "확장 파티션은 하나만 만들 수 있고, 그 안의 논리 파티션에 데이터를 저장합니다." },
  ],
};
