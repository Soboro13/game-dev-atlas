/* 스타듀 밸리 적용 사례. 공식 영상, Karl의 농장 기록, 위키의 저장실 비교, ScalaCube와 NatuXa의 꾸러미 메뉴를 사용한다.
   사용 구간과 검수 기록: 03_tools/tmp/game-dev-atlas-indie-cases/action/ */
window.atlasGameCases=window.atlasGameCases||{};
window.atlasGameCases["stardew-valley"]={
  "title": "스타듀 밸리",
  "english": "Stardew Valley",
  "cover": "media/game-cases/stardew-valley/cover.jpg",
  "coverSource": "https://store.steampowered.com/app/413150/",
  "sources": {
    "trailer": {
      "label": "ConcernedApe · Stardew Valley Trailer (Steam 상품 페이지 공식 영상)",
      "url": "https://store.steampowered.com/app/413150/Stardew_Valley/"
    },
    "store": {
      "label": "Steam · Stardew Valley 상품 소개문",
      "url": "https://store.steampowered.com/app/413150/Stardew_Valley/"
    },
    "firstDay": {
      "label": "Karl · 봄 1일, Joensuu 농장의 씨앗과 밭",
      "url": "https://yearofstardew.wordpress.com/2016/03/20/day-1-spring-1-a-new-life/"
    },
    "secondDay": {
      "label": "Karl · 봄 2일, 물주기를 끝낸 밭",
      "url": "https://yearofstardew.wordpress.com/2016/03/21/day-2-spring-2-gone-fishing/"
    },
    "firstHarvest": {
      "label": "Karl · 봄 5일, 첫 수확 GIF와 출하 정산 화면",
      "url": "https://yearofstardew.wordpress.com/2016/03/31/day-5-spring-5-first-harvest/"
    },
    "wikiBundles": {
      "label": "Stardew Valley Wiki · Bundles (Internet Archive 2024-12-29 보관본, 저장실 전후 화면과 꾸러미 구성)",
      "url": "https://web.archive.org/web/20241229155041/https://stardewvalleywiki.com/Bundles"
    },
    "springThree": {
      "label": "ScalaCube · How Long is Spring in Stardew Valley (봄 작물 세 종류를 제출한 화면)",
      "url": "https://scalacube.com/blog/stardew-valley/how-long-is-spring-in-stardew-valley"
    },
    "springFour": {
      "label": "NatuXa · 2019년 봄 플레이 기록 (네 칸을 모두 채운 일본어 화면)",
      "url": "https://alph8235.hateblo.jp/entry/2019/02/20/スタデューバレー序盤は、これやっとけば楽しく"
    }
  },
  "cases": [
    {
      "key": "2-1",
      "scene": "씨앗 15개를 받아 첫 파스닙 수확을 정산하기",
      "body": "봄 1일, 촌장이 준 파스닙 씨앗 15개를 받고 집 앞에 괭이로 밭을 간다. 2일에는 말발굽 모양으로 일군 두 구획에서 싹이 보인다. 5일에는 캐릭터가 같은 자리에서 파스닙을 하나씩 뽑는다. 마지막 정산표에는 파스닙 그림과 함께 농사 수입이 표시된다.\n\n씨앗은 매일 돌볼 일을 만들고, 수확으로 생긴 돈은 다음 씨앗을 살 자금이 된다. 기록에 따르면 플레이어는 첫 수확의 상당량을 상점에 팔고 일부를 출하했다. 밤 정산표에는 출하한 몫이 잡힌다.",
      "evidence": "documented",
      "sources": [
        "firstDay",
        "secondDay",
        "firstHarvest"
      ],
      "edition": "2016년 3월 플레이 기록 · 같은 Joensuu 농장의 첫봄",
      "clip": "media/game-cases/stardew-valley/parsnip-cycle.mp4",
      "poster": "media/game-cases/stardew-valley/parsnip-cycle.jpg",
      "mediaKind": "comparison",
      "mediaNote": "봄 1일 씨앗과 밭, 2일 싹, 5일 수확과 밤 정산 순서입니다. 8.5~15.5초에 캐릭터가 파스닙을 뽑을 때 밭의 잎이 사라지는 모습을 보세요. 한 플레이어의 스크린샷과 수확 GIF를 이은 무음 영상입니다."
    },
    {
      "key": "2-17",
      "scene": "초록 소파를 돌려 탁자 양옆에 마주 놓기",
      "body": "거실 탁자 왼쪽에는 초록 소파가 하나 놓여 있다. 오른쪽의 반투명한 소파가 커서 아래에서 방향을 바꾼다. 왼쪽 소파와 마주 보는 방향에서 색이 선명해지고, 커서가 다른 가구를 움직여도 새로 놓은 소파는 그 자리에 남는다.\n\n이 방에서 어느 방향이 정답인지는 게임이 정해 주지 않는다. 같은 소파를 갖고도 어느 쪽을 향하게 놓느냐에 따라 거실의 분위기가 달라진다. 꾸미기 선택으로 자기 취향을 공간에 남기는 예다.",
      "evidence": "observed",
      "sources": [
        "trailer",
        "store"
      ],
      "edition": "PC판 공식 트레일러 · 농가 거실의 가구 배치",
      "clip": "media/game-cases/stardew-valley/living-room.mp4",
      "poster": "media/game-cases/stardew-valley/living-room.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "탁자 오른쪽을 보세요. 처음 1초는 소파의 방향을 고르는 중이고, 약 1.5초부터는 두 소파가 탁자를 사이에 두고 마주 봅니다. 원본 2분 19초부터 4.2초간의 연속 장면에서 거실을 확대했습니다."
    },
    {
      "key": "2-2",
      "scene": "매일 거둔 수확물로 마을 회관의 저장실 되살리기",
      "body": "촌장 루이스가 낡은 회관 앞에 멈춰 선다. 다음 두 화면에서 저장실의 같은 자리를 보자. 바닥에 금빛 두루마리가 놓였던 자리는 정돈되고, 비어 있던 선반에는 식료품이 찬다.\n\n하루의 농사는 수확하면 끝나지만 회관에는 그 결과를 가져다줄 곳이 있다. 계절마다 나는 작물을 보관했다가 해당 꾸러미에 내면 여러 날의 수확이 한 방의 복구로 이어진다. 다음 계절에 무엇을 심을지까지 바꾸는 장기 목표다.",
      "evidence": "documented",
      "sources": [
        "trailer",
        "wikiBundles",
        "store"
      ],
      "edition": "공식 트레일러와 기본 꾸러미 저장실의 복구 전후 화면",
      "clip": "media/game-cases/stardew-valley/pantry-restoration.mp4",
      "poster": "media/game-cases/stardew-valley/pantry-restoration.jpg",
      "mediaKind": "comparison",
      "mediaNote": "처음에는 회관 앞 촌장의 대화를 보세요. 약 5초부터는 위키에 실린 복구 전후의 저장실을 보여 줍니다. 선반과 바닥의 변화를 비교할 수 있도록 정지 화면 두 장을 이었습니다. 무음입니다."
    },
    {
      "key": "2-29",
      "scene": "세 칸을 채운 봄 작물 꾸러미에서 마지막 작물 찾기",
      "body": "먼저 아랫줄을 보자. 네 칸 중 세 칸에 파스닙, 콜리플라워, 감자가 들어 있다. 무엇을 더 가져와야 할까? 위 요구 목록을 보면 이미 제출한 세 작물은 흐려졌고 남은 완두콩만 선명하다. 빈칸은 얼마나 남았는지를, 선명한 아이콘은 다음에 구할 대상을 알려 준다.\n\n마지막은 다른 플레이어가 같은 꾸러미에 네 작물을 모두 올려놓은 화면이다. 첫 화면 아래에 적힌 온실은 저장실의 꾸러미 전체를 완성했을 때 받는 보상이다.",
      "evidence": "observed",
      "sources": [
        "springThree",
        "springFour",
        "wikiBundles"
      ],
      "edition": "기본 봄 작물 꾸러미 · 영어 화면과 일본어 Switch 플레이 기록",
      "clip": "media/game-cases/stardew-valley/spring-crops.mp4",
      "poster": "media/game-cases/stardew-valley/spring-crops.jpg",
      "mediaKind": "comparison",
      "mediaNote": "0~4초는 영어판의 전체 메뉴, 4~8초는 같은 화면의 요구 목록과 제출 칸 확대입니다. 8초부터는 다른 플레이어의 일본어 캡처에서 네 종류가 모두 놓인 모습을 확인하세요. 실제 스크린샷 두 장을 편집한 무음 비교입니다."
    },
    {
      "key": "2-20",
      "scene": "계절마다 열리는 마을 축제",
      "body": "겨울 얼음 축제에서는 주민들이 이글루와 눈사람 곁에 모여 있고, 말을 걸면 초상화와 함께 대사가 뜬다. 이어 봄의 마을 광장과, 긴 식탁에 음식을 차려 놓은 여름 잔치 장면이 나온다. 주민들은 장면마다 다른 자리에 서 있다.\n\n마을 사람들이 플레이어와 상관없이 계절 행사에 모이고 각자 자리를 잡는 모습이, 이 마을이 플레이어가 없는 동안에도 굴러간다는 인상을 만든다. 주민들이 어떤 규칙으로 움직이는지는 이 영상으로 알 수 없다.",
      "evidence": "observed",
      "sources": [
        "trailer"
      ],
      "edition": "PC Steam판 · 공식 트레일러",
      "clip": "media/game-cases/stardew-valley/festivals.mp4",
      "poster": "media/game-cases/stardew-valley/festivals.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "0~5초 얼음 축제와 페니의 대화창, 6~9초 봄의 마을 광장, 9초 이후 음식이 차려진 잔치를 차례로 보세요. 공식 트레일러의 96~110초 구간입니다."
    }
  ]
};
