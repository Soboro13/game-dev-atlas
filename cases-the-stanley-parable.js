/* 스탠리 패러블 적용 사례. 영상은 모두 2013년 PC 원작의 Spazbo4 실황과 출시 트레일러에서 발췌했다.
   사용 구간과 검수 기록: 03_tools/tmp/game-dev-atlas-indie-cases/action/ */
window.atlasGameCases=window.atlasGameCases||{};
window.atlasGameCases["the-stanley-parable"]={
  "title": "스탠리 패러블",
  "english": "The Stanley Parable",
  "cover": "media/game-cases/the-stanley-parable/cover.jpg",
  "coverSource": "https://store.steampowered.com/app/221910/",
  "sources": {
    "longplay": {
      "label": "Spazbo4 · PC Longplay 386, The Stanley Parable (2013년 PC 원작 전체 플레이)",
      "url": "https://archive.org/details/PC_Longplay_386_The_Stanley_Parable"
    },
    "launch13": {
      "label": "Galactic Cafe · The Stanley Parable Launch Trailer (2013 원작 Steam 공식 영상)",
      "url": "https://store.steampowered.com/app/221910/The_Stanley_Parable/"
    },
    "store13": {
      "label": "Steam · The Stanley Parable 상품 소개문",
      "url": "https://store.steampowered.com/app/221910/The_Stanley_Parable/"
    },
    "udLaunch": {
      "label": "Crows Crows Crows · The Stanley Parable: Ultra Deluxe Launch Presentation (Steam 공식 영상)",
      "url": "https://store.steampowered.com/app/1703340/The_Stanley_Parable_Ultra_Deluxe/"
    }
  },
  "cases": [
    {
      "key": "2-16",
      "scene": "같은 방에서 왼쪽 문을 고르면 회의실, 오른쪽 문을 고르면 휴게실",
      "body": "처음에는 똑같은 문 두 개가 나란히 열린다. 첫 방문에서 플레이어는 왼쪽으로 들어간다. 413호를 지나면 발표 화면이 켜진 회의실에 닿는다. 다른 방문에서는 오른쪽으로 들어간다. 이번에는 450호를 지나 소파와 자판기가 놓인 휴게실이 나온다.\n\n두 문은 선택지의 개수만 보여 주는 장식이 아니다. 어디로 걸었는지에 따라 다음에 보게 될 장소와 사물이 달라진다. 이처럼 플레이어가 고른 행동이 알아볼 수 있는 결과를 낳을 때 주도권을 느낄 수 있다.",
      "evidence": "observed",
      "sources": [
        "longplay",
        "store13"
      ],
      "edition": "2013년 PC 원작 · Spazbo4의 서로 다른 두 방문",
      "clip": "media/game-cases/the-stanley-parable/door-routes.mp4",
      "poster": "media/game-cases/the-stanley-parable/door-routes.jpg",
      "mediaKind": "comparison",
      "mediaNote": "처음에는 왼쪽 문 뒤의 회의실을, 약 21초부터는 오른쪽 문 뒤의 휴게실을 보세요. 같은 실황의 2분 4초와 26분 24초 부근을 이었습니다. 공개 영상은 무음입니다."
    },
    {
      "key": "2-24",
      "scene": "시설 입구의 조명에서 어둠 속 책상과 전구 버튼까지",
      "body": "먼저 조명을 받은 시설 이름과 바로 아래 문이 보인다. 문을 통과하면 주변은 어둡고 통로 끝의 책상만 밝다. 가까이 가자 책상 위 버튼의 커다란 전구 그림이 눈에 들어온다. 이어 천장 조명이 켜진다.\n\n첫 단서는 방 안으로 이끌고, 그곳에 닿아야 다음 단서가 보인다. 화면 속 사물을 차례로 배치하면 목적지까지 가는 길과 도착해서 할 일을 함께 알려 줄 수 있다.",
      "evidence": "observed",
      "sources": [
        "longplay"
      ],
      "edition": "2013년 PC 원작 · 정신 통제 시설",
      "clip": "media/game-cases/the-stanley-parable/facility-path.mp4",
      "poster": "media/game-cases/the-stanley-parable/facility-path.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "처음에는 문 위의 MIND CONTROL FACILITY, 중간에는 어두운 통로 끝의 밝은 책상, 약 10초에는 버튼의 전구 그림을 보세요. 원본 5분부터 이어지는 실제 플레이입니다."
    },
    {
      "key": "2-19",
      "scene": "아무도 없는 사무실과 바닥에 흩어진 종이",
      "body": "불이 켜진 복도와 사무실에 사람이 한 명도 없다. 바닥에는 종이가 흩어져 있고, 서류 상자가 쌓인 방과 빈 책상이 이어진다. 누가 설명해 주지 않아도 방금까지 일하던 사람들이 사라졌다는 것을 공간이 말해 준다.\n\nUltra Deluxe의 Steam 소개문은 스탠리가 사무실 동료들이 사라진 것을 알고 답을 찾아 나선다고 적는다. 영상은 원작의 출시 트레일러이며, 동료들이 왜 사라졌는지는 이 장면에 나오지 않는다.",
      "evidence": "observed",
      "sources": [
        "launch13",
        "udLaunch"
      ],
      "edition": "2013 원작 · 출시 트레일러",
      "clip": "media/game-cases/the-stanley-parable/empty-office.mp4",
      "poster": "media/game-cases/the-stanley-parable/empty-office.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "6~9초 바닥에 흩어진 종이와 서류 상자, 그 밖의 장면에서 빈 복도와 열린 문을 보세요. 원작 출시 트레일러의 52~66초 구간입니다."
    },
    {
      "key": "2-32",
      "scene": "시설의 카운트다운이 끝난 뒤 시작 사무실로 돌아오기",
      "body": "시설에서 붉은 카운트다운을 보던 화면이 어두워진다. 로딩이 끝나면 플레이어는 다시 책상과 컴퓨터가 있는 사무실에 서 있다.\n\n같은 출발점을 다시 만났을 때는 전에 택한 길을 이미 안다. 처음에는 지나쳤던 문으로 들어가 다른 결과를 확인할 이유가 생긴다. 이 녹화에서도 이후 다시 두 문의 방을 찾아가 이번에는 오른쪽으로 향한다. 두 경로의 도착지는 이 게임의 플레이어 주도권 사례에서 나란히 확인할 수 있다.",
      "evidence": "observed",
      "sources": [
        "longplay",
        "store13"
      ],
      "edition": "2013년 PC 원작 · 시설의 결말과 다음 회차",
      "clip": "media/game-cases/the-stanley-parable/restart-office.mp4",
      "poster": "media/game-cases/the-stanley-parable/restart-office.jpg",
      "mediaKind": "gameplay",
      "mediaNote": "처음에는 붉은 숫자를, 6초 무렵에는 로딩 문구를, 마지막에는 사무실의 책상과 모니터를 보세요. 원본 14분 8초부터의 결말과 재시작에서 검은 화면과 대기 구간을 줄였습니다."
    }
  ]
};
