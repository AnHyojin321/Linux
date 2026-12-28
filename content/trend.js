LESSONS["trend"] = {
  summary: "리눅스가 쓰이는 분야와 관련 기술의 흐름입니다. 클러스터의 종류, 클라우드 서비스 모델, 모바일 운영체제를 구분해 두세요.",

  sections: [
    { title: "클러스터", html: String.raw`
<p>여러 컴퓨터를 묶어 <b>하나처럼</b> 쓰는 기술입니다.</p>
<table>
<tr><th>종류</th><th>목적</th><th>예</th></tr>
<tr><td>고계산용(HPC)</td><td>큰 계산을 나눠 처리해 <b>성능</b> 향상. 병렬 처리</td><td>베오울프(Beowulf) 클러스터, 슈퍼컴퓨터</td></tr>
<tr><td>부하 분산</td><td>많은 요청을 여러 서버에 <b>나눠</b> 처리</td><td>LVS</td></tr>
<tr><td>고가용성(HA)</td><td>한 서버가 고장 나도 다른 서버가 <b>이어서</b> 서비스</td><td>Pacemaker, Heartbeat</td></tr>
</table>
<table>
<tr><th>LVS 방식</th><th>응답이 나가는 길</th></tr>
<tr><td>NAT</td><td>요청과 응답이 모두 부하 분산기를 거침</td></tr>
<tr><td>직접 라우팅(DR)</td><td>응답은 실제 서버가 사용자에게 바로 보냄</td></tr>
<tr><td>IP 터널링</td><td>떨어진 네트워크의 서버로 전달하고, 응답은 서버가 바로 보냄</td></tr>
</table>` },

    { title: "클라우드 컴퓨팅", html: String.raw`
<p>필요한 자원을 인터넷으로 빌려 쓰는 방식입니다.</p>
<table>
<tr><th>모델</th><th>빌려 쓰는 것</th><th>예</th></tr>
<tr><td>IaaS</td><td><b>서버, 저장소, 네트워크</b> 같은 기반 시설</td><td>Amazon EC2</td></tr>
<tr><td>PaaS</td><td>프로그램을 개발하고 실행할 <b>플랫폼</b></td><td>Google App Engine, Heroku</td></tr>
<tr><td>SaaS</td><td>완성된 <b>소프트웨어</b></td><td>Gmail, Google Docs</td></tr>
</table>
<table>
<tr><th>형태</th><th>설명</th></tr>
<tr><td>퍼블릭</td><td>여러 고객이 함께 쓰는 공개 클라우드</td></tr>
<tr><td>프라이빗</td><td>한 조직만 쓰는 클라우드</td></tr>
<tr><td>하이브리드</td><td>퍼블릭과 프라이빗을 함께 사용</td></tr>
</table>
<p class="point">직접 관리하는 범위는 <b>IaaS &gt; PaaS &gt; SaaS</b> 순으로 넓습니다.</p>` },

    { title: "빅데이터", html: String.raw`
<p>기존 방식으로 다루기 어려울 만큼 큰 데이터를 모으고 분석하는 기술입니다. 특징은 <b>규모(Volume), 속도(Velocity), 다양성(Variety)</b>의 3V로 설명합니다.</p>
<table>
<tr><th>이름</th><th>역할</th></tr>
<tr><td>하둡(Hadoop)</td><td>여러 서버에서 큰 데이터를 나눠 처리하는 자바 기반 프레임워크</td></tr>
<tr><td>HDFS</td><td>하둡의 <b>분산 저장</b> 파일 시스템</td></tr>
<tr><td>맵리듀스(MapReduce)</td><td>하둡의 <b>분산 처리</b> 방식</td></tr>
<tr><td>NoSQL</td><td>관계형 구조에 얽매이지 않는 데이터베이스. MongoDB, Cassandra, HBase</td></tr>
<tr><td>R</td><td>통계 분석과 그래프에 쓰는 언어</td></tr>
</table>` },

    { title: "임베디드와 모바일", html: String.raw`
<p>임베디드 시스템은 특정한 기능을 하도록 기기에 넣은 컴퓨터입니다. 리눅스는 무료이고 필요한 기능만 골라 넣을 수 있어 많이 쓰입니다.</p>
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>안드로이드(Android)</td><td>구글이 이끄는 리눅스 커널 기반 모바일 운영체제</td></tr>
<tr><td>타이젠(Tizen)</td><td>삼성전자와 인텔이 주도해 시작. TV와 시계 등에 사용</td></tr>
<tr><td>webOS</td><td>Palm이 개발하고 현재 LG전자가 TV 등에 사용</td></tr>
<tr><td>미고(MeeGo)</td><td>인텔의 모블린과 노키아의 마에모를 합친 운영체제</td></tr>
<tr><td>QNX</td><td>자동차에 많이 쓰는 실시간 운영체제. <b>리눅스 기반이 아님</b></td></tr>
<tr><td>iOS</td><td>애플의 모바일 운영체제. <b>리눅스 기반이 아님</b></td></tr>
</table>
<p>차량용 인포테인먼트(<b>IVI</b>)는 자동차에서 정보와 오락을 함께 제공하는 시스템입니다. 관련 표준을 만들던 단체가 <b>GENIVI</b>이며, 지금은 COVESA로 이름을 바꿨습니다.</p>` },

    { title: "사물 인터넷과 소형 컴퓨터", html: String.raw`
<p><b>사물 인터넷(IoT)</b>은 센서와 통신 기능을 넣은 사물이 인터넷으로 정보를 주고받는 기술입니다.</p>
<table>
<tr><th>이름</th><th>설명</th></tr>
<tr><td>라즈베리 파이</td><td>영국 재단이 교육용으로 만든 <b>소형 컴퓨터</b>. 리눅스를 설치해 사용</td></tr>
<tr><td>아두이노</td><td>센서와 모터를 제어하는 <b>마이크로컨트롤러 보드</b>. 보통 운영체제 없이 동작</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "한 서버에 장애가 나도 다른 서버가 서비스를 이어받는 클러스터는?",
      options: ["고가용성 클러스터","고계산용 클러스터","베오울프 클러스터","부하 분산 클러스터"], answer: 0,
      why: "고가용성(HA) 클러스터입니다. 고계산용은 성능, 부하 분산은 요청 나누기가 목적입니다." },
    { q: "서버와 저장소 같은 기반 시설을 빌려주는 클라우드 모델은?",
      options: ["SaaS","PaaS","하이브리드","IaaS"], answer: 3,
      why: "IaaS(Infrastructure as a Service)입니다." },
    { q: "하둡에서 분산 저장을 맡는 것은?",
      options: ["MapReduce","HDFS","NoSQL","R"], answer: 1,
      why: "HDFS는 저장, 맵리듀스는 처리를 맡습니다." },
    { q: "리눅스 커널 기반이 아닌 운영체제는?",
      options: ["안드로이드","타이젠","iOS","webOS"], answer: 2,
      why: "iOS는 애플의 다윈(Darwin)을 바탕으로 합니다." },
    { q: "자동차에서 정보와 오락 기능을 함께 제공하는 시스템을 뜻하는 말은?",
      options: ["IVI","IoT","HPC","LVS"], answer: 0,
      why: "IVI(In-Vehicle Infotainment)입니다." },
  ],
};
