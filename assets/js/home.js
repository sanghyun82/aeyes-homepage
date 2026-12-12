const projects = {
  odt: {
    title: "전방향 러닝 플랫폼",
    description:
      "보행 의도를 예측해 360도 움직임을 지원하는 트레드밀입니다. 고속 모션 캡처와 다축 서보 제어를 통합했습니다.",
    spec: "360° 보행 대응 · 모션 예측 · 다축 서보 제어",
    video: "dt_D1lG4O5k",
  },
  landing: {
    title: "드론 랜딩 패드",
    description:
      "IMU 센싱과 모션 예측으로 차량·선박의 움직임에 맞춰 착륙면의 수평을 보정합니다. 기구와 서보 제어를 함께 개발했습니다.",
    spec: "50kg급 하중 대응 · IMU 센싱 · 수평 보정",
    video: "owjjG-0rWYw",
  },
  motion: {
    category: "모션 제어 분야 프로젝트 진행 예",
    title: "초정밀 2축 로보틱 헤드",
    description:
      "팬·틸트 기구와 제어 보드를 직접 제작했습니다. 회로 설계와 PCB 아트워크부터 펌웨어 개발, PC 통신 연동까지 맡았습니다. CAN 통신과 CSP·CSV 프로파일을 적용한 제어 알고리즘으로 두 축의 위치와 속도를 초당 4,000번 동기 제어합니다.\n\n헤드에 카메라를 장착하고 20 m 떨어진 정밀 캘리브레이션 타깃을 촬영했습니다. 팬·틸트를 반복 구동한 뒤 같은 방향으로 돌아올 때마다 영상 속 타깃의 위치를 측정했습니다. 이 위치 편차를 통계적으로 분석해 반복정밀도를 평가했습니다.",
    spec: "반복정밀도 0.001° · 4,000 Hz 동기 제어 · 페이로드 15 kg",
    video: "HeD9CaVdBus",
    blog: "https://blog.naver.com/aeyes_dev/224412347992",
  },
  chamber: {
    title: "통기성 시험 챔버 설계와 압력 분포 해석",
    description:
      "센서가 읽는 압력이 시험편 입구의 평균에 가까우면 입구 전체의 압력도 고를까요? 에이아이즈는 가공에 앞서 자체 개발한 CFD Analyzer로 세 가지 챔버를 같은 유량(4.55 L/min)에서 비교했습니다.\n\n센서가 연결된 압력 탭의 정압과 입구 평균 정압의 차이는 세 설계안 모두 허용 범위에 들었습니다. 이 차이가 가장 작았던 V2에서 오히려 입구의 최고·최저 정압 차이는 2.24 Pa로 가장 컸습니다.\n\nV3에서는 배플 구멍 8개를 지난 공기가 어댑터 아래에서 옆으로 퍼진 뒤 중앙으로 모였습니다. 입구 정압 편차가 0.82 Pa로 가장 작아 V3를 시제품 후보로 선정했습니다. 다음 단계에서는 기준 압력계로 센서 측정값을 검증할 예정입니다.",
    spec: "시험편 막의 저항을 제외한 정상상태 해석입니다. 세 설계안 모두 수렴 전 결과이므로 수치는 설계별 경향 비교에만 사용했습니다.",
    video: "T9Zju6ka9qY",
    diagram: true,
  },
  follow: {
    title: "사용자 추종 이동체",
    description:
      "초음파와 LiDAR 센서 정보를 융합해 사용자를 추종합니다. 추종 제어와 장애물 회피 기능을 하나의 이동체에 통합했습니다.",
    spec: "센서 융합 · 사용자 추종 · 장애물 회피",
    video: "qU1RXsmZKLo",
  },
  measurement: {
    title: "광학 자세 측정 시스템",
    description:
      "마커 설계와 PnP 알고리즘, EKF 추정을 이용해 대상의 3자유도 자세를 측정합니다. 10m 거리에서 0.05도 정밀도로 측정하는 광학 시스템입니다.",
    spec: "10m 측정 거리 · 0.05° 정밀도 · 3자유도 자세 측정",
    video: "__xpV4BS0xM",
  },
  navigation: {
    title: "장애물 회피 알고리즘 비교",
    description:
      "같은 환경에서 다섯 가지 주행 알고리즘의 경로 추종과 장애물 회피 성능을 비교합니다.",
    spec: "ROS2 Nav2 · 알고리즘 5종 · 동적 장애물",
    video: "V8b9p72JH_s",
  },
  mecanum: {
    title: "실내 자율주행 플랫폼",
    description: "매카넘 휠 플랫폼에 실내 측위와 자율주행 기능을 통합합니다.",
    spec: "매카넘 휠 · 실내 SLAM · 장애물 회피",
    video: "Lm9HZR8afEM",
  },
  manipulator: {
    title: "4축 매니퓰레이터",
    description: "반복 하중을 고려한 구조와 정밀 위치 제어를 개발합니다.",
    spec: "4축 제어 · 고하중 대응 · 기구 설계",
    video: "ii25sTff9G8",
  },
};

const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
// Native <details> handles interaction and keyboard support, even without scripts.
// Keep the selected control and its content together when near the viewport edge.
const folds = document.querySelectorAll('.fold');
for (const fold of folds) {
 fold.addEventListener('toggle', () => {
  if (!fold.open) return;
  for (const other of folds) if (other !== fold && other.open) other.open = false;
  requestAnimationFrame(() => {
   if (!fold.open) return;
   const top = $('header').offsetHeight + 12;
   const rect = fold.getBoundingClientRect();
   const bottomOverflow = rect.bottom + 14 - innerHeight;
   if (rect.top < top || bottomOverflow > 0) {
    const delta = Math.min(rect.top - top, Math.max(0, bottomOverflow));
    window.scrollBy({top:delta, behavior:'instant'});
   }
  });
 });
}
function menu(state){
 $('#nav').classList.toggle('show',state);
 $('#menu').setAttribute('aria-expanded',String(state));
 $('#menu').setAttribute('aria-label',state?'메뉴 닫기':'메뉴 열기');
}
$('#menu').hidden=false;
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show')){menu(false);$('#menu').focus()}});
const desktop = matchMedia('(min-width:761px)');
desktop.addEventListener?.('change', () => { if (desktop.matches) menu(false); });
const dialog=$('dialog');
function mail(name=''){
 $('#mail').href='mailto:sales@aeyes.co.kr?subject='+encodeURIComponent('[개발 문의] '+name)+'&body='+encodeURIComponent('안녕하세요. 에이아이즈에 개발을 문의드립니다.\n\n'+(name?'참고 프로젝트 — '+name+'\n':'')+'회사명과 담당자\n\n필요한 장비와 사용 환경\n\n원하는 기능과 성능\n\n희망 일정\n\n회신 연락처\n');
}
mail();
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=event=>{
 if(!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
 event.preventDefault();
 const p=projects[b.dataset.id];
 $('#analysis-block').hidden=b.dataset.id!=='motion';
 $('#category').hidden=!p.category;
 $('#category').textContent=p.category || '';
 $('#title').textContent=p.title;
 $('#desc').textContent=p.description;
 $('#data').textContent=p.spec;
 $('#youtube').href='https://www.youtube.com/watch?v='+p.video;
 $('#log').hidden=!p.blog;
 if(p.blog)$('#log').href=p.blog;
 $('#ask').onclick=()=>{dialog.close();mail(p.title)};
 const link=document.createElement('a');
 link.href=b.href;
 link.target='_blank';
 link.rel='noopener';
 link.className=p.diagram?'poster diagram':'poster';
 const photo=document.createElement('img');
 const thumbnail=b.querySelector('img');
 photo.alt=thumbnail?.alt || '';
 photo.src=thumbnail?.src || 'assets/images/project-motion-head-1280.webp';
 const caption=document.createElement('span');
 caption.textContent='▶　YouTube에서 영상 재생';
 link.append(photo,caption);
 $('#screen').replaceChildren(link);
 dialog.showModal();
 dialog.scrollTop=0;
});
dialog.onclose=()=>$('#screen').replaceChildren();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.querySelectorAll('a[href="#contact"]:not(#ask)').forEach(a=>a.onclick=()=>mail());
$('#copy').hidden=false;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('sales@aeyes.co.kr');$('#copy').textContent='복사했습니다'}
 catch{const r=document.createRange();r.selectNodeContents($('.email'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);$('#copy').textContent='선택된 주소를 복사해 주세요'}
 setTimeout(()=>$('#copy').textContent='이메일 주소 복사',3000)
};
