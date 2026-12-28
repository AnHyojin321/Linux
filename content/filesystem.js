LESSONS["filesystem"] = {
  summary: "디스크를 나누고, 포맷하고, 연결해서 쓰는 과정입니다. 명령어마다 무슨 일을 하는지와 /etc/fstab의 필드 순서를 확실히 익혀 두세요.",

  sections: [
    { title: "디스크를 쓰기까지의 순서", html: `
<table>
<tr><th>순서</th><th>하는 일</th><th>명령</th></tr>
<tr><td>1</td><td>파티션 나누기</td><td><code>fdisk /dev/sdb</code></td></tr>
<tr><td>2</td><td>파일 시스템 만들기(포맷)</td><td><code>mkfs -t ext4 /dev/sdb1</code></td></tr>
<tr><td>3</td><td>연결할 디렉터리 만들기</td><td><code>mkdir /data</code></td></tr>
<tr><td>4</td><td>디렉터리에 연결(마운트)</td><td><code>mount /dev/sdb1 /data</code></td></tr>
<tr><td>5</td><td>부팅할 때 자동으로 연결</td><td><code>/etc/fstab</code>에 등록</td></tr>
</table>
<p>장치 이름 <code>/dev/sdb1</code>은 <b>두 번째 디스크(b)의 첫 번째 파티션(1)</b>이라는 뜻입니다.</p>` },

    { title: "파일 시스템 종류", html: `
<table>
<tr><th>이름</th><th>특징</th></tr>
<tr><td><code>ext2</code></td><td>저널링 기능이 없음</td></tr>
<tr><td><code>ext3</code></td><td>ext2에 저널링을 추가</td></tr>
<tr><td><code>ext4</code></td><td>ext3을 개선. 더 큰 용량을 지원하고 extent 방식으로 저장</td></tr>
<tr><td><code>xfs</code></td><td>대용량에 강한 저널링 파일 시스템. RHEL 7부터 기본값</td></tr>
<tr><td><code>vfat</code></td><td>Windows의 FAT 계열</td></tr>
<tr><td><code>iso9660</code></td><td>CD-ROM 표준</td></tr>
<tr><td><code>nfs</code></td><td>네트워크로 다른 유닉스/리눅스의 디렉터리를 공유</td></tr>
</table>
<p class="point"><b>저널링</b>은 변경 내용을 로그에 먼저 기록해 두는 기능입니다. 갑자기 꺼져도 빠르게 복구할 수 있습니다.</p>` },

    { title: "fdisk: 파티션 나누기", html: `
<pre># fdisk -l            # 디스크와 파티션 목록 보기
# fdisk /dev/sdb      # 파티션 편집 시작</pre>
<p>편집 화면에서 쓰는 키입니다.</p>
<table>
<tr><th>키</th><th>하는 일</th><th>키</th><th>하는 일</th></tr>
<tr><td><code>n</code></td><td>새 파티션 만들기(new)</td><td><code>d</code></td><td>삭제(delete)</td></tr>
<tr><td><code>p</code></td><td>현재 상태 보기(print)</td><td><code>t</code></td><td>종류 바꾸기(type)</td></tr>
<tr><td><code>w</code></td><td>저장하고 나가기(write)</td><td><code>q</code></td><td>저장하지 않고 나가기(quit)</td></tr>
<tr><td><code>l</code></td><td>종류 코드 목록(list)</td><td><code>m</code></td><td>도움말(menu)</td></tr>
</table>
<p>MBR 파티션의 종류 코드: <code>82</code> 스왑, <code>83</code> 리눅스, <code>8e</code> LVM, <code>fd</code> RAID</p>` },

    { title: "mkfs, mke2fs: 파일 시스템 만들기", html: `
<pre># mkfs -t ext4 /dev/sdb1     # -t 로 종류 지정
# mkfs.ext4 /dev/sdb1        # 위와 같은 뜻
# mke2fs -j /dev/sdb1        # -j 는 저널 추가, 즉 ext3
# mke2fs -t ext4 /dev/sdb1</pre>
<p class="point"><code>mke2fs</code>는 <b>ext2, ext3, ext4 전용</b>입니다. 포맷하면 기존 데이터를 잃으므로 장치 이름을 꼭 확인해야 합니다.</p>
<p>스왑 영역은 <code>mkfs</code>가 아니라 <code>mkswap</code>으로 만들고, <code>swapon</code>으로 켜고, <code>swapoff</code>로 끕니다.</p>` },

    { title: "mount, umount: 연결하고 해제하기", html: `
<pre># mount                              # 현재 마운트된 목록
# mount -t ext4 /dev/sdb1 /data      # 종류를 지정해 연결
# mount -o ro /dev/sdb1 /data        # 읽기 전용으로 연결
# mount -o remount,rw /data          # 옵션만 바꿔 다시 연결
# mount -o loop image.iso /mnt       # ISO 파일을 연결
# mount -a                           # /etc/fstab에 적힌 것을 모두 연결
# umount /data                       # 해제 (장치 이름으로도 가능)</pre>
<table>
<tr><th>-o 옵션</th><th>뜻</th></tr>
<tr><td><code>ro</code> / <code>rw</code></td><td>읽기 전용 / 읽기와 쓰기</td></tr>
<tr><td><code>noexec</code></td><td>실행 파일을 실행하지 못하게 함</td></tr>
<tr><td><code>nosuid</code></td><td>SetUID, SetGID를 무시</td></tr>
<tr><td><code>remount</code></td><td>이미 연결된 것을 다시 연결</td></tr>
</table>
<p class="point">명령 이름은 unmount가 아니라 <b>umount</b>입니다. 누군가 그 디렉터리를 쓰고 있으면 <code>target is busy</code> 오류가 나며, <code>fuser -mv /data</code>로 사용 중인 프로세스를 찾을 수 있습니다.</p>` },

    { title: "/etc/fstab: 자동 마운트 설정", html: `
<pre>/dev/sdb1   /data   ext4   defaults   0   2</pre>
<table>
<tr><th>필드</th><th>예</th><th>뜻</th></tr>
<tr><td>1</td><td><code>/dev/sdb1</code></td><td>장치 이름. <code>UUID=...</code>나 <code>LABEL=...</code>도 가능</td></tr>
<tr><td>2</td><td><code>/data</code></td><td>마운트할 디렉터리(마운트 포인트)</td></tr>
<tr><td>3</td><td><code>ext4</code></td><td>파일 시스템 종류</td></tr>
<tr><td>4</td><td><code>defaults</code></td><td>마운트 옵션</td></tr>
<tr><td>5</td><td><code>0</code></td><td>dump 백업 여부. 0은 안 함, 1은 매일 백업 대상</td></tr>
<tr><td>6</td><td><code>2</code></td><td>부팅할 때 fsck 검사 순서. 0은 안 함, 1은 루트(/), 2는 그 외</td></tr>
</table>
<p>현재 마운트된 정보는 <code>/etc/mtab</code>이나 <code>/proc/mounts</code>에서 볼 수 있습니다. UUID는 <code>blkid</code>나 <code>lsblk -f</code>로 확인합니다.</p>` },

    { title: "df와 du: 용량 확인", html: `
<table>
<tr><th>명령</th><th>보여 주는 것</th></tr>
<tr><td><code>df</code></td><td><b>파일 시스템(파티션)</b>별 전체, 사용, 남은 용량</td></tr>
<tr><td><code>du</code></td><td><b>디렉터리와 파일</b>이 차지하는 용량</td></tr>
</table>
<pre>$ df -h            # 읽기 쉬운 단위(K, M, G)
$ df -T            # 파일 시스템 종류도 표시
$ df -i            # 아이노드 사용량
$ du -h /home      # 하위 디렉터리별로 읽기 쉽게
$ du -sh /home     # 합계만 한 줄로
$ du -a /home      # 파일까지 모두 표시</pre>
<p class="point">용량이 남았는데 파일을 만들 수 없다면 아이노드가 다 찼을 수 있습니다. 이때 <code>df -i</code>로 확인합니다.</p>` },

    { title: "fsck: 검사하고 복구하기", html: `
<pre># umount /dev/sdb1
# fsck /dev/sdb1            # 검사
# fsck -y /dev/sdb1         # 모든 질문에 yes
# e2fsck -f /dev/sdb1       # 정상으로 표시돼 있어도 강제 검사</pre>
<p class="point"><b>마운트를 해제한 상태</b>에서 검사해야 합니다. 연결된 채로 복구하면 데이터가 손상될 수 있습니다.</p>
<p><code>e2fsck</code>는 ext 계열 전용이고, xfs는 <code>xfs_repair</code>로 복구합니다. 복구하면서 찾은 주인 없는 파일은 <code>lost+found</code> 디렉터리에 들어갑니다.</p>` },

    { title: "디스크 쿼터: 사용량 제한하기", html: `
<p>사용자나 그룹이 쓸 수 있는 <b>용량(block)</b>과 <b>파일 개수(inode)</b>를 제한합니다. ext4 기준 순서입니다.</p>
<pre># vi /etc/fstab                 # 옵션에 usrquota,grpquota 추가
# mount -o remount /home        # 다시 마운트
# quotacheck -ugm /home         # 쿼터 파일 만들기
# edquota -u yuni               # 제한값 편집
# quotaon /home                 # 쿼터 켜기</pre>
<table>
<tr><th>명령</th><th>하는 일</th></tr>
<tr><td><code>quotacheck</code></td><td>사용량을 조사해 쿼터 파일 생성, 갱신</td></tr>
<tr><td><code>edquota -u</code> / <code>-g</code></td><td>사용자 / 그룹의 제한값 편집</td></tr>
<tr><td><code>edquota -p kim lee</code></td><td>kim의 설정을 lee에게 복사</td></tr>
<tr><td><code>edquota -t</code></td><td>유예 기간 편집</td></tr>
<tr><td><code>setquota</code></td><td>편집기 없이 명령줄에서 바로 설정</td></tr>
<tr><td><code>quotaon</code> / <code>quotaoff</code></td><td>쿼터 켜기 / 끄기</td></tr>
<tr><td><code>quota</code></td><td>사용자 한 명의 쿼터 보기</td></tr>
<tr><td><code>repquota -a</code></td><td>전체 쿼터 현황 보기</td></tr>
</table>
<p class="point"><b>soft</b> 한도는 유예 기간 동안 넘을 수 있고, <b>hard</b> 한도는 절대 넘을 수 없습니다.</p>` },
  ],

  // answer 는 0부터 셉니다. (0 = 첫 번째 보기)
  quiz: [
    { q: "/home 디렉터리가 차지하는 용량의 합계만 읽기 쉬운 단위로 보는 명령은?",
      options: ["df -h /home", "du -a /home", "df -i /home", "du -sh /home"], answer: 3,
      why: "du가 디렉터리 용량을 보여 주고, -s는 합계만, -h는 읽기 쉬운 단위입니다. df는 파일 시스템 단위로 보여 줍니다." },
    { q: "/etc/fstab의 네 번째 필드에 적는 것은?",
      options: ["파일 시스템 종류", "마운트 옵션", "마운트 포인트", "fsck 검사 순서"], answer: 1,
      why: "순서는 장치, 마운트 포인트, 종류, 옵션, dump, fsck 순서입니다." },
    { q: "fdisk에서 변경 내용을 저장하고 나가는 키는?",
      options: ["w", "q", "p", "n"], answer: 0,
      why: "w(write)가 저장 후 종료입니다. q는 저장하지 않고 나갑니다." },
    { q: "이미 마운트된 /data를 해제하지 않고 읽기 전용으로 바꾸는 명령은?",
      options: ["mount -a ro /data", "umount -o ro /data", "mount -o remount,ro /data", "mount -t ro /data"], answer: 2,
      why: "-o remount에 바꿀 옵션을 함께 적습니다. -t는 파일 시스템 종류를 지정합니다." },
    { q: "fsck로 파일 시스템을 복구하기 전에 해야 할 일은?",
      options: ["mkfs로 포맷한다", "quotaon을 실행한다", "읽기, 쓰기로 다시 마운트한다", "마운트를 해제한다"], answer: 3,
      why: "마운트된 상태로 복구하면 데이터가 손상될 수 있어 umount를 먼저 합니다." },
    { q: "사용자 kim의 쿼터 설정을 lee에게 똑같이 적용하는 명령은?",
      options: ["edquota -t kim lee", "edquota -p kim lee", "repquota kim lee", "quotacheck kim lee"], answer: 1,
      why: "-p는 기존 사용자의 설정을 본보기로 복사합니다. -t는 유예 기간을 편집합니다." },
    { q: "저널링 기능이 없는 파일 시스템은?",
      options: ["ext3", "ext4", "ext2", "xfs"], answer: 2,
      why: "ext3부터 저널링이 추가되었습니다. xfs도 저널링 파일 시스템입니다." },
  ],
};
