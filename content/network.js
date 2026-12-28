LESSONS["network"] = {
  summary: "컴퓨터가 서로 통신하는 원리입니다. OSI 7계층, IP 주소 클래스와 서브넷 계산, 주요 포트 번호를 확실히 익혀 두세요.",

  sections: [
    { title: "네트워크의 종류", html: String.raw`
<table>
<tr><th>구분</th><th>범위</th></tr>
<tr><td>LAN</td><td>건물이나 사무실 같은 가까운 거리</td></tr>
<tr><td>MAN</td><td>도시 규모</td></tr>
<tr><td>WAN</td><td>나라와 나라를 잇는 넓은 범위</td></tr>
</table>
<table>
<tr><th>연결 형태</th><th>특징</th></tr>
<tr><td>스타(성)형</td><td>중앙 장치에 모두 연결. 관리가 쉽지만 중앙이 고장 나면 전체가 멈춤</td></tr>
<tr><td>버스형</td><td>하나의 선에 모두 연결. 설치가 간단하지만 충돌이 많음</td></tr>
<tr><td>링형</td><td>고리 모양으로 연결. 토큰 링, FDDI가 사용</td></tr>
<tr><td>망(메시)형</td><td>서로 여러 경로로 연결. 장애에 강하지만 비용이 큼</td></tr>
</table>
<p><b>이더넷</b>은 LAN에서 가장 널리 쓰는 방식이고, 충돌을 감지하는 <b>CSMA/CD</b>를 사용합니다.</p>` },

    { title: "OSI 7계층", html: String.raw`
<table>
<tr><th>계층</th><th>이름</th><th>하는 일</th><th>데이터 단위</th><th>예</th></tr>
<tr><td>7</td><td>응용</td><td>사용자에게 서비스 제공</td><td>메시지</td><td>HTTP, FTP, SMTP</td></tr>
<tr><td>6</td><td>표현</td><td>형식 변환, 암호화, 압축</td><td>메시지</td><td>JPEG, ASCII</td></tr>
<tr><td>5</td><td>세션</td><td>연결을 맺고 유지하고 끊음</td><td>메시지</td><td>NetBIOS</td></tr>
<tr><td>4</td><td>전송</td><td>종단 간 신뢰성, 흐름 제어</td><td><b>세그먼트</b></td><td>TCP, UDP</td></tr>
<tr><td>3</td><td>네트워크</td><td>주소 지정과 <b>경로 선택</b></td><td><b>패킷</b></td><td>IP, ICMP, 라우터</td></tr>
<tr><td>2</td><td>데이터 링크</td><td>인접 장치 간 전송, 오류 검출</td><td><b>프레임</b></td><td>이더넷, 스위치, 브리지</td></tr>
<tr><td>1</td><td>물리</td><td>전기 신호로 전송</td><td><b>비트</b></td><td>케이블, 허브, 리피터</td></tr>
</table>
<p class="point">아래부터 <b>물, 데, 네, 전, 세, 표, 응</b>으로 외우세요. OSI 모델은 국제 표준화 기구(ISO)가 만들었습니다.</p>` },

    { title: "TCP/IP 4계층", html: String.raw`
<table>
<tr><th>TCP/IP</th><th>OSI</th><th>프로토콜</th></tr>
<tr><td>응용</td><td>5~7</td><td>HTTP, FTP, DNS, SSH</td></tr>
<tr><td>전송</td><td>4</td><td>TCP, UDP</td></tr>
<tr><td>인터넷</td><td>3</td><td>IP, ICMP, IGMP, ARP</td></tr>
<tr><td>네트워크 접근</td><td>1~2</td><td>이더넷</td></tr>
</table>
<table>
<tr><th>프로토콜</th><th>역할</th></tr>
<tr><td>ARP</td><td>IP 주소로 <b>MAC 주소</b>를 알아냄</td></tr>
<tr><td>RARP</td><td>MAC 주소로 IP 주소를 알아냄</td></tr>
<tr><td>ICMP</td><td>오류와 상태를 알림. <code>ping</code>이 사용</td></tr>
<tr><td>IGMP</td><td>멀티캐스트 그룹 관리</td></tr>
</table>` },

    { title: "TCP와 UDP", html: String.raw`
<table>
<tr><th>구분</th><th>TCP</th><th>UDP</th></tr>
<tr><td>연결</td><td>먼저 연결을 맺음(3-way handshake)</td><td>연결 없이 바로 보냄</td></tr>
<tr><td>신뢰성</td><td>순서와 도착을 보장</td><td>보장하지 않음</td></tr>
<tr><td>속도</td><td>상대적으로 느림</td><td>빠름</td></tr>
<tr><td>쓰는 곳</td><td>웹, 메일, 파일 전송</td><td>DNS 조회, 실시간 음성과 영상</td></tr>
</table>
<p>TCP 연결은 <b>SYN → SYN+ACK → ACK</b> 순서로 맺습니다.</p>` },

    { title: "IPv4 주소와 클래스", html: String.raw`
<table>
<tr><th>클래스</th><th>첫 번째 숫자</th><th>기본 서브넷 마스크</th><th>용도</th></tr>
<tr><td>A</td><td>1~126</td><td>255.0.0.0</td><td>대규모</td></tr>
<tr><td>B</td><td>128~191</td><td>255.255.0.0</td><td>중규모</td></tr>
<tr><td>C</td><td>192~223</td><td>255.255.255.0</td><td>소규모</td></tr>
<tr><td>D</td><td>224~239</td><td></td><td>멀티캐스트</td></tr>
<tr><td>E</td><td>240~255</td><td></td><td>연구용</td></tr>
</table>
<table>
<tr><th>사설 IP 대역</th><th>클래스</th></tr>
<tr><td>10.0.0.0 ~ 10.255.255.255</td><td>A</td></tr>
<tr><td>172.16.0.0 ~ 172.31.255.255</td><td>B</td></tr>
<tr><td>192.168.0.0 ~ 192.168.255.255</td><td>C</td></tr>
</table>
<p class="point"><b>127.0.0.1</b>은 자기 자신을 가리키는 루프백 주소입니다. IPv4는 <b>32비트</b>, IPv6는 <b>128비트</b>입니다.</p>` },

    { title: "서브넷 계산", html: String.raw`
<p><code>192.168.1.0/26</code>은 앞의 26비트가 네트워크 주소라는 뜻입니다.</p>
<table>
<tr><th>순서</th><th>계산</th></tr>
<tr><td>1. 호스트 비트</td><td>32 - 26 = 6비트</td></tr>
<tr><td>2. 주소 개수</td><td>2의 6제곱 = 64개</td></tr>
<tr><td>3. 쓸 수 있는 호스트</td><td>64 - 2 = <b>62개</b> (네트워크, 브로드캐스트 주소 제외)</td></tr>
<tr><td>4. 서브넷 마스크</td><td>256 - 64 = 192, 즉 255.255.255.<b>192</b></td></tr>
<tr><td>5. 첫 번째 서브넷</td><td>네트워크 192.168.1.0, 브로드캐스트 192.168.1.63</td></tr>
</table>
<table>
<tr><th>표기</th><th>마스크 끝자리</th><th>주소 수</th><th>호스트 수</th></tr>
<tr><td>/24</td><td>0</td><td>256</td><td>254</td></tr>
<tr><td>/25</td><td>128</td><td>128</td><td>126</td></tr>
<tr><td>/26</td><td>192</td><td>64</td><td>62</td></tr>
<tr><td>/27</td><td>224</td><td>32</td><td>30</td></tr>
<tr><td>/28</td><td>240</td><td>16</td><td>14</td></tr>
<tr><td>/29</td><td>248</td><td>8</td><td>6</td></tr>
<tr><td>/30</td><td>252</td><td>4</td><td>2</td></tr>
</table>` },

    { title: "주요 포트 번호", html: String.raw`
<table>
<tr><th>포트</th><th>서비스</th><th>포트</th><th>서비스</th></tr>
<tr><td>20</td><td>FTP 데이터</td><td>80</td><td>HTTP</td></tr>
<tr><td>21</td><td>FTP 제어</td><td>110</td><td>POP3</td></tr>
<tr><td>22</td><td>SSH</td><td>143</td><td>IMAP</td></tr>
<tr><td>23</td><td>Telnet</td><td>161</td><td>SNMP</td></tr>
<tr><td>25</td><td>SMTP</td><td>443</td><td>HTTPS</td></tr>
<tr><td>53</td><td>DNS</td><td>3306</td><td>MySQL</td></tr>
</table>
<p>0~1023번은 <b>잘 알려진 포트</b>이고, 리눅스에서는 <code>/etc/services</code> 파일에서 서비스와 포트를 볼 수 있습니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "OSI 7계층에서 경로를 선택하는 계층은?",
      options: ["전송 계층","데이터 링크 계층","세션 계층","네트워크 계층"], answer: 3,
      why: "3계층인 네트워크 계층입니다. IP와 라우터가 여기에 해당합니다." },
    { q: "192.168.1.0/27 네트워크에서 쓸 수 있는 호스트 수는?",
      options: ["30","32","62","14"], answer: 0,
      why: "호스트 비트가 5개라 주소는 32개이고, 네트워크와 브로드캐스트 주소를 빼면 30개입니다." },
    { q: "IP 주소로 MAC 주소를 알아내는 프로토콜은?",
      options: ["ICMP","RARP","ARP","IGMP"], answer: 2,
      why: "ARP입니다. RARP는 반대로 MAC 주소로 IP 주소를 알아냅니다." },
    { q: "C 클래스에 해당하는 IP 주소는?",
      options: ["10.1.1.1","203.0.113.5","172.16.0.1","230.0.0.1"], answer: 1,
      why: "C 클래스는 첫 숫자가 192~223입니다. 10은 A, 172는 B, 230은 D 클래스입니다." },
    { q: "전송 계층의 데이터 단위는?",
      options: ["비트","프레임","패킷","세그먼트"], answer: 3,
      why: "1계층 비트, 2계층 프레임, 3계층 패킷, 4계층 세그먼트입니다." },
    { q: "SMTP와 POP3의 포트 번호를 차례로 나열한 것은?",
      options: ["21, 110","25, 143","25, 110","53, 110"], answer: 2,
      why: "메일을 보내는 SMTP는 25, 받는 POP3는 110입니다. 143은 IMAP입니다." },
  ],
};
