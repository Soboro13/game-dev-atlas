/* SUPERHOT 적용 사례. Spazbo4의 PC 실황과 공식 트레일러, 제작사 소개문 및 발매 당시 리뷰를 사용한다.
   사용 구간과 검수 기록: 03_tools/tmp/game-dev-atlas-indie-cases/action/ */
window.atlasGameCases=window.atlasGameCases||{};
window.atlasGameCases["superhot"]={
  "title": "SUPERHOT",
  "english": "SUPERHOT",
  "cover": "media/game-cases/superhot/cover.jpg",
  "coverSource": "https://store.steampowered.com/app/322500/",
  "sources": {
    "launch": {
      "label": "SUPERHOT Team · SUPERHOT launch trailer (Steam 상품 페이지 공식 영상)",
      "url": "https://store.steampowered.com/app/322500/SUPERHOT/"
    },
    "second": {
      "label": "SUPERHOT Team · “SUPERHOT is the most innovative FPS I've played in years” (Steam 상품 페이지 공식 영상)",
      "url": "https://store.steampowered.com/app/322500/SUPERHOT/"
    },
    "store": {
      "label": "Steam · SUPERHOT 상품 소개문",
      "url": "https://store.steampowered.com/app/322500/SUPERHOT/"
    },
    "longplay": {
      "label": "Spazbo4 · PC Longplay 783, SUPERHOT (PC 원작 첫 스테이지)",
      "url": "https://archive.org/details/PC_Longplay_783_SUPERHOT"
    },
    "timeReview": {
      "label": "Ars Technica · Superhot review: Time is on my side (서 있을 때의 시간 흐름)",
      "url": "https://arstechnica.com/gaming/2016/02/superhot-review-time-is-on-my-side/"
    }
  },
  "cases": [
    {
      "key": "2-1",
      "scene": "붉은 파편이 공중에 머무는 동안 다음 행동 고르기",
      "body": "첫 스테이지는 붉은 적이 이미 맞아 공중에 뜬 순간부터 시작한다. 처음에는 적과 파편의 위치가 거의 그대로다. 시점과 위치가 달라지자 적이 무너지고 파편이 바닥으로 흩어진다. 복도를 돌면 새 적을 살피고 다음 사격을 준비하는 상황이 반복된다.\n\n여기서는 상황을 읽고, 조금 움직이거나 한 발 쏘고, 달라진 상황을 다시 읽는 과정이 가장 작은 놀이 단위다. 멈추면 시간이 아주 느리게 흐르므로 조준할 여유가 생긴다. 게임이 이 규칙을 직접 가르치는 문구도 화면에 나타난다.",
      "evidence": "documented",
      "sources": [
        "longplay",
        "store",
        "timeReview"
      ],
      "edition": "2016년 PC 원작 · 첫 스테이지 연속 플레이",
      "clip": "media/game-cases/superhot/first-hallway.mp4",
      "poster": "media/game-cases/superhot/first-hallway.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "처음에는 붉은 적의 팔과 그 곁의 파편을 기준으로 보세요. 약 6초부터 파편이 퍼지고, 10초쯤 시간 규칙이 화면에 뜹니다. 마지막에는 복도 너머의 적을 겨눕니다. 원본 1분 13초부터 이어지는 실황이며 원래 속도입니다."
    },
    {
      "key": "1-35",
      "scene": "총알 뒤에 남는 붉은 궤적",
      "body": "이미 발사된 총알 뒤에 붉은 선이 남는다. 옅은 벽 앞에 겹쳐 보이는 선들을 따라가면 총알이 어느 방향에서 날아오는지 드러난다. 마지막에는 적과 그 앞에 길게 뻗은 궤적을 한 화면에서 볼 수 있다.\n\n여기서 볼 수 있는 것은 날아오는 위협의 가독성이다. 이미 날아오기 시작한 탄환의 경로를 읽으면 다음에 어느 쪽으로 움직일지 판단할 수 있다.",
      "evidence": "observed",
      "sources": [
        "launch"
      ],
      "edition": "PC Steam판 · 출시 트레일러",
      "clip": "media/game-cases/superhot/bullet-trails.mp4",
      "poster": "media/game-cases/superhot/bullet-trails.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "1~3초 복도에서 화면 왼쪽으로 뻗는 붉은 선들을 따라가 보세요. 출시 트레일러의 10~15초 구간입니다."
    },
    {
      "key": "4-3",
      "scene": "흰 공간에서 가장 먼저 보이는 붉은 적",
      "body": "옅은 벽과 바닥 앞에 붉은 적이 서 있다. 화면 한가운데 있는 적을 친 뒤에도 복도 멀리 남은 붉은 실루엣을 찾을 수 있다. 검은 손과 무기는 흰 배경과 붉은 적 양쪽에서 구분된다.\n\n배경의 색 차이를 줄이고 위협에 선명한 색을 쓰면, 작은 적도 눈에 띈다. 화면에서 먼저 봐야 할 대상을 색으로 알려 주는 사례다.",
      "evidence": "observed",
      "sources": [
        "second",
        "store"
      ],
      "edition": "PC Steam판 · 공식 트레일러",
      "clip": "media/game-cases/superhot/red-on-white.mp4",
      "poster": "media/game-cases/superhot/red-on-white.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "장면이 바뀔 때마다 붉은 적을 찾는 데 걸리는 시간을 느껴 보세요. 배경에는 붉은색이 쓰이지 않습니다. 둘째 공식 트레일러의 8~16초 구간입니다."
    },
    {
      "key": "2-7",
      "scene": "검은색으로 칠해진 집을 수 있는 물건",
      "body": "흰 바 위에 검은 병과 잔이 놓여 있고, 플레이어의 손에 들린 총도 검은색이다. 영상에서 플레이어는 검은 물건을 던지고, 쓰러지는 적에게서 튀어 오른 검은 총을 잡는다.\n\n배경은 흰색, 적은 붉은색, 쓸 수 있는 물건은 검은색으로 나뉘어 있어 설명 없이도 무엇을 집을 수 있는지 알 수 있다. 이 구간에 보이지 않는 물건까지 모두 같은 규칙을 따르는지는 이 영상만으로 단정할 수 없다.",
      "evidence": "observed",
      "sources": [
        "launch"
      ],
      "edition": "PC Steam판 · 출시 트레일러",
      "clip": "media/game-cases/superhot/black-objects.mp4",
      "poster": "media/game-cases/superhot/black-objects.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "0~2초 바 위의 검은 병과 잔, 2초 이후 손에 들린 검은 무기와 공중에 뜬 검은 물건을 보세요. 출시 트레일러의 24~29초 구간입니다."
    },
    {
      "key": "1-28",
      "scene": "유리처럼 부서지는 적",
      "body": "총에 맞은 적은 피를 흘리는 대신 붉은 조각으로 깨져 흩어진다. 맞은 자리에서 밝은 섬광이 튀고, 조각들이 공중에 퍼진다.\n\n명중이라는 결과 하나에 섬광, 파편, 몸이 무너지는 움직임이 겹쳐 있어 한 발 한 발이 크게 느껴진다. 원본은 효과음과 트레일러 음악이 섞여 있다. 공개 영상은 무음이다.",
      "evidence": "observed",
      "sources": [
        "launch"
      ],
      "edition": "PC Steam판 · 출시 트레일러",
      "clip": "media/game-cases/superhot/shatter.mp4",
      "poster": "media/game-cases/superhot/shatter.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "1~3초 적이 맞는 순간의 섬광과, 붉은 조각이 퍼지는 모습을 보세요. 출시 트레일러의 38~42초 구간입니다."
    }
  ]
};
