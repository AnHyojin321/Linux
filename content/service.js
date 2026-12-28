LESSONS["service"] = {
  summary: "인터넷에서 쓰는 서비스와 이를 제공하는 프로그램입니다. 메일의 구성 요소, FTP의 두 가지 모드, ssh 사용법을 확실히 익혀 두세요.",

  sections: [
    { title: "서비스 한눈에 보기", html: String.raw`
<table>
<tr><th>서비스</th><th>하는 일</th><th>대표 프로그램</th></tr>
<tr><td>웹(WWW)</td><td>웹 페이지 제공</td><td>Apache(httpd), Nginx</td></tr>
<tr><td>메일</td><td>전자우편 전송과 수신</td><td>sendmail, postfix, dovecot</td></tr>
<tr><td>FTP</td><td>파일 전송</td><td>vsftpd, ProFTPD</td></tr>
<tr><td>SSH</td><td><b>암호화된</b> 원격 접속</td><td>OpenSSH(sshd)</td></tr>
<tr><td>Telnet</td><td>암호화되지 않는 원격 접속</td><td>telnetd</td></tr>
<tr><td>DNS</td><td>도메인 이름과 IP 주소를 서로 변환</td><td>BIND(named)</td></tr>
<tr><td>DHCP</td><td>IP 주소를 자동으로 할당</td><td>dhcpd</td></tr>
<tr><td>NFS</td><td>유닉스, 리눅스 사이의 디렉터리 공유</td><td>nfsd</td></tr>
<tr><td>Samba</td><td><b>윈도와</b> 파일, 프린터 공유</td><td>smbd, nmbd</td></tr>
<tr><td>NIS</td><td>여러 서버의 계정 정보를 통합 관리</td><td>ypserv</td></tr>
<tr><td>프록시</td><td>요청을 대신 전달하고 결과를 저장</td><td>Squid</td></tr>
<tr><td>VNC</td><td>원격 컴퓨터의 화면을 보며 조작</td><td>TigerVNC</td></tr>
</table>` },

    { title: "웹", html: String.raw`
<p>1989년 유럽 입자 물리 연구소(CERN)의 <b>팀 버너스 리</b>가 제안했습니다. <b>HTTP</b>로 통신하고 문서는 <b>HTML</b>로 작성합니다.</p>
<table>
<tr><th>상태 코드</th><th>뜻</th></tr>
<tr><td>200</td><td>성공</td></tr>
<tr><td>301</td><td>주소가 영구적으로 바뀜</td></tr>
<tr><td>403</td><td>접근 권한 없음</td></tr>
<tr><td>404</td><td>페이지를 찾을 수 없음</td></tr>
<tr><td>500</td><td>서버 내부 오류</td></tr>
</table>` },

    { title: "메일", html: String.raw`
<table>
<tr><th>구성</th><th>역할</th><th>예</th></tr>
<tr><td>MUA</td><td>사용자가 메일을 쓰고 읽는 프로그램</td><td>Thunderbird, mutt</td></tr>
<tr><td>MTA</td><td>메일을 다른 서버로 <b>전송</b></td><td>sendmail, postfix, qmail</td></tr>
<tr><td>MDA</td><td>도착한 메일을 사용자의 <b>메일함에 저장</b></td><td>procmail</td></tr>
</table>
<table>
<tr><th>프로토콜</th><th>포트</th><th>역할</th></tr>
<tr><td>SMTP</td><td>25</td><td>메일 <b>보내기</b>와 서버 간 전송</td></tr>
<tr><td>POP3</td><td>110</td><td>메일을 내려받기. 보통 서버에서 삭제</td></tr>
<tr><td>IMAP</td><td>143</td><td>메일을 <b>서버에 둔 채로</b> 읽고 관리</td></tr>
</table>` },

    { title: "FTP", html: String.raw`
<p>연결을 두 개 사용합니다. <b>21번</b>은 명령을 주고받는 제어용입니다.</p>
<table>
<tr><th>모드</th><th>데이터 연결 방식</th></tr>
<tr><td>능동(Active)</td><td>서버가 <b>20번</b> 포트에서 클라이언트로 연결</td></tr>
<tr><td>수동(Passive)</td><td>클라이언트가 서버의 <b>1024번 이후</b> 임의 포트로 연결. 방화벽 안에서 유리</td></tr>
</table>
<table>
<tr><th>ftp 명령</th><th>하는 일</th></tr>
<tr><td><code>get</code> / <code>mget</code></td><td>파일 하나 / 여러 개 내려받기</td></tr>
<tr><td><code>put</code> / <code>mput</code></td><td>파일 하나 / 여러 개 올리기</td></tr>
<tr><td><code>binary</code> / <code>ascii</code></td><td>전송 방식 바꾸기. 실행 파일이나 이미지는 binary</td></tr>
<tr><td><code>hash</code></td><td>전송 과정을 <code>#</code>으로 표시</td></tr>
<tr><td><code>prompt</code></td><td>여러 파일을 전송할 때 하나씩 확인할지 전환</td></tr>
<tr><td><code>lcd</code></td><td><b>내 컴퓨터</b>의 작업 디렉터리 바꾸기</td></tr>
<tr><td><code>bye</code></td><td>끝내기</td></tr>
</table>
<p>계정 없이 <code>anonymous</code>로 접속하는 것을 익명 FTP라고 합니다.</p>` },

    { title: "SSH", html: String.raw`
<pre>$ ssh yuni@server                    # 접속
$ ssh -l yuni server                 # 위와 같은 뜻
$ ssh -p 2222 yuni@server            # 포트 지정
$ scp a.txt yuni@server:/tmp         # 파일 복사 (포트 지정은 대문자 -P)
$ sftp yuni@server                   # ftp처럼 파일 전송</pre>
<table>
<tr><th>암호 없이 키로 접속하기</th><th>설명</th></tr>
<tr><td><code>ssh-keygen</code></td><td>개인 키와 공개 키 만들기</td></tr>
<tr><td><code>ssh-copy-id yuni@server</code></td><td>공개 키를 서버에 등록</td></tr>
<tr><td><code>~/.ssh/authorized_keys</code></td><td>서버에서 허용할 <b>공개 키</b>를 저장하는 파일</td></tr>
<tr><td><code>~/.ssh/known_hosts</code></td><td>접속했던 서버의 호스트 키</td></tr>
</table>
<p class="point">Telnet은 암호까지 <b>그대로</b> 전송되므로 원격 접속에는 SSH를 씁니다. 개인 키는 다른 사람에게 주면 안 됩니다.</p>` },

    { title: "NFS와 Samba", html: String.raw`
<table>
<tr><th>구분</th><th>NFS</th><th>Samba</th></tr>
<tr><td>주로 연결하는 대상</td><td>유닉스, 리눅스끼리</td><td>윈도와 리눅스</td></tr>
<tr><td>프로토콜</td><td>RPC 기반(<code>rpcbind</code> 필요)</td><td>SMB/CIFS</td></tr>
<tr><td>설정 파일</td><td><code>/etc/exports</code></td><td><code>/etc/samba/smb.conf</code></td></tr>
<tr><td>접속</td><td><code>mount -t nfs 서버:/data /mnt</code></td><td><code>smbclient</code>, <code>mount -t cifs</code></td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "윈도와 리눅스 사이에 파일과 프린터를 공유하는 서비스는?",
      options: ["NFS","Samba","NIS","DHCP"], answer: 1,
      why: "Samba는 SMB/CIFS 프로토콜을 씁니다. NFS는 주로 유닉스 계열끼리 사용합니다." },
    { q: "메일을 서버에 둔 채로 읽고 관리하는 프로토콜은?",
      options: ["SMTP","POP3","SNMP","IMAP"], answer: 3,
      why: "IMAP(143번)입니다. POP3는 보통 메일을 내려받고 서버에서 지웁니다." },
    { q: "능동(Active) 모드 FTP에서 서버가 데이터 전송에 쓰는 포트는?",
      options: ["20","21","22","1024 이후 임의 포트"], answer: 0,
      why: "능동 모드의 데이터는 20번, 제어는 21번입니다. 수동 모드가 임의 포트를 씁니다." },
    { q: "ftp에서 여러 파일을 한 번에 내려받는 명령은?",
      options: ["get","put","mget","mput"], answer: 2,
      why: "m은 multiple, get은 내려받기입니다." },
    { q: "키로 접속할 때 서버에서 허용할 공개 키를 저장하는 파일은?",
      options: ["~/.ssh/known_hosts","~/.ssh/authorized_keys","~/.ssh/id_rsa","/etc/ssh/ssh_config"], answer: 1,
      why: "authorized_keys입니다. id_rsa는 개인 키, known_hosts는 접속했던 서버의 키입니다." },
    { q: "메일 서버 사이에서 메일을 전송하는 프로그램을 뜻하는 말은?",
      options: ["MUA","MDA","MIME","MTA"], answer: 3,
      why: "MTA(Mail Transfer Agent)이며 sendmail과 postfix가 대표적입니다." },
  ],
};
