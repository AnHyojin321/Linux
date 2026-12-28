LESSONS["package"] = {
  summary: "리눅스에서 프로그램을 배포하고 묶는 방식입니다. 패키지 관리 도구의 계열과 tar 옵션, 압축 형식을 확실히 익혀 두세요.",

  sections: [
    { title: "프로그램을 설치하는 두 가지 방법", html: String.raw`
<table>
<tr><th>구분</th><th>패키지</th><th>소스 컴파일</th></tr>
<tr><td>형태</td><td>미리 컴파일된 파일 묶음</td><td>소스 코드</td></tr>
<tr><td>설치</td><td>명령 한 번으로 간단</td><td>환경 설정, 컴파일, 설치를 직접</td></tr>
<tr><td>장점</td><td>빠르고, 업데이트와 삭제가 쉬움</td><td>원하는 기능과 위치를 고를 수 있음</td></tr>
<tr><td>단점</td><td>세부 옵션을 바꾸기 어려움</td><td>시간이 걸리고 관리가 번거로움</td></tr>
</table>
<p class="point"><b>의존성</b>은 어떤 패키지가 동작하려면 다른 패키지가 필요한 관계입니다. <code>dnf</code>나 <code>apt</code>는 의존성을 자동으로 해결하지만, <code>rpm</code>과 <code>dpkg</code>는 해결해 주지 않습니다.</p>` },

    { title: "패키지 관리 도구", html: String.raw`
<table>
<tr><th>계열</th><th>파일</th><th>기본 도구</th><th>의존성까지 해결하는 도구</th></tr>
<tr><td>레드햇</td><td><code>.rpm</code></td><td><code>rpm</code></td><td><code>yum</code>, <code>dnf</code></td></tr>
<tr><td>데비안</td><td><code>.deb</code></td><td><code>dpkg</code></td><td><code>apt</code>, <code>apt-get</code>, <code>aptitude</code></td></tr>
<tr><td>SUSE</td><td><code>.rpm</code></td><td><code>rpm</code></td><td><code>zypper</code>, <code>YaST</code></td></tr>
<tr><td>Arch</td><td><code>.pkg.tar.zst</code></td><td><code>pacman</code></td><td><code>pacman</code></td></tr>
</table>
<p><b>저장소(repository)</b>는 패키지를 모아 둔 서버입니다. <code>yum</code>과 <code>apt</code>는 저장소에서 필요한 패키지를 찾아 내려받습니다.</p>` },

    { title: "rpm 파일 이름 읽기", html: String.raw`
<pre>httpd-2.4.37-51.el8.x86_64.rpm</pre>
<table>
<tr><th>부분</th><th>뜻</th></tr>
<tr><td><code>httpd</code></td><td>패키지 이름</td></tr>
<tr><td><code>2.4.37</code></td><td>버전</td></tr>
<tr><td><code>51.el8</code></td><td>릴리스 번호. el8은 RHEL 8용</td></tr>
<tr><td><code>x86_64</code></td><td>하드웨어 구조</td></tr>
</table>
<p><code>noarch</code>는 하드웨어와 상관없이 쓸 수 있는 패키지, <code>src</code>는 소스 패키지입니다.</p>` },

    { title: "tar: 파일 묶기", html: String.raw`
<p><code>tar</code>는 여러 파일을 하나로 <b>묶는</b> 명령입니다. 압축은 옵션을 붙여 함께 합니다.</p>
<table>
<tr><th>옵션</th><th>뜻</th></tr>
<tr><td><code>c</code></td><td>묶기(create)</td></tr>
<tr><td><code>x</code></td><td>풀기(extract)</td></tr>
<tr><td><code>t</code></td><td>내용 목록 보기(list)</td></tr>
<tr><td><code>f</code></td><td>파일 이름 지정. <b>바로 뒤에</b> 파일 이름이 와야 함</td></tr>
<tr><td><code>v</code></td><td>과정 표시(verbose)</td></tr>
<tr><td><code>r</code></td><td>기존 묶음에 파일 추가</td></tr>
<tr><td><code>p</code></td><td>권한 유지</td></tr>
<tr><td><code>C</code></td><td>작업할 디렉터리 지정</td></tr>
<tr><td><code>z</code></td><td>gzip으로 압축</td></tr>
<tr><td><code>j</code></td><td>bzip2로 압축</td></tr>
<tr><td><code>J</code></td><td>xz로 압축</td></tr>
</table>
<pre>$ tar cvf docs.tar docs/             # 묶기만
$ tar czvf docs.tar.gz docs/         # 묶고 gzip 압축
$ tar xzvf docs.tar.gz               # 풀기
$ tar tvf docs.tar                   # 풀지 않고 목록만
$ tar xJvf src.tar.xz -C /usr/local/src</pre>
<p class="point">소문자 <code>z</code>는 gzip, 소문자 <code>j</code>는 bzip2, <b>대문자 <code>J</code>는 xz</b>입니다.</p>` },

    { title: "압축 명령", html: String.raw`
<table>
<tr><th>확장자</th><th>압축</th><th>풀기</th><th>내용 보기</th></tr>
<tr><td><code>.Z</code></td><td><code>compress</code></td><td><code>uncompress</code></td><td><code>zcat</code></td></tr>
<tr><td><code>.gz</code></td><td><code>gzip</code></td><td><code>gunzip</code>, <code>gzip -d</code></td><td><code>zcat</code></td></tr>
<tr><td><code>.bz2</code></td><td><code>bzip2</code></td><td><code>bunzip2</code>, <code>bzip2 -d</code></td><td><code>bzcat</code></td></tr>
<tr><td><code>.xz</code></td><td><code>xz</code></td><td><code>unxz</code>, <code>xz -d</code></td><td><code>xzcat</code></td></tr>
<tr><td><code>.zip</code></td><td><code>zip</code></td><td><code>unzip</code></td><td><code>unzip -l</code>(목록)</td></tr>
</table>
<p class="point">압축률은 보통 <b>xz &gt; bzip2 &gt; gzip &gt; compress</b> 순으로 좋습니다. <code>gzip</code>, <code>bzip2</code>, <code>xz</code>는 압축하면 원본을 압축 파일로 <b>바꾸고</b>, <code>zip</code>은 원본을 남깁니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "데비안 계열에서 의존성까지 해결하며 패키지를 설치하는 도구는?",
      options: ["rpm","dpkg","apt-get","dnf"], answer: 2,
      why: "dpkg는 데비안 계열의 기본 도구지만 의존성을 해결하지 않습니다. dnf는 레드햇 계열입니다." },
    { q: "docs.tar.xz를 푸는 명령은?",
      options: ["tar xzvf docs.tar.xz","tar xjvf docs.tar.xz","tar cJvf docs.tar.xz","tar xJvf docs.tar.xz"], answer: 3,
      why: "x는 풀기, 대문자 J는 xz입니다. c는 묶기입니다." },
    { q: "묶음 파일을 풀지 않고 안의 목록만 보는 tar 옵션은?",
      options: ["t","x","r","c"], answer: 0,
      why: "t(list)입니다. r은 파일 추가입니다." },
    { q: "httpd-2.4.37-51.el8.x86_64.rpm에서 버전에 해당하는 부분은?",
      options: ["51.el8","2.4.37","x86_64","httpd"], answer: 1,
      why: "이름-버전-릴리스.구조.rpm 순서입니다. 51.el8은 릴리스입니다." },
    { q: "하드웨어 구조와 상관없이 설치할 수 있는 rpm 패키지의 표시는?",
      options: ["src","i686","noarch","x86_64"], answer: 2,
      why: "noarch(no architecture)입니다. src는 소스 패키지입니다." },
  ],
};
