LESSONS["package-use"] = {
  summary: "패키지를 설치하고, 조회하고, 지우는 명령입니다. rpm의 질의 옵션과 yum, apt 명령, 소스 설치 순서를 확실히 익혀 두세요.",

  sections: [
    { title: "rpm: 설치와 삭제", html: String.raw`
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>rpm -ivh pkg.rpm</code></td><td>설치. <code>v</code>는 자세히, <code>h</code>는 진행 막대 표시</td></tr>
<tr><td><code>rpm -Uvh pkg.rpm</code></td><td>업그레이드. <b>없으면 새로 설치</b></td></tr>
<tr><td><code>rpm -Fvh pkg.rpm</code></td><td>업그레이드. <b>이미 설치된 경우에만</b></td></tr>
<tr><td><code>rpm -e pkg</code></td><td>삭제(erase)</td></tr>
</table>
<table>
<tr><th>추가 옵션</th><th>뜻</th></tr>
<tr><td><code>--nodeps</code></td><td>의존성을 무시</td></tr>
<tr><td><code>--force</code></td><td>이미 있어도 강제로 설치</td></tr>
<tr><td><code>--test</code></td><td>실제로 설치하지 않고 문제만 확인</td></tr>
</table>
<p class="point">설치할 때는 <b>파일 이름</b>(<code>httpd-2.4.37-51.el8.x86_64.rpm</code>), 삭제하거나 조회할 때는 <b>패키지 이름</b>(<code>httpd</code>)을 씁니다.</p>` },

    { title: "rpm: 조회와 검증", html: String.raw`
<table>
<tr><th>명령</th><th>보여 주는 것</th></tr>
<tr><td><code>rpm -qa</code></td><td>설치된 <b>모든</b> 패키지(all)</td></tr>
<tr><td><code>rpm -qi httpd</code></td><td>패키지 정보(info)</td></tr>
<tr><td><code>rpm -ql httpd</code></td><td>패키지가 설치한 파일 <b>목록</b>(list)</td></tr>
<tr><td><code>rpm -qf /etc/passwd</code></td><td>그 <b>파일</b>이 속한 패키지(file)</td></tr>
<tr><td><code>rpm -qc httpd</code></td><td>설정 파일(config)</td></tr>
<tr><td><code>rpm -qd httpd</code></td><td>문서 파일(doc)</td></tr>
<tr><td><code>rpm -qR httpd</code></td><td>필요한 의존성(requires)</td></tr>
<tr><td><code>rpm -qip pkg.rpm</code></td><td>아직 설치하지 않은 rpm 파일의 정보(package)</td></tr>
<tr><td><code>rpm -V httpd</code></td><td>설치 뒤에 <b>바뀐 파일</b> 검증(verify)</td></tr>
</table>
<p><code>rpm -V</code> 결과에서 <code>S</code>는 크기, <code>M</code>은 권한, <code>5</code>는 체크섬, <code>U</code>는 소유자, <code>G</code>는 그룹, <code>T</code>는 수정 시각이 바뀌었다는 뜻입니다.</p>` },

    { title: "yum과 dnf", html: String.raw`
<p>RHEL 8부터는 <code>dnf</code>가 기본이고, <code>yum</code>은 <code>dnf</code>로 연결됩니다. 사용법은 거의 같습니다.</p>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>yum install httpd</code></td><td>설치. <code>-y</code>는 모든 질문에 yes</td></tr>
<tr><td><code>yum remove httpd</code></td><td>삭제</td></tr>
<tr><td><code>yum update</code></td><td>업데이트. 이름을 적으면 그 패키지만</td></tr>
<tr><td><code>yum check-update</code></td><td>업데이트할 것이 있는지 확인</td></tr>
<tr><td><code>yum list installed</code></td><td>설치된 목록</td></tr>
<tr><td><code>yum info httpd</code></td><td>패키지 정보</td></tr>
<tr><td><code>yum search web</code></td><td>이름과 설명에서 검색</td></tr>
<tr><td><code>yum provides /usr/bin/vim</code></td><td>그 파일을 제공하는 패키지 찾기</td></tr>
<tr><td><code>yum groupinstall "Development Tools"</code></td><td>관련 패키지를 그룹으로 설치</td></tr>
<tr><td><code>yum history</code></td><td>작업 기록</td></tr>
<tr><td><code>yum clean all</code></td><td>저장된 캐시 삭제</td></tr>
</table>
<p>저장소 설정 파일은 <code>/etc/yum.repos.d/</code> 디렉터리의 <b><code>.repo</code></b> 파일입니다.</p>` },

    { title: "dpkg와 apt", html: String.raw`
<table>
<tr><th>dpkg 명령</th><th>하는 일</th></tr>
<tr><td><code>dpkg -i pkg.deb</code></td><td>설치</td></tr>
<tr><td><code>dpkg -r pkg</code></td><td>삭제. <b>설정 파일은 남김</b></td></tr>
<tr><td><code>dpkg -P pkg</code></td><td>설정 파일까지 삭제(purge)</td></tr>
<tr><td><code>dpkg -l</code></td><td>설치된 패키지 목록</td></tr>
<tr><td><code>dpkg -L pkg</code></td><td>패키지가 설치한 파일 목록</td></tr>
<tr><td><code>dpkg -S /bin/ls</code></td><td>그 파일이 속한 패키지</td></tr>
</table>
<table>
<tr><th>apt-get 명령</th><th>하는 일</th></tr>
<tr><td><code>apt-get update</code></td><td>패키지 <b>목록</b> 갱신</td></tr>
<tr><td><code>apt-get upgrade</code></td><td>설치된 패키지를 새 버전으로</td></tr>
<tr><td><code>apt-get install pkg</code></td><td>설치</td></tr>
<tr><td><code>apt-get remove pkg</code></td><td>삭제. 설정 파일은 남김</td></tr>
<tr><td><code>apt-get purge pkg</code></td><td>설정 파일까지 삭제</td></tr>
<tr><td><code>apt-get autoremove</code></td><td>더는 필요 없는 의존 패키지 삭제</td></tr>
<tr><td><code>apt-get clean</code></td><td>내려받은 패키지 파일 삭제</td></tr>
<tr><td><code>apt-cache search word</code></td><td>패키지 검색</td></tr>
</table>
<p class="point"><code>apt-get update</code>는 <b>목록만</b> 새로 받습니다. 실제 업그레이드는 <code>upgrade</code>입니다. 저장소 주소는 <code>/etc/apt/sources.list</code>에 있습니다.</p>` },

    { title: "rpm과 dpkg 짝지어 외우기", html: String.raw`
<table>
<tr><th>하는 일</th><th>rpm</th><th>dpkg</th></tr>
<tr><td>설치</td><td><code>-i</code></td><td><code>-i</code></td></tr>
<tr><td>삭제</td><td><code>-e</code></td><td><code>-r</code>, <code>-P</code></td></tr>
<tr><td>전체 목록</td><td><code>-qa</code></td><td><code>-l</code></td></tr>
<tr><td>설치한 파일 목록</td><td><code>-ql</code></td><td><code>-L</code></td></tr>
<tr><td>파일이 속한 패키지</td><td><code>-qf</code></td><td><code>-S</code></td></tr>
</table>` },

    { title: "소스로 설치하기", html: String.raw`
<pre>$ tar xzvf app-1.0.tar.gz
$ cd app-1.0
$ ./configure --prefix=/usr/local/app
$ make
# make install</pre>
<table>
<tr><th>단계</th><th>하는 일</th></tr>
<tr><td><code>./configure</code></td><td>시스템 환경을 검사하고 <b>Makefile</b>을 만듦. <code>--prefix</code>는 설치할 위치</td></tr>
<tr><td><code>make</code></td><td>Makefile에 따라 <b>컴파일</b></td></tr>
<tr><td><code>make install</code></td><td>만들어진 파일을 설치 위치로 복사</td></tr>
<tr><td><code>make clean</code></td><td>컴파일하면서 생긴 파일 삭제</td></tr>
</table>
<p>요즘에는 <code>configure</code> 대신 <code>cmake</code>를 쓰는 프로그램도 많습니다. 여러 운영체제용 빌드 파일을 만들 수 있습니다.</p>` },

    { title: "공유 라이브러리", html: String.raw`
<p>여러 프로그램이 함께 쓰는 코드이며 파일 이름에 <code>.so</code>가 붙습니다.</p>
<table>
<tr><th>이름</th><th>역할</th></tr>
<tr><td><code>ldd /bin/ls</code></td><td>프로그램이 쓰는 공유 라이브러리 보기</td></tr>
<tr><td><code>/etc/ld.so.conf</code></td><td>라이브러리를 찾을 디렉터리 설정</td></tr>
<tr><td><code>ldconfig</code></td><td>설정을 읽어 캐시(<code>/etc/ld.so.cache</code>) 갱신</td></tr>
<tr><td><code>LD_LIBRARY_PATH</code></td><td>라이브러리를 먼저 찾을 위치를 정하는 환경 변수</td></tr>
</table>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "/etc/passwd 파일이 어느 패키지에 속하는지 확인하는 명령은?",
      options: ["rpm -ql /etc/passwd","rpm -qf /etc/passwd","rpm -qi /etc/passwd","rpm -V /etc/passwd"], answer: 1,
      why: "-qf는 파일이 속한 패키지, -ql은 패키지가 설치한 파일 목록입니다." },
    { q: "이미 설치된 패키지만 업그레이드하고, 없으면 설치하지 않는 rpm 옵션은?",
      options: ["-U","-i","-e","-F"], answer: 3,
      why: "-F(freshen)입니다. -U는 설치되어 있지 않으면 새로 설치합니다." },
    { q: "소스 설치에서 시스템 환경을 검사해 Makefile을 만드는 단계는?",
      options: ["./configure","make","make install","make clean"], answer: 0,
      why: "configure가 Makefile을 만들고, make가 이를 읽어 컴파일합니다." },
    { q: "데비안 계열에서 설정 파일까지 함께 삭제하는 명령은?",
      options: ["dpkg -r pkg","apt-get remove pkg","apt-get purge pkg","apt-get clean"], answer: 2,
      why: "purge(dpkg는 -P)입니다. remove와 -r은 설정 파일을 남깁니다." },
    { q: "yum의 저장소 설정 파일이 있는 디렉터리는?",
      options: ["/etc/apt","/etc/yum.repos.d","/var/cache/yum","/etc/rpm"], answer: 1,
      why: "/etc/yum.repos.d 안에 .repo 파일로 저장됩니다." },
    { q: "프로그램이 사용하는 공유 라이브러리를 확인하는 명령은?",
      options: ["ldconfig","lsmod","rpm -qa","ldd"], answer: 3,
      why: "ldd입니다. ldconfig는 라이브러리 캐시를 갱신합니다." },
  ],
};
