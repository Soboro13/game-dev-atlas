// 값이 바뀐 실험만 주소에 남긴다. 선택한 예시와 저장한 기획 규칙을 구분한다.
const studyLab=(()=>{
  let current=null;
  const panel=()=>find('exercise');
  const sliders=()=>[...panel().querySelectorAll('input[type=range]')];
  const snapshot=()=>sliders().map(r=>Number(r.value));
  const fmt=x=>String(+x.toFixed(3));
  function rule(item,[a,b]){
    switch(item.key){
      case '1-1':return a?'발판 이탈 후 '+a+'ms 이내의 점프 입력은 지상 점프로 처리한다. 점프 실행 즉시 유예를 소모한다.':'발판을 벗어나면 지상 점프를 즉시 막는다.';
      case '1-2':return a?'착지 전 점프 입력을 '+a+'ms 동안 보관하고, 유효한 상태로 착지하면 한 번 실행한 뒤 지운다.':'착지 전 점프 입력을 보관하지 않는다.';
      case '1-4':return '60fps 기준 명중 직후 '+a+'프레임 동안 동작을 정지한다.';
      case '1-8':return '카메라 중심에서 좌우 '+a+'px 안에서는 대상을 따라가지 않는다. 경계를 넘은 거리만큼 이동한다.';
      case '1-9':return a?'정지 상태에서 최고 속도까지 '+a+'초 동안 가속한다.':'입력 즉시 최고 속도에 도달한다.';
      case '6-1':return '목표 '+a+'fps에서 한 프레임 예산은 약 '+fmt(1000/a)+'ms다. 기본 작업 8ms와 추가 작업 '+b+'ms의 합을 이 예산과 비교한다.';
      case '6-15':return '시선을 '+a+'°로 두고, 시야 안이면서 '+b+'m 이내에 중심이 있는 대상만 표시한다.';
      case '7-1':case '9-11':return '이 표면의 거칠기를 '+a+'%, 금속성을 '+b+'%로 설정한다.';
      case '12-24':return '픽셀당 '+a+'텍셀을 덮을 때 밉 '+Math.floor(Math.log2(a))+'단계를 골라 '+2**Math.floor(Math.log2(a))+'개씩 평균한다. 표본 위치를 '+b+'텍셀 옮겨 비교한다.';
      case '19-6':return '접촉 뒤 내 회복은 '+a+'F, 상대 경직은 '+b+'F로 둔다. '+(a===b?'둘은 동시에 움직인다.':(b>a?'내가':'상대가')+' '+Math.abs(a-b)+'F 먼저 움직인다.');
      case '20-16':return '한 번 적용할 때 한 겹씩 최대 '+b+'겹까지 쌓고 초과분은 버린다.';
      case '20-17':return '지속 시간은 '+a+'초로 두고 다시 적용하면 남은 시간을 초기화한다. 시작 후 '+b+'초에 재적용하면 '+(a+b)+'초에 만료된다.';
      case '21-3':return '두 증가율을 더한 뒤 기본값 100에 한 번 적용한다. 100 × (1 + '+a+'% + '+b+'%) = '+(100+a+b)+'.';
      case '21-4':return '기본값 100에 독립 증가율 '+a+'%와 '+b+'%를 차례로 적용한다. 100 × '+fmt(1+a/100)+' × '+fmt(1+b/100)+' = '+fmt((100+a)*(100+b)/100)+'.';
      case '21-9':return '체력 '+a+'에 받는 피해 '+b+'% 감소를 적용한다. 유효 체력은 약 '+fmt(a/(1-b/100))+'이다.';
      case '21-13':return '첫 타격은 0초, 이후 '+b+'초마다 '+a+'씩 피해를 준다. 체력 100인 적을 '+Math.ceil(100/a)+'회 명중으로 '+fmt((Math.ceil(100/a)-1)*b)+'초에 처치한다.';
      case '22-18':return '총 피해 240을 '+a+'명이 균등하게 나눠 한 명당 '+fmt(240/a)+'의 피해를 받는다.';
      case '23-6':return '계정 간 이동은 제외하고 발행량에서 회수량을 뺀다. 순발행량은 '+a+' − '+b+' = '+(a-b)+'이다.';
      case '24-4':return '매회 '+a+'%의 독립 확률로 '+b+'회 시도할 때 한 번 이상 성공할 확률은 약 '+fmt(100*(1-(1-a/100)**b))+'%다.';
      case '25-3':return '같은 약초는 한 칸에 최대 '+b+'개까지 쌓는다. '+a+'개를 담으려면 '+Math.ceil(a/b)+'칸이 필요하다.';
      case '26-17':return '하루마다 목표 재고 80개에서 부족한 수량의 절반을 보충한다. '+a+'개에서 시작하면 '+b+'일 뒤 재고는 '+(80-(80-a)/2**b)+'개다.';
      case '27-15':return '덱 '+a+'장에서 일반 카드 '+b+'장을 제거하고 남은 '+(a-b)+'장에서 중복 없이 두 장을 뽑는다.';
      case '28-14':return '휴식 중에는 기본 효용 60점에 '+b+'점을 더한다. 식사 효용이 '+(60+b)+'점을 초과하면 전환하므로 현재 '+a+'점이면 '+(a>60+b?'식사한다.':'계속 쉰다.');
      case '29-4':return '진흙길의 거리 비용을 일반 길의 '+b+'배로 둔다. '+a+'m의 이동 비용은 '+fmt(a*b)+'이다.';
      case '30-2':return '초속 '+a+'m로 '+b+'초간 걸어 도착하도록 거리를 '+fmt(a*b)+'m로 둔다.';
      case '31-3':return '이웃 여덟 칸 중 벽이 '+b+'칸 이상이면 가운데 칸을 벽으로 바꾼다.';
      case '33-10':return '초속 2~6m 구간에서 걷기와 달리기를 선형으로 섞는다. 초속 '+a+'m일 때 달리기 비중은 '+fmt((a-2)*25)+'%다.';
      case '34-2':return '버튼을 '+b+'ms 동안 누르면 즉시 한 번 실행한다. 그 전에 손을 떼면 취소한다.';
      case '34-4':return '버튼을 '+b+'ms 이상 누른 뒤 손을 뗄 때 한 번 실행한다. 기준에 도달해도 누른 동안에는 실행하지 않는다.';
      case '35-8':return '대기 30초부터 점수 차이 상한을 50점에서 100점으로 늘린다. '+a+'초에 '+b+'점 차이면 점수 조건을 '+(b<=(a>=30?100:50)?'통과한다.':'통과하지 못한다.');
      case '36-10':return '최근 30일 활동자 '+b+'명 중 오늘 활동자 '+a+'명의 비율을 구한다. DAU/MAU는 약 '+fmt(100*a/b)+'%다.';
      case '36-14':return '첫날 이용자 100명 중 해당 날짜에 돌아온 사람만 센다. 다음 날은 '+a+'명으로 D1 '+a+'%, 7일 뒤는 '+b+'명으로 D7 '+b+'%다.';
      case '36-19':return '매출 '+b+'만 원을 전체 활동자 100명으로 나누면 1인당 '+b*100+'원, 결제자 '+a+'명으로 나누면 약 '+fmt(b*10000/a)+'원이다.';
      case '37-5':return '0초의 값 10과 2초의 값 30 사이를 선형 보간한다. '+a+'초의 값은 '+fmt(10+10*a)+'이다.';
      case '38-12':return '플랫폼 '+a+'종과 언어 '+b+'개를 전부 조합한 '+a*b+'가지 환경을 검사한다.';
      case '39-5':return '바람 소리를 정지 시 −24dB, 초속 4m에서 '+b+'dB, 초속 8m에서 0dB로 보정한다. 구간별로 선형 보간해 초속 '+a+'m에서는 '+fmt(a<=4?-24+(b+24)*a/4:b*(8-a)/4)+'dB를 적용한다.';
      case '40-2':return '흰색 글자를 회색 배경 RGB('+[a,a,a].join(', ')+')에 놓고 대비를 확인한다. '+panel().querySelector('output').textContent.split(' · ')[0]+'.';
      default:return '';
    }
  }
  function refresh(){
    if(!current||mode!=='exercise'||selected!==current.item)return;
    const values=snapshot(),item=selected;
    const line=rule(item,values);
    const opts=sliders().map(r=>r.getAttribute('aria-label')+' '+r.getAttribute('aria-valuetext')).join(' · ');
    const result=panel().querySelector('output').textContent.trim();
    const spec=line||item.spec||result;
    find('spec-text').textContent=spec;
    find('spec-label').textContent=line?'내 실험 설정으로 쓴 규칙':'기획서에 쓰는 한 줄';
    if(line)find('spec-note').hidden=false;
    find('spec-copy').textContent='복사';
    current.record={spec,details:[opts,result].filter(Boolean).join(' → ')};
    find('study-draft').textContent=spec;
    find('study-draft').hidden=!line;
  }
  function sync(id){
    current=null;
    const save=find('study-save');
    save.hidden=id!=='exercise';
    find('spec-label').textContent='기획서에 쓰는 한 줄';
    renderSpec(selected);
    if(save.hidden)return;
    current={item:selected,defaults:snapshot(),steps:[]};
    refresh();
  }
  function action(button){
    if(!current?.item.exercise.actions)return;
    const i=[...panel().querySelectorAll('button')].indexOf(button);
    if(i===current.item.exercise.actions.length)current.steps=[];
    else if(i>=0&&current.steps.length<=128)current.steps.push(i);
  }
  function write(params){
    if(!current||selected!==current.item)return;
    const v=snapshot();if(v.some((n,i)=>current.defaults[i]!==n))params.set('values',v.join(','));
    if(current.steps.length&&current.steps.length<=128)params.set('steps',current.steps.join(','));
  }
  function restore(params){
    if(!current)return;
    const lesson=current.item.exercise,sequence=params.get('steps');
    if(lesson.actions&&sequence&&/^\d{1,2}(,\d{1,2}){0,127}$/.test(sequence)){
      const state=lesson.init(),steps=sequence.split(',').map(Number);
      for(const i of steps){
        const act=lesson.actions[i];
        if(!act?.available(state))return;
        act.apply(state);
      }
      const buttons=panel().querySelectorAll('button');
      for(const i of steps)buttons[i].click();
      storeRoute();return;
    }
    if(!params.has('values'))return;
    const parts=params.get('values').split(','),ranges=sliders();
    if(parts.length!==ranges.length||!ranges.length||parts.some((s,i)=>!/^[-+]?\d+(?:\.\d+)?$/.test(s)||+s<Number(ranges[i].min)||+s>Number(ranges[i].max)))return;
    ranges.forEach((r,i)=>r.value=parts[i]);
    ranges[0].dispatchEvent(new Event('input',{bubbles:true}));
  }
  function record(){return current?.item===selected&&mode==='exercise'?current.record:null}
  return {sync,refresh,write,restore,record,action};
})();
