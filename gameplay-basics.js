// 원문 16개 분야의 번호를 유지하고 새 학습 항목을 뒤에 붙인다.
const gameplayBasics = [
  {
    ko:'히트박스와 허트박스',en:'Hitbox and hurtbox',aliases:['공격 판정','피격 판정','히트 박스','허트 박스','hurtboxes','hitboxes'],
    tagline:'공격 범위와 피격 범위가 겹치는지 보기',
    definition:'히트박스는 공격이 닿는 영역이고 허트박스는 피격을 받을 수 있는 영역이다. 둘이 겹칠 때 공격 활성 여부와 무적 상태 등을 확인해 명중을 결정한다.',
    spec:'공격의 유효 구간에 두 판정이 겹치면 대상별로 한 번만 피해를 준다. 다음 공격을 시작할 때 피격 기록을 비운다.',
    mistake:'겹쳐 있는 동안 매 프레임 피해를 주면 한 번의 공격이 여러 번 맞는다. 공격 단위로 이미 맞은 대상을 기록한다.',
    question:'같은 동작인데 언제 맞은 것으로 볼까?',
    cases:[['범위 밖','주황색 공격 영역이 파란 피격 영역 앞에서 멈춘다.'],['범위 안','두 영역이 겹친 부분이 밝아지고 명중이 기록된다.']],
    steps:['피격 영역의 위치를 정한다','공격이 유효한 동안만 공격 영역을 켠다','겹친 대상이 이번 공격에 이미 맞았는지 확인한다'],
    diagram:['피격 영역','공격 활성','겹침 검사'],
    topic:['충돌 채널과 판정 대상','이동을 막는 몸체와 피격 영역을 분리하면 발끝의 짧은 접촉은 이동에만 반영할 수 있다. 공격이 검사할 대상 층을 따로 정한다.','17-2'],
    note:'두 줄의 공격 범위는 같습니다. 오른쪽 파란 영역까지의 거리가 달라 아래쪽에서만 흰 교차 영역이 생깁니다.'
  },
  {
    ko:'무적 프레임',en:'Invincibility frames',aliases:['아이프레임','회피 무적','무적 시간','i-frames','invulnerability frames'],
    tagline:'잠시 동안 추가 피해 막기',
    definition:'회피나 피격 뒤 일정 구간에 특정 피해를 무시하는 규칙이다. 무적 중에도 지형 충돌이나 이동은 별도로 처리할 수 있다.',
    spec:'첫 피격이 확정되면 피해 무시 시간을 시작한다. 그동안 들어오는 같은 종류의 피해는 무시하고 종료 시각부터 다시 받는다.',
    mistake:'무적 중 무시한 접촉까지 타이머를 갱신하면 무적이 끝나지 않을 수 있다. 피해가 확정된 순간에만 시작한다.',
    question:'연속해서 세 번 접촉하면 체력이 몇 칸 줄까?',
    cases:[['보호 없음','세 번 모두 피해를 받아 세 칸이 줄어든다.'],['피격 후 보호','둘째 접촉만 보호 구간에 들어와 두 칸이 줄어든다.']],
    steps:['첫 피해를 적용한다','보호 시간 안의 접촉을 무시한다','보호가 끝난 뒤의 피해를 적용한다'],diagram:['피격','잠시 무적','다시 피격 가능'],
    topic:['프레임과 실제 시간','표시 프레임 수로 시간을 세면 기기마다 무적 길이가 달라질 수 있다. 고정된 시뮬레이션 틱이나 게임 시간으로 기준을 명시한다.','5-29'],
    note:'세로선은 접촉 시점입니다. 아래 노란 띠 안의 두 번째 접촉에서는 오른쪽 체력 칸이 줄지 않습니다.'
  },
  {
    ko:'유한 상태 머신',en:'Finite state machine',aliases:['FSM','상태 기계','상태머신','상태 전이'],
    tagline:'현재 상태에 따라 다음 행동 정하기',
    definition:'한 시점에 정해진 상태 중 하나에 머물고, 입력과 조건에 따라 다른 상태로 전환하는 모델이다.',
    spec:'대기 중 이동을 입력하면 달리기로, 달리다 점프하면 공중 상태로 전환한다. 공중에서는 추가 점프를 무시하고 착지하면 대기한다.',
    mistake:'착지 이벤트를 누락하면 화면에서는 땅을 밟아도 다음 점프가 막힌다. 전환이 가능한 상태와 복귀 조건을 한 쌍으로 확인한다.',
    question:'점프를 두 번 누르면 두 번 모두 뛰어야 할까?',
    cases:[['달리는 중','점프 입력을 받아 공중으로 전환한다.'],['이미 공중','두 번째 점프는 상태를 바꾸지 않는다.']],
    steps:['현재 상태를 읽는다','이벤트에 해당하는 전환 조건을 검사한다','조건이 맞는 경우에만 다음 상태에 진입한다'],diagram:['상태','이벤트와 조건','전환'],
    topic:['진입과 이탈 처리','점프 속도 부여처럼 한 번만 필요한 작업은 진입할 때 실행한다. 상태가 이어지는 동안에는 높이와 착지 조건을 갱신한다.','1-19'],
    note:'초록색이 현재 상태입니다. 공중에서 두 번째 점프가 들어올 때 초록 표시가 그대로인지 보세요.'
  },
  {
    ko:'델타 타임',en:'Delta time',aliases:['dt','프레임 간격','경과 시간','DeltaTime'],
    tagline:'지난 시간만큼 이동하기',
    definition:'두 번의 갱신 사이에 흐른 시간이다. 초당 속도에 경과 초를 곱하면 그 구간의 이동 거리를 구할 수 있다.',
    spec:'이동 거리는 초당 속도와 갱신 사이의 경과 시간을 곱해 계산한다. 한 번만 적용하는 위치 이동에는 시간을 다시 곱하지 않는다.',
    mistake:'프레임마다 같은 거리를 더하면 높은 FPS에서 더 빨라진다. 초당 단위를 통일하고 서로 다른 FPS에서 도착 시각을 비교한다.',
    question:'같은 1초 동안 30번과 120번 갱신하면 어디까지 갈까?',
    cases:[['회당 같은 거리','120회 갱신한 쪽이 네 배 멀리 간다.'],['경과 시간 반영','30회와 120회 모두 같은 위치에 도착한다.']],
    steps:['지난 시간을 초로 읽는다','초당 속도에 경과 시간을 곱한다','현재 위치에 이동량을 더한다'],diagram:['초당 속도','× 경과 초','이동량'],
    topic:['고정 갱신과의 관계','물리 계산에는 일정한 간격을 쓸 수 있다. 한 표시 프레임 사이에 물리 갱신이 여러 번 실행될 수도 있다.','5-29'],
    note:'시뮬레이션 1초를 느리게 재생합니다. 위쪽은 갱신 횟수에 따라 벌어지고 아래쪽은 끝에서 같은 지점에 도착합니다.'
  },
  {
    ko:'레이캐스팅',en:'Raycasting',aliases:['레이캐스트','ray cast','raycast','광선 검사','시야 검사'],
    tagline:'한 방향으로 선을 쏴 먼저 닿는 곳 찾기',
    definition:'시작점에서 한 방향으로 광선을 보내 충돌하는 위치와 대상 등을 구하는 공간 질의다. 여기서는 지정한 길이 안의 첫 교점을 구한다.',
    spec:'캐릭터에서 상호작용 대상까지 검사선을 보낸다. 도중에 벽을 먼저 만나면 대상의 상호작용 안내를 숨긴다.',
    mistake:'벽을 검사 대상에서 빼면 벽 너머 물체를 선택할 수 있다. 가림을 판정할 층까지 포함하고 자기 몸체만 제외한다.',
    question:'같은 방향에 벽과 물체가 있으면 무엇을 선택할까?',
    cases:[['통로가 열림','선이 끝의 물체에 먼저 닿는다.'],['벽이 가림','선은 더 가까운 벽에서 멈춘다.']],
    steps:['시작점과 목표를 정한다','거리 안에서 첫 교점을 찾는다','가장 먼저 닿은 대상에 따라 안내를 바꾼다'],diagram:['검사선','첫 교점','선택 여부'],
    topic:['선과 부피 검사','선 하나에는 폭이 없다. 폭이 있는 캐릭터가 통로를 지나갈 수 있는지 보려면 몸체 모양을 이동시키며 검사한다.','17-6'],
    note:'청록색 점에서 오른쪽 상자까지 선을 보냅니다. 오르내리는 벽이 경로를 가로지르면 흰 교점이 벽 앞으로 이동합니다.'
  },
  {
    ko:'터널링',en:'Tunneling',aliases:['터널링 현상','관통 현상','연속 충돌 검출','CCD','tunnelling'],
    tagline:'빠른 물체가 얇은 벽을 통과하는 이유',
    definition:'서로 떨어진 시점의 위치만 검사하면 그 사이에 지나친 충돌을 놓칠 수 있다. 이런 관통 현상을 터널링이라고 한다.',
    spec:'한 틱에 얇은 벽을 건널 수 있는 물체는 이전 위치에서 다음 위치까지 이동 경로를 검사해 첫 접촉 위치에 멈춘다.',
    mistake:'화면 주사율만 높여도 물리 갱신 간격이 그대로라면 충돌을 놓친다. 검사 구간이나 이동 경로 검사를 조정한다.',
    question:'한 번 갱신하는 사이 벽을 지나치면 충돌을 잡을 수 있을까?',
    cases:[['양 끝만 검사','두 위치 모두 벽과 겹치지 않아 통과한다.'],['경로 검사','이동 중 원의 앞쪽이 벽에 닿는 지점에서 멈춘다.']],
    steps:['이전 위치를 저장한다','다음 위치까지의 이동 구간을 구한다','도중에 접촉한 위치를 찾는다'],diagram:['이전 위치','이동 구간','첫 접촉'],
    topic:['연속 충돌 검출 비용','빠르게 움직이는 작은 물체 위주로 연속 검사를 적용하고 각 엔진의 지원 형태와 물리 비용을 점검한다.','17-5'],
    note:'빈 원은 갱신 전후의 위치입니다. 한 틱을 느리게 펼쳐 보면 아래 줄의 원만 벽 앞에 멈춥니다.'
  },
  {
    ko:'A* 경로 탐색',en:'A* pathfinding',aliases:['에이스타','A스타','A star','A-star','길찾기 알고리즘','경로탐색'],
    tagline:'지나온 비용과 남은 거리로 길 찾기',
    definition:'출발점에서 이미 쓴 비용 g와 목표까지의 추정 비용 h를 더해 합이 작은 후보부터 확장하는 탐색 방법이다.',
    spec:'상하좌우로 한 칸씩 이동하고 벽은 후보에서 제외한다. 각 칸까지의 최저 비용과 직전 칸을 기록해 도착점에서 경로를 복원한다.',
    mistake:'남은 비용을 지나치게 크게 추정하면 최단 경로를 보장할 수 없다. 이동 규칙에 맞는 하한을 사용한다.',
    question:'벽 뒤의 목적지까지 어떤 칸부터 살펴볼까?',
    cases:[['지나온 비용만 사용','출발점 주위로 후보가 넓게 퍼진다.'],['목표까지의 추정 추가','같은 지도에서 목표에 가까운 쪽을 우선 살핀다.']],
    steps:['가장 낮은 총비용 후보를 꺼낸다','이웃에 가는 더 싼 경로를 기록한다','목적지를 꺼내면 직전 칸을 역으로 잇는다'],diagram:['후보 선택','이웃 갱신','경로 복원'],
    topic:['맨해튼 거리','가로와 세로로만 한 칸에 비용 1을 쓰는 격자에서는 두 축의 거리 합이 장애물이 없을 때의 비용이다. 대각선 이동을 허용하면 다시 계산한다.','4-10'],
    note:'같은 격자에서 밝은 칸은 꺼내 본 후보, 어두운 세로 칸은 벽입니다. 탐색이 끝나면 노란 선으로 경로를 복원합니다.'
  },
  {
    ko:'오브젝트 풀링',en:'Object pooling',aliases:['객체 풀','오브젝트 풀','object pool','객체 재사용'],
    tagline:'다 쓴 객체를 반납하고 다시 꺼내기',
    definition:'반복해서 사용하는 객체를 보관해 두었다가 필요할 때 빌려 쓰고, 사용이 끝나면 반환하는 방식이다.',
    spec:'효과가 끝나면 객체를 풀에 반환한다. 다음 사용 전에 기존 색과 남은 시간을 초기화하고 새 위치에서 재생한다.',
    mistake:'이전 사용자의 색이나 타이머가 남으면 다음 효과가 잘못 보인다. 반환 후 다시 빌릴 때 초기 상태를 확인한다.',
    question:'효과를 여러 번 재생할 때 같은 객체를 다시 쓸 수 있을까?',
    cases:[['매번 생성','효과마다 새로운 번호가 붙는다.'],['반환 후 재사용','처음 준비한 두 번호를 번갈아 사용한다.']],
    steps:['비어 있는 객체를 꺼낸다','초기화한 뒤 효과를 재생한다','끝난 객체를 반환한다'],diagram:['대여','사용','반환'],
    topic:['풀이 가득 찼을 때','모든 객체가 사용 중이면 새 요청을 생략하거나 풀을 확장하거나 우선순위가 낮은 효과를 교체할 수 있다. 이 정책은 효과별로 정한다.','6-26'],
    note:'같은 여섯 번의 요청을 재생합니다. 아래 줄에서 효과가 끝나고 다시 쓰이는 객체 번호를 따라가세요.'
  }
];

// 격자를 실제로 탐색한 순서와 경로를 보관해 어느 프레임에서든 다시 그린다.
function traceGrid(useHeuristic){
  const width=13, height=7, start=width*3+1, goal=width*3+11;
  const walls=new Set([5,18,31,44,57,70,35,48,61,74,87]);
  const cost=new Map([[start,0]]), parent=new Map(), frontier=new Set([start]), visited=[];
  const heuristic=i=>useHeuristic?Math.abs(i%width-11)+Math.abs(Math.floor(i/width)-3):0;
  while(frontier.size){
    const best=[...frontier].sort((a,b)=>cost.get(a)+heuristic(a)-cost.get(b)-heuristic(b)||heuristic(a)-heuristic(b))[0];
    frontier.delete(best);
    visited.push(best);
    if(best===goal)break;
    const x=best%width,y=Math.floor(best/width);
    for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
      if(x+dx<0||x+dx>=width||y+dy<0||y+dy>=height)continue;
      const next=best+dx+dy*width, distance=cost.get(best)+1;
      if(walls.has(next)||distance>=(cost.get(next)??Infinity))continue;
      cost.set(next,distance);
      parent.set(next,best);
      frontier.add(next);
    }
  }
  const path=[];
  for(let at=goal;at!==undefined;at=parent.get(at))path.push(at);
  return {visited,path,walls,start,goal,width,height};
}
(()=>{
  const sources=[
    "https://docs.godotengine.org/en/stable/classes/class_area2d.html",
    "https://docs.godotengine.org/en/stable/classes/class_timer.html",
    "https://gameprogrammingpatterns.com/state.html",
    "https://docs.godotengine.org/en/stable/tutorials/scripting/idle_and_physics_processing.html",
    "https://docs.godotengine.org/en/stable/tutorials/physics/ray-casting.html",
    "https://docs.godotengine.org/en/stable/classes/class_rigidbody2d.html",
    "https://www.redblobgames.com/pathfinding/a-star/introduction.html",
    "https://gameprogrammingpatterns.com/object-pool.html"
];
  const grids=[traceGrid(false),traceGrid(true)];
  const mint='#b4f05a',cyan='#74dbe2',orange='#ffc94a',pink='#ff8595',ink='#f1f5f3',base='#243941';
  const clamp=v=>Math.max(0,Math.min(1,v));
  function draw(id,c,w,h,p){
    c.fillStyle='#0c1214';c.fillRect(0,0,w,h);
    const scale=Math.min(w/404,h/202);
    c.translate((w-404*scale)/2,(h-202*scale)/2);c.scale(scale,scale);
    function rect(x,y,width,height,color){c.fillStyle=color;c.fillRect(x,y,width,height)}
    function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    function line(x,y,u,v,color,size=2){c.beginPath();c.strokeStyle=color;c.lineWidth=size;c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
    function label(message,x,y,color=ink,align='left'){
      c.fillStyle=color;c.font='bold 13px "Malgun Gothic", sans-serif';c.textAlign=align;c.fillText(message,x,y);
    }
    function lanes(a,b,fn){
      rect(0,100,404,1,base);
      for(let i=0;i<2;i++){
        c.save();c.translate(0,i*101);label(i?'B · '+b:'A · '+a,10,18,i?mint:ink);fn(i);c.restore();
      }
    }
    if(id===1)lanes('사거리 밖','사거리 안',i=>{
      const reach=160*clamp((p-.1)*2.6),target=i?216:290,active=p>.1&&p<.85;
      rect(0,85,404,3,base);rect(38,43,40,42,mint);rect(target,33,42,52,cyan);
      if(active)rect(78,50,reach,21,orange);
      const overlap=78+reach-target;
      if(active&&overlap>0)rect(target,50,overlap,21,ink);
      label(i&&overlap>0?'명중 1회':'명중 0회',390,18,ink,'right');
    });
    if(id===2)lanes('보호 없음','피격 후 잠시 무적',i=>{
      const hits=[.15,.32,.68],duration=i?.32:0;
      let until=-1,hp=4;
      rect(22,59,360,4,base);
      for(const at of hits){
        const x=22+360*at;
        if(at<=p&&at>=until){until=at+duration;hp--;rect(x,46,360*duration,27,'#705626')}
        line(x,39,x,80,ink);
        if(at<=p)label(i&&at===hits[1]?'무시':'피격',x,94,at===hits[1]&&i?mint:pink,'center');
      }
      for(let n=0;n<4;n++)rect(305+n*21,8,18,11,n<hp?mint:base);
      dot(22+360*p,61,6,cyan);
    });
    if(id===3){
      const state=p<.2||p>=.86?0:p<.43?1:2;
      const names=['대기','달리기','공중'];
      label(['대기 중','이동 입력','점프 입력','추가 점프 무시','착지 후 대기'][p<.2?0:p<.43?1:p<.64?2:p<.86?3:4],202,26,orange,'center');
      const x=[58,202,346];
      line(58,87,346,87,cyan);
      line(346,87,346,157,cyan);line(346,157,58,157,cyan);line(58,157,58,87,cyan);
      label('착지 후 복귀',202,179,cyan,'center');
      for(let n=0;n<3;n++){
        rect(x[n]-40,65,80,44,n===state?mint:base);
        label(names[n],x[n],92,n===state?'#10272a':ink,'center');
        if(n<2)label('▶',x[n]+71,91,cyan,'center');
      }
      label('▲',58,130,cyan,'center');
    }
    if(id===4)lanes('갱신마다 같은 거리','경과 시간 반영',i=>{
      for(const [row,fps] of [30,120].entries()){
        const y=43+row*32,updates=Math.floor(p*fps),distance=updates/(i?fps:120);
        label(fps+' FPS',10,y+4);
        rect(86,y-2,294,4,base);dot(86+294*distance,y,7,row?cyan:orange);
      }
      label((p*1000).toFixed(0)+' ms',390,18,ink,'right');
    });
    if(id===5){
      const top=87+52*Math.cos(p*Math.PI*2),blocked=top<=109&&top+60>=109,end=blocked?190:338;
      label(blocked?'첫 교점 · 벽':'첫 교점 · 상자',12,22,orange);
      rect(338,85,44,48,mint);label('상자',360,153,ink,'center');
      rect(190,top,19,60,pink);dot(32,109,10,cyan);
      line(32,109,end,109,cyan);dot(end,109,6,ink);
    }
    if(id===6)lanes('두 위치만 검사','이동 경로도 검사',i=>{
      const x=48+300*clamp((p-.12)/.68);
      rect(212,31,8,58,pink);line(48,60,348,60,base);
      for(const at of [48,348]){c.strokeStyle=ink;c.beginPath();c.arc(at,60,11,0,7);c.stroke()}
      dot(i?Math.min(x,201):x,60,11,i?mint:orange);
      if(x>=201)label(i?'접촉 지점에서 정지':x>231?'관통':'갱신 사이',390,18,ink,'right');
    });
    if(id===7){
      const count=Math.ceil(clamp(p/.84)*Math.max(...grids.map(g=>g.visited.length)));
      grids.forEach((g,i)=>{
        const ox=12+i*201,oy=46,cell=14;
        label(i?'B · A*':'A · 누적 비용만',ox,24,i?mint:ink);
        const seen=new Set(g.visited.slice(0,count));
        for(let n=0;n<g.width*g.height;n++){
          const color=g.walls.has(n)?'#030507':seen.has(n)?'#397a80':base;
          rect(ox+(n%g.width)*cell,oy+Math.floor(n/g.width)*cell,13,13,color);
        }
        const pos=n=>[ox+n%g.width*cell+6,oy+Math.floor(n/g.width)*cell+6];
        if(seen.has(g.goal))for(let k=1;k<g.path.length;k++)line(...pos(g.path[k-1]),...pos(g.path[k]),orange,3);
        dot(...pos(g.start),5,mint);dot(...pos(g.goal),5,pink);
        label('확인 '+seen.size+'칸'+(seen.has(g.goal)?' · 경로 '+(g.path.length-1)+'칸':''),ox,171);
      });
    }
    if(id===8)lanes('매번 생성','두 객체 재사용',i=>{
      const current=Math.min(5,Math.floor(p*6));
      for(let n=0;n<=current;n++){
        const x=35+n*66,number=i?n%2+1:n+1,active=n===current&&p*6-n<.8;
        dot(x,55,20,active?(i?mint:orange):base);
        label('#'+number,x,60,active?'#0c1214':ink,'center');
        if(active)dot(x,85,3+Math.sin((p*6-n)*Math.PI)*4,cyan);
      }
      label('생성 '+(i?2:current+1)+'개',390,18,ink,'right');
    });
  }
  gameplayBasics.forEach((item,i)=>{
    const [name,body,related]=item.topic;
    window.atlasDepth['17-'+(i+1)]={topics:[{name,body,related}],sources:[{title:['Godot · Area2D','Godot · Timer','Game Programming Patterns · State','Godot · 프레임과 물리 갱신','Godot · Ray-casting','Godot · RigidBody2D','Red Blob Games · Introduction to A*','Game Programming Patterns · Object Pool'][i],url:sources[i]}]};
    motions.set(item.en,(c,w,h,p)=>draw(i+1,c,w,h,p));
    motionNotes.set(item.en,item.note);
  });
  catalog.push({ko:'판정과 게임 로직',en:'Gameplay fundamentals',items:gameplayBasics});
})();
