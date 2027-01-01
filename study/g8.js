// 18·20·24·28장 실제 게임 사례(g8). 코드 링크는 확인한 커밋·태그로 고정했다.
window.atlasEvidence=window.atlasEvidence||{};
Object.assign(window.atlasEvidence,{
  '18-4':{
    game:'Minecraft: Java Edition',
    title:'블록 텍스처를 한 장으로 이어 붙이는 blocks 아틀라스',
    url:'https://www.minecraft.net/en-us/article/minecraft-java-edition-1-19-3',
    note:'흙, 돌, 나무처럼 따로 저장된 블록 그림을 게임이 불러오면서 큰 그림 한 장으로 이어 붙인다. 1.19.3 공식 변경 기록의 “Atlas configuration files” 항목은 이 한 장을 atlas, 그 안의 개별 그림을 sprite라고 부르고 blocks, particles, paintings 같은 용도별 아틀라스를 나열한다. 리소스 팩 제작자는 atlases 폴더의 JSON으로 어떤 그림을 넣을지 정한다. 이 기록은 묶는 방식과 목록의 근거이며, 묶어서 얻은 성능 수치는 밝히지 않는다.',
    basis:'dev'
  },
  '18-5':{
    game:'Medieval Engineers',
    title:'복합 블록에서 생긴 Z-파이팅을 고친 02.058 업데이트',
    url:'https://www.medievalengineers.com/update-02-058-z-fighting-fix/',
    note:'여러 부재를 한 칸에 겹쳐 짓는 복합 블록(compound block)에서 Z-파이팅이 보였고, 제작진이 02.058에서 고쳤다. 공식 글의 Summary와 Features에 두 번 적혀 있다. 플레이어가 면을 자유롭게 겹칠 수 있는 건축 게임에서는 배치 규칙만으로 이 문제를 막기 어렵다는 점을 보여 주는 사례다. 글은 수정 방법을 설명하지 않으므로, 면을 띄웠는지 깊이 값을 보정했는지는 알 수 없다.',
    basis:'dev'
  },
  '18-6':{
    game:'DOOM (1993)',
    title:'항상 화면을 향하는 몬스터 그림과 여덟 방향 교체',
    url:'https://github.com/id-Software/DOOM/blob/a77dfb96cb91780ca334d0d4cfd86957558007e0/linuxdoom-1.10/r_things.c#L518-L532',
    note:'몬스터 주위를 돌아도 납작한 옆면은 보이지 않는다. 그림은 늘 화면과 나란히 그려지고, 보는 각도가 바뀌면 앞·옆·뒤를 그린 다른 그림으로 교체된다. 공개 소스의 R_ProjectSprite는 플레이어가 보는 각도와 몬스터가 향한 각도의 차이로 여덟 방향 중 하나(rot)를 고른다. 회전용 그림이 없는 물체는 어느 쪽에서 봐도 같은 그림을 쓴다. 3D 평면을 돌리는 현대식 빌보드와 달리, DOOM은 처음부터 화면에 2D 그림을 크기만 맞춰 그린다.',
    basis:'dev'
  },
  '18-7':{
    game:'SuperTuxKart',
    title:'드리프트 단계가 오르면 바뀌는 뒷바퀴 불꽃',
    url:'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/src/karts/kart_gfx.cpp#L255-L287',
    note:'드리프트를 오래 유지해 보너스 단계가 오르면 뒷바퀴에서 나오는 불꽃의 종류가 바뀐다. 플레이어는 입자만 보고 지금 손을 떼면 가속을 받는지 판단할 수 있다. setSkidLevel은 단계에 맞는 입자 설정을 좌우 방출기에 넣는다. 1단계 설정 파일 data/gfx/skid1.xml의 값은 초당 2000개, 수명 60~70밀리초다. 두 값을 곱하면 방출기 하나에 동시에 살아 있는 입자는 약 120~140개로 계산된다. 이 개수는 설정값으로 한 계산이며, 그래픽 옵션에 따라 실제 표시량은 다를 수 있다.',
    basis:'dev'
  },
  '18-8':{
    game:'DOOM 3',
    title:'두 애니메이션 사이에서 관절 회전을 섞는 Slerp',
    url:'https://github.com/id-Software/DOOM-3/blob/a9c49da5afb18201d31e3f0a429a037e56ce2b9a/neo/idlib/math/Simd_Generic.cpp#L2246-L2254',
    note:'캐릭터가 한 동작에서 다른 동작으로 넘어갈 때 팔다리의 관절 각도를 두 자세의 중간으로 이어야 한다. 공개 소스의 BlendJoints는 관절마다 회전 q는 쿼터니언 구면 보간(Slerp)으로, 위치 t는 직선 보간(Lerp)으로 나눠 섞는다. 같은 저장소의 d3xp/anim/Anim_Blend.cpp가 애니메이션 가중치를 계산해 이 함수를 부른다. 화면만 보고 쿼터니언 사용 여부를 알 수는 없으므로 코드가 근거다.',
    basis:'dev'
  },
  '20-6':{
    game:'Lyra Starter Game',
    title:'상호작용 어빌리티가 조준한 대상을 기다리는 태스크',
    url:'https://dev.epicgames.com/documentation/unreal-engine/lyra-sample-game-interaction-system-in-unreal-engine',
    note:'체력 아이템에 조준점을 맞추고 상호작용 키를 누르면 체력이 회복된다. 이때 상호작용 어빌리티(GA_Interact)는 한 번 실행되고 끝나지 않는다. AbilityTask_WaitForInteractableTargets_SingleLineTrace가 타이머로 선 추적을 반복하며 상호작용할 수 있는 대상이 잡히기를 기다린다. AbilityTask_GrantNearbyInteraction은 가까운 대상이 제공하는 어빌리티를 미리 부여한다. 공식 문서의 “Interaction Ability Tasks”에서 확인한다. Lyra는 Epic이 배포하는 플레이 가능한 샘플 게임이며 상용 출시작은 아니다.',
    basis:'sample'
  },
  '24-4':{
    game:'Balatro',
    title:'운명의 수레바퀴를 네 번 썼을 때 한 번 이상 성공할 확률',
    url:'https://balatrowiki.org/w/The_Wheel_of_Fortune',
    note:'타로 카드 운명의 수레바퀴는 4분의 1 확률로 무작위 조커에 에디션을 붙이고, 실패하면 “Nope!”을 띄운다. 네 번 쓰면 100%가 될 것 같지만, 네 번 모두 실패할 확률이 0.75⁴ ≈ 31.6%다. 1에서 이를 빼면 한 번 이상 성공할 확률은 약 68.4%다. 카드 확률은 커뮤니티 위키의 현재 수치이고 네 번의 계산은 직접 했다. 각 사용이 독립이고 에디션을 붙일 조커가 매번 남아 있으며, 확률을 두 배로 만드는 Oops! All 6s가 없다는 조건이다.',
    basis:'analysis'
  },
  '24-5':{
    game:'포켓몬스터 에메랄드',
    title:'2~5회 연속 공격 기술의 평균 타격 수는 3회',
    url:'https://github.com/pret/pokeemerald/blob/d2e25d26edb99e4341377c8c42af1c41e452a635/src/battle_script_commands.c#L7139-L7155',
    note:'2~5회 연속으로 때리는 기술은 범위의 한가운데인 3.5회가 평균처럼 보이지만 실제로는 3회다. Cmd_setmultihitcounter는 먼저 0~3을 뽑아 0과 1이면 2회와 3회로 정하고, 나머지면 2~5회를 다시 뽑는다. 그래서 2회와 3회는 각각 3/8, 4회와 5회는 각각 1/8이다. 2×3/8 + 3×3/8 + 4×1/8 + 5×1/8 = 3. 명중한 뒤의 횟수만 계산했으며, 상대가 도중에 쓰러지는 경우는 뺐다. 근거는 제작사 공개 소스가 아니라 팬들이 게임을 분석해 복원한 코드이고, 이후 세대의 확률과는 다를 수 있다.',
    basis:'analysis'
  },
  '24-6':{
    game:'NetHack 3.6.7',
    title:'깊은 층일수록 커지는 바닥 금화의 편차',
    url:'https://github.com/NetHack/NetHack/blob/NetHack-3.6.7_Released/src/mkobj.c#L1485-L1505',
    note:'방바닥에 생기는 금화는 깊이 내려갈수록 평균도 늘지만 한 더미마다의 차이가 더 크게 벌어진다. mkgold의 식은 1 + rnd(난이도+2) × rnd(30 ÷ max(12−깊이, 2))다. 난이도와 깊이가 같은 일반 층으로 계산하면 1층은 2~7개, 평균 4개, 분산 약 2.7, 표준편차 약 1.6개다. 10층은 2~181개, 평균 53개, 분산 약 1774, 표준편차 약 42개다. 평균 대비 표준편차도 약 41%에서 79%로 커진다. 통계값은 소스의 식에서 직접 계산했고, 몬스터가 떨어뜨리거나 상점에 있는 금화는 포함하지 않는다.',
    basis:'analysis'
  },
  '24-7':{
    game:'Battle for Wesnoth 1.18',
    title:'명중률 60%로 네 번 공격할 때의 명중 횟수',
    url:'https://github.com/wesnoth/wesnoth/blob/1.18.0/src/attack_prediction.cpp#L1511-L1550',
    note:'유닛은 무기에 적힌 횟수만큼 공격하고 매번 같은 명중률로 따로 판정한다. 60%로 네 번 공격하면 0회부터 4회까지 명중할 확률은 약 2.6%, 15.4%, 34.6%, 34.6%, 13.0%다. 평균은 2.4회지만 한 번도 못 맞히는 일도 약 39번에 한 번 생긴다. 링크는 게임의 전투 예측 코드 중 모의 전투 부분으로, 공격마다 명중 판정을 새로 뽑는다. 분포는 직접 계산했다. 도중에 한쪽이 쓰러지면 남은 공격이 사라지므로 네 번을 모두 공격하는 경우에만 이항분포와 정확히 맞는다.',
    basis:'analysis'
  },
  '24-8':{
    game:'포켓몬스터 에메랄드',
    title:'첫 색이 다른 포켓몬을 만날 때까지의 횟수',
    url:'https://github.com/pret/pokeemerald/blob/d2e25d26edb99e4341377c8c42af1c41e452a635/include/constants/pokemon.h#L93-L94',
    note:'야생 포켓몬을 만날 때마다 8/65536, 곧 1/8192 확률로 색이 다르다. 첫 성공까지의 평균은 8192번이지만 그때까지 만났을 확률은 약 63.2%다. 절반의 사람은 약 5678번 안에 만나고, 약 36.8%는 8192번을 넘겨도 만나지 못한다. 앞선 실패가 다음 확률을 높여 주지 않는다. SHINY_ODDS 값과 주석을 근거로 직접 계산했으며 각 조우를 독립 시행으로 보았다. 근거는 팬들이 복원한 코드이고, 기본 확률이 달라진 이후 작품에는 이 수치를 쓸 수 없다.',
    basis:'analysis'
  },
  '24-10':{
    game:'Battle for Wesnoth 1.18',
    title:'시드와 사용 횟수로 난수의 다음 순서 되찾기',
    url:'https://github.com/wesnoth/wesnoth/blob/1.18.0/src/mt_rng.cpp#L48-L88',
    note:'저장한 게임을 불러왔을 때 난수가 처음부터 다시 시작하지 않도록, 시드와 지금까지 뽑은 횟수를 함께 기록한다. game_data.cpp가 random_seed와 random_calls를 저장 데이터에 쓰고, mt_rng는 이를 읽어 시드를 다시 넣은 뒤 이미 쓴 개수만큼 discard로 건너뛴다. 예를 들어 30개를 쓰고 저장했다면 다음에는 31번째 값부터 나온다. 생성기의 내부 상태를 통째로 저장하는 대신 같은 상태를 다시 만들어 내는 방식이다. 이 링크는 저장과 복원 부분의 근거이며, 여러 컴퓨터가 같은 전투 결과를 공유하는 절차까지 설명하지는 않는다.',
    basis:'dev'
  },
  '28-4':{
    game:'Unvanquished',
    title:'조건을 차례로 통과해야 시작하는 봇의 건물 수리',
    url:'https://github.com/Unvanquished/Unvanquished/blob/06c0ace24c4bc81f020bcf8a5818fd42e4d6e0c6/pkg/unvanquished_src.dpkdir/bots/subroutine_repair.bt#L1-L30',
    note:'인간 팀 봇은 수리 도구를 든 동료가 없는지, 부서진 건물이 있는지, 그 체력이 70% 미만인지, 건물과 무기고가 가까운지를 차례로 확인한다. 하나라도 실패하면 sequence가 끝나 장비를 사거나 수리하러 가지 않는다. 모두 통과하면 도구가 없을 때는 먼저 사고, 있으면 수리한다. sg_bot_ai.cpp의 BotSequenceNode에서 자식이 실패하면 곧바로 실패를 돌려주는 부분도 확인할 수 있다. 이 구현은 실행 중이던 자식부터 이어 가므로 앞의 조건을 매번 다시 검사하지는 않는다.',
    basis:'dev'
  },
  '28-7':{
    game:'Project Orion (Action Roguelike)',
    title:'적이 공격 사거리를 계속 확인하는 BTService',
    url:'https://github.com/tomlooman/ActionRoguelike/blob/42a9f05f678373fddc86346b1470e3147d14ace9/Source/ActionRoguelike/AI/RogueBTService_CheckAttackRange.cpp#L30-L68',
    note:'적은 플레이어가 사거리 안에 있고 벽에 가리지 않았는지를 행동하는 동안 계속 확인한다. 언리얼의 UBTService를 상속한 RogueBTService_CheckAttackRange가 TickNode에서 거리를 재고, 가까울 때만 시야를 검사한 뒤 결과를 블랙보드의 참·거짓 값으로 적는다. 공격할지 정하는 쪽은 이 값만 읽으면 된다. 헤더의 기본 사거리는 2000, 언리얼 단위로 20m다. 이 게임은 개발자 Tom Looman이 공개한 언리얼 협동 액션 샘플이며 상용 출시작이나 Epic 공식 샘플은 아니다. 서비스를 단 가지와 실행 간격은 에디터 에셋에 있어 이 코드만으로는 알 수 없다.',
    basis:'sample'
  },
  '28-8':{
    game:'Don’t Starve Together',
    title:'동료가 맞으면 배회를 끊고 굴로 달아나는 토끼',
    url:'https://github.com/taichunmin/dont-starve-together-game-scripts/blob/0dea2f76e0321ecc6c9faa8e1e5bdd80a5fc1b64/brains/rabbitbrain.lua#L47-L63',
    note:'토끼 한 마리가 공격받으면 주변 토끼도 하던 일을 멈추고 굴로 돌아간다. prefabs/rabbit.lua가 근처 토끼를 최대 다섯 마리까지 골라 gohome 사건을 보낸다. 토끼의 우선순위 목록에서 이 사건을 기다리는 EventNode는 먹이 찾기와 배회보다 위에 있다. behaviourtree.lua의 EventNode는 사건을 받으면 곧바로 재평가를 요청하고, PriorityNode는 선택되지 않은 아래 가지를 초기화한다. 언리얼의 Observer Aborts 설정은 아니며, 낮은 우선순위를 중단하는 동작이 같은 비교 사례다. 링크는 게임에 든 스크립트를 이용자가 올린 사본이라 현재 버전과 다를 수 있다.',
    basis:'analysis'
  },
  '28-11':{
    game:'Insurgency: Sandstorm',
    title:'봇의 발견 거리 3000과 추적 유지 거리 3500',
    url:'https://cybrancee.com/learn/knowledge-base/how-to-customise-advanced-ai-perception-and-detection-ranges-on-your-insurgency-server/',
    note:'봇이 플레이어를 처음 발견하는 거리와 이미 본 플레이어를 놓치는 거리를 서버 설정에서 따로 정한다. 호스팅 업체의 안내는 SightRadius를 처음 포착하는 최대 거리, LoseSightRadius를 추적이 끊기는 거리로 설명하고 뒤의 값을 더 크게 두라고 한다. 공개된 서버 Game.ini 예시에는 각각 3000과 3500이 적혀 있다. 언리얼 단위로 30m와 35m이므로, 32m에 있는 플레이어는 새로 발견되지 않지만 이미 들킨 상태라면 계속 보일 수 있다. 벽에 가리면 이 거리 안에서도 놓칠 수 있다. 제작사 공식 문서가 아니라 서버 운영자용 자료이며, 게임을 실행해 거리를 재지는 않았다.',
    basis:'analysis'
  },
  '31-6':{
    game:'Horizon Zero Dawn',
    title:'밀도 지도와 기준값을 비교해 나무와 풀을 놓는 배치',
    url:'https://www.slideshare.net/guerrillagames/gpubased-procedural-placement-in-horizon-zero-dawn',
    note:'숲이 짙은 곳에는 나무와 풀이 빽빽하고 밀도가 0인 곳에는 아무것도 놓이지 않는다. Guerrilla의 GDC 2017 발표에서 GENERATE 단계는 후보 지점마다 밀도 지도의 값을 읽고 그 지점의 기준값과 비교한다. 통과한 지점만 위치를 얻어 물체가 된다. 슬라이드의 “Threshold Test”와 발표자 노트에서 확인한다. 후보마다 기준값이 다르게 퍼져 있어 밀도가 높을수록 통과하는 지점이 늘어난다. 모든 지점에 같은 하한과 상한을 적용하는 언리얼 PCG의 밀도 필터와는 기준값을 주는 방식이 다르다.',
    basis:'dev'
  },
  '31-7':{
    game:'0 A.D.',
    title:'무작위 지도에서 광석끼리 겹치지 않게 놓기',
    url:'https://github.com/0ad/0ad/blob/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/maps/random/rmgen/Object.js#L33-L62',
    note:'무작위 지도에 작은 광석 두세 개를 한 무리로 놓을 때 서로 너무 가까운 자리는 쓰지 않는다. SimpleObject.place는 새 후보와 이미 정한 자리의 거리를 재고, 최소 거리보다 가까우면 그 후보를 버리고 다시 뽑는다. Group.js의 avoidSelf 설명에도 “Objects will not overlap”이라고 적혀 있으며, 광석 배치 코드가 이 옵션을 켠다. 먼저 놓인 쪽이 남으므로 배치 순서가 우선순위 역할을 한다. 모든 점을 만든 뒤 경계가 겹친 점을 지우는 언리얼 PCG의 Self Pruning과는 처리 시점이 다르고, 경계 상자 대신 중심 사이의 거리를 쓴다.',
    basis:'analysis'
  },
  '31-9':{
    game:'Wave Function Collapse (marian42)',
    title:'무한 도시에서 선택지가 가장 적은 칸부터 확정',
    url:'https://marian42.de/article/wfc/',
    note:'플레이어가 걸어가는 방향으로 끝없이 도시 블록이 생긴다. 제작자는 엔트로피가 가장 낮은 칸을 항상 먼저 확정한다고 설명한다. 모든 블록의 확률이 같으면 후보 수가 가장 적은 칸이 먼저다. 확률이 다르면 달라진다. 후보가 똑같이 둘이어도 반반인 칸보다 한쪽이 훨씬 유력한 칸의 엔트로피가 낮다. 글의 “The algorithm” 부분에서 확인한다. itch.io에서 내려받아 걸어 다닐 수 있는 1인 제작 작품이지만, 제작자가 밝힌 대로 목표나 전투 같은 게임플레이는 없다.',
    basis:'dev'
  },
  '31-10':{
    game:'Bad North',
    title:'집 한 채를 놓으면 해변까지 이어지는 지형 제약',
    url:'https://www.gamedeveloper.com/game-platforms/how-townscaper-works-a-story-four-games-in-the-making',
    note:'섬을 만들 때는 보통 지켜야 할 집부터 놓는다. 집이 높은 곳에 놓이면 주변에 땅이 있어야 하고, 그 땅은 다시 해변까지 내려가는 지형을 요구한다. 한 칸의 결정이 이웃 칸의 후보를 줄이고, 줄어든 후보가 그다음 칸에 영향을 주는 제약 전파다. 제작자 Oskar Stålberg의 인터뷰를 바탕으로 쓴 글의 “Bad North & Wave Function Collapse” 부분에서 확인한다. 완성된 섬만 보고 계산 순서를 알 수는 없으며, 글은 후보를 지우는 코드까지 공개하지 않는다.',
    basis:'dev'
  },
  '31-11':{
    game:'Bad North',
    title:'맞는 조각이 없으면 섬 전체를 다시 생성',
    url:'https://www.gamedeveloper.com/game-platforms/how-townscaper-works-a-story-four-games-in-the-making',
    note:'조각을 맞추다 더는 맞는 것이 없으면 Bad North는 섬 생성을 처음부터 다시 시작한다. 제작자 Oskar Stålberg는 “if the algorithm fails, I just restart the entire thing”이라고 말한다. 이런 실패가 잦은 섬은 불러오기가 오래 걸려 고장 난 것처럼 보일 때도 있다고 한다. 같은 제작자의 Townscaper는 반대로 안 맞는 칸을 그냥 넘긴다. 그래서 가끔 제대로 이어지지 않은 철제 받침이 보인다. 미리 만드는 섬은 다시 시작할 수 있지만, 플레이어가 짓고 있는 마을은 통째로 지우기 어렵다는 차이로 해석할 수 있다.',
    basis:'dev'
  }
});
