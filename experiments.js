/* The learner chooses the next event. Each reset starts from the same state. */
const exercises=new Map();
const task=(term,prompt,init,status,actions)=>exercises.set(term,{prompt,init,status,actions});
const action=(label,available,apply)=>({label,available,apply});
const always=()=>true;
task('Optimistic UI','별을 누른 뒤 서버 응답을 직접 선택해 보세요.',()=>({pending:false,saved:false,view:false,msg:'서버 응답 대기 전'}),
 s=>(s.view?'★':'☆')+'  화면   /   서버 저장 '+(s.saved?'★':'☆')+'   ·   '+s.msg,[
 action('별 누르기',s=>!s.pending,s=>{s.view=!s.saved;s.pending=true;s.msg='전송 중'}),
 action('성공 응답',s=>s.pending,s=>{s.saved=s.view;s.pending=false;s.msg='저장 완료'}),
 action('실패 응답',s=>s.pending,s=>{s.view=s.saved;s.pending=false;s.msg='저장 실패 · 별을 눌러 다시 시도'})]);
task('Idempotency','같은 요청 ID와 다른 요청 ID로 각각 지급해 보세요.',()=>({balance:5,ids:[],msg:'처리한 요청 없음'}),
 s=>'보석 '+s.balance+'개   ·   '+s.msg,
 ['42','43'].map(id=>action('요청 '+id+' 보내기',always,s=>{const seen=s.ids.includes(id);if(!seen){s.ids.push(id);s.balance++}s.msg=seen?'요청 '+id+' 중복 · 추가 지급 0개':'요청 '+id+' 첫 처리 · 1개 지급'})));
task('Race conditions','A와 B가 읽고 쓰는 순서를 직접 골라 보세요.',()=>({balance:5,A:null,B:null,logs:[]}),
 s=>'공용 잔액 '+s.balance+'   ·   '+(s.logs.join(' → ')||'두 작업 대기'),
 ['A','B'].flatMap(k=>[
 action(k+' 읽기',s=>s[k]===null,s=>{s[k]=s.balance;s.logs.push(k+'가 '+s.balance+' 읽음')}),
 action(k+' +1 쓰기',s=>typeof s[k]==='number',s=>{s.balance=s[k]+1;s[k]='done';s.logs.push(k+'가 '+s.balance+' 씀')})]));
task('Atomicity','가방 이동을 시작하고 성공과 중간 실패를 각각 재현해 보세요.',()=>({a:3,b:2,pending:false,msg:'대기'}),
 s=>'저장된 가방 A '+s.a+'개   /   B '+s.b+'개   ·   '+s.msg,[
 action('이동 시작',s=>!s.pending&&s.a>0,s=>{s.pending=true;s.msg='차감·추가를 한 거래로 준비 중'}),
 action('거래 확정',s=>s.pending,s=>{s.a--;s.b++;s.pending=false;s.msg='두 변경을 함께 확정'}),
 action('도중 실패',s=>s.pending,s=>{s.pending=false;s.msg='거래 취소 · 두 가방 모두 이전 상태'})]);
task('Vacuously true','빈 방에 잠든 적과 깨어 있는 적을 추가해 두 조건을 비교하세요.',()=>({sleep:0,awake:0}),
 s=>'잠든 적 '+s.sleep+'명 · 깨어 있는 적 '+s.awake+'명\n모든 적이 잠듦  '+(s.awake?'거짓':'참')+'   /   적이 있고 모두 잠듦  '+(!s.awake&&s.sleep?'참':'거짓'),[
 action('잠든 적 추가',always,s=>s.sleep++),action('깨어 있는 적 추가',always,s=>s.awake++)]);
task('Invariants','아이템을 옮기며 양쪽의 합계가 보존되는지 보세요.',()=>({a:3,b:2}),
 s=>'가방 A '+s.a+'개   +   가방 B '+s.b+'개   =   전체 '+(s.a+s.b)+'개',[
 action('A → B 한 개',s=>s.a>0,s=>{s.a--;s.b++}),action('B → A 한 개',s=>s.b>0,s=>{s.b--;s.a++})]);
task('Progressive disclosure','처음 필요한 수치와 원할 때 확인할 수치를 구분한 장비 창입니다.',()=>({open:false}),
 s=>'철제 방패    방어력 +12'+(s.open?'\n화염 저항 +4%   /   무게 3.2kg   /   내구도 72／80':''),[
 action('상세 펼치기',s=>!s.open,s=>s.open=true),action('상세 접기',s=>s.open,s=>s.open=false)]);
task('Meaningful choice','장비 하나의 가격은 5골드입니다. 다음 전투에 가져갈 장비를 고르세요.',()=>({gear:'',result:''}),
 s=>(s.gear?'잔액 0골드 · '+s.gear:'잔액 5골드 · 장비 없음')+(s.result?'\n'+s.result:''),[
 action('장화 사기',s=>!s.gear,s=>s.gear='질주 장화'),action('방패 사기',s=>!s.gear,s=>s.gear='철제 방패'),
 action('다음 전투',s=>s.gear&&!s.result,s=>s.result=s.gear==='질주 장화'?'돌진 경로 밖으로 질주해 회피했습니다.':'돌진을 제자리에서 방어했습니다.')]);
function renderExercise(parent,lesson){
  if(lesson.draw){renderTuning(parent,lesson);return}
  let state=lesson.init();
  const intro=document.createElement('p');intro.textContent=lesson.prompt;
  const readout=document.createElement('output');readout.setAttribute('aria-live','polite');
  const bar=document.createElement('div');
  const controls=lesson.actions.map(act=>{
    const button=document.createElement('button');button.textContent=act.label;
    button.onclick=()=>{if(act.available(state)){act.apply(state);sync()}};bar.append(button);return button;
  });
  const reset=document.createElement('button');reset.textContent='처음 상태로';reset.onclick=()=>{state=lesson.init();sync()};bar.append(reset);
  function sync(){readout.textContent=lesson.status(state);controls.forEach((b,i)=>{b.disabled=!lesson.actions[i].available(state)})}
  parent.replaceChildren(intro,readout,bar);sync();
}
