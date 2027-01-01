/* 심화 주제와 근거 문서. 키는 catalog.js의 분류·항목 번호다. */
window.atlasDepth ||= {};
Object.assign(window.atlasDepth, {
  '5-1': {
    topics: [
      {"name":"로컬 입력 번호 (Input sequence number)","body":"오른쪽 이동을 41번, 정지를 42번으로 기록한다. 서버가 41번까지 확인해도 화면에는 이미 42번의 정지가 반영되어 있다."},
    ],
    sources: [
      {"title":"Gabriel Gambetta · Client-Side Prediction and Server Reconciliation","url":"https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html"},
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
    ],
  },
  '5-2': {
    topics: [
      {"name":"미확정 입력 재실행 (Input replay)","body":"서버가 8번 입력까지 처리한 위치를 보내면 1~8번은 이력에서 지운다. 그 위치에서 9번과 10번을 다시 실행해야 방금 누른 방향키가 사라지지 않는다."},
    ],
    sources: [
      {"title":"Gabriel Gambetta · Client-Side Prediction and Server Reconciliation","url":"https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html"},
    ],
  },
  '5-3': {
    topics: [
      {"name":"시뮬레이션과 표시 위치 분리 (Visual error smoothing)","body":"충돌 판정용 좌표는 서버 위치로 즉시 맞추고 캐릭터 모델의 화면상 오차만 서서히 줄일 수 있다. 보정 직후에는 발이 바닥 위를 조금 미끄러져 보일 수 있다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · State Synchronization","url":"https://gafferongames.com/post/state_synchronization/"},
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
    ],
  },
  '5-4': {
    topics: [
      {"name":"에르미트 보간 (Hermite interpolation)","body":"원운동의 두 위치 사이를 직선으로 이으면 물체가 안쪽을 가로지른다. 양 끝의 속도를 접선으로 사용하면 사이 궤적이 휘지만 스냅샷에 속도도 담아야 한다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"},
    ],
  },
  '5-5': {
    topics: [
      {"name":"추측 항법 (Dead reckoning)","body":"배처럼 급히 방향을 틀기 어려운 물체는 마지막 위치와 속도, 필요하면 가속도까지 보내 다음 상태를 추정할 수 있다. 언제든 정지하는 캐릭터 운동에는 같은 가정이 잘 맞지 않는다."},
      {"name":"외삽 오차의 성장 (Extrapolation error)","body":"직선 도로를 달리는 차는 마지막 속도로 한동안 잘 따라갈 수 있다. 골목으로 급히 꺾는 순간에는 예측 차가 직진하므로 마지막 관측 뒤 시간이 길수록 수정할 거리가 커진다."},
    ],
    sources: [
      {"title":"Gabriel Gambetta · Entity Interpolation","url":"https://www.gabrielgambetta.com/entity-interpolation.html"},
      {"title":"Glenn Fiedler · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"},
    ],
  },
  '5-6': {
    topics: [
      {"name":"사격 시점의 상태 이력 (Historical hit test)","body":"상대가 엄폐한 직후라도 서버가 사수에게 보였던 과거 위치에서 명중을 확인할 수 있다. 되감을 시간을 제한하면 높은 지연을 얼마나 보상할지와 엄폐한 쪽의 체감 사이에 절충점이 생긴다."},
    ],
    sources: [
      {"title":"Gabriel Gambetta · Lag Compensation","url":"https://www.gabrielgambetta.com/lag-compensation.html"},
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
    ],
  },
  '5-7': {
    topics: [
      {"name":"예측 입력 적중 (Correctly predicted input)","body":"상대가 계속 뒤로 걷는다고 가정했는데 늦게 온 입력도 뒤라면 이미 보여 준 자세를 유지한다. 갑자기 공격을 눌렀다면 그 프레임부터 다시 계산해 공격 동작 중간이 처음 보일 수 있다."},
    ],
    sources: [
      {"title":"Infil · Rollback Netcode","url":"https://words.infil.net/w02-netcode-p4.html"},
    ],
  },
  '5-8': {
    topics: [
      {"name":"서버가 소유하는 상태 (Server authority)","body":"플레이어 화면은 발사 반동을 바로 재생해도 대상의 체력은 서버의 명중 확정에 맞춰 바꾼다. 조작의 즉각성과 여러 참가자가 공유해야 할 결과를 따로 다루는 예다."},
    ],
    sources: [
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
      {"title":"Gabriel Gambetta · Client-Side Prediction and Server Reconciliation","url":"https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html"},
    ],
  },
  '5-9': {
    topics: [
      {"name":"틱과 표시 프레임 분리 (Simulation tick vs. render frame)","body":"128Hz 시뮬레이션과 60Hz 표시가 함께 돌면 표시 한 장 사이에 이동 틱이 둘 이상 들어갈 수 있다. 주사율을 올려도 서버의 판정 간격은 그대로다."},
    ],
    sources: [
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
      {"title":"Glenn Fiedler · Fix Your Timestep!","url":"https://gafferongames.com/post/fix_your_timestep/"},
    ],
  },
  '5-10': {
    topics: [
      {"name":"기준 스냅샷 (Acknowledged baseline)","body":"수신자가 20번 상태를 받았다고 알려 주면 23번 상태를 20번과의 차이로 보낼 수 있다. 아직 도착 여부를 모르는 22번을 기준으로 쓰면 23번만 받은 쪽에서 복원할 수 없다."},
      {"name":"양자화 (Quantization)","body":"회전이나 위치의 허용 정밀도를 정해 더 적은 비트로 기록한다. 격자 간격을 넓히면 패킷은 작아지지만 천천히 움직이는 물체가 작은 계단처럼 이동할 수 있다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · Snapshot Compression","url":"https://gafferongames.com/post/snapshot_compression/"},
    ],
  },
  '5-11': {
    topics: [
      {"name":"가시성 여유 (Visibility look-ahead)","body":"문을 돌아설 때까지 상태 전송을 미루면 입구에서 상대가 뒤늦게 나타난다. VALORANT는 곧 보일 위치까지 고려해 먼저 관련 상태를 보내는 방식으로 이 순간을 줄였다."},
    ],
    sources: [
      {"title":"Riot Games · VALORANT Fog of War","url":"https://www.riotgames.com/en/news/demolishing-wallhacks-valorants-fog-war"},
      {"title":"Glenn Fiedler · State Synchronization","url":"https://gafferongames.com/post/state_synchronization/"},
    ],
  },
  '5-12': {
    topics: [
      {"name":"재생 여유 시간 (Playback delay)","body":"세 번째 상태가 잠시 늦어도 두 번째 상태를 아직 재생 중이면 정상 시각에 이어 붙일 수 있다. 여유를 늘리면 끊김은 줄지만 상대의 궤적 전체가 그만큼 과거에 놓인다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"},
      {"title":"Glenn Fiedler · State Synchronization","url":"https://gafferongames.com/post/state_synchronization/"},
    ],
  },
  '5-13': {
    topics: [
      {"name":"왕복 시각 표본 (Four timestamps)","body":"보낸 시각, 상대의 수신·회신 시각, 돌아온 시각을 함께 쓰면 상대가 처리하느라 기다린 시간과 왕복 지연을 구분할 수 있다. 다만 가는 길과 오는 길의 지연 차이는 시차 추정에 남는다."},
    ],
    sources: [
      {"title":"IETF · NTPv4, Clock Offset and Delay","url":"https://www.rfc-editor.org/rfc/rfc5905#section-8"},
    ],
  },
  '5-14': {
    topics: [
      {"name":"렌더 대기열 (Render queue)","body":"GPU가 밀렸는데 CPU가 다음 장면을 계속 제출하면 입력이 이미 준비된 프레임 뒤에 선다. 대기열을 줄이면 같은 평균 FPS에서도 클릭 후 첫 화면 반응이 빨라질 수 있다."},
    ],
    sources: [
      {"title":"NVIDIA · Understanding System Latency","url":"https://www.nvidia.com/en-us/geforce/guides/system-latency-optimization-guide/"},
    ],
  },
  '5-15': {
    topics: [
      {"name":"우선순위 누적 (Priority accumulator)","body":"이번 패킷에 담지 못한 물체는 중요도 점수를 다음 갱신까지 쌓는다. 앞의 공을 자주 보내면서도 한동안 소식 없던 상자가 결국 전송 차례를 얻는다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · State Synchronization","url":"https://gafferongames.com/post/state_synchronization/"},
    ],
  },
  '5-16': {
    topics: [
      {"name":"최소 정보 공개 (Information minimization)","body":"클라이언트가 다음 화면을 그리는 데 필요한 상대의 위치만 받도록 하면 아직 볼 수 없는 영역의 상태가 로컬에 쌓이지 않는다. 문을 열 때의 지연도 함께 확인해야 한다."},
    ],
    sources: [
      {"title":"Riot Games · Peeking into VALORANT's Netcode","url":"https://www.riotgames.com/en/news/peeking-valorants-netcode"},
      {"title":"Riot Games · VALORANT Fog of War","url":"https://www.riotgames.com/en/news/demolishing-wallhacks-valorants-fog-war"},
    ],
  },
  '5-17': {
    topics: [
      {"name":"안전성과 진행성 (Safety and liveness)","body":"아이템 교환에서 같은 검이 양쪽 가방에 동시에 들어가지 않는지와, 수락한 교환이 언젠가 완료되는지는 별도 조건이다. 교환을 영원히 막는 구현은 첫 검사만 통과할 수 있다."},
    ],
    sources: [
      {"title":"Leslie Lamport · Safety, Liveness, and Fairness","url":"https://lamport.azurewebsites.net/tla/safety-liveness.pdf"},
      {"title":"PostgreSQL · Transactions","url":"https://www.postgresql.org/docs/current/tutorial-transactions.html"},
    ],
  },
  '5-18': {
    topics: [
      {"name":"약한 공정성 (Weak fairness)","body":"계속 실행 가능한 대기열 작업에 언젠가는 차례가 와야 한다는 가정을 둔다. 잠깐씩만 실행 가능해졌다 막히는 작업까지 보장하려면 더 강한 조건이 필요하다."},
    ],
    sources: [
      {"title":"Leslie Lamport · Safety, Liveness, and Fairness","url":"https://lamport.azurewebsites.net/tla/safety-liveness.pdf"},
    ],
  },
  '5-19': {
    topics: [
      {"name":"잠금 획득 순서 (Lock ordering)","body":"두 창고 사이 물건을 옮길 때 모든 작업이 창고 번호가 작은 쪽부터 잠그면 서로 두 번째 창고를 기다리는 순환을 끊는다. 먼저 잡힌 창고를 잠시 기다리는 일은 여전히 가능하다."},
    ],
    sources: [
      {"title":"Oracle · Deadlock","url":"https://docs.oracle.com/javase/tutorial/essential/concurrency/deadlock.html"},
      {"title":"Oracle · Avoiding Deadlock","url":"https://docs.oracle.com/cd/E19455-01/806-5257/6je9h0347/index.html"},
    ],
  },
  '5-20': {
    topics: [
      {"name":"되양보의 반복 (Mutual yielding)","body":"좁은 문에서 두 캐릭터가 동시에 양보하고 동시에 전진하면 위치 상태는 계속 바뀌어도 통과 횟수는 0이다. 검사할 때 상태 변화 수와 실제 완료 수를 따로 세면 드러난다."},
    ],
    sources: [
      {"title":"Oracle · Starvation and Livelock","url":"https://docs.oracle.com/javase/tutorial/essential/concurrency/starvelive.html"},
    ],
  },
  '5-21': {
    topics: [
      {"name":"대기 기회 누적 (Aging)","body":"중요도만으로 일감을 고르면 작은 소품 갱신이 매번 뒤로 밀릴 수 있다. 미처리 일감의 점수를 대기 시간과 함께 올리면 화면에 잘 띄지 않는 소품도 갱신 기회를 얻는다."},
    ],
    sources: [
      {"title":"Oracle · Starvation and Livelock","url":"https://docs.oracle.com/javase/tutorial/essential/concurrency/starvelive.html"},
      {"title":"Glenn Fiedler · State Synchronization","url":"https://gafferongames.com/post/state_synchronization/"},
    ],
  },
  '5-22': {
    topics: [
      {"name":"읽기·수정·쓰기 (Read–modify–write)","body":"두 작업이 같은 점수 10을 읽고 각각 1을 더한 뒤 쓰면 마지막에 11만 남을 수 있다. 읽기부터 쓰기까지 한 연산으로 보호하면 두 번째 작업이 11을 읽어 12를 기록한다."},
    ],
    sources: [
      {"title":"Oracle · Thread Interference","url":"https://docs.oracle.com/javase/tutorial/essential/concurrency/interfere.html"},
    ],
  },
  '5-23': {
    topics: [
      {"name":"선형화 지점 (Linearization point)","body":"A가 1을 썼다는 응답을 받고 나서 B가 읽기 시작하면, 그 사이 다른 쓰기가 없는 한 B는 1을 봐야 한다. 호출 구간이 겹칠 때에는 두 연산의 순서를 정할 여지가 있다."},
    ],
    sources: [
      {"title":"Jepsen · Linearizability","url":"https://jepsen.io/consistency/models/linearizable"},
    ],
  },
  '5-24': {
    topics: [
      {"name":"직렬화 실패와 재시도 (Serialization failure)","body":"남은 자리 수를 읽고 서로 다른 자리를 차지하는 두 거래가 각자 보던 조건을 깨뜨릴 수 있다. 직렬화 격리는 둘 중 하나를 취소할 수 있으므로 취소된 쪽은 판단에 쓴 조회부터 다시 한다."},
    ],
    sources: [
      {"title":"PostgreSQL · Transaction Isolation","url":"https://www.postgresql.org/docs/current/transaction-iso.html"},
    ],
  },
  '5-25': {
    topics: [
      {"name":"읽기 일관성 선택 (Read consistency)","body":"장비 변경 직후 일반 조회에는 이전 장비가 잠시 남을 수 있다. 더 강한 읽기를 지원하는 저장소에서는 방금 확정한 장비가 즉시 보여야 하는 화면만 그 방식으로 조회할 수 있다."},
    ],
    sources: [
      {"title":"Amazon DynamoDB · Read Consistency","url":"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html"},
    ],
  },
  '5-26': {
    topics: [
      {"name":"요청 식별자 (Idempotency token)","body":"보상 요청의 응답이 끊겨 다시 보낼 때 처음과 같은 식별자를 붙인다. 서버는 이미 지급한 결과를 찾아 돌려주고, 의도적으로 두 번째 보상을 받을 때에는 새 식별자를 사용한다."},
    ],
    sources: [
      {"title":"AWS Builders’ Library · Making retries safe with idempotent APIs","url":"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"},
    ],
  },
  '5-27': {
    topics: [
      {"name":"커밋과 롤백 (Commit / rollback)","body":"교환 중 A의 돈을 빼고 B에게 넣기 전에 실패하면 두 잔액을 함께 복원한다. 성공한 경우에만 새 잔액 쌍을 한 묶음으로 공개한다."},
    ],
    sources: [
      {"title":"PostgreSQL · Transactions","url":"https://www.postgresql.org/docs/current/tutorial-transactions.html"},
    ],
  },
  '5-28': {
    topics: [
      {"name":"상태 체크섬 (State checksum)","body":"두 실행에 같은 입력 기록을 넣고 틱마다 물리 상태를 비교하면 최종 위치가 크게 벌어지기 전 처음 달라진 틱을 찾을 수 있다. 객체의 처리 순서도 고정해야 한다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · Deterministic Lockstep","url":"https://gafferongames.com/post/deterministic_lockstep/"},
      {"title":"Box2D · Determinism","url":"https://box2d.org/posts/2024/08/determinism/"},
    ],
  },
  '5-29': {
    topics: [
      {"name":"잔여 시간 누산기 (Accumulator)","body":"16ms 단위 물리를 쓰는 예에서 25ms가 지나면 한 번 계산하고 9ms를 남긴다. 남은 시간을 다음 프레임에 더하고, 렌더에서는 두 물리 상태를 보간해 계단식 움직임을 줄인다."},
    ],
    sources: [
      {"title":"Glenn Fiedler · Fix Your Timestep!","url":"https://gafferongames.com/post/fix_your_timestep/"},
    ],
  },
  '5-30': {
    topics: [
      {"name":"융합 곱셈·덧셈 (Fused multiply-add)","body":"곱한 뒤 더할 때 한 번만 반올림하는 기기와 곱·합을 따로 반올림하는 기기는 마지막 비트가 달라질 수 있다. 같은 입력 기록을 여러 대상에서 재생해 결과 해시를 비교한다."},
    ],
    sources: [
      {"title":"Box2D · Determinism","url":"https://box2d.org/posts/2024/08/determinism/"},
    ],
  },
  '5-31': {
    topics: [
      {"name":"로컬 원점 이동 (Origin rebasing)","body":"플레이어가 구역을 넘는 시점에 주변 물체에서 같은 오프셋을 빼면 서로의 거리는 보존된다. 이동 전 좌표를 기억하는 궤적이나 여러 참가자의 위치에는 어느 원점 기준인지 함께 관리해야 한다."},
      {"name":"넓은 좌표의 표현 간격 (Floating-point spacing)","body":"원점에서 멀수록 단정밀도 좌표의 인접한 표현값 사이가 멀어져 작은 발걸음이 같은 값으로 반올림된다. 배정밀도 좌표는 범위를 넓히고, 원점 이동은 주변 물체의 상대 좌표를 작게 유지한다."},
    ],
    sources: [
      {"title":"Godot · Large world coordinates","url":"https://docs.godotengine.org/en/stable/tutorials/physics/large_world_coordinates.html"},
    ],
  },
  '5-32': {
    topics: [
      {"name":"상태 전이 뒤 검사 (Inductive invariant)","body":"배낭 두 개 사이에서 구슬 하나를 옮길 때 초기 총합이 6이고 모든 정상 이동이 합을 보존하면 몇 번을 옮겨도 총합은 6이다. 하나를 꺼내고 둘을 넣는 잘못된 전이는 즉시 걸린다."},
    ],
    sources: [
      {"title":"Leslie Lamport · Safety, Liveness, and Fairness","url":"https://lamport.azurewebsites.net/tla/safety-liveness.pdf"},
      {"title":"PostgreSQL · Transactions","url":"https://www.postgresql.org/docs/current/tutorial-transactions.html"},
    ],
  },
  '5-33': {
    topics: [
      {"name":"전칭과 존재 조건 (Universal / existential)","body":"파티원 전원이 준비됐는지 검사하면 빈 파티에서도 반례가 없어 참이다. 출발 조건이 한 명 이상을 요구한다면 인원수 검사도 따로 둬야 한다."},
    ],
    sources: [
      {"title":"MDN · Array.prototype.every","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every"},
    ],
  },
  '5-34': {
    topics: [
      {"name":"시드와 실패 입력 보관 (Seed corpus)","body":"정상적인 인벤토리 정렬 예시에서 빈 목록, 중복 이름, 한 칸짜리 목록 등을 생성해 검사한다. 정렬 뒤 개수가 달라진 입력을 보관하면 이후 버전에서도 같은 자료로 재검사할 수 있다."},
    ],
    sources: [
      {"title":"Go · Fuzzing","url":"https://go.dev/doc/security/fuzz/"},
    ],
  },
  '5-35': {
    topics: [
      {"name":"반례 축소 (Shrinking)","body":"가방 정렬 후 아이템 수가 그대로인지 검사하다 40개짜리 목록에서 실패하면, 실패를 유지하는 더 작은 목록을 찾는다. 같은 이름 두 개만 남는다면 재현 조건이 읽기 쉬워진다."},
    ],
    sources: [
      {"title":"Hypothesis · Property-based testing","url":"https://github.com/HypothesisWorks/hypothesis"},
    ],
  },
  '5-36': {
    topics: [
      {"name":"의도한 차이의 승인 (Snapshot review)","body":"능력창에 새 칸을 더했을 때 기준 출력과 달라졌다는 사실만으로 실패 원인을 알 수는 없다. 바뀐 칸을 검토하고, 매번 달라지는 날짜에는 고정값이나 속성 매처를 쓴다."},
    ],
    sources: [
      {"title":"Jest · Snapshot Testing","url":"https://jestjs.io/docs/snapshot-testing"},
    ],
  },
  '5-37': {
    topics: [
      {"name":"필수 상태 검사 (Required status check)","body":"저장 파일 호환 검사를 병합 조건으로 걸면 화면 검사에 통과한 변경도 저장 검사에서 실패하는 동안 대기한다. 새 변경을 올린 뒤 어떤 검사 결과가 현재 버전에 대한 것인지 확인한다."},
    ],
    sources: [
      {"title":"GitHub Docs · About protected branches","url":"https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"},
    ],
  },
  '6-1': {
    topics: [
      {"name":"임계 경로 (Critical path)","body":"60Hz에서 약 16.7ms 안에 다음 표시를 준비한다. CPU 8ms와 GPU 12ms가 서로 다른 프레임을 겹쳐 처리한다면 단순 합 20ms로 판정할 수 없다. 어떤 작업을 기다리느라 다음 표시가 늦는지 본다."},
    ],
    sources: [
      {"title":"Android Developers · Frame Pacing library","url":"https://developer.android.com/games/sdk/frame-pacing"},
      {"title":"NVIDIA GPU Gems · Graphics Pipeline Performance","url":"https://developer.nvidia.com/gpugems/gpugems/part-v-performance-and-practicalities/chapter-28-graphics-pipeline-performance"},
    ],
  },
  '6-2': {
    topics: [
      {"name":"표시 주기 맞추기 (Presentation cadence)","body":"60Hz 화면에서 새 그림을 2회 주사마다 내면 30fps가 고르게 보인다. 1회와 3회씩 번갈아 유지해도 평균은 30fps지만 등속 카메라가 한 번씩 덜컥인다."},
    ],
    sources: [
      {"title":"Android Developers · Frame Pacing library","url":"https://developer.android.com/games/sdk/frame-pacing"},
    ],
  },
  '6-3': {
    topics: [
      {"name":"백분위 경계 (Percentile threshold)","body":"프레임 시간을 작은 값부터 정렬했을 때 p99가 28ms라면 대략 99%가 그 시간 안에 들어온다. 남은 1%가 얼마나 더 느렸는지는 경계값만으로 알 수 없다."},
      {"name":"느린 구간의 평균 (1% low)","body":"느린 프레임들의 평균을 쓸 때와 백분위 경계 하나를 FPS로 바꿀 때는 결과가 다르다. 두 PC를 비교하려면 사용한 도구의 집계 방식과 측정 구간을 맞춘다."},
    ],
    sources: [
      {"title":"NVIDIA · FrameView 사용자 가이드","url":"https://images.nvidia.com/content/geforce/technologies/frameview/frameview-1-4-user-guide-web-version.pdf"},
    ],
  },
  '6-4': {
    topics: [
      {"name":"첫 사용 지연 (First-use hitch)","body":"새 이펙트가 처음 등장할 때만 긴 프레임이 생긴다면 그 장면을 다시 지나가 본다. 파이프라인 준비가 원인인 경우 캐시가 따뜻해진 두 번째 통과에서는 멈춤이 줄어든다."},
    ],
    sources: [
      {"title":"Epic Games · PSO Precaching","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine"},
    ],
  },
  '6-5': {
    topics: [
      {"name":"CPU 제출 병목 (CPU submission bottleneck)","body":"저해상도에서도 작은 소품을 수천 번 따로 그릴 때 CPU 준비 시간이 크게 들 수 있다. 같은 메시를 인스턴싱한 뒤 CPU 시간이 줄고 GPU 시간은 비슷한지 비교한다."},
      {"name":"해상도 변화 실험 (Resolution scaling test)","body":"같은 장면과 카메라에서 내부 해상도만 낮춰 시간을 비교한다. 픽셀 처리량이 병목이면 보통 GPU 시간이 줄지만, CPU의 그리기 제출이 병목이면 픽셀 수를 줄여도 표시 속도가 거의 그대로일 수 있다."},
    ],
    sources: [
      {"title":"NVIDIA GPU Gems · Graphics Pipeline Performance","url":"https://developer.nvidia.com/gpugems/gpugems/part-v-performance-and-practicalities/chapter-28-graphics-pipeline-performance"},
    ],
  },
  '6-6': {
    topics: [
      {"name":"메모리 대역폭 (Memory bandwidth)","body":"같은 화면에서 텍스처의 더 작은 밉을 쓰거나 색 버퍼 형식을 줄이면 전송하는 바이트가 달라진다. 변화 전후의 GPU 시간으로 어떤 전송 구간이 비싼지 좁혀 간다."},
      {"name":"픽셀 채움 (Fill rate)","body":"반투명 안개를 여러 겹 겹치면 같은 픽셀에서 블렌딩과 쓰기가 반복된다. 겹침 면적을 줄였을 때의 변화와 해상도를 내렸을 때의 변화를 함께 본다."},
    ],
    sources: [
      {"title":"NVIDIA GPU Gems · Graphics Pipeline Performance","url":"https://developer.nvidia.com/gpugems/gpugems/part-v-performance-and-practicalities/chapter-28-graphics-pipeline-performance"},
    ],
  },
  '6-7': {
    topics: [
      {"name":"패스별 제출 (Draws per pass)","body":"같은 바위도 재질 슬롯이 둘이면 여러 그리기로 나뉠 수 있고, 그림자 패스에서도 다시 제출될 수 있다. 물체 수와 캡처에 기록된 드로 수를 일대일로 세면 어긋난다."},
    ],
    sources: [
      {"title":"Unity · Draw call batching","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/DrawCallBatching.html"},
      {"title":"Unity · GPU instancing","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/GPUInstancing.html"},
    ],
  },
  '6-8': {
    topics: [
      {"name":"상태별 정렬 (State sorting)","body":"불투명 물체의 같은 재질을 모아 그리면 텍스처나 파이프라인 교체가 준다. 반투명 유리는 앞뒤 순서를 바꾸면 합성색도 달라져 같은 방식으로 자유롭게 정렬하기 어렵다."},
    ],
    sources: [
      {"title":"Unity · Draw call batching","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/DrawCallBatching.html"},
      {"title":"NVIDIA GPU Gems · Graphics Pipeline Performance","url":"https://developer.nvidia.com/gpugems/gpugems/part-v-performance-and-practicalities/chapter-28-graphics-pipeline-performance"},
    ],
  },
  '6-9': {
    topics: [
      {"name":"GPU 인스턴싱 (GPU instancing)","body":"같은 나무 메시와 재질을 유지하고 위치나 잎 색만 인스턴스별로 전달하면 한 드로에서 여러 그루를 그릴 수 있다."},
      {"name":"정적 배칭 (Static batching)","body":"움직이지 않는 서로 다른 메시를 공통 버퍼에 모으면 상태 변경을 줄일 수 있다. 같은 메시를 반복 배치할 때에는 정적 배칭의 추가 기하 메모리와 인스턴싱의 공유 비용을 비교한다."},
    ],
    sources: [
      {"title":"Unity · Draw call batching","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/DrawCallBatching.html"},
      {"title":"Unity · GPU instancing","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/GPUInstancing.html"},
    ],
  },
  '6-10': {
    topics: [
      {"name":"가시 인스턴스 압축 (Visible instance compaction)","body":"GPU가 후보 나무를 검사한 뒤 보이는 나무의 번호만 조밀한 목록에 쓰고 개수를 갱신한다. 뒤의 드로가 이 목록을 사용하면 매 프레임 CPU로 개수를 가져올 필요가 줄어든다."},
    ],
    sources: [
      {"title":"Victor Blanco · Compute-based Culling","url":"https://vkguide.dev/docs/gpudriven/compute_culling/"},
      {"title":"Microsoft · ExecuteIndirect","url":"https://learn.microsoft.com/en-us/windows/win32/api/d3d12/nf-d3d12-id3d12graphicscommandlist-executeindirect"},
    ],
  },
  '6-11': {
    topics: [
      {"name":"인자 버퍼와 개수 버퍼 (Argument / count buffer)","body":"인자 버퍼에는 각 드로의 인스턴스 수 등을, 선택적인 개수 버퍼에는 실행할 명령 수를 둔다. 풀이 한 포기도 남지 않은 묶음은 인스턴스 수를 0으로 기록할 수 있다."},
    ],
    sources: [
      {"title":"Microsoft · ExecuteIndirect","url":"https://learn.microsoft.com/en-us/windows/win32/api/d3d12/nf-d3d12-id3d12graphicscommandlist-executeindirect"},
    ],
  },
  '6-12': {
    topics: [
      {"name":"화면 점유 높이 (Screen-relative height)","body":"같은 거리에 있어도 망원으로 확대한 나무는 화면을 크게 차지한다. 거리 대신 화면 높이 비율로 전환하면 확대된 가지가 지나치게 일찍 단순해지는 일을 줄인다."},
      {"name":"교차 페이드 (LOD cross-fade)","body":"전환대에서 이전 메시와 다음 메시의 픽셀을 교차시켜 윤곽이 단번에 바뀌는 느낌을 누그러뜨린다. 두 표현이 함께 기여하는 구간에는 추가 작업이 든다."},
    ],
    sources: [
      {"title":"Unity · LOD Group","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/class-LODGroup.html"},
    ],
  },
  '6-13': {
    topics: [
      {"name":"프록시 메시와 재질 병합 (Proxy mesh / material merge)","body":"멀리 있는 마을의 건물을 묶고 재질까지 합치면 창문 하나마다 별도 드로를 낼 필요가 준다. 대신 하나의 프록시로 묶은 뒤에는 개별 집의 가시성을 따로 걸러 내기 어렵다."},
    ],
    sources: [
      {"title":"Epic Games · World Partition Hierarchical Level of Detail","url":"https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine"},
    ],
  },
  '6-14': {
    topics: [
      {"name":"시점별 그림 전환 (View-dependent impostor)","body":"멀리 있는 나무를 미리 찍은 여러 방향 중 현재 시점과 가까운 사진으로 그린다. 두 방향을 섞으면 각도 전환이 덜 튀지만 이미지 저장 공간과 표본 읽기가 추가된다."},
    ],
    sources: [
      {"title":"Wolfire Games · Imposters","url":"https://www.wolfire.com/blog/2010/10/Imposters/"},
    ],
  },
  '6-16': {
    topics: [
      {"name":"보수적인 깊이 축약 (Conservative depth reduction)","body":"표준 깊이에서 큰 값이 멀다면 네 칸의 가장 먼 깊이를 상위 칸에 남겨야 그 영역 전체가 가리는지 판단할 수 있다. 역방향 깊이는 같은 의미를 얻으려 최솟값을 쓴다. 빈틈이 하나라도 있으면 뒤 물체를 섣불리 버리지 않는다."},
    ],
    sources: [
      {"title":"Victor Blanco · Compute-based Culling","url":"https://vkguide.dev/docs/gpudriven/compute_culling/"},
    ],
  },
  '6-17': {
    topics: [
      {"name":"상주 밉과 요구 밉 (Resident / wanted mip)","body":"빠르게 표지판으로 다가가면 일단 메모리에 있는 작은 밉이 보이고 큰 밉이 들어온 뒤 글씨가 또렷해진다. 풀 예산이 모자라면 멀어진 표면의 고해상도 밉을 먼저 내릴 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Texture Streaming Overview","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/texture-streaming-overview-for-unreal-engine"},
    ],
  },
  '6-18': {
    topics: [
      {"name":"블록 텍스처 압축 (Block compression)","body":"BC 계열은 4×4 텍셀 묶음을 정해진 크기로 표현한다. VRAM 사용량은 줄지만 한 블록 안의 가는 색 경계는 번질 수 있다."},
      {"name":"메시 양자화와 인덱스 압축 (Mesh quantization / index compression)","body":"정점 좌표를 일정 격자에 반올림하고 반복되는 인덱스 흐름을 짧게 기록할 수 있다. 전자는 정밀도를 줄이지만 후자는 같은 인덱스열을 더 적은 바이트로 복원할 수 있다."},
    ],
    sources: [
      {"title":"Microsoft · Block Compression","url":"https://learn.microsoft.com/en-us/windows/win32/direct3d11/texture-block-compression-in-direct3d-11"},
      {"title":"meshoptimizer · Mesh compression","url":"https://github.com/zeux/meshoptimizer"},
    ],
  },
  '6-19': {
    topics: [
      {"name":"셰이더와 파이프라인 조합 (Shader vs. PSO)","body":"픽셀 셰이더가 미리 컴파일돼 있어도 깊이·블렌드·출력 형식의 조합은 첫 사용 때 준비가 필요할 수 있다. 전투 전에 해당 PSO를 요청하면 첫 이펙트가 멈출 위험과 로딩 시간 사이에서 조절할 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · PSO Precaching","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine"},
      {"title":"Unity · Shader variants","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/shader-variants.html"},
    ],
  },
  '6-20': {
    topics: [
      {"name":"변형 제거 (Variant stripping)","body":"켜고 끌 수 있는 독립 기능이 세 개면 최대 8조합이다. 출시 재질에서 쓰지 않는 조합을 제거하면 빌드가 가벼워지지만 런타임에 켜야 하는 조합까지 빼지 않았는지 점검한다."},
    ],
    sources: [
      {"title":"Unity · Shader variants","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/shader-variants.html"},
    ],
  },
  '6-21': {
    topics: [
      {"name":"상주 웨이브 수 (Wave occupancy)","body":"메모리를 기다리는 웨이브 대신 준비된 다른 웨이브를 실행하면 대기를 숨길 수 있다. 하지만 이미 산술 연산이 포화된 패스에서는 더 많은 웨이브를 상주시켜도 빨라진다는 보장이 없다."},
      {"name":"레지스터 할당 경계 (Register allocation granularity)","body":"웨이브마다 예약하는 레지스터가 일정 경계를 넘으면 동시에 머물 수 있는 웨이브가 하나 줄 수 있다. 점유율을 높여도 연산기가 이미 바쁘다면 실제 시간은 줄지 않을 수 있다."},
    ],
    sources: [
      {"title":"AMD GPUOpen · Occupancy explained","url":"https://gpuopen.com/learn/occupancy-explained/"},
    ],
  },
  '6-22': {
    topics: [
      {"name":"큐 사이 의존성 (Cross-queue synchronization)","body":"그림자를 계산하는 동안 무관한 입자 시뮬레이션을 다른 큐에서 실행할 수 있다. 같은 결과 버퍼를 읽는 패스 앞에는 동기화가 필요하며, 두 큐가 같은 자원을 두고 경쟁하면 겹쳐도 느려질 수 있다."},
    ],
    sources: [
      {"title":"AMD GPUOpen · Leveraging Asynchronous Queues for Concurrent Execution","url":"https://gpuopen.com/learn/concurrent-execution-asynchronous-queues/"},
    ],
  },
  '6-23': {
    topics: [
      {"name":"분할 지연 (Amortized latency)","body":"한 번에 8ms 걸리는 일을 여덟 번의 작은 몫으로 나누면 단일 프레임 충격은 줄어든다. 전체 결과는 여러 프레임 뒤에야 준비되며 관리 비용까지 총작업량이 저절로 줄지는 않는다."},
    ],
    sources: [
      {"title":"Unity · Incremental garbage collection","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/performance-incremental-garbage-collection.html"},
    ],
  },
  '6-24': {
    topics: [
      {"name":"병렬 처리의 경계 (Parallel job dependencies)","body":"적 100명의 이동은 각자 계산하고 마지막에 한 작업이 결과를 모을 수 있다. 같은 위치 배열을 여러 작업이 동시에 수정하면 순서에 따라 충돌하므로 쓰기 범위나 의존성을 나눈다."},
      {"name":"의존성 핸들 (Job dependency)","body":"경로 계산과 옷감 계산을 다른 작업자에게 나눠도 둘의 결과를 쓰는 패스는 먼저 끝나야 할 작업을 기다린다. 발행 직후마다 기다리면 나눠 놓은 작업도 직렬로 돌아간다."},
    ],
    sources: [
      {"title":"Unity · Job dependencies","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/JobSystemJobDependencies.html"},
    ],
  },
  '6-25': {
    topics: [
      {"name":"속성별 배열 (Structure of Arrays)","body":"체력만 갱신할 때 이름·장비·효과 목록이 섞인 캐릭터 전체보다 체력값을 연속 배열에 모아 읽으면 한 캐시 줄에서 더 많은 유효 값을 쓸 수 있다. 함께 읽는 속성이 바뀌면 적합한 배치도 달라진다."},
    ],
    sources: [
      {"title":"Robert Nystrom · Data Locality","url":"https://gameprogrammingpatterns.com/data-locality.html"},
    ],
  },
  '6-26': {
    topics: [
      {"name":"재사용 슬롯의 초기화 (Pool reset)","body":"버려진 탄피의 자리를 새 탄피가 빌리면 위치뿐 아니라 남은 수명과 이전 참조도 초기화해야 한다. 동시에 필요한 수가 풀 크기를 넘을 때 생성을 건너뛸지 오래된 탄피를 회수할지도 정한다."},
    ],
    sources: [
      {"title":"Robert Nystrom · Object Pool","url":"https://gameprogrammingpatterns.com/object-pool.html"},
    ],
  },
  '6-27': {
    topics: [
      {"name":"해상도 제어 (Dynamic resolution scaling)","body":"가로와 세로를 각각 80%로 줄이면 내부 픽셀은 원래의 64%가 된다. 목표 시간 주변에서 매번 비율을 바꾸지 않도록 여유 구간을 두면 화질 진동을 줄일 수 있다."},
      {"name":"시간축 업스케일링 (Temporal upscaling)","body":"현재 저해상도 화면에 이전 프레임과 이동 벡터를 결합한다. 막 드러난 글자처럼 쓸 만한 이력이 없는 영역은 새 표본이 쌓이기 전까지 덜 안정적일 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Dynamic Resolution","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/dynamic-resolution-in-unreal-engine"},
      {"title":"AMD GPUOpen · FidelityFX Super Resolution 2.3","url":"https://gpuopen.com/manuals/fidelityfx_sdk/techniques/super-resolution-temporal/"},
    ],
  },
  '6-28': {
    topics: [
      {"name":"셰이딩 빈도 이미지 (Shading-rate image)","body":"완만한 바닥에는 2×2 픽셀당 셰이딩 한 번을, 가는 윤곽 주변에는 1×1을 배정할 수 있다. 셰이더 결과를 공유하는 픽셀이 늘어도 삼각형의 화면 점유 판정은 출력 해상도에서 유지된다."},
    ],
    sources: [
      {"title":"DirectX Engineering Specs · Variable Rate Shading","url":"https://microsoft.github.io/DirectX-Specs/d3d/VariableRateShading.html"},
      {"title":"The Coalition · Moving Gears to Tier 2 Variable Rate Shading","url":"https://devblogs.microsoft.com/directx/gears-vrs-tier2/"},
    ],
  },
  '6-29': {
    topics: [
      {"name":"GPU 타임스탬프 질의 (GPU timestamp query)","body":"CPU에서 그리기 함수를 호출해 돌아오기까지의 시간에는 GPU가 나중에 실행할 작업이 빠질 수 있다. GPU 명령 사이에 타임스탬프를 남기고 나중에 차이를 읽어 해당 패스 비용을 본다."},
    ],
    sources: [
      {"title":"WebGPU Fundamentals · Timing Performance","url":"https://webgpufundamentals.org/webgpu/lessons/webgpu-timing.html"},
    ],
  },
  '6-30': {
    topics: [
      {"name":"깊이 조기 거부 (Early depth rejection)","body":"불투명 벽을 먼저 그려 깊이를 남기면 뒤쪽 면은 비싼 픽셀 계산 전에 버려질 수 있다. 반투명 연기에서는 앞 레이어를 통과한 배경색도 필요해 같은 절약을 기대하기 어렵다."},
    ],
    sources: [
      {"title":"NVIDIA GPU Gems · Graphics Pipeline Performance","url":"https://developer.nvidia.com/gpugems/gpugems/part-v-performance-and-practicalities/chapter-28-graphics-pipeline-performance"},
    ],
  },
  '6-31': {
    topics: [
      {"name":"온도 여유 (Thermal headroom)","body":"차가운 기기의 첫 30초와 장시간 플레이 후의 프레임 시간을 따로 측정한다. 열 여유가 줄어들 때 부하를 미리 낮추면 시스템이 큰 폭으로 성능을 제한하는 순간을 늦출 수 있다."},
    ],
    sources: [
      {"title":"Android Developers · Thermal API","url":"https://developer.android.com/games/optimize/adpf/thermal"},
    ],
  },
  '7-1': {
    topics: [
      {"name":"에너지 보존 (Energy conservation)","body":"거친 재질은 반사 하이라이트를 넓게 퍼뜨린다. 그 면적만 늘리며 밝기도 그대로 두면 받은 빛보다 더 많이 반사하게 되므로, 물리 기반 모델은 반사량과 분포를 함께 맞춘다."},
      {"name":"금속과 유전체 (Conductors / dielectrics)","body":"칠하지 않은 구리는 색이 있는 정반사를 보인다. 흰 조명 아래 빨간 플라스틱은 주로 확산 성분이 빨갛고 표면의 반짝임은 광원색에 가깝다."},
    ],
    sources: [
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '7-2': {
    topics: [
      {"name":"색 데이터와 수치 데이터 (sRGB vs. linear data)","body":"벽의 색 텍스처는 sRGB에서 선형 값으로 변환한 뒤 빛과 곱한다. 법선·거칠기처럼 이미 수치인 지도까지 변환하면 방향이나 거칠기가 의도와 달라진다."},
    ],
    sources: [
      {"title":"Unity · Linear or gamma workflow","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/LinearRendering-LinearOrGammaWorkflow.html"},
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '7-3': {
    topics: [
      {"name":"톤 매핑과 노출 (Tone mapping / exposure)","body":"창밖과 실내를 같은 버퍼에 그릴 때 창밖 값을 먼저 1로 잘라 버리면 노출을 낮춰도 구름 결이 돌아오지 않는다. 넓은 범위에 남긴 뒤 표시용 명암으로 압축하면 하늘의 차이가 살아난다."},
    ],
    sources: [
      {"title":"Unity · High dynamic range","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/HDR.html"},
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '7-4': {
    topics: [
      {"name":"간접광의 색 번짐 (Diffuse color bleeding)","body":"흰 바닥 옆에 빨간 벽을 세우면 직접광이 닿지 않는 바닥도 벽에서 반사된 붉은빛을 받는다. 벽 재질을 파랗게 바꾼 뒤 그림자 속 바닥색까지 따라 바뀌는지 관찰할 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Lumen Global Illumination and Reflections","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine"},
    ],
  },
  '7-5': {
    topics: [
      {"name":"바운스별 기여 (Bounce contribution)","body":"복도 꺾임이 두 번이면 첫 벽에서 한 번 튄 빛만으로는 맨 안쪽까지 닿지 않을 수 있다. 밝은 벽끼리는 여러 번 반사해도 기여가 남고, 흡수율이 큰 검은 벽에서는 훨씬 빨리 약해진다."},
    ],
    sources: [
      {"title":"Epic Games · Lumen Global Illumination and Reflections","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine"},
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
    ],
  },
  '7-6': {
    topics: [
      {"name":"표본 수와 분산 (Samples per pixel / variance)","body":"작은 천장등이 드문드문 잡히는 방은 표본이 적으면 같은 벽의 이웃 픽셀 밝기가 크게 다르다. 독립 표본을 네 배 모으면 통상 표준오차는 절반 정도로 줄지만 계산도 늘어난다."},
    ],
    sources: [
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
      {"title":"PBRT 4 · Monte Carlo Basics","url":"https://pbr-book.org/4ed/Monte_Carlo_Integration/Monte_Carlo_Basics"},
    ],
  },
  '7-7': {
    topics: [
      {"name":"광선 질의와 조기 종료 (Inline ray query / early termination)","body":"그림자 질의는 불투명한 벽 하나를 만나면 빛이 막혔다는 답을 얻는다. 반사색 계산은 가장 가까운 표면의 재질이 필요해 첫 후보가 나왔다고 곧바로 확정할 수 없다."},
    ],
    sources: [
      {"title":"DirectX Engineering Specs · DirectX Raytracing","url":"https://microsoft.github.io/DirectX-Specs/d3d/Raytracing.html"},
    ],
  },
  '7-8': {
    topics: [
      {"name":"경계 볼륨 계층 (Bounding volume hierarchy)","body":"광선이 건물의 큰 경계 상자를 비껴가면 그 안 창문들의 작은 경계를 검사하지 않아도 된다. 여러 상자가 겹치면 광선이 둘 다 통과해 더 많은 자식을 방문한다."},
      {"name":"기하 공유와 인스턴스 변환 (BLAS / TLAS instancing)","body":"같은 바위를 백 개 놓을 때 하나의 BLAS를 여러 변환으로 참조할 수 있다. 바위를 통째로 옮기면 상위 인스턴스 변환을 갱신하고, 바위 자체 정점이 변하면 하위 기하 구조에도 갱신이 필요하다."},
    ],
    sources: [
      {"title":"PBRT 4 · Bounding Volume Hierarchies","url":"https://pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies"},
      {"title":"DirectX Engineering Specs · DirectX Raytracing","url":"https://microsoft.github.io/DirectX-Specs/d3d/Raytracing.html"},
    ],
  },
  '7-9': {
    topics: [
      {"name":"방향별 복사휘도 (Radiance cache)","body":"한 지점이라도 창문 방향과 벽 방향의 들어오는 빛을 따로 저장하면 표면 방향이 달라질 때 그 분포를 다시 이용할 수 있다."},
      {"name":"코사인 가중 조사도 (Irradiance cache)","body":"한 법선이 받는 반구의 빛을 각도에 따라 가중해 적분한다. 거친 흰 벽의 간접광에 적합하지만 이 값만으로 좁은 창문의 또렷한 거울상을 복원할 수는 없다."},
    ],
    sources: [
      {"title":"PBRT 4 · Working with Radiometric Integrals","url":"https://pbr-book.org/4ed/Radiometry%2C_Spectra%2C_and_Color/Working_with_Radiometric_Integrals"},
      {"title":"Majercik 외 · Dynamic Diffuse Global Illumination with Ray-Traced Irradiance Fields","url":"https://jcgt.org/published/0008/02/01/paper-lowres.pdf"},
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '7-10': {
    topics: [
      {"name":"가시성 가중 보간 (Visibility-aware interpolation)","body":"얇은 벽 건너편의 밝은 프로브를 거리만 보고 섞으면 어두운 방으로 빛이 샌다. 프로브가 본 표면까지의 거리 분포를 이용해 가려진 쪽의 기여를 낮춘다."},
      {"name":"시간 누적 (Temporal hysteresis)","body":"이전 조사도를 많이 남기면 표본 흔들림이 줄어드는 대신 조명을 끈 뒤 간접광이 조금 늦게 꺼질 수 있다."},
    ],
    sources: [
      {"title":"Majercik 외 · Dynamic Diffuse Global Illumination with Ray-Traced Irradiance Fields","url":"https://jcgt.org/published/0008/02/01/paper-lowres.pdf"},
    ],
  },
  '7-11': {
    topics: [
      {"name":"표면에 붙는 표본 (Surface-attached samples)","body":"빈 공간에 격자를 채우는 대신 보이는 벽이나 바닥 위에 위치와 법선을 가진 작은 원반을 배치한다. 표면 표본 사이를 보간하면 매 픽셀에서 간접광을 새로 계산하는 횟수를 줄일 수 있다."},
    ],
    sources: [
      {"title":"EA SEED · Global Illumination Based on Surfels","url":"https://www.ea.com/seed/news/siggraph21-global-illumination-surfels"},
    ],
  },
  '7-12': {
    topics: [
      {"name":"복셀 크기와 빛샘 (Voxel size / light leakage)","body":"같은 격자 수로 체육관처럼 넓은 공간을 덮으면 칸 하나가 커진다. 칸보다 얇은 벽에서는 이웃 방의 빛이 섞이기 쉬워, 격자를 촘촘히 할 때 늘어나는 메모리와 비교해야 한다."},
    ],
    sources: [
      {"title":"Godot · Using VoxelGI","url":"https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/using_voxel_gi.html"},
    ],
  },
  '7-13': {
    topics: [
      {"name":"화면 경계 이탈 (Off-screen source)","body":"붉은 간판 옆 벽을 보다가 카메라를 돌려 간판을 화면 밖으로 밀어 내면 간접광 추정에 쓸 표본이 사라질 수 있다. 미리 구운 조명 같은 대체 정보가 있으면 그 변화를 완화한다."},
    ],
    sources: [
      {"title":"Epic Games · Screen Space Global Illumination","url":"https://dev.epicgames.com/documentation/unreal-engine/screen-space-global-illumination?application_version=4.27"},
    ],
  },
  '7-14': {
    topics: [
      {"name":"직접 조명 재표본화 (ReSTIR DI)","body":"많은 등 가운데 한 점을 잘 비추는 후보를 가중해 남긴 뒤 이웃 픽셀과 이전 프레임의 후보도 비교한다. 벽 뒤의 후보가 새 위치에서도 유효한지는 가시성과 기여도를 다시 따져야 한다."},
      {"name":"간접 경로 재사용 (ReSTIR GI)","body":"첫 표면에서 한 번 더 튀어 들어온 경로의 후보를 재사용한다. 이웃이 같은 광원을 본다고 해도 중간에 닿은 표면과 방향이 달라지면 경로의 기여도가 바뀐다."},
    ],
    sources: [
      {"title":"NVIDIA · RTX Dynamic Illumination","url":"https://github.com/NVIDIAGameWorks/RTXDI"},
    ],
  },
  '7-15': {
    topics: [
      {"name":"확률 밀도 보정 (PDF weighting)","body":"작은 밝은 창 주위를 더 자주 뽑더라도 그 표본이 나온 확률로 기여를 나눠야 창의 에너지를 중복해 세지 않는다. 어두운 방향에도 기여가 남으면 뽑힐 기회가 필요하다."},
    ],
    sources: [
      {"title":"PBRT 4 · Monte Carlo Basics","url":"https://pbr-book.org/4ed/Monte_Carlo_Integration/Monte_Carlo_Basics"},
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
    ],
  },
  '7-16': {
    topics: [
      {"name":"광원과 표면의 다중 중요도 표집 (Multiple importance sampling)","body":"작은 천장등은 광원을 직접 고르는 편이 유리하고, 매우 좁은 하이라이트는 표면 반사 방향을 따라갈 때 잘 잡힌다. 두 전략의 표본에 가중치를 줘 같은 빛을 이중 계산하지 않는다."},
    ],
    sources: [
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
    ],
  },
  '7-17': {
    topics: [
      {"name":"생존 경로 재가중 (Survival reweighting)","body":"네 경로 중 평균 두 경로만 계속 보낼 때 생존 확률이 1/2이면 살아남은 경로의 기여를 두 배로 한다. 긴 경로의 평균 기여를 유지하지만 개별 픽셀에서는 밝기 차이가 커질 수 있다."},
    ],
    sources: [
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
      {"title":"PBRT 4 · Monte Carlo Basics","url":"https://pbr-book.org/4ed/Monte_Carlo_Integration/Monte_Carlo_Basics"},
    ],
  },
  '7-18': {
    topics: [
      {"name":"확산광 프로브 (Light probe)","body":"그늘에서 햇볕으로 이동하는 캐릭터가 주변 프로브를 보간해 몸 전체의 간접광을 바꾼다. 개별 창틀처럼 날카로운 반사상에는 더 많은 방향 정보가 필요하다."},
      {"name":"반사 프로브 (Reflection probe)","body":"방 한가운데서 캡처한 환경을 금속 기둥에 비추면 기둥을 벽으로 옮길수록 반사 속 창문 위치가 어긋날 수 있다. 실시간 재촬영은 움직이는 풍경을 반영하지만 추가 렌더 비용이 든다."},
    ],
    sources: [
      {"title":"Unity · Light Probes","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/LightProbes.html"},
      {"title":"Unity · Reflection probes","url":"https://docs.unity3d.com/2022.3/Documentation/Manual/ReflectionProbes.html"},
    ],
  },
  '7-19': {
    topics: [
      {"name":"거칠기별 환경맵 (Prefiltered environment map)","body":"같은 창문도 광택 금속에서는 좁고 선명하고, 거친 금속에서는 넓게 퍼진다. 거칠기별로 미리 적분한 환경맵을 읽으면 매 픽셀에서 주변 방향을 전부 다시 모으지 않아도 된다."},
    ],
    sources: [
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '7-20': {
    topics: [
      {"name":"면광원 표본과 가시 비율 (Light-area sampling)","body":"책상 위 전등의 왼쪽 절반만 상자에 가려진 지점에서는 전등의 오른쪽 표본은 여전히 보인다. 각 표본까지의 가시성을 모으면 완전히 밝거나 어두운 곳 사이에 반그림자가 생긴다."},
    ],
    sources: [
      {"title":"PBRT 4 · Area Lights","url":"https://pbr-book.org/4ed/Light_Sources/Area_Lights"},
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
    ],
  },
  '7-21': {
    topics: [
      {"name":"광속과 광도 (Lumens / candelas)","body":"광속은 등기구가 내는 빛의 총량이고 광도는 특정 방향으로 향하는 세기다. 같은 광속이라도 좁은 스포트라이트는 정면에서 더 밝을 수 있다."},
      {"name":"배광 곡선 (IES profile)","body":"제조사가 측정한 방향별 분포를 돌리면 벽에 맺힌 밝은 띠도 등기구와 함께 돌아간다. 전구의 총출력 조절과 빛이 향하는 방향의 분포를 따로 바꿔 본다."},
    ],
    sources: [
      {"title":"Epic Games · IES Light Profiles","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/using-ies-light-profiles-in-unreal-engine"},
      {"title":"Epic Games · Physical Lighting Units","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/using-physical-lighting-units-in-unreal-engine"},
    ],
  },
  '7-22': {
    topics: [
      {"name":"화면 타일 (Tiled lighting)","body":"같은 화면 타일에 가까운 난간과 먼 벽이 겹치면 서로 다른 거리의 조명이 한 목록에 모일 수 있다."},
      {"name":"깊이 구간 (Clustered lighting)","body":"같은 타일을 시야 깊이로도 나누면 먼 벽용 광원을 가까운 난간 계산에서 뺄 수 있다. 구간을 더 잘게 나눌수록 광원 목록을 만들고 저장하는 비용도 든다."},
    ],
    sources: [
      {"title":"Olsson·Billeter·Assarsson · Clustered Deferred and Forward Shading","url":"https://www.cse.chalmers.se/~uffe/clustered_shading_preprint.pdf"},
    ],
  },
  '7-23': {
    topics: [
      {"name":"자체 발광과 주변 기여 (Emission / emissive GI)","body":"간판 픽셀이 스스로 밝게 보이는 것과 옆 벽에 같은 색이 번지는 것은 따로 확인한다. 후자는 발광면의 빛을 이웃 표면까지 전달하는 GI가 필요하고 아주 작고 밝은 면은 표본 잡음이 생기기 쉽다."},
    ],
    sources: [
      {"title":"Epic Games · Lumen Global Illumination and Reflections","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-global-illumination-and-reflections-in-unreal-engine"},
      {"title":"NVIDIA · Minecraft with RTX Beta, Color, Light and Shadow","url":"https://www.nvidia.com/en-us/geforce/news/minecraft-with-rtx-beta-out-now-download-play/"},
    ],
  },
  '7-24': {
    topics: [
      {"name":"집광 경로 (Specular caustic paths)","body":"물결을 통과해 바닥의 좁은 띠로 모인 빛은 카메라에서 임의로 경로를 뽑으면 놓치기 쉽다. 광원 쪽에서 출발해 바닥에 닿은 광자의 밀도를 모으면 집광 무늬를 찾기 수월하다."},
    ],
    sources: [
      {"title":"PBRT 3 · Stochastic Progressive Photon Mapping","url":"https://pbr-book.org/3ed-2018/Light_Transport_III_Bidirectional_Methods/Stochastic_Progressive_Photon_Mapping"},
      {"title":"PBRT 4 · A Better Path Tracer","url":"https://pbr-book.org/4ed/Light_Transport_I_Surface_Reflection/A_Better_Path_Tracer"},
    ],
  },
  '7-25': {
    topics: [
      {"name":"입사 조도와 노출 (Illuminance / exposure)","body":"방향성 태양광의 럭스는 표면에 들어오는 빛을 나타낸다. 노출을 고정하면 태양을 낮춰 비스듬히 비출 때 수평 바닥이 어두워지는 변화를 자동 노출의 보정과 구별할 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Physical Lighting Units","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/using-physical-lighting-units-in-unreal-engine"},
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '8-1': {
    topics: [
      {"name":"광원 공간 깊이 비교 (Light-space depth test)","body":"그림자 지도의 한 칸에는 광원에서 가장 가까운 지붕 깊이가 남는다. 같은 칸에 투영된 마당의 깊이가 더 멀면 직접광이 막혔다고 판정한다. 지도 한 칸이 바닥에서 넓게 퍼지면 그림자 가장자리가 계단처럼 보인다."},
    ],
    sources: [
      {"title":"Microsoft · Common Techniques to Improve Shadow Depth Maps","url":"https://learn.microsoft.com/en-us/windows/win32/dxtecharts/common-techniques-to-improve-shadow-depth-maps"},
    ],
  },
  '8-2': {
    topics: [
      {"name":"계단 경계 혼합 (Cascade blending)","body":"가까운 구간의 촘촘한 그림자와 먼 구간의 성긴 그림자를 경계에서 갑자기 교체하면 카메라를 움직일 때 선이 보인다. 겹침 구간에서 두 결과를 섞으면 경계가 약해지지만 그곳은 두 지도를 읽는다."},
      {"name":"텍셀 단위 고정 (Texel snapping)","body":"광원 투영 중심을 그림자 지도 한 칸 간격으로 맞추면 카메라의 아주 작은 평행 이동마다 바닥 무늬가 반짝이는 현상을 줄일 수 있다."},
    ],
    sources: [
      {"title":"Microsoft · Cascaded Shadow Maps","url":"https://learn.microsoft.com/en-us/windows/win32/dxtecharts/cascaded-shadow-maps"},
    ],
  },
  '8-3': {
    topics: [
      {"name":"페이지 캐시 무효화 (Page cache invalidation)","body":"광원과 바닥이 그대로라면 이전 프레임의 그림자 페이지를 쓸 수 있다. 큰 이동 물체의 경계 상자가 여러 페이지에 걸치면 실제 그림자는 작아도 다시 그릴 영역이 넓어질 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Virtual Shadow Maps","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/virtual-shadow-maps-in-unreal-engine"},
    ],
  },
  '8-4': {
    topics: [
      {"name":"광원의 각크기 (Source angular size)","body":"손전등을 한 점으로 취급하면 표면에서 쏜 한 방향의 가시성으로 날카로운 그림자가 나온다. 넓은 광원의 여러 위치를 검사하면 바닥마다 보이는 비율이 달라져 부드러운 경계가 생기고 저표본에서는 잡음이 보인다."},
    ],
    sources: [
      {"title":"Epic Games · Ray Tracing Features Settings","url":"https://dev.epicgames.com/documentation/unreal-engine/ray-tracing-features-settings?application_version=4.27"},
      {"title":"PBRT 4 · Area Lights","url":"https://pbr-book.org/4ed/Light_Sources/Area_Lights"},
    ],
  },
  '8-5': {
    topics: [
      {"name":"비교 결과 평균 (Percentage-closer filtering)","body":"네 표본 중 세 곳에서 표면이 광원에 보이면 가시도는 3/4이다. 네 깊이를 먼저 평균한 뒤 한 번 비교하는 방식과 결과가 다르다."},
      {"name":"차폐물 탐색 (Percentage-closer soft shadows)","body":"먼저 주변의 차폐물 깊이를 추정하고 차폐물과 받는 면의 간격으로 필터 반경을 정한다. 같은 상자 그림자도 바닥에 닿는 곳은 굵기가 좁고 멀어지는 쪽은 넓어진다."},
    ],
    sources: [
      {"title":"Microsoft · Common Techniques to Improve Shadow Depth Maps","url":"https://learn.microsoft.com/en-us/windows/win32/dxtecharts/common-techniques-to-improve-shadow-depth-maps"},
      {"title":"Randima Fernando · Percentage-Closer Soft Shadows","url":"https://developer.download.nvidia.com/shaderlibrary/docs/shadow_PCSS.pdf"},
    ],
  },
  '8-6': {
    topics: [
      {"name":"짧은 화면 공간 광선 (Screen-space contact ray)","body":"깊이 버퍼에서 발밑의 짧은 광선을 따라가면 큰 그림자 지도가 놓친 좁은 틈을 보강할 수 있다. 길이를 늘리면 새 차폐를 찾기도 하지만 같은 수의 표본이 더 넓게 퍼져 잡음이 늘 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Contact Shadows","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/contact-shadows-in-unreal-engine"},
    ],
  },
  '8-7': {
    topics: [
      {"name":"자기 그림자 얼룩 (Shadow acne)","body":"비스듬한 바닥 여러 점이 그림자 지도의 한 칸을 공유하면 저장된 대표 깊이와 실제 깊이가 번갈아 앞뒤로 갈릴 수 있다. 평평한 바닥에 생긴 가는 어두운 줄이 한 예다."},
      {"name":"기울기 기반 바이어스 (Slope-scaled bias)","body":"빛을 비스듬히 받는 면에서는 이웃 텍셀의 깊이가 크게 달라 자기 그림자 줄무늬가 생기기 쉽다. 기울기에 따라 비교 여유를 늘릴 수 있다."},
      {"name":"그림자 들뜸 (Peter-panning)","body":"여유를 지나치게 키우면 실제로 발과 바닥이 맞닿아도 그림자의 시작점이 뒤로 밀린다. 평지와 경사면에서 줄무늬와 접지 틈을 함께 확인한다."},
    ],
    sources: [
      {"title":"Microsoft · Common Techniques to Improve Shadow Depth Maps","url":"https://learn.microsoft.com/en-us/windows/win32/dxtecharts/common-techniques-to-improve-shadow-depth-maps"},
    ],
  },
  '8-8': {
    topics: [
      {"name":"화면 공간 차폐 (SSAO)","body":"주변 깊이 표본으로 홈을 찾으면 카메라에 보이는 틈은 어두워진다. 화면 밖에 있는 차폐물이나 깊이 버퍼 뒤의 물체는 놓칠 수 있다."},
      {"name":"지평선 차폐 (GTAO)","body":"화면 공간의 여러 방향에서 가장 높은 차폐 각도를 찾고 그만큼 가려진 반구를 적분한다. 얇은 난간을 너무 두꺼운 벽으로 추정하면 주변이 과하게 어두워질 수 있다."},
      {"name":"광선 추적 차폐 (RTAO)","body":"실제 장면의 주변 기하로 광선을 쏘므로 화면 밖 물체도 반영할 수 있다. 광선 반경은 차폐를 볼 거리, 픽셀당 광선 수는 잡음과 비용에 영향을 준다."},
    ],
    sources: [
      {"title":"Intel · XeGTAO","url":"https://github.com/GameTechDev/XeGTAO"},
      {"title":"Epic Games · Ray Tracing Features Settings","url":"https://dev.epicgames.com/documentation/unreal-engine/ray-tracing-features-settings?application_version=4.27"},
      {"title":"NVIDIA GPU Gems · Ambient Occlusion","url":"https://developer.nvidia.com/gpugems/gpugems/part-iii-materials/chapter-17-ambient-occlusion"},
    ],
  },
  '8-9': {
    topics: [
      {"name":"반사 원뿔과 가시 영역 (Specular lobe / visibility cone)","body":"홈 안의 금속은 환경맵에 밝은 하늘이 있어도 반사 방향이 벽에 막히면 하이라이트가 약해져야 한다. 반사 방향·거칠기와 열린 방향을 함께 쓰면 틈의 빛샘을 줄일 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Bent Normal Maps","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/bent-normal-maps-in-unreal-engine"},
      {"title":"Filament · Physically Based Rendering","url":"https://google.github.io/filament/main/filament.html"},
    ],
  },
  '8-10': {
    topics: [
      {"name":"방향과 차폐량 분리 (Bent normal / accessibility)","body":"왼쪽 절반이 열린 홈과 오른쪽 절반이 열린 홈은 차폐량이 같아도 들어오는 빛의 방향이 반대다. 열린 방향의 평균 벡터로 환경을 읽으면 두 홈에 서로 다른 하늘색과 벽색을 줄 수 있다."},
    ],
    sources: [
      {"title":"Epic Games · Bent Normal Maps","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/bent-normal-maps-in-unreal-engine"},
      {"title":"NVIDIA GPU Gems · Ambient Occlusion","url":"https://developer.nvidia.com/gpugems/gpugems/part-iii-materials/chapter-17-ambient-occlusion"},
    ],
  },
  '8-11': {
    topics: [
      {"name":"뼈를 따르는 근사체 (Bone-attached capsules)","body":"무릎과 정강이에 맞춘 캡슐은 보행 자세를 따라 움직여 간접 조명에서도 발밑에 넓은 차폐를 만든다. 손가락이나 코트 자락처럼 가는 윤곽은 생략되므로 외곽을 정확히 보여야 하는 그림자에는 한계가 있다."},
    ],
    sources: [
      {"title":"Epic Games · Capsule Shadows","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/capsule-shadows-in-unreal-engine"},
    ],
  },
});
