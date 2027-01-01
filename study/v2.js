window.atlasVisuals=window.atlasVisuals||{};
Object.assign(window.atlasVisuals,{
  "5-10": {
    "game": "Quake III Arena",
    "title": "두 전투원과 오른쪽의 보라색 발사 효과",
    "image": "media/study/v2/q02.jpg",
    "url": "https://store.steampowered.com/app/2200/",
    "by": "id Software",
    "note": "통로에 선 두 전투원 중 오른쪽 인물만 옆으로 움직인다고 가정해 보자. 양쪽이 같은 이전 상태를 갖고 있으면 바뀐 위치와 동작만 보내고 왼쪽 인물의 그대로인 값은 재사용할 수 있다. 어떤 필드가 실제로 전송되는지는 별도 원문의 스냅샷 코드에서 확인한다.",
    "kind": "context"
  },
  "5-15": {
    "game": "Satisfactory",
    "title": "여러 기계를 잇는 벨트 위의 운반물",
    "image": "media/study/v2/s04.jpg",
    "url": "https://store.steampowered.com/app/526870/",
    "by": "Coffee Stain Studios",
    "note": "왼쪽 벨트에 늘어선 구릿빛 판과 가운데 청록색 운반물을 보자. 모든 물건의 위치를 자주 보내면 다른 기계나 플레이어의 이동에 할당할 전송량이 줄어든다. 실제로 전송 횟수와 크기를 어떻게 줄였는지는 별도 개발기에 나온다.",
    "kind": "context"
  },
  "5-17": {
    "game": "KMines",
    "title": "지뢰 찾기에서 열린 칸의 숫자와 깃발 검산하기",
    "image": "media/study/v2/km05.jpg",
    "url": "https://apps.kde.org/kmines/",
    "by": "KDE",
    "note": "가운데 열린 영역 가장자리에서 숫자 하나를 고르고 대각선을 포함한 주변 여덟 칸을 보자. 숫자는 실제 이웃 지뢰 수와 같아야 한다. 깃발은 사용자의 추측이므로 깃발과 숫자가 다르다는 사실만으로 오류를 확정할 수 없다. 별도 원문은 다른 지뢰 찾기 게임에서 보드 생성 조건까지 검사하는 사례다.",
    "kind": "context"
  },
  "5-18": {
    "game": "Factorio",
    "title": "고급 회로가 충분히 쌓일 때까지 움직이는 투입기",
    "image": "media/study/v2/cft09.jpg",
    "url": "https://wiki.factorio.com/Tutorial:Circuit_network_cookbook",
    "by": "Wube Software · Factorio Wiki",
    "note": "상자 아래 투입기는 오른쪽 조건처럼 고급 회로가 10개 미만일 때 작동한다. 회로와 전력이 계속 공급되고 상자에 빈칸이 충분하며 아무도 꺼내지 않는다면 언젠가 10개 이상이 된다. 한 번에 여러 개를 옮기면 10개를 넘을 수도 있다. 별도 원문에서는 하스스톤의 탈진 규칙으로 진행성을 살핀다.",
    "kind": "context"
  },
  "5-20": {
    "game": "Factorio",
    "title": "철거할 로봇 충전소에 로봇이 다시 들어오는 상황",
    "image": "media/study/v2/frm01.jpg",
    "url": "https://forums.factorio.com/viewtopic.php?t=120107",
    "by": "Dimava · Factorio Forums / Wube Software",
    "note": "노란 테두리로 선택한 로봇 충전소 주변의 로봇을 보자. 이 버전에서는 철거를 위해 내부를 비우는 동안 수리를 마친 로봇이 다시 들어와 운반 작업이 늘어나는 현상이 보고됐다. 동작을 되풀이하면서 철거가 끝나지 않는 과정은 게시글의 설명에서, 유사한 호수 왕복 문제는 별도 개발기에서 확인할 수 있다.",
    "kind": "context"
  },
  "5-21": {
    "game": "Factorio",
    "title": "네 갈래 벨트에서 먼저 채우는 쪽이 정해져 있다면",
    "image": "media/study/v2/fo00.jpg",
    "url": "https://wiki.factorio.com/Tutorial:Main_bus",
    "by": "Wube Software · Factorio Wiki",
    "note": "계단처럼 이어진 분배기와 오른쪽으로 빠지는 철판을 보자. 한쪽 출구에 우선권을 주면 그쪽이 모든 철판을 계속 받아 가는 동안 다른 출구에는 한 개도 돌아가지 않을 수 있다. 이 화면은 출력 우선순위 예시이며 별도 원문은 입력 우선순위도 설명한다.",
    "kind": "context"
  },
  "5-22": {
    "game": "OpenTTD",
    "title": "전체 화면과 기본 그래픽 세트를 바꾸는 설정 창",
    "image": "media/study/v2/og13.jpg",
    "url": "https://wiki.openttd.org/en/Manual/Game%20options%20window",
    "by": "OpenTTD · OpenTTD Wiki",
    "note": "가운데 Fullscreen과 아래 Base graphics set을 보자. 과거 Windows판에서 전체 화면으로 바꾼 뒤 그래픽 세트를 전환할 때 두 스레드가 화면을 그리는 순서에 따라 게임이 종료되기도 했다. 여기서는 설정 위치만 볼 수 있다. 당시 문제는 별도 변경 기록의 FS#5571에 나온다.",
    "kind": "context"
  },
  "5-23": {
    "game": "FINAL FANTASY XIV",
    "title": "검색 결과에 수량 1로 표시된 무기 한 점",
    "image": "media/study/v2/fh12.jpg",
    "url": "https://na.finalfantasyxiv.com/uiguide/item/item-history/market_price.html",
    "by": "Square Enix",
    "note": "Bone Hora 매물이 한 줄뿐이고 Qty. 열에 1이 보인다. 두 사람이 이 한 점을 사려 할 때 요청이 겹치면 누구든 먼저 살 수 있어도, 구매 완료 응답 뒤에 들어온 요청이 같은 한 점을 또 얻어서는 안 된다. 별도 원문은 장터의 매물 공유를 설명하며 서버가 실제로 보장하는 순서까지 밝히지는 않는다.",
    "kind": "context"
  },
  "5-24": {
    "game": "Guild Wars 2",
    "title": "파인애플 염료의 서로 다른 판매 호가",
    "image": "media/study/v2/gt03.jpg",
    "url": "https://wiki.guildwars2.com/wiki/Trading_Post",
    "by": "ArenaNet · Guild Wars 2 Wiki",
    "note": "오른쪽 아래 Current Sellers에는 같은 염료의 판매 수량과 가격이 줄마다 다르다. 두 구매자가 동시에 주문했다고 놓고, 싼 매물부터 한 주문씩 처리하는 두 순서 중 하나로 각자 받은 수량과 남은 목록을 모두 설명할 수 있는지 비교하자. 최저가 우선 계산은 별도 EVE Online 원문의 규칙을 빌린 예다.",
    "kind": "context"
  },
  "5-25": {
    "game": "Dota 2",
    "title": "대전이 끝난 뒤 프로필의 총 경기 수가 따라잡는지 확인하기",
    "image": "media/study/v2/rebm05.jpg",
    "url": "https://www.dota2.com/reborn/part1",
    "by": "Valve",
    "note": "당시 프로필 위쪽에는 총 413경기, 221승이 보인다. 다음 한 경기를 이긴 뒤 추가로 플레이하지 않는다면 본인과 친구가 각자 열어 본 이 프로필이 나중에는 모두 414경기, 222승으로 맞아야 한다. 두 화면의 차이가 잠시 생긴다는 가정으로 설명한 예이며 실제 갱신 주기는 별도 Pokémon GO 원문에서 확인한다.",
    "kind": "context"
  },
  "5-26": {
    "game": "FINAL FANTASY XIV",
    "title": "진행 중인 파티 참가 설정에 남은 노란 체크",
    "image": "media/study/v2/ff24.jpg",
    "url": "https://na.finalfantasyxiv.com/game_manual/pp/",
    "by": "Square Enix",
    "note": "Join Party in Progress 오른쪽에 노란 체크가 있다. 이 설정을 ‘켬으로 지정’하면 같은 요청이 다시 와도 켜진 채지만, 단순히 ‘반전’하면 두 번째에 꺼진다. 화면은 설정값을 보여 주며 요청을 처리하는 구현은 알 수 없다. 별도 원문은 점수 지정과 덧셈을 비교한다.",
    "kind": "context"
  },
  "5-27": {
    "game": "Old School RuneScape",
    "title": "거래 양쪽의 제안과 가운데 수락·거절 버튼",
    "image": "media/study/v2/os00.jpg",
    "url": "https://oldschool.runescape.wiki/w/Trading",
    "by": "Jagex · Old School RuneScape Wiki",
    "note": "왼쪽과 오른쪽의 제안 칸은 아직 비어 있다. 양쪽이 물건을 올린 거래라면 최종 확정 후에는 둘 다 상대의 물건을 받고, 취소하면 둘 다 자기 물건을 지켜야 한다. 이 화면은 최초 제안 단계이며 서버 장애 때의 처리는 알 수 없다. 별도 원문은 Warframe 거래 절차다.",
    "kind": "context"
  },
  "5-30": {
    "game": "Supreme Commander: Forged Alliance",
    "title": "해안선을 따라 늘어선 항공기와 흰 비행운",
    "image": "media/study/v2/sc00.jpg",
    "url": "https://store.steampowered.com/app/9420/",
    "by": "Gas Powered Games",
    "note": "해변 위 항공기들과 뒤로 뻗은 흰 비행운을 보자. 같은 이동 명령을 받은 두 PC에서 위치를 조금씩 다르게 반올림하면 편대가 표적에 도달하는 시점까지 달라질 수 있다. 화면은 확장팩이고 계산 설정에 관한 별도 원문은 시리즈 개발자의 설명이다.",
    "kind": "context"
  },
  "5-31": {
    "game": "No Man's Sky",
    "title": "거대한 천체가 보이는 바다 위를 스치는 우주선",
    "image": "media/study/v2/sky03.jpg",
    "url": "https://store.steampowered.com/app/275850/",
    "by": "Hello Games",
    "note": "왼쪽 산 너머의 천체와 오른쪽 아래 우주선이 수면에 바짝 다가간 모습을 비교해 보자. 멀리 떨어진 원점에서 거리를 재면 선체와 수면 사이의 작은 높이 차이를 표현하기 어려워질 수 있다. 이때 가까운 원점을 쓰면 정밀도를 확보할 수 있고, 실제 좌표계 전환은 별도 Pioneer 코드에서 확인할 수 있다.",
    "kind": "context"
  },
  "5-33": {
    "game": "Factorio",
    "title": "빈 입력 칸인데도 참으로 켜진 전체 신호 조건",
    "image": "media/study/v2/cir00.jpg",
    "url": "https://forums.factorio.com/viewtopic.php?t=119967",
    "by": "AveCarota · Factorio Forums / Wube Software",
    "note": "왼쪽 아래 Input signals는 비어 있지만 ‘모든 신호가 0과 같다’는 조건은 초록색이고 오른쪽에 L이 1로 출력된다. 조건을 어긴 신호가 하나도 없기 때문이다. 입력이 반드시 한 개 이상이어야 한다면 신호의 존재 여부도 검사해야 한다.",
    "kind": "direct"
  },
  "5-34": {
    "game": "NetHack",
    "title": "던전에서 이동하다 물품 목록이 열린 순간",
    "image": "media/study/v2/nn03.jpg",
    "url": "https://nethackwiki.com/wiki/Graphical_user_interface",
    "by": "NetHack DevTeam · NetHackWiki",
    "note": "왼쪽은 던전이고 오른쪽은 글쇠로 물품을 고르는 목록이다. 이동과 물품 선택, 취소를 여러 순서로 생성해 넣으면 평소에 만나기 어려운 조작 조합도 시험할 수 있다. 이 장면은 일반 플레이 화면이며 무작위 키를 만드는 방식은 별도 NetHack 코드에서 확인한다.",
    "kind": "context"
  },
  "5-35": {
    "game": "Knights",
    "title": "나이트가 c6에서 출발할 때와 다른 칸에서 출발할 때",
    "image": "media/study/v2/kn04.jpg",
    "url": "https://apps.kde.org/knights/",
    "by": "KDE",
    "note": "c6의 검은 나이트는 한 축으로 두 칸, 다른 축으로 한 칸을 이동한다. 출발 칸과 말 배치를 바꿔 만든 여러 판에서 허용된 나이트 이동이 항상 반대 색 칸에 도착하는지 검사해 보자. 이 검사는 화면을 이용한 예시이며 별도 Lichess 원문은 승격된 말을 잡았을 때의 속성을 검사한다.",
    "kind": "context"
  },
  "5-36": {
    "game": "OpenTTD",
    "title": "정류장 목록의 개수와 순서를 기준 결과와 대조하기",
    "image": "media/study/v2/ot07.jpg",
    "url": "https://wiki.openttd.org/en/Manual/Station%20list",
    "by": "OpenTTD · OpenTTD Wiki",
    "note": "위쪽에는 18 Stations, 정렬 기준에는 Name이 표시된다. 같은 저장 상태와 필터로 목록을 다시 뽑아 기준 결과와 비교하면 개수는 같아도 한 줄의 내용이나 순서가 달라진 것을 찾을 수 있다. 별도 OpenTTD 테스트는 다른 지도에서 정류장 5곳과 대기 화물량 등을 텍스트로 대조한다.",
    "kind": "context"
  },
  "6-8": {
    "game": "Quake III Arena",
    "title": "아치의 돌 표면에서 화면 아래 숫자로",
    "image": "media/study/v2/q00.jpg",
    "url": "https://store.steampowered.com/app/2200/",
    "by": "id Software",
    "note": "성벽의 돌무늬와 아래 체력 숫자는 한 프레임에 겹쳐 보인다. 두 부분에 서로 다른 텍스처나 합성 방식이 필요하다면 그리는 도중에 설정을 바꿔야 한다. 실제로 표면을 묶고 설정을 바꾸는 조건은 별도 렌더러 코드에서 확인한다.",
    "kind": "context"
  },
  "6-9": {
    "game": "Factorio",
    "title": "여러 줄에 걸쳐 같은 모양으로 늘어선 설비",
    "image": "media/study/v2/f09.jpg",
    "url": "https://store.steampowered.com/app/427520/",
    "by": "Wube Software LTD.",
    "note": "가로로 반복되는 설비는 줄마다 위치가 달라도 몸체 모양이 같다. 같은 모양을 한 번 준비하고 위치 목록만 바꿔 그리면 한 대씩 그리기 명령을 보내는 비용을 줄일 수 있다. 이 화면은 반복 배치 예시이고 별도 구현 자료는 SuperTuxKart의 코드다.",
    "kind": "context"
  },
  "6-10": {
    "game": "Assassin's Creed Unity",
    "title": "지붕 위에서 내려다본 거리와 건물의 가려진 면",
    "image": "media/study/v2/ac01.jpg",
    "url": "https://store.steampowered.com/app/289650/",
    "by": "Ubisoft",
    "note": "왼쪽 인물 너머 골목을 보면 가까운 지붕 사이로 멀리 있는 건물 일부만 드러난다. GPU에서 건물 조각을 검사해 보이는 부분의 그리기 목록까지 만들면 CPU가 조각마다 명령을 준비할 필요가 줄어든다. 선별 절차는 별도 개발자 발표에 나온다.",
    "kind": "context"
  },
  "6-11": {
    "game": "Tom Clancy's Rainbow Six Siege",
    "title": "벽에 뚫린 구멍과 옆 출입구 너머의 방",
    "image": "media/study/v2/r04.jpg",
    "url": "https://store.steampowered.com/app/359550/",
    "by": "Ubisoft Montreal",
    "note": "중앙 왼쪽의 부서진 벽과 그 옆 출입구를 통해 보이는 물체는 시점에 따라 달라진다. 보이는 물체를 추린 결과를 명령용 버퍼에 쓰면 CPU가 그 수를 다시 읽어 올 때까지 기다리지 않고 그릴 수 있다. 버퍼를 쓰는 방식은 별도 기술 발표에서 확인한다.",
    "kind": "context"
  },
  "6-16": {
    "game": "Tom Clancy's Splinter Cell Conviction",
    "title": "기둥 뒤에 몸을 숨긴 인물과 아치 너머의 적",
    "image": "media/study/v2/spl01.jpg",
    "url": "https://store.steampowered.com/app/33220/",
    "by": "Ubisoft Montreal",
    "note": "오른쪽 기둥은 뒤쪽을 넓게 가리지만 중앙 아치 사이로는 인물이 보인다. 깊이를 여러 해상도로 요약해 두면 기둥 안쪽에 완전히 가린 후보는 넓은 구역 단위로 제외하고 경계에 걸친 후보만 더 잘게 검사할 수 있다. 실제 깊이 버퍼 구성은 별도 기술 자료에 나온다.",
    "kind": "context"
  },
  "6-19": {
    "game": "Detroit: Become Human",
    "title": "불길과 반사광이 한꺼번에 드러나는 거리",
    "image": "media/study/v2/d01.jpg",
    "url": "https://store.steampowered.com/app/1222140/",
    "by": "Quantic Dream",
    "note": "두 인물 아래 거리에서 불길과 반짝이는 조명, 바닥에 비친 빛을 찾아보자. 이 장면에 필요한 셰이더를 처음 보이는 순간에 준비하면 화면이 멈칫할 수 있어 미리 준비해 두는 편이 유리하다. 정지 화면에서는 지연 시간을 잴 수 없으며 PC판의 준비 과정은 별도 개발기에 나온다.",
    "kind": "context"
  },
  "6-20": {
    "game": "Assassin's Creed 2",
    "title": "수면의 반사와 옆 건물의 돌벽",
    "image": "media/study/v2/sp00.jpg",
    "url": "https://store.steampowered.com/app/33230/",
    "by": "Ubisoft Montreal",
    "note": "다리 아래 물에는 주변 풍경이 비치고 건물 벽에는 돌무늬와 그늘이 보인다. 반사와 표면 요철 기능을 각각 켜거나 끄는 방식이라면 조합에 따라 최대 네 가지 셰이더를 준비할 수 있다. 이것은 화면에 적용한 계산 예시이며 별도 원문은 Unvanquished의 조합 생성 코드다.",
    "kind": "context"
  },
  "6-21": {
    "game": "Claybook",
    "title": "비스듬히 내려다본 점토 지형과 작은 구조물들",
    "image": "media/study/v2/c02.jpg",
    "url": "https://store.steampowered.com/app/661920/",
    "by": "Second Order",
    "note": "테이블 위 나무와 다리, 점토 덩어리의 굴곡을 따라가 보자. 이런 장면을 계산할 때 스레드 하나가 많은 임시 값을 레지스터에 붙들고 있으면 같은 연산 장치에 동시에 머물 수 있는 그룹이 줄어든다. 별도 개발기는 레지스터 수를 줄인 효과를 설명하지만 어느 구조물의 효과를 최적화했는지는 밝히지 않는다.",
    "kind": "context"
  },
  "6-22": {
    "game": "Total War: WARHAMMER",
    "title": "대열 아래 드리운 그림자와 병사 사이의 그늘",
    "image": "media/study/v2/t02.jpg",
    "url": "https://store.steampowered.com/app/364360/",
    "by": "Creative Assembly / SEGA",
    "note": "오른쪽 대열이 땅에 드리운 그림자와 병사들이 맞닿는 좁은 틈의 어두운 부분을 비교해 보자. 개발진은 그림자를 그리는 동안 화면 깊이로 주변광 차폐를 계산해 두 작업의 실행 시간을 겹쳤다. 화면에서 두 효과의 비용은 구분할 수 없으며 실제 시간 차이는 별도 개발기에서 확인한다.",
    "kind": "context"
  },
  "6-26": {
    "game": "Tom Clancy's Rainbow Six Siege",
    "title": "총탄이 닿은 바닥 주변에 번지는 불꽃과 파편",
    "image": "media/study/v2/r02.jpg",
    "url": "https://store.steampowered.com/app/359550/",
    "by": "Ubisoft Montreal",
    "note": "오른쪽 아래 불꽃과 바닥에 흩어진 조각들은 짧은 시간에 여러 개 생기는 효과다. 미리 마련한 자리에서 조각 하나씩을 꺼내 쓰고 사라질 때 반납하면 반복해서 메모리를 확보하는 부담을 줄일 수 있다. 여기에 적용해 본 방식의 실제 코드는 별도 Quake III Arena 원문에 있다.",
    "kind": "context"
  },
  "6-31": {
    "game": "아레스: 라이즈 오브 가디언즈",
    "title": "휴대폰의 대형 보스 전투에서 오래 유지해야 하는 효과",
    "image": "media/study/v2/acm15.jpg",
    "url": "https://play.google.com/store/apps/details?id=com.kakaogames.ares&hl=ko",
    "by": "Kakao Games",
    "note": "공식 스토어의 레이드 화면에서 보스 양옆의 불꽃과 여러 플레이어가 겹친 중앙을 보자. 같은 전투를 오래 돌릴 때 발열로 클럭이 낮아지면 처음에는 부드럽던 움직임이 나중에는 끊길 수 있다. 화면 자체에는 온도나 프레임 시간이 없으며 별도 개발기에 기기별 측정 과정이 나온다.",
    "kind": "context"
  },
  "35-1": {
    "game": "Dota 2",
    "title": "한 건의 등급전 신청에 붙은 모드와 지역 수, 처리 상태",
    "image": "media/study/v2/qd00.jpg",
    "url": "https://github.com/ValveSoftware/Dota2-Gameplay/issues/36622",
    "by": "v12maksim · ValveSoftware/Dota2-Gameplay / Valve",
    "note": "오른쪽 아래에서 RANKED MATCH, ALL PICK, REGIONS: 3과 CONFIRMING MATCH가 한곳에 표시된다. 이 신청은 세 지역 중 한 곳을 찾는 한 건이므로 취소할 때도 해당 요청을 하나로 추적해야 한다. 실제 요청 객체의 구성은 별도 FAF 원문에서 확인할 수 있다.",
    "kind": "context"
  },
  "35-3": {
    "game": "Guild Wars 2",
    "title": "파티 목록에 네 줄로 표시된 동료들",
    "image": "media/study/v2/xp00.jpg",
    "url": "https://wiki.guildwars2.com/wiki/Party",
    "by": "ArenaNet · Guild Wars 2 Wiki",
    "note": "화면에서 동료들의 초상화와 상태 효과가 네 줄로 나란히 보인다. 일반 PvP에 파티로 신청하면 화면을 보는 본인까지 일행 전원이 같은 팀에 들어갈 자리가 필요하다. 남은 자리가 두 팀에 나뉘어 있으면 합계가 충분해도 이 파티를 넣지 못한다. 이 화면은 신청 전에도 볼 수 있는 일행 목록이다.",
    "kind": "context"
  },
  "35-4": {
    "game": "Overwatch",
    "title": "세 역할 중 지원에만 표시된 체크",
    "image": "media/study/v2/ow00.jpg",
    "url": "https://overwatch.blizzard.com/en-us/news/23060961/introducing-role-queue/",
    "by": "Blizzard Entertainment",
    "note": "오른쪽 SUPPORT 카드 아래에만 체크가 있다. 지원 역할로 참가하겠다는 선택은 빈 지원 자리를 찾을 때 후보를 좁히는 속성이 된다. 카드 아래의 예상 대기 시간은 선택한 속성과 구별해서 읽자.",
    "kind": "direct"
  },
  "35-5": {
    "game": "Guild Wars 2",
    "title": "일반전과 등급전에서 달라지는 참가 인원 조건",
    "image": "media/study/v2/ga01.jpg",
    "url": "https://wiki.guildwars2.com/wiki/Structured_PvP",
    "by": "ArenaNet · Guild Wars 2 Wiki",
    "note": "위쪽 Play와 Compete 카드 아래의 Queue Size를 비교하자. 이 화면에서 일반전은 1~5명, 등급전은 1~2명을 받으며 오른쪽에는 일반전 선호 모드도 보인다. 모드와 파티 크기 같은 기준을 함께 적용하면 같은 세 명도 신청할 수 있는 대기열이 달라진다.",
    "kind": "direct"
  },
  "35-6": {
    "game": "Counter-Strike 2",
    "title": "경기 시작 화면에 한 팀으로 모인 다섯 명",
    "image": "media/study/v2/cs01.jpg",
    "url": "https://store.steampowered.com/app/730/",
    "by": "Valve",
    "note": "서로 다른 표식 아래 선 대테러 진영 다섯 명을 세어 보자. 5대5로 경기를 채울 때는 이쪽 다섯 자리와 상대편 다섯 자리를 따로 확인해야 한다. 화면은 한 팀이 찬 예이며 인원 부족 시 시작을 허용하는지는 별도 게임 문구로 확인한다.",
    "kind": "context"
  },
  "35-7": {
    "game": "VALORANT",
    "title": "서버 선택 창에 표시된 지역별 핑",
    "image": "media/study/v2/vc02.jpg",
    "url": "https://support.riotgames.com/en-us/valorant/support-tools/server-select",
    "by": "Riot Games",
    "note": "가운데 목록에서 캘리포니아 북부는 23ms, 서울은 153ms로 표시된다. 같은 사람도 지역별 지연이 달라서 파티를 배정할 때는 각자 허용할 수 있는 지역이 겹치는지 살펴야 한다. 서버 선호도와 실제 배정이 항상 일치하지는 않으며 별도 원문의 핑 상한 설정은 Counter-Strike 2의 사례다.",
    "kind": "context"
  },
  "35-8": {
    "game": "Knights",
    "title": "상대 찾기 그래프에서 평점 허용 폭 넓히기",
    "image": "media/study/v2/kn09.jpg",
    "url": "https://apps.kde.org/knights/",
    "by": "KDE",
    "note": "세로축은 상대 평점이고 가로축은 대국 제한 시간이다. 내 평점이 1800이라면 처음에는 차이 50 이내만 찾다가 오래 기다린 뒤 차이 150까지 넓힐 때 1655점 후보도 포함된다. 이 그래프는 대국 제안 목록이고 자동 완화 정책은 별도 오버워치 원문에서 다룬다.",
    "kind": "context"
  },
  "35-9": {
    "game": "FINAL FANTASY XIV",
    "title": "입장까지 남은 30초와 참가·대기·철회 선택",
    "image": "media/study/v2/ff22.jpg",
    "url": "https://na.finalfantasyxiv.com/game_manual/pp/",
    "by": "Square Enix",
    "note": "사스타샤의 Duty Ready 창 오른쪽 아래에 0:30이 보인다. 참가자가 Commence로 입장 의사를 밝히거나 Withdraw로 철회하는 단계다. 이 시간은 파티를 찾는 데 걸린 시간이 아니라 후보가 정해진 뒤 주어진 응답 시간이다.",
    "kind": "direct"
  },
  "35-10": {
    "game": "Guild Wars 2",
    "title": "대기한 시간과 평균 대기 시간, 종료 기한 구별하기",
    "image": "media/study/v2/ga03.jpg",
    "url": "https://wiki.guildwars2.com/wiki/Structured_PvP",
    "by": "ArenaNet · Guild Wars 2 Wiki",
    "note": "아래 등급전은 1초째 대기 중이고 평균 대기 시간은 1분 45초다. 평균을 넘겨도 계속 기다릴 수 있지만 별도로 정한 종료 기한까지 상대를 못 찾아 신청이 끝나면 시간 초과다. 이 화면에는 종료 기한이 표시되지 않으며 실제 처리 사례는 별도 Dota 2 대회 문구에 나온다.",
    "kind": "context"
  },
  "35-11": {
    "game": "FINAL FANTASY XIV",
    "title": "진행 중인 사스타샤에서 비어 있는 치유 담당 한 자리",
    "image": "media/study/v2/ff23.jpg",
    "url": "https://na.finalfantasyxiv.com/game_manual/pp/",
    "by": "Square Enix",
    "note": "Add Members 창의 초록색 십자 아래가 0/1이다. 남은 인원이 Yes를 선택하면 이미 들어간 던전을 유지하면서 비어 있는 치유 담당 한 자리의 충원을 요청한다.",
    "kind": "direct"
  },
  "35-12": {
    "game": "Dota 2",
    "title": "경기 기록 위에 표시된 MMR 7,158",
    "image": "media/study/v2/drk03.jpg",
    "url": "https://esportsinsider.com/dota-2-ranks",
    "by": "Chadley Kemp · Esports Insider / Valve",
    "note": "오른쪽 위에서 MMR 7,158과 바로 옆 Rank Confidence 51%를 비교해 보자. 앞 숫자는 상대를 찾을 때 쓰는 실력 추정치이고 뒤 비율은 그 추정에 대한 신뢰도다. 아래 경기 기록에는 두 수치를 매번 어떻게 계산했는지까지는 나오지 않는다.",
    "kind": "direct"
  },
  "35-13": {
    "game": "Dota 2",
    "title": "아직 평점이 확정되지 않은 계정의 신뢰도 8%",
    "image": "media/study/v2/drk04.jpg",
    "url": "https://esportsinsider.com/dota-2-ranks",
    "by": "Chadley Kemp · Esports Insider / Valve",
    "note": "오른쪽 위 빨간 테두리 안에서 MMR은 UNCALIBRATED이고 Rank Confidence는 8%다. 왼쪽의 영웅별 승률과 달리 이 비율은 현재 실력 추정을 얼마나 신뢰할 수 있는지를 나타낸다. 승리할 확률이 8%라는 뜻으로 읽으면 안 된다.",
    "kind": "direct"
  },
  "35-14": {
    "game": "Overwatch",
    "title": "같은 계정의 돌격 2529점과 공격 2147점",
    "image": "media/study/v2/ow01.jpg",
    "url": "https://overwatch.blizzard.com/en-us/news/23060961/introducing-role-queue/",
    "by": "Blizzard Entertainment",
    "note": "왼쪽 CURRENT 줄에서 돌격과 공격의 표시 점수가 382점 차이 난다. 이 플레이어가 돌격을 맡는다면 상대 팀의 돌격 담당과 비교해야 팀 평균만으로 가려졌던 차이를 찾을 수 있다. 화면은 당시 공개 역할별 점수이고 별도 오버워치 2 개발기는 같은 역할 간 균형을 다룬다.",
    "kind": "context"
  },
  "35-15": {
    "game": "Dota 2",
    "title": "실력 균형은 Perfect인데 종합 품질은 Good인 매치",
    "image": "media/study/v2/plus00.jpg",
    "url": "https://steamcommunity.com/ogg/570/announcements/detail/6127782523022178337",
    "by": "Valve",
    "note": "수락 버튼 아래의 종합 평가와 Skill Balance를 비교해 보자. 양 팀의 실력 균형은 Perfect이지만 전체 참가자의 실력 분포는 Moderate로 표시되며, 지연과 행동 평가도 따로 보인다. 이 화면은 평가 항목을 보여 주며 별도 TrueSkill 원문의 수치 공식이 그대로 쓰였다는 근거는 없다.",
    "kind": "direct"
  }
});
