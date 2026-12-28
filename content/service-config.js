LESSONS["service-config"] = {
  summary: "네트워크를 설정하고 서비스를 켜고 끄는 방법입니다. 설정 파일의 역할과 확인 명령을 확실히 익혀 두세요.",

  sections: [
    { title: "네트워크 설정에 필요한 정보", html: String.raw`
<table>
<tr><th>항목</th><th>뜻</th></tr>
<tr><td>IP 주소</td><td>내 컴퓨터의 주소</td></tr>
<tr><td>서브넷 마스크</td><td>같은 네트워크의 범위</td></tr>
<tr><td>게이트웨이</td><td>다른 네트워크로 나가는 출구</td></tr>
<tr><td>DNS 서버</td><td>도메인 이름을 IP 주소로 바꿔 주는 서버</td></tr>
</table>` },

    { title: "설정 파일", html: String.raw`
<table>
<tr><th>파일</th><th>역할</th></tr>
<tr><td><code>/etc/sysconfig/network-scripts/ifcfg-이름</code></td><td>레드햇 계열 8까지의 랜카드별 설정</td></tr>
<tr><td><code>/etc/netplan/*.yaml</code></td><td>우분투 18.04 이후의 네트워크 설정</td></tr>
<tr><td><code>/etc/resolv.conf</code></td><td><b>DNS 서버</b> 주소. <code>nameserver 8.8.8.8</code></td></tr>
<tr><td><code>/etc/hosts</code></td><td>IP 주소와 호스트 이름을 직접 짝지은 목록</td></tr>
<tr><td><code>/etc/nsswitch.conf</code></td><td>이름을 찾을 때 hosts 파일과 DNS 중 무엇을 먼저 볼지</td></tr>
<tr><td><code>/etc/hostname</code></td><td>호스트 이름</td></tr>
<tr><td><code>/etc/services</code></td><td>서비스와 포트 번호 목록</td></tr>
</table>
<p>ifcfg 파일의 예입니다.</p>
<pre>DEVICE=eth0
ONBOOT=yes
BOOTPROTO=none
IPADDR=192.168.0.10
NETMASK=255.255.255.0
GATEWAY=192.168.0.1
DNS1=8.8.8.8</pre>
<table>
<tr><th>항목</th><th>뜻</th></tr>
<tr><td><code>ONBOOT</code></td><td>부팅할 때 자동으로 켤지</td></tr>
<tr><td><code>BOOTPROTO</code></td><td><code>dhcp</code>는 자동 할당, <code>none</code>이나 <code>static</code>은 직접 지정</td></tr>
</table>` },

    { title: "주소와 경로 설정 명령", html: String.raw`
<table>
<tr><th>하는 일</th><th>예전 명령</th><th>요즘 명령(iproute2)</th></tr>
<tr><td>주소 보기</td><td><code>ifconfig</code></td><td><code>ip addr</code></td></tr>
<tr><td>주소 설정</td><td><code>ifconfig eth0 192.168.0.10 netmask 255.255.255.0 up</code></td><td><code>ip addr add 192.168.0.10/24 dev eth0</code></td></tr>
<tr><td>랜카드 켜기</td><td><code>ifconfig eth0 up</code></td><td><code>ip link set eth0 up</code></td></tr>
<tr><td>경로 보기</td><td><code>route -n</code></td><td><code>ip route</code></td></tr>
<tr><td>기본 게이트웨이 추가</td><td><code>route add default gw 192.168.0.1</code></td><td><code>ip route add default via 192.168.0.1</code></td></tr>
<tr><td>ARP 목록 보기</td><td><code>arp -a</code></td><td><code>ip neigh</code></td></tr>
</table>
<p class="point">명령으로 바꾼 설정은 <b>재부팅하면 사라집니다.</b> 계속 쓰려면 설정 파일이나 <code>nmcli</code>로 저장합니다. <code>nmtui</code>는 텍스트 화면에서 메뉴로 설정하는 도구입니다.</p>` },

    { title: "연결 확인 명령", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>ping -c 4 주소</code></td><td>응답이 오는지 4번 확인</td></tr>
<tr><td><code>traceroute 주소</code></td><td>목적지까지 거치는 <b>경로</b> 보기</td></tr>
<tr><td><code>nslookup 도메인</code></td><td>DNS 조회</td></tr>
<tr><td><code>dig 도메인</code></td><td>DNS를 자세히 조회</td></tr>
<tr><td><code>host 도메인</code></td><td>DNS를 간단히 조회</td></tr>
<tr><td><code>netstat</code> / <code>ss</code></td><td>연결 상태와 열린 포트 보기</td></tr>
<tr><td><code>ethtool eth0</code></td><td>랜카드의 속도와 연결 상태</td></tr>
<tr><td><code>tcpdump</code></td><td>오가는 패킷 살펴보기</td></tr>
</table>
<table>
<tr><th>netstat 옵션</th><th>뜻</th></tr>
<tr><td><code>-a</code></td><td>모든 소켓</td></tr>
<tr><td><code>-n</code></td><td>이름 대신 <b>숫자</b>로 표시</td></tr>
<tr><td><code>-t</code> / <code>-u</code></td><td>TCP / UDP</td></tr>
<tr><td><code>-l</code></td><td>연결을 기다리는(LISTEN) 것만</td></tr>
<tr><td><code>-p</code></td><td>프로세스의 PID와 이름</td></tr>
<tr><td><code>-r</code></td><td>라우팅 테이블</td></tr>
<tr><td><code>-i</code></td><td>랜카드별 통계</td></tr>
</table>
<pre># netstat -antp        # 모든 TCP 연결을 숫자와 프로세스로 표시</pre>` },

    { title: "서비스 켜고 끄기", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>systemctl start httpd</code></td><td>지금 시작</td></tr>
<tr><td><code>systemctl stop httpd</code></td><td>지금 중지</td></tr>
<tr><td><code>systemctl restart httpd</code></td><td>다시 시작</td></tr>
<tr><td><code>systemctl reload httpd</code></td><td>멈추지 않고 설정만 다시 읽기</td></tr>
<tr><td><code>systemctl status httpd</code></td><td>상태 보기</td></tr>
<tr><td><code>systemctl enable httpd</code></td><td><b>부팅할 때</b> 자동 시작</td></tr>
<tr><td><code>systemctl disable httpd</code></td><td>자동 시작 해제</td></tr>
<tr><td><code>systemctl is-enabled httpd</code></td><td>자동 시작 여부 확인</td></tr>
</table>
<p>예전 방식에서는 <code>service httpd start</code>로 시작하고 <code>chkconfig httpd on</code>으로 자동 시작을 설정했습니다.</p>
<p class="point"><code>start</code>는 지금만, <code>enable</code>은 다음 부팅부터입니다. 둘 다 하려면 <code>systemctl enable --now httpd</code>를 씁니다.</p>` },

    { title: "서비스별 설정 파일", html: String.raw`
<table>
<tr><th>서비스</th><th>설정 파일</th></tr>
<tr><td>Apache</td><td><code>/etc/httpd/conf/httpd.conf</code></td></tr>
<tr><td>SSH 서버</td><td><code>/etc/ssh/sshd_config</code></td></tr>
<tr><td>FTP(vsftpd)</td><td><code>/etc/vsftpd/vsftpd.conf</code></td></tr>
<tr><td>DNS(BIND)</td><td><code>/etc/named.conf</code></td></tr>
<tr><td>Samba</td><td><code>/etc/samba/smb.conf</code></td></tr>
<tr><td>NFS</td><td><code>/etc/exports</code></td></tr>
<tr><td>sendmail</td><td><code>/etc/mail/sendmail.cf</code></td></tr>
</table>
<table>
<tr><th>Apache 항목</th><th>뜻</th></tr>
<tr><td><code>DocumentRoot</code></td><td>웹 문서를 두는 디렉터리. 기본값 <code>/var/www/html</code></td></tr>
<tr><td><code>Listen</code></td><td>사용할 포트. 기본값 80</td></tr>
<tr><td><code>ServerName</code></td><td>서버의 도메인 이름</td></tr>
<tr><td><code>DirectoryIndex</code></td><td>디렉터리로 접속했을 때 보여 줄 파일</td></tr>
</table>` },

    { title: "NFS 공유 설정하기", html: String.raw`
<pre># vi /etc/exports
/data   192.168.0.0/24(rw,sync,no_root_squash)

# exportfs -ra                               # 설정 다시 적용
$ showmount -e 서버                          # 공유 목록 보기
# mount -t nfs 서버:/data /mnt               # 클라이언트에서 연결</pre>
<table>
<tr><th>옵션</th><th>뜻</th></tr>
<tr><td><code>ro</code> / <code>rw</code></td><td>읽기 전용 / 읽기와 쓰기</td></tr>
<tr><td><code>root_squash</code></td><td>클라이언트의 root를 권한이 낮은 사용자로 취급. 기본값</td></tr>
<tr><td><code>no_root_squash</code></td><td>클라이언트의 root를 그대로 인정. 보안에 주의</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "DNS 서버의 주소를 적는 파일은?",
      options: ["/etc/hosts","/etc/services","/etc/resolv.conf","/etc/hostname"], answer: 2,
      why: "/etc/resolv.conf의 nameserver 항목에 적습니다. /etc/hosts는 이름과 IP를 직접 짝지은 목록입니다." },
    { q: "httpd 서비스를 부팅할 때 자동으로 시작하게 하는 명령은?",
      options: ["systemctl start httpd","systemctl enable httpd","systemctl reload httpd","systemctl status httpd"], answer: 1,
      why: "enable은 부팅할 때 자동 시작, start는 지금 시작입니다." },
    { q: "목적지까지 거치는 경로를 확인하는 명령은?",
      options: ["ping","nslookup","ethtool","traceroute"], answer: 3,
      why: "traceroute는 중간에 거치는 라우터를 차례로 보여 줍니다." },
    { q: "ifcfg 파일에서 IP 주소를 자동으로 할당받게 하는 설정은?",
      options: ["BOOTPROTO=dhcp","BOOTPROTO=static","ONBOOT=yes","GATEWAY=dhcp"], answer: 0,
      why: "BOOTPROTO가 할당 방식입니다. ONBOOT는 부팅할 때 켤지를 정합니다." },
    { q: "NFS에서 공유할 디렉터리를 설정하는 파일은?",
      options: ["/etc/fstab","/etc/nfs.txt","/etc/exports","/etc/samba/smb.conf"], answer: 2,
      why: "/etc/exports에 적고 exportfs -ra로 적용합니다." },
    { q: "기본 게이트웨이를 192.168.0.1로 추가하는 명령은?",
      options: ["route del default gw 192.168.0.1","ip addr add 192.168.0.1/24 dev eth0","arp -a 192.168.0.1","ip route add default via 192.168.0.1"], answer: 3,
      why: "ip route add default via 주소, 또는 route add default gw 주소를 씁니다." },
  ],
};
