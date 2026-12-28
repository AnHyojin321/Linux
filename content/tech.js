LESSONS["tech"] = {
  summary: "가상화와 컨테이너, 서버 자동화처럼 실제로 활용하는 기술입니다. 하이퍼바이저의 종류와 컨테이너의 차이를 확실히 익혀 두세요.",

  sections: [
    { title: "서버 가상화", html: String.raw`
<p>한 대의 컴퓨터를 여러 대처럼 나눠 쓰는 기술입니다. 나눠 주는 프로그램을 <b>하이퍼바이저</b>라고 합니다.</p>
<table>
<tr><th>장점</th><th>설명</th></tr>
<tr><td>자원 활용</td><td>놀고 있는 서버 자원을 줄임</td></tr>
<tr><td>비용 절감</td><td>장비, 전력, 공간을 아낌</td></tr>
<tr><td>유연성</td><td>가상 머신을 빠르게 만들고 옮길 수 있음</td></tr>
<tr><td>독립성</td><td>한 가상 머신의 문제가 다른 곳에 영향을 덜 줌</td></tr>
</table>` },

    { title: "하이퍼바이저의 종류", html: String.raw`
<table>
<tr><th>구분</th><th>1형(네이티브)</th><th>2형(호스트형)</th></tr>
<tr><td>설치 위치</td><td><b>하드웨어 위에</b> 바로</td><td><b>운영체제 위에</b> 프로그램처럼</td></tr>
<tr><td>성능</td><td>좋음</td><td>상대적으로 낮음</td></tr>
<tr><td>예</td><td>Xen, VMware ESXi, Hyper-V</td><td>VirtualBox, VMware Workstation</td></tr>
</table>
<table>
<tr><th>방식</th><th>설명</th></tr>
<tr><td>전가상화</td><td>게스트 운영체제를 <b>수정하지 않고</b> 그대로 사용</td></tr>
<tr><td>반가상화</td><td>게스트 운영체제의 <b>커널을 수정</b>해 하이퍼바이저와 직접 통신. 성능을 높임</td></tr>
</table>` },

    { title: "KVM과 Xen", html: String.raw`
<table>
<tr><th>구분</th><th>KVM</th><th>Xen</th></tr>
<tr><td>형태</td><td><b>리눅스 커널에 포함</b>된 모듈</td><td>독립된 하이퍼바이저</td></tr>
<tr><td>방식</td><td>전가상화. CPU의 가상화 기능 필요</td><td>반가상화로 시작했고 전가상화도 지원</td></tr>
<tr><td>특징</td><td>QEMU와 함께 사용</td><td>Domain-0이 다른 가상 머신(Domain-U)을 관리</td></tr>
</table>
<p>CPU가 가상화를 지원하는지 확인합니다. <code>vmx</code>는 인텔(Intel VT-x), <code>svm</code>은 AMD(AMD-V)입니다.</p>
<pre>$ grep -E 'vmx|svm' /proc/cpuinfo</pre>
<table>
<tr><th>도구</th><th>역할</th></tr>
<tr><td>QEMU</td><td>여러 하드웨어를 흉내 내는 에뮬레이터</td></tr>
<tr><td>libvirt</td><td>여러 하이퍼바이저를 같은 방법으로 관리하는 라이브러리</td></tr>
<tr><td><code>virsh</code></td><td>libvirt의 <b>명령행</b> 관리 도구. <code>virsh list --all</code></td></tr>
<tr><td><code>virt-manager</code></td><td>libvirt의 <b>그래픽</b> 관리 도구</td></tr>
</table>` },

    { title: "컨테이너와 도커", html: String.raw`
<p>컨테이너는 운영체제 전체가 아니라 <b>프로세스를 격리</b>해 프로그램과 필요한 파일만 묶어 실행합니다.</p>
<table>
<tr><th>구분</th><th>가상 머신</th><th>컨테이너</th></tr>
<tr><td>운영체제</td><td>각각 게스트 운영체제를 가짐</td><td><b>호스트의 커널을 공유</b></td></tr>
<tr><td>크기</td><td>큼</td><td>작음</td></tr>
<tr><td>시작 속도</td><td>느림</td><td>빠름</td></tr>
<tr><td>격리</td><td>강함</td><td>상대적으로 약함</td></tr>
</table>
<table>
<tr><th>도커 명령</th><th>하는 일</th></tr>
<tr><td><code>docker pull 이미지</code></td><td>이미지 내려받기</td></tr>
<tr><td><code>docker images</code></td><td>가지고 있는 이미지 목록</td></tr>
<tr><td><code>docker run 이미지</code></td><td>컨테이너를 만들어 실행</td></tr>
<tr><td><code>docker ps -a</code></td><td>멈춘 것까지 컨테이너 목록</td></tr>
<tr><td><code>docker stop 이름</code></td><td>멈추기</td></tr>
<tr><td><code>docker rm 이름</code> / <code>docker rmi 이미지</code></td><td>컨테이너 / 이미지 삭제</td></tr>
</table>
<p class="point">도커는 리눅스 커널의 <b>네임스페이스</b>(격리)와 <b>cgroups</b>(자원 제한)를 이용합니다. <b>쿠버네티스</b>는 많은 컨테이너의 배치와 확장을 자동으로 관리하는 도구입니다.</p>` },

    { title: "오픈스택", html: String.raw`
<p>IaaS 형태의 클라우드를 만드는 오픈 소스 소프트웨어입니다.</p>
<table>
<tr><th>구성</th><th>역할</th></tr>
<tr><td>Nova</td><td>가상 머신(컴퓨팅)</td></tr>
<tr><td>Swift</td><td>객체 저장소</td></tr>
<tr><td>Cinder</td><td>블록 저장소</td></tr>
<tr><td>Neutron</td><td>네트워크</td></tr>
<tr><td>Glance</td><td>이미지 관리</td></tr>
<tr><td>Keystone</td><td>인증</td></tr>
<tr><td>Horizon</td><td>웹 관리 화면</td></tr>
</table>` },

    { title: "서버 관리 자동화", html: String.raw`
<p>여러 서버의 설정을 코드로 적어 한꺼번에 관리합니다.</p>
<table>
<tr><th>도구</th><th>특징</th></tr>
<tr><td>Ansible</td><td>SSH로 접속하므로 대상 서버에 <b>에이전트가 필요 없음</b>. YAML로 작성</td></tr>
<tr><td>Puppet</td><td>에이전트를 설치해 관리. 자체 언어로 작성</td></tr>
<tr><td>Chef</td><td>에이전트를 설치해 관리. 루비 기반의 레시피로 작성</td></tr>
<tr><td>Vagrant</td><td>가상 머신으로 된 개발 환경을 쉽게 만드는 도구</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "운영체제 위에 프로그램처럼 설치하는 2형 하이퍼바이저는?",
      options: ["Xen","VMware ESXi","Hyper-V","VirtualBox"], answer: 3,
      why: "VirtualBox는 운영체제 위에서 실행됩니다. 나머지는 하드웨어 위에 바로 설치하는 1형입니다." },
    { q: "컨테이너에 대한 설명으로 알맞은 것은?",
      options: ["호스트의 커널을 공유해 가볍고 빠르게 시작한다","컨테이너마다 게스트 운영체제를 설치해야 한다","가상 머신보다 항상 격리가 강하다","하드웨어를 통째로 에뮬레이션한다"], answer: 0,
      why: "컨테이너는 커널을 공유하고 프로세스를 격리합니다. 게스트 운영체제를 갖는 것은 가상 머신입니다." },
    { q: "AMD CPU의 가상화 지원 여부를 나타내는 /proc/cpuinfo의 표시는?",
      options: ["vmx","kvm","svm","xen"], answer: 2,
      why: "svm이 AMD, vmx가 인텔입니다." },
    { q: "대상 서버에 에이전트를 설치하지 않고 SSH로 관리하는 자동화 도구는?",
      options: ["Puppet","Ansible","Chef","Nova"], answer: 1,
      why: "Ansible입니다. Nova는 오픈스택의 컴퓨팅 구성 요소입니다." },
    { q: "오픈스택에서 인증을 담당하는 구성 요소는?",
      options: ["Horizon","Neutron","Swift","Keystone"], answer: 3,
      why: "Keystone입니다. Horizon은 웹 관리 화면, Neutron은 네트워크입니다." },
    { q: "많은 컨테이너의 배치와 확장을 자동으로 관리하는 도구는?",
      options: ["QEMU","libvirt","쿠버네티스","VirtualBox"], answer: 2,
      why: "쿠버네티스입니다. QEMU와 libvirt는 가상 머신과 관련된 도구입니다." },
  ],
};
