window.atlasVisuals = window.atlasVisuals || {};
Object.assign(window.atlasVisuals, {
  "28-1": {
    "game": "Halo: The Master Chief Collection",
    "title": "총격전 속에서 각자 움직이는 아군과 적",
    "image": "media/study/v9/halo-reach-squad.jpg",
    "url": "https://store.steampowered.com/app/976730/",
    "by": "343 Industries, Splash Damage, Ruffian Games, Bungie, Saber Interactive",
    "note": "화면 아래쪽 Carter와 Jorge 표시가 붙은 아군, 왼쪽 가운데의 적이 같은 전투에서 저마다 움직인다. 행동 트리를 쓴다면 교전, 엄폐, 이동 같은 가지 가운데 그 순간 조건에 맞는 하나를 골라 이런 장면이 나온다. 이 화면은 Halo: Reach 구간이고 트리 자체는 보이지 않는다. 행동 트리 설명의 근거는 별도 자료인 Halo 2 개발 글이다.",
    "kind": "context"
  },
  "28-2": {
    "game": "F.E.A.R.",
    "title": "복도에서 플레이어를 함께 겨누는 두 병사",
    "image": "media/study/v9/fear-two-soldiers.jpg",
    "url": "https://store.steampowered.com/app/21090/",
    "by": "Monolith Productions, Inc., Timegate",
    "note": "가까운 병사와 뒤쪽 병사가 서로 다른 자리에서 플레이어 쪽으로 총을 든다. 적의 위치를 기억 공간에 적어 두면 조준과 이동이 같은 값을 읽어 어긋나지 않는다. 화면에는 저장된 값이 나오지 않는다. F.E.A.R.의 개발 글은 이 공간을 블랙보드가 아니라 작업 기억이라고 부른다.",
    "kind": "context"
  },
  "28-3": {
    "game": "Kalia and The Fire Staff",
    "title": "잔해 앞까지 돌아온 고블린의 다음 선택",
    "image": "media/study/v9/kalia-stalk.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "가운데 아래 잔해 바로 위에 선 회색 고블린을 보자. 개발자는 고블린이 플레이어 둘레를 돌다가 다음 지점이 막혀 있으면 도는 방향을 바꾼다고 설명한다. 첫 선택이 안 되면 대안을 쓴다는 점이 선택 노드와 닮았다. 선택 노드로 만들었다는 설명은 없다.",
    "kind": "context"
  },
  "28-4": {
    "game": "Kalia and The Fire Staff",
    "title": "다가와 베고 구르는 공격의 가운데 단계",
    "image": "media/study/v9/kalia-strike.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "플레이어 바로 아래에 붙은 고블린 옆으로 흰 베기 자국이 보인다. 개발 글의 순서는 맴돌기, 빠르게 접근하기, 공격하기, 바로 굴러 물러나기다. 앞 단계를 마쳐야 다음으로 가는 순차 노드의 흐름과 맞는다. 실제로 순차 노드를 썼는지는 글에 나오지 않는다.",
    "kind": "context"
  },
  "28-5": {
    "game": "Soulcaster 3 (개발판)",
    "title": "파란 시야 안에 들어와야 바뀌는 추격 방식",
    "image": "media/study/v9/soulcaster-pathing.jpg",
    "url": "https://www.magicaltimebean.com/tag/rats/",
    "by": "Magical Time Bean",
    "note": "파란 칸은 소환사를 볼 수 있는 범위다. 그 안의 몬스터는 초록 상자, 밖에 있는 몬스터는 노란 상자로 표시된다. 시야 안이라는 조건을 통과하면 길 찾기를 멈추고 곧장 쫓는다. 행동 앞에 조건을 붙이는 데코레이터와 같은 생각이지만 행동 트리로 만들었다는 뜻은 아니다.",
    "kind": "debug"
  },
  "28-6": {
    "game": "RimWorld",
    "title": "정보 창에 적힌 정착민의 지금 할 일",
    "image": "media/study/v9/rimworld-current-job.jpg",
    "url": "https://store.steampowered.com/app/294100/",
    "by": "Ludeon Studios",
    "note": "왼쪽 아래 Lopez의 정보 창 마지막 줄에 “Melee attacking Squatch.”라고 나온다. 지금 맡은 일 하나가 실행 중임을 게임이 글로 보여 주는 예다. 행동 태스크도 이렇게 한 가지 일을 실제로 수행하고 성공이나 실패를 돌려준다. RimWorld 안에서는 이를 Job이라고 부르며 언리얼의 태스크 노드는 아니다.",
    "kind": "direct"
  },
  "28-7": {
    "game": "Soulcaster 3 (개발판)",
    "title": "궁수가 계속 확인하는 회색 사거리",
    "image": "media/study/v9/soulcaster-range.jpg",
    "url": "https://www.magicaltimebean.com/tag/rats/",
    "by": "Magical Time Bean",
    "note": "회색 칸이 궁수가 표적을 찾는 범위다. 몬스터가 움직이는 동안 누가 범위 안으로 들어왔는지 다시 확인해야 표적을 바꿀 수 있다. 행동 트리 서비스는 이런 확인을 일정한 간격으로 반복하는 데 쓴다. 이 게임의 검사 간격과 구현 방식은 화면으로 알 수 없다.",
    "kind": "debug"
  },
  "28-8": {
    "game": "Kalia and The Fire Staff",
    "title": "날아온 불덩이를 피해 위로 구른 고블린",
    "image": "media/study/v9/kalia-dodge.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "왼쪽 끝의 밝은 점은 지나간 불덩이고, 고블린은 조준선 위쪽으로 벗어나 있다. 투사체가 앞길의 AI에게 위험을 알리면 고블린은 하던 접근을 멈추고 옆으로 피한다. 중요한 변화가 생겼을 때 진행 중인 행동을 끊는다는 점에서 관찰자 중단과 통한다. 행동 트리의 중단 설정을 쓴 것인지는 밝히지 않았다.",
    "kind": "context"
  },
  "28-9": {
    "game": "Mark of the Ninja: Remastered",
    "title": "경비 앞에는 시야, 머리 위에는 숨은 닌자",
    "image": "media/study/v9/ninja-senses.jpg",
    "url": "https://store.steampowered.com/app/860950/",
    "by": "Klei Entertainment",
    "note": "가운데 난간 위의 경비와 아래쪽 경비 앞에 옅은 부채꼴 시야가 보인다. 천장 전선에 매달린 닌자는 그 밖에 있다. 경비가 아는 정보는 게임 전체가 아니라 감지 범위에 들어온 것으로 제한된다. 내부에서 시각과 청각을 어떻게 합치는지는 화면에 나오지 않는다.",
    "kind": "direct"
  },
  "28-10": {
    "game": "Commandos: Origins",
    "title": "길을 가로지르는 초록 부채꼴 시야",
    "image": "media/study/v9/commandos-viewcone.jpg",
    "url": "https://store.steampowered.com/app/1479730/",
    "by": "Claymore Game Studios",
    "note": "왼쪽 위 병사에게서 초록 부채꼴이 오른쪽으로 펼쳐진다. 두 경계선 사이의 벌어진 정도가 시야각이다. 차단기 아래의 플레이어는 거리가 가깝지만 부채꼴 아래쪽 바깥에 있다. 정확한 각도는 화면만으로 잴 수 없다.",
    "kind": "direct"
  },
  "28-11": {
    "game": "Desperados III",
    "title": "이미 발견한 상대를 향한 붉은 시야",
    "image": "media/study/v9/desperados-locked-cone.jpg",
    "url": "https://store.steampowered.com/app/610370/",
    "by": "Mimimi Games",
    "note": "오른쪽 사수의 붉은 부채꼴 안에 표적이 있고, 주변 적 머리 위에도 느낌표가 떠 있다. 발견한 뒤의 상태다. 시야 상실 반경을 처음 발견하는 거리보다 길게 두면 경계선에서 조금 물러난 상대를 곧바로 놓치지 않는다. 이 게임이 두 거리를 따로 쓰는지는 화면으로 확인할 수 없다.",
    "kind": "context"
  },
  "28-12": {
    "game": "Mark of the Ninja: Remastered",
    "title": "방 전체로 퍼진 큰 원과 놀란 경비",
    "image": "media/study/v9/ninja-noise-ring.jpg",
    "url": "https://store.steampowered.com/app/860950/",
    "by": "Klei Entertainment",
    "note": "화면을 크게 두르는 옅은 원과 방패를 든 경비 머리 위의 붉은 느낌표를 함께 보자. 이 게임은 소리가 닿는 범위를 원으로 보여 준다. AI 청각도 소리의 위치와 도달 거리를 놓고 들었는지 판단한다. 정지 화면이라 이 경비가 소리 때문에 놀랐는지까지는 확정할 수 없다.",
    "kind": "context"
  },
  "28-13": {
    "game": "Skin Deep",
    "title": "무전기로 끝낸 적의 수색",
    "image": "media/study/v9/skindeep-search-ended.jpg",
    "url": "https://store.steampowered.com/app/301280/",
    "by": "Blendo Games",
    "note": "오른쪽 무전기 화면에 “YOU ENDED THE SEARCH.”가, 왼쪽 아래에는 “CLEAR”가 보인다. 놓친 상대를 찾던 상태가 끝났다는 표시다. 자극 기억 시간은 감지가 끊긴 뒤 이 정보를 언제까지 쓸지 정한다. 이 장면은 시간이 다 된 것이 아니라 플레이어가 무전기로 수색을 끝낸 경우다.",
    "kind": "context"
  },
  "28-14": {
    "game": "Hex Tactics",
    "title": "위협을 볼 자리로 가겠다고 알리는 적",
    "image": "media/study/v9/hex-ai-decision.jpg",
    "url": "https://ackleyrc.itch.io/hex-tactics/devlog/220323/hex-tactics-ai-extension",
    "by": "Robert Ackley",
    "note": "아래 붉은 창에 적 Xray의 “Securing visual on threat…”가 나온다. 개발자는 적이 갈 수 있는 칸마다 방어, 노출, 공격 기회를 점수로 매기고 가장 높은 칸을 고른다고 설명한다. 이 이동도 그렇게 비교한 결과로 볼 수 있다. 칸별 점수는 화면에 표시되지 않는다.",
    "kind": "context"
  },
  "28-15": {
    "game": "Guild Wars 2",
    "title": "불길과 적 사이에서 살펴야 할 여러 조건",
    "image": "media/study/v9/gw2-hazard.jpg",
    "url": "https://store.steampowered.com/app/1284210/",
    "by": "ArenaNet®",
    "note": "왼쪽 캐릭터 발밑의 불길, 가운데 큰 적, 오른쪽 사격 중인 동료가 한 화면에 있다. 위험도, 움직일 수 있는지, 하던 행동이 있는지를 따로 점수로 만들면 각각이 효용 판단 요소가 된다. 이 화면의 캐릭터들이 그 점수를 쓴다는 뜻은 아니다. 위험 지역 회피의 실제 요소는 별도 자료인 Game AI Pro 글에서 다룬다.",
    "kind": "context"
  },
  "28-16": {
    "game": "Hex Tactics",
    "title": "적 한 명은 가려지고 한 명은 보이는 자리",
    "image": "media/study/v9/hex-exposure.jpg",
    "url": "https://ackleyrc.itch.io/hex-tactics/devlog/220323/hex-tactics-ai-extension",
    "by": "Robert Ackley",
    "note": "왼쪽 Alpha에서 그은 선 가운데 Xray 쪽은 붉고 눈에 빗금이 있으며, Yankee에는 조준 표시가 있다. 시야가 통하는 상대의 수가 점수를 바꾼다. 개발자의 식에서는 체력이 가득할 때 노출된 상대가 0명, 1명, 2명이면 1, 0.5, 0.25로 꺾여 내려간다. 적 AI가 갈 칸을 고를 때 쓰는 식이며 화면에는 값이 나오지 않는다.",
    "kind": "context"
  },
  "28-17": {
    "game": "Skin Deep",
    "title": "노란 가스 속에서 어지러워하는 적",
    "image": "media/study/v9/skindeep-dazed.jpg",
    "url": "https://store.steampowered.com/app/301280/",
    "by": "Blendo Games",
    "note": "계단 위 적의 머리 주변에 별이 돌고 둘레에는 노란 가스가 퍼져 있다. 가스, 소리, 침입자가 번갈아 주의를 끌면 적의 행동이 쉴 새 없이 바뀔 수 있다. 개발사는 관심 지점을 바꾸기까지 1초를 기다리게 해 이를 막았다고 설명한다. 이 정지 화면에는 그 대기 시간이 보이지 않는다.",
    "kind": "context"
  },
  "28-18": {
    "game": "F.E.A.R.",
    "title": "폭발 속에서 거리를 두고 싸우는 두 병사",
    "image": "media/study/v9/fear-advance.jpg",
    "url": "https://store.steampowered.com/app/21090/",
    "by": "Monolith Productions, Inc., Timegate",
    "note": "앞의 병사는 몸을 드러내고 총을 들었고, 뒤의 병사는 오른쪽 구조물 가까이에서 쏜다. 목표 지향 행동 계획은 적을 쓰러뜨린다는 목표를 놓고 이동, 엄폐, 사격 같은 행동을 상황에 맞게 잇는다. 둘의 실제 계획은 화면에 나오지 않는다. F.E.A.R.가 이 방식을 쓴다는 근거는 별도 개발 글이다.",
    "kind": "context"
  },
  "28-19": {
    "game": "F.E.A.R.",
    "title": "부서진 사무실에 남은 전투 상황",
    "image": "media/study/v9/fear-office.jpg",
    "url": "https://store.steampowered.com/app/21090/",
    "by": "Monolith Productions, Inc., Timegate",
    "note": "왼쪽 바닥에는 쓰러진 사람이, 오른쪽 뒤에는 총을 쏘는 병사가 있다. 계획기는 이런 장면을 통째로 보지 않고 대상이 죽었는지, 무기가 장전됐는지 같은 짧은 값으로 읽는다. 그 값의 묶음이 월드 상태다. 화면에서 읽은 상황이 실제 변수와 하나씩 맞는다고 볼 수는 없다.",
    "kind": "context"
  },
  "28-20": {
    "game": "F.E.A.R.",
    "title": "계단 위와 마당에서 총을 겨눈 병사들",
    "image": "media/study/v9/fear-weapon-ready.jpg",
    "url": "https://store.steampowered.com/app/21090/",
    "by": "Monolith Productions, Inc., Timegate",
    "note": "왼쪽 계단 위 병사와 가운데 병사가 모두 총을 들고 있다. F.E.A.R.의 공격 행동에는 무기가 장전돼 있어야 한다는 선행 조건이 있다. 탄창이 비었다면 재장전이 먼저 계획에 들어가야 한다. 이 병사들의 탄약 상태는 화면에 표시되지 않는다.",
    "kind": "context"
  },
  "28-21": {
    "game": "F.E.A.R.",
    "title": "총알이 오가는 사이 총을 겨눈 병사들",
    "image": "media/study/v9/fear-firing.jpg",
    "url": "https://store.steampowered.com/app/21090/",
    "by": "Monolith Productions, Inc., Timegate",
    "note": "왼쪽과 가운데 병사가 플레이어 쪽으로 총을 겨누고 있고 사방에 불꽃이 튄다. 병사도 계속 쏘면 탄창이 비므로 다시 공격하려면 장전된 상태를 되찾아야 한다. F.E.A.R.의 재장전 행동은 “무기가 장전됨”을 효과로 적어 다음 공격과 이어진다. 화면 앞의 큰 불꽃은 플레이어의 총에서 나온 것이며 재장전 장면은 보이지 않는다.",
    "kind": "context"
  },
  "28-22": {
    "game": "Dark Future: Blood Red States",
    "title": "여러 차량 가운데 한 대에 모인 붉은 광선",
    "image": "media/study/v9/darkfuture-target.jpg",
    "url": "https://store.steampowered.com/app/370870/",
    "by": "Auroch Digital",
    "note": "도로 위에 여러 차량이 있고 붉은 광선은 가운데 차 한 대로 향한다. 환경 쿼리는 주변 차량을 후보로 모은 뒤 거리와 방향을 따져 상대를 고를 수 있다. 개발 글은 적 차량이 이 방식으로 표적을 찾는다고 설명한다. 이 장면의 광선이 적 AI의 쿼리 결과인지는 화면만으로 알 수 없다.",
    "kind": "context"
  },
  "28-23": {
    "game": "Kalia and The Fire Staff",
    "title": "상자와 나무 둘레에 깔린 엄폐 후보",
    "image": "media/study/v9/kalia-cover-points.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "상자 더미와 나무 둘레의 파란 눈 모양 표시가 숨을 수 있는 후보 지점이다. 쿼리 생성기가 하는 첫 일도 평가할 지점을 이렇게 늘어놓는 것이다. 다만 이 게임은 실행할 때 격자를 만들지 않고 물체마다 표시를 미리 붙여 둔다. 언리얼의 생성기가 아니라 Unity 편집 화면의 자체 방식이다.",
    "kind": "debug"
  },
  "28-24": {
    "game": "Crysis 2 Remastered",
    "title": "석상과 기둥 사이에 선 병사들",
    "image": "media/study/v9/crysis-cover-context.jpg",
    "url": "https://store.steampowered.com/app/2096600/",
    "by": "Crytek, Saber Interactive",
    "note": "병사 가까이에 사자상 받침과 입구 기둥이 있다. 가까운 엄폐물을 찾을 때는 병사 자신이 기준점이고, 몸이 가려지는지 따질 때는 공격하는 상대가 기준점이다. 기준을 바꾸면 같은 받침도 좋은 자리와 나쁜 자리로 갈린다. Crysis 2의 쿼리 설명은 별도 자료이며 이 화면에는 계산이 나오지 않는다.",
    "kind": "context"
  },
  "28-25": {
    "game": "Kalia and The Fire Staff",
    "title": "플레이어 위치에 따라 달라지는 엄폐 표시",
    "image": "media/study/v9/kalia-cover-test.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "아래쪽 수풀의 플레이어와 상자 더미 위쪽에 켜진 파란 표시를 비교하자. 개발자는 표시마다 플레이어까지 선을 쏘아, 그 표시가 딸린 물체가 먼저 맞으면 쓸 수 있는 엄폐로 판정한다. 후보를 조건으로 거르는 쿼리 테스트와 같은 단계다. 언리얼 EQS가 아니라 자체 검사다.",
    "kind": "debug"
  },
  "29-1": {
    "game": "Neon Trigger",
    "title": "지붕과 바닥을 덮은 청록색 이동 표면",
    "image": "media/study/v9/neon-navmesh.jpg",
    "url": "https://aidanbrennan55.itch.io/neontrigger/devlog/981371/neon-trigger-devlog-7-ai-jumping",
    "by": "Aidan Brennan",
    "note": "건물 지붕과 바닥에 깔린 청록색 면이 적이 걸을 수 있는 내비게이션 메시다. 벽과 건물 사이의 빈 곳에는 면이 없다. 길 찾기는 이 면의 이어진 부분을 따라가므로, 바닥처럼 보여도 면이 없으면 걸어서 갈 수 없다. Unity 편집 화면이라 실제 플레이에서는 이 색이 보이지 않는다.",
    "kind": "debug"
  },
  "29-2": {
    "game": "Soulcaster 3 (개발판)",
    "title": "벽과 몬스터가 차지하는 충돌 크기",
    "image": "media/study/v9/soulcaster-hitboxes.jpg",
    "url": "https://www.magicaltimebean.com/tag/rats/",
    "by": "Magical Time Bean",
    "note": "빨간 칸은 벽, 노란 칸은 도랑이며 작은 몬스터 아래에도 노란 상자가 있다. 몬스터 중심만 통로에 들어간다고 지나갈 수 있는 것은 아니며 몸의 크기만큼 빈 공간이 필요하다. 에이전트 반경은 이 여유를 길 찾기 전에 반영하는 값이다. 여기 보이는 것은 충돌 상자이고 내비메시의 반경 설정은 아니다.",
    "kind": "debug"
  },
  "29-3": {
    "game": "Neon Trigger",
    "title": "떨어진 지붕을 잇는 점프 연결",
    "image": "media/study/v9/neon-links.jpg",
    "url": "https://aidanbrennan55.itch.io/neontrigger/devlog/981371/neon-trigger-devlog-7-ai-jumping",
    "by": "Aidan Brennan",
    "note": "청록색 이동 표면은 지붕마다 끊겨 있고, 그 사이를 회색 띠와 분홍 곡선이 잇는다. 적은 이 연결을 만나면 걷는 대신 뛰어 높이 차이를 건넌다. 연결이 없으면 두 지붕이 가까워도 경로가 이어지지 않는다. 각 연결이 한 방향인지 양방향인지는 이 화면에서 읽을 수 없다.",
    "kind": "debug"
  },
  "29-4": {
    "game": "Kalia and The Fire Staff",
    "title": "불 주변만 분홍색으로 구분한 이동 영역",
    "image": "media/study/v9/kalia-fire-areas.jpg",
    "url": "https://gdn001.itch.io/kalia-and-the-fire-staff/devlog/558343/kalia-and-the-goblin-ai",
    "by": "gdn001",
    "note": "파란 면은 보통 이동 영역이고 불 둘레의 분홍 면은 따로 구분한 위험 영역이다. 분홍 면의 비용을 높이면 적은 보통 돌아가지만, 우회로가 너무 길 때는 불길을 지날 수도 있다. 개발자가 이 효과를 노린 실험이라고 설명한다. 불이 움직일 때마다 갱신하는 비용이 커서 당시 게임에는 완성해 넣지 못했다.",
    "kind": "debug"
  },
  "29-5": {
    "game": "0 A.D.",
    "title": "물길로만 다니는 배와 양쪽 육지",
    "image": "media/study/v9/zeroad-ships.jpg",
    "url": "https://flathub.org/apps/com.play0ad.zeroad",
    "by": "Wildfire Games",
    "note": "배 네 척은 깊은 물 위에 있고 해안과 모래톱은 육지다. 배에는 물만, 보병에게는 땅만 허용하면 같은 지도에서도 갈 수 있는 길이 달라진다. 이동 영역 마스크는 이렇게 유닛마다 쓸 영역을 고르는 설정이다. 0 A.D.는 통행 분류라는 자체 방식을 쓰므로 이름과 구현은 다르다.",
    "kind": "context"
  },
  "29-6": {
    "game": "535",
    "title": "건물이 선 자리만 막힌 길 찾기 지도",
    "image": "media/study/v9/535-cost-field.jpg",
    "url": "https://mount-fuji-software.itch.io/535/devlog/907317/new-pathfinding-system",
    "by": "Mount Fuji Software",
    "note": "초록 칸은 지나갈 수 있고 건물과 나무 아래의 빨간 칸은 막혀 있다. 건물을 짓거나 없앨 때마다 이 지도를 다시 만들어 유닛이 처음부터 돌아가게 한다. 장애물 카빙이 이동 표면에 구멍을 내는 것과 결과가 비슷하다. 다만 이 게임은 메시를 자르지 않고 빨간 칸의 비용을 1000으로 올린다.",
    "kind": "debug"
  },
  "29-7": {
    "game": "Soulcaster 3 (개발판)",
    "title": "이웃 칸으로 갈수록 커지는 거리 숫자",
    "image": "media/study/v9/soulcaster-pathing.jpg",
    "url": "https://www.magicaltimebean.com/tag/rats/",
    "by": "Magical Time Bean",
    "note": "각 칸 왼쪽 위의 숫자를 보자. 파란 영역 안의 1에서 시작해 이웃 칸으로 갈수록 대체로 1씩 커지고, 벽 뒤는 돌아간 만큼 커진다. 소환사까지의 걸음 수인데 이 순간 소환사는 1에서 몇 칸 오른쪽에 있다. 한 걸음의 비용이 같을 때 너비 우선 탐색이 만드는 거리와 같은 모양이다. 개발자는 생물이 있는 칸의 비용을 올리는 규칙도 썼으므로 순수한 너비 우선 탐색은 아니다.",
    "kind": "debug"
  },
  "29-8": {
    "game": "535",
    "title": "목표에서 바깥으로 쌓인 이동 거리",
    "image": "media/study/v9/535-goal-field.jpg",
    "url": "https://mount-fuji-software.itch.io/535/devlog/907317/new-pathfinding-system",
    "by": "Mount Fuji Software",
    "note": "왼쪽 병사 근처의 작은 수에서 멀어질수록 값이 커진다. 성 아래의 막힌 칸은 -1이고, 성 반대편 숫자는 직선거리보다 돌아간 길이를 반영한다. 개발자는 이 목표 필드를 다익스트라 기반으로 계산한다고 밝혔다. 빈 칸의 비용이 모두 1이라 이 화면에서는 지형별 비용 차이를 볼 수 없다.",
    "kind": "debug"
  },
  "29-9": {
    "game": "Factorio",
    "title": "호수를 사이에 두고 갈라진 두 육지",
    "image": "media/study/v9/factorio-components.jpg",
    "url": "https://factorio.com/blog/post/fff-317",
    "by": "Wube Software",
    "note": "빨간 땅과 초록 땅은 한 구역 안에서 물 때문에 서로 이어지지 않는다. 직선거리만 어림하면 물 건너 목표가 가까워 보여 호숫가를 헛되이 탐색한다. Factorio는 이런 덩어리의 연결로 대강의 길을 먼저 찾고 그 거리를 휴리스틱으로 쓴다. 이 그림은 연결 구분만 보여 주며 추정값 자체는 나오지 않는다.",
    "kind": "debug"
  },
  "29-10": {
    "game": "535",
    "title": "칸마다 적힌 이동 방향",
    "image": "media/study/v9/535-flow-field.jpg",
    "url": "https://mount-fuji-software.itch.io/535/devlog/907317/new-pathfinding-system",
    "by": "Mount Fuji Software",
    "note": "135, 180, 225 같은 숫자는 그 칸에서 나아갈 방향을 각도로 적은 값이고 -1은 막힌 칸이다. 유닛은 전체 경로를 따로 들고 있지 않아도 선 자리의 값을 읽어 목표로 간다. 여러 유닛의 목표가 같다면 같은 표를 함께 읽을 수 있다. 당시 이 게임은 한 지점에서 다른 지점으로 가는 상황에만 적용한 작업 중인 단계였다.",
    "kind": "debug"
  },
  "29-11": {
    "game": "Beyond All Reason",
    "title": "초록색 이동 목표 바로 앞까지 온 로봇 부대",
    "image": "media/study/v9/bar-move-goal.jpg",
    "url": "https://www.beyondallreason.info/commands/move",
    "by": "Beyond All Reason 팀",
    "note": "흰 테두리로 선택된 로봇들이 오른쪽의 초록 화살표로 다가간다. 이 표시가 이동 명령의 목표점이다. 공개된 엔진 코드(GroundMoveType.cpp)는 마지막 목표까지 남은 거리가 제동 거리 이하가 되면 속도를 줄인다. 거리에 비례해 속도를 낮추는 기본 도착 조향과는 계산이 다르고, 이 정지 화면에서 감속을 직접 볼 수는 없다.",
    "kind": "context"
  },
  "29-12": {
    "game": "Warhammer 40,000: Space Marine",
    "title": "사방에서 한꺼번에 몰려드는 오크 무리",
    "image": "media/study/v9/spacemarine-orks.jpg",
    "url": "https://store.steampowered.com/app/55150/",
    "by": "Relic Entertainment",
    "note": "뒤쪽과 오른쪽의 오크들이 가까이 모여 플레이어 쪽으로 온다. 서로의 속도를 보고 조금씩 비키면 이런 무리도 덜 겹치고 덜 막힌다. AiGameDev 글은 이 게임이 빽빽하게 모이는 적의 충돌 회피에 RVO 라이브러리를 썼다고 설명한다. 이 화면만으로 누가 누구를 피하는지는 알 수 없다.",
    "kind": "context"
  },
  "29-13": {
    "game": "Tooth and Tail",
    "title": "무리 안에서도 떨어져 선 병사들",
    "image": "media/study/v9/toothandtail-spacing.jpg",
    "url": "https://store.steampowered.com/app/286000/",
    "by": "Pocketwatch Games",
    "note": "오른쪽 아래 붉은 등 병사들과 왼쪽 가운데의 작은 병사들을 보자. 한 무리로 모였지만 서로 겹치지 않고 비슷한 간격을 둔다. 분리 행동은 너무 가까운 이웃의 반대쪽으로 조금씩 밀어 이런 간격을 만든다. 정해진 대형이나 충돌 처리로도 같은 모습이 나올 수 있다.",
    "kind": "context"
  },
  "29-14": {
    "game": "ABZU",
    "title": "같은 쪽을 향해 헤엄치는 줄무늬 물고기",
    "image": "media/study/v9/abzu-alignment.jpg",
    "url": "https://store.steampowered.com/app/384190/",
    "by": "Giant Squid",
    "note": "왼쪽의 노란 줄무늬 물고기들은 몸을 대체로 같은 방향으로 두고 있다. 정렬 행동은 이웃의 진행 방향에 자신의 방향을 맞추는 규칙이다. 위치가 흩어져 있어도 머리 방향이 비슷한지 보면 된다. 정지 화면이라 실제 속도와 이 게임의 군집 규칙은 확인할 수 없다.",
    "kind": "context"
  },
  "29-15": {
    "game": "ABZU",
    "title": "고래 뒤에서 공처럼 뭉친 물고기 떼",
    "image": "media/study/v9/abzu-cohesion.jpg",
    "url": "https://store.steampowered.com/app/384190/",
    "by": "Giant Squid",
    "note": "큰 고래의 꼬리 뒤에 작은 물고기들이 둥근 덩어리를 이룬다. 바깥쪽 물고기가 이웃들의 중심으로 돌아오면 무리가 흩어지지 않는다. 이것이 응집 행동의 결과다. 여기서는 모인 모습만 볼 수 있고, 중심을 직접 계산하는지 정해진 경로를 도는지는 알 수 없다.",
    "kind": "context"
  }
});
