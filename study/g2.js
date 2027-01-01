window.atlasEvidence=window.atlasEvidence||{};
Object.assign(window.atlasEvidence,{
  '5-17': {
    game: 'Simon Tatham’s Portable Puzzle Collection — Mines',
    title: '추측 없이 풀 수 있어야 하는 지뢰 찾기 보드',
    url: 'https://www.chiark.greenend.org.uk/~sgtatham/puzzles/doc/mines.html',
    note: '기본 설정에서는 마지막 네 칸에 지뢰가 두 개 남아도 어느 칸이 안전한지 추론할 수 있다. 설명서 12장 첫머리에서 승리 조건과 보드 생성 조건을 비교해 보자. 운 좋게 안전한 칸을 모두 열어도 도중에 추측이 꼭 필요했다면 그 보드는 기본 생성 규칙에 어긋난다.',
    basis: 'play'
  },
  '5-18': {
    game: 'Hearthstone',
    title: '빈 덱에서 세 번 뽑으면 누적 피해가 6이 된다',
    url: 'https://hearthstone.blizzard.com/en-us/news/22819074/endgame-moves-finessing-fatigue',
    note: '덱이 비면 카드를 뽑으려 할 때마다 탈진 피해가 1, 2, 3으로 커진다. 첫 탈진 직전 생명력이 6이면 세 번째에 쓰러진다. 공식 글 도입부의 규칙대로 뽑기가 계속되면 아무리 생명력이 많아도 결국 패배한다. 덱 보충과 회복, 방어도, 피해 방지가 없는 경우로 한정한 계산이다.',
    basis: 'analysis'
  },
  '5-20': {
    game: 'Factorio',
    title: '호수를 건너다 같은 충전소로 되돌아가는 로봇',
    url: 'https://www.factorio.com/blog/post/fff-374',
    note: '예전 로봇은 호수 위에서 배터리가 떨어질 때마다 출발 쪽으로 돌아와 충전하고 다시 날았다. 개발기 #374의 ‘Mitigation for robot pathing over lakes’에서 충전할 때마다 목적지까지 남은 거리를 비교해 보자. 동작은 반복되지만 배달은 끝나지 않았다. 개발진은 로봇보다 목적지에 가까운 충전소를 우선 찾도록 바꿨다.',
    basis: 'dev'
  },
  '5-21': {
    game: 'Factorio',
    title: '우선 입력이 꽉 차면 반대편 벨트는 계속 기다린다',
    url: 'https://wiki.factorio.com/Belt_transport_system#Splitters',
    note: '분배기의 출구 하나만 쓰고 왼쪽 입력에 우선순위를 준다. ‘Splitters’의 규칙에 따르면 왼쪽에 빈자리가 나야 오른쪽 물품이 들어간다. 왼쪽 벨트가 출구를 빈틈없이 채우는 동안 공장은 계속 돌아가도 오른쪽 물품은 한없이 기다린다.',
    basis: 'analysis'
  },
  '5-22': {
    game: 'OpenTTD',
    title: '두 스레드가 동시에 화면을 그릴 때 발생한 강제 종료',
    url: 'https://github.com/OpenTTD/OpenTTD/blob/14.1/changelog.txt#L2339',
    note: '과거 Windows판에서 전체 화면으로 전환한 뒤 그래픽 세트를 zBase로 바꾸다가 게임이 종료된 사례가 있다. 변경 기록의 FS#5571은 두 스레드가 화면을 그리는 타이밍에 따라 문제가 생길 수 있었다고 설명한다. 당시 수정 r25550은 이후 철회됐으므로 이 기록만으로 해결 여부를 판단할 수는 없다.',
    basis: 'dev'
  },
  '5-23': {
    game: 'FINAL FANTASY XIV',
    title: '두 도시에서 같은 매물 하나를 구매한다면',
    url: 'https://na.finalfantasyxiv.com/uiguide/item/item-market/market_where_is.html',
    note: '같은 월드의 장터 게시판에는 도시가 달라도 같은 매물이 뜬다. 수량이 하나인 매물을 두 명이 살 때 각 구매가 요청과 응답 사이 한순간에 처리됐다고 가정하자. 요청이 겹치면 둘 중 누구든 살 수 있지만, 한 명이 구매를 마친 뒤에야 요청한 사람은 그 매물을 살 수 없다. 공식 안내에서 확인되는 것은 매물 공유까지다.',
    basis: 'analysis'
  },
  '5-24': {
    game: 'EVE Online',
    title: '매물 세 개를 두 주문에 나누는 순서',
    url: 'https://support.eveonline.com/hc/en-us/articles/203218932-Buy-and-Sell-Orders',
    note: '같은 정거장에 같은 물건이 10·20·30 ISK에 하나씩 나왔다. A는 개당 40에 두 개, B는 50에 한 개를 주문한다. ‘Market Order matching’의 최저가 우선 규칙대로라면 A가 먼저일 때 A는 10·20짜리를, B가 먼저일 때 A는 20·30짜리를 받는다. A가 10·30짜리를 받았다면 주문을 한 건씩 처리한 어떤 순서로도 설명할 수 없다. 금액은 비교용 예시다.',
    basis: 'analysis'
  },
  '5-25': {
    game: 'Pokémon GO',
    title: '배틀 직후의 레이팅과 다음 날의 웹 순위표',
    url: 'https://scopelyexplore.helpshift.com/hc/en/5-pokemon-go/faq/1168-the-go-battle-league-leaderboard/',
    note: 'GO배틀리그 웹 순위표는 전날 레이팅을 하루 한 번 반영한다. 500위 안의 트레이너가 추가 대전을 멈추고 등재 자격을 유지한다면, 정상 갱신 뒤 웹 수치가 마지막 레이팅을 따라잡는지 비교할 수 있다. 도움말은 점검으로 갱신을 건너뛸 수도 있다고 밝힌다. 이 비교로 서버의 복제 방식까지 알 수는 없다.',
    basis: 'analysis'
  },
  '5-26': {
    game: 'Minecraft: Bedrock Edition',
    title: '점수판에서 같은 점수를 두 번 지정하거나 더하기',
    url: 'https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/scoreboard?view=minecraft-bedrock-stable',
    note: '점수판에 points 항목이 있고 내 점수가 0이라면 /scoreboard players set @s points 5를 두 번 실행해도 점수는 5다. 같은 초기 상태에서 set을 add로 바꾸고 두 번 실행하면 10이다. 명령 문서의 ‘Change score, count’에서 다른 변화 없이 명령만 반복했을 때의 최종 점수를 비교해 보자.',
    basis: 'analysis'
  },
  '5-27': {
    game: 'Warframe',
    title: '클랜 도장에서 거래를 취소할 때와 둘 다 확정할 때',
    url: 'https://support.warframe.com/hc/en-us/articles/37999066923533-Trading-FAQ-Safe-Trading-Tips',
    note: '클랜 도장의 거래소에서 두 사람이 물품을 올리고 준비해도 아직 거래를 취소할 수 있다. ‘How to trade in Clan Dojo’에 따르면 두 사람 모두 확정해야 거래가 성립한다. 양쪽 물품이 함께 넘어가거나 모두 원래 주인에게 남는지를 보면 된다. 장애가 생겼을 때 서버가 거래를 복구하는 방식은 이 안내에서 다루지 않는다.',
    basis: 'analysis'
  },
  '5-30': {
    game: 'Supreme Commander',
    title: '같은 틱의 명령을 각 PC에서 계산할 때 확인하는 두 설정',
    url: 'https://gafferongames.com/post/floating_point_determinism/',
    note: '멀티플레이에서 각 PC는 명령과 실행할 틱을 받아 직접 전투를 계산한다. 글에 인용된 Gas Powered Games의 Elijah는 게임 시작 때 _controlfp로 정밀도와 반올림 방식을 맞추고 매 틱 두 설정을 검사했다고 설명한다. 이 검사는 계산 환경의 변화를 잡는다. 설정 두 개만으로 모든 기기의 결과가 같다고 보장할 수는 없다.',
    basis: 'dev'
  },
  '5-31': {
    game: 'Pioneer',
    title: '우주선이 행성 주변의 좌표계로 들어갈 때',
    url: 'https://github.com/pioneerspacesim/pioneer/blob/2b9694a8893b3b33d7d417e059edc60eb94ae135/src/Body.cpp#L302-L349',
    note: '우주선이 행성에 접근해 좌표계 경계를 넘으면 같은 위치를 새 원점과 축에 맞춰 다시 표현한다. Body::UpdateFrame에서 반경을 검사하고, SwitchToFrame에서 위치·방향·속도를 함께 바꾸는 순서를 보자. 이때 바뀌는 것은 우주선이 속한 지역 좌표계다.',
    basis: 'dev'
  },
  '5-33': {
    game: 'Hearthstone',
    title: '카자쿠산을 낼 때 덱에 하수인이 한 장도 없다면',
    url: 'https://hearthstone.blizzard.com/ko-kr/news/23797160',
    note: '예전 카자쿠산은 덱에 남은 하수인이 모두 용족이면 보물 덱을 만들었다. 하수인이 0장이면 용족이 아닌 하수인도 없어서 조건이 참이다. 23.0.3 패치에서는 이번 게임에서 다른 용족을 넷 냈는지 확인하도록 바뀌었다. 이 조건은 덱이 비었다는 사실만으로 충족되지 않는다.',
    basis: 'analysis'
  },
  '5-34': {
    game: 'NetHack',
    title: '던전에서 방향키와 명령 키를 무작위로 섞는 테스트',
    url: 'https://github.com/NetHack/NetHack/blob/ed600d9f0f3c37677418f0150f59363ca641f3dc/src/cmd.c#L4615-L4666',
    note: 'NetHack 3.6.7의 테스트 모드에서는 사람이 키를 누르는 자리에 게임이 만든 입력을 넣는다. cmd.c의 pgetchar는 debug_fuzzer가 켜지면 randomkey를 호출한다. 이 함수가 문자와 숫자뿐 아니라 여덟 방향과 명령 목록에서도 키를 고르는 부분을 보자. 이런 입력으로 평소에 잘 나오지 않는 조작 순서도 시험할 수 있다.',
    basis: 'dev'
  },
  '5-35': {
    game: 'Lichess — Crazyhouse',
    title: '승격한 말을 잡으면 주머니에는 폰이 들어간다',
    url: 'https://github.com/lichess-org/scalachess/blob/ab1433d6ef3a626db2b1bf0fa35e6f89b6c006ed/test-kit/src/test/scala/CrazyhouseDataTest.scala#L11-L33',
    note: '폰이 퀸으로 승격한 뒤 상대에게 잡히면 상대는 그 말을 폰으로 다시 놓을 수 있다. CrazyhouseDataTest의 forAll은 말의 종류와 칸을 바꿔 가며 승격된 말을 잡았을 때 승격 후의 종류로는 꺼낼 수 없고 폰으로는 꺼낼 수 있는지 검사한다. 여기서 검사하는 대상은 주머니 상태다.',
    basis: 'dev'
  },
  '5-36': {
    game: 'OpenTTD',
    title: '저장된 지도에서 정류장 수와 대기 화물량을 대조한다',
    url: 'https://github.com/OpenTTD/OpenTTD/blob/61342620bc4c0971b28b3578379b53d04d2f11f1/regression/stationlist/result.txt#L2-L21',
    note: '테스트 지도에서 버스·트럭 정류장을 조회한 기준 파일에는 정류장 5곳이 기록돼 있다. CargoWaiting(0)에서 7번 정류장의 대기량은 6이고 2번은 3이다. Regression.cmake는 실행 출력을 정리한 뒤 result.txt와 줄별로 비교한다. 차이가 나면 규칙이 바뀌었는지 오류가 생겼는지 따로 판단해야 한다.',
    basis: 'dev'
  }
});
