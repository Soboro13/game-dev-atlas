window.atlasGameCases = window.atlasGameCases || {};
window.atlasGameCases['celeste'] = {
  "title": "셀레스트",
  "english": "Celeste",
  "cover": "media/field/celeste-1.jpg",
  "coverSource": "https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html",
  "sources": {
    "store": {
      "label": "Celeste · Steam 공식 게임 화면 및 영상",
      "url": "https://store.steampowered.com/app/504230/"
    },
    "dev": {
      "label": "Maddy Thorson · Celeste & Forgiveness, 개발자의 동작별 해설 및 원본 GIF",
      "url": "https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html"
    }
  },
  "cases": [
    {
      "key": "1-1",
      "scene": "발판을 벗어난 직후에도 점프가 시작되는 순간",
      "body": "매들린이 오른쪽으로 달려 발판 끝을 지나간다. 개발자 시연에서는 이미 공중인 이 짧은 순간에도 점프 입력을 받아 주기 때문에 아래로 떨어지기 전에 다시 위로 뜬다. 발이 바닥을 떠난 쪽에 붙는 유예다.",
      "edition": "본편 · Maddy Thorson의 조작감 시연",
      "evidence": "documented",
      "mediaKind": "gameplay",
      "clip": "media/celeste-1.mp4",
      "poster": "media/field/celeste-1.jpg",
      "mediaNote": "왼쪽 발판의 끝, 매들린의 발, 둘 사이에 남은 흰 자국을 차례로 보자.",
      "sources": [
        "dev"
      ]
    },
    {
      "key": "1-2",
      "scene": "착지 직전에 누른 점프가 착지 직후 실행되기",
      "body": "이번에는 발이 바닥에 닿기 전, 아직 뛸 수 없는 때에 점프를 눌러 둔다. 개발자의 설명대로 입력을 짧게 저장하면 착지한 순간 다시 뛴다. 코요테 타임과 비교할 지점은 바닥을 떠날 때와 바닥으로 돌아올 때다.",
      "edition": "본편 · Maddy Thorson의 조작감 시연",
      "evidence": "documented",
      "mediaKind": "gameplay",
      "clip": "media/celeste-2.mp4",
      "poster": "media/field/celeste-2.jpg",
      "mediaNote": "떨어지다 발이 닿는 순간에 주목하자. 버튼을 누르는 시점은 개발자의 시연 설명에서 확인할 수 있다.",
      "sources": [
        "dev"
      ]
    },
    {
      "key": "1-13",
      "scene": "차 지붕에서 뛴 뒤 점프 꼭대기에 머무는 시간",
      "body": "매들린이 차 지붕에서 올라간 뒤 방향을 바꿔 내려온다. 개발자 설명에 따르면 점프 버튼을 누른 채 꼭대기에 가까워지면 중력이 절반으로 줄어들어 좌우 위치를 맞출 시간이 조금 더 생긴다.",
      "edition": "본편 · Maddy Thorson의 조작감 시연",
      "evidence": "documented",
      "mediaKind": "gameplay",
      "clip": "media/celeste-3.mp4",
      "poster": "media/field/celeste-3.jpg",
      "mediaNote": "처음 발이 떨어지는 지점과 상승이 하강으로 바뀌는 지점을 구별해 보자. 중력의 수치와 버튼 조건은 개발자가 공개한 값이다.",
      "sources": [
        "dev"
      ]
    },
    {
      "key": "1-15",
      "scene": "머리가 블록 가장자리에 닿아도 옆으로 비켜 올라가기",
      "body": "위로 뛰는 도중 머리 한쪽이 돌출된 블록의 아래 모서리에 닿는다. 옆에 몸이 통과할 공간이 있으면 위치를 조금 옮겨 상승을 이어 준다. 머리 전체가 천장 중앙에 부딪히는 상황과 구분되는 보정이다.",
      "edition": "본편 · Maddy Thorson의 조작감 시연",
      "evidence": "documented",
      "mediaKind": "gameplay",
      "clip": "media/celeste-4.mp4",
      "poster": "media/field/celeste-4.jpg",
      "mediaNote": "매달린 블록의 오른쪽 아래 모서리와 캐릭터 머리 사이의 틈을 보자.",
      "sources": [
        "dev"
      ]
    },
    {
      "key": "1-37",
      "scene": "멈춘 수직 리프트에서 곧장 뛰어 더 높이 오르기",
      "body": "리프트가 매들린을 위쪽으로 밀다가 멈춘다. 캐릭터는 직전의 리프트 속도를 잠깐 간직해 곧바로 뛰면 위쪽 속도가 점프에 더해진다. 리프트의 마지막 위치를 기준으로 도달한 높이를 읽을 수 있다.",
      "edition": "본편 · Maddy Thorson의 조작감 시연",
      "evidence": "documented",
      "mediaKind": "gameplay",
      "clip": "media/celeste-7.mp4",
      "poster": "media/field/celeste-7.jpg",
      "mediaNote": "리프트가 선 뒤 매들린이 뛰어오르는 방향과 최고점을 보자. 저장된 속도 자체는 개발자 설명에서 확인한다.",
      "sources": [
        "dev"
      ]
    }
  ]
};
