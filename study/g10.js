window.atlasEvidence = window.atlasEvidence || {};
Object.assign(window.atlasEvidence, {
  '37-4': {
    game: 'SuperTuxKart', title: '같은 속도에서 가벼운 카트와 무거운 카트의 회전 반경 비교하기',
    url: 'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/data/kart_characteristics.xml#L364-L392',
    note: '같은 속도에서도 가벼운 카트가 더 좁게 돌도록 설정돼 있다. kart-types에서 light, medium, heavy의 turn radius를 보자. 속도 10에 대응하는 반경은 각각 7.5, 8.625, 9.75다. 이름으로 곡선을 고르고 속도로 값을 찾는 구조를 커브 테이블에 빗댄 예다. 수치는 XML 설정값이다.',
    basis: 'analysis'
  },
  '37-5': {
    game: 'SuperTuxKart', title: '트랙 물체가 두 키 사이에서 어디까지 움직일지 계산하기',
    url: 'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/src/animations/ipo.cpp#L322-L345',
    note: '트랙 위 물체의 위치를 두 시점에만 지정해도 그사이의 위치를 계산할 수 있다. IpoData::get에서 구간의 절반이 지났다고 보자. IP_CONST는 출발값에 머물고 IP_LINEAR는 두 값의 중간에 온다. IP_BEZIER는 두 손잡이의 값까지 쓰므로 꼭 중간에 오지는 않는다.',
    basis: 'dev'
  },
  '37-6': {
    game: 'SuperTuxKart', title: '트랙 물체가 출발할 때와 도착할 때의 기울기 읽기',
    url: 'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/src/animations/ipo.cpp#L374-L421',
    note: '트랙 위 물체가 같은 두 지점을 지나도 처음부터 빠르게 움직일 수도, 서서히 출발할 수도 있다. getDerivative의 베지어 분기에서 앞 키의 m_handle2와 뒤 키의 m_handle1을 보자. 손잡이 값이 해당 키의 값과 같으면 그쪽 끝의 기울기는 0이다. 한 축의 기울기가 0이어도 다른 축으로는 움직일 수 있다.',
    basis: 'dev'
  },
  '37-7': {
    game: 'Boss Room', title: '직업별 기본 체력과 세 가지 기술을 한 곳에서 설정하기',
    url: 'https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop/blob/1299ba4fc97d83b634e7d32a86c438ba668d7f9c/Assets/Scripts/Gameplay/Configuration/CharacterClass.cs#L9-L34',
    note: '캐릭터가 처음 등장할 때 서버는 직업 설정의 BaseHP를 읽어 현재 체력을 채운다. CharacterClass가 ScriptableObject를 상속하고 Skill1~3과 BaseHP를 함께 담는 부분을 보자. 같은 직업이 설정을 공유해도 피해로 줄어드는 현재 체력은 각 캐릭터의 HitPoints에 기록한다.',
    basis: 'sample'
  },
  '37-8': {
    game: 'Project Orion', title: '몬스터가 맞은 방향에 따라 피격 동작 고르기',
    url: 'https://github.com/tomlooman/ActionRoguelike/blob/42a9f05f678373fddc86346b1470e3147d14ace9/Source/ActionRoguelike/Core/RogueMonsterData.h#L18-L55',
    note: '몬스터의 피격 동작을 재생할 때 GetAnimFromAngle이 충격 방향에 맞는 동작을 고른다. FrontHit부터 RightHit까지 네 칸은 TObjectPtr로 애니메이션을 직접 가리킨다. 한 번에 하나만 재생해도 연결된 동작은 모두 몬스터 설정을 읽을 때 필요하다. 실제 메모리 사용량은 이 선언으로 알 수 없다.',
    basis: 'sample'
  },
  '37-9': {
    game: 'Chop Chop', title: '목적지 정보를 들고 있다가 이동할 때 장면 불러오기',
    url: 'https://github.com/UnityTechnologies/open-project-1/blob/608eac98df29cd97821a6115cd52dfb9027345b1/UOP1_Project/Assets/Scripts/SceneManagement/ScriptableObjects/GameSceneSO.cs#L4-L25',
    note: '이동할 지역과 메뉴는 GameSceneSO에 장면의 주소 역할을 하는 AssetReference를 보관한다. sceneReference 옆 주석과 SceneLoader의 LoadNewScene을 함께 보면 목적지를 가리키는 시점과 실제 장면을 요청하는 시점이 나뉜다. 주소만으로 장면이 이미 메모리에 있는지는 알 수 없다.',
    basis: 'sample'
  },
  '37-10': {
    game: 'Chop Chop', title: '새 지역이 준비된 뒤 돼지 요리사 등장시키기',
    url: 'https://github.com/UnityTechnologies/open-project-1/blob/608eac98df29cd97821a6115cd52dfb9027345b1/UOP1_Project/Assets/Scripts/SceneManagement/SceneLoader.cs#L162-L197',
    note: '지역을 옮기면 LoadNewScene이 LoadSceneAsync로 장면을 요청하고 완료 시 실행할 함수를 등록한다. OnNewSceneLoaded에서 새 장면을 활성화한 뒤 StartGameplay가 캐릭터를 배치해도 된다는 신호를 보낸다. 비동기 요청을 했다고 곧바로 캐릭터를 놓을 수 있는 것은 아니다.',
    basis: 'sample'
  },
  '37-11': {
    game: 'Project Orion', title: '출현 표에서 뽑은 몬스터 ID로 생성할 적 찾기',
    url: 'https://github.com/tomlooman/ActionRoguelike/blob/42a9f05f678373fddc86346b1470e3147d14ace9/Source/ActionRoguelike/Core/RoguePrimaryGameMode.cpp#L157-L194',
    note: '적이 나타날 위치가 정해지면 선택한 행의 MonsterId로 LoadPrimaryAsset을 호출한다. RogueMonsterData.h의 GetPrimaryAssetId는 유형 Monsters와 에셋 이름을 묶는다. OnMonsterLoaded에서 이 ID로 설정을 찾고 MonsterClass로 적을 만든다. 같은 종류의 적 여러 마리를 구별하는 번호는 아니다.',
    basis: 'sample'
  },
  '37-15': {
    game: 'Minecraft: Java Edition', title: '월드 하나에 딸린 기록과 백업 범위 확인하기',
    url: 'https://minecraft.wiki/w/Java_Edition_level_format?oldid=3935321#Directory_structure',
    note: '한 월드에서 얻은 발전 과제와 통계는 월드 기본 정보와 다른 파일에 남는다. Directory structure에서 월드 폴더 아래의 level.dat와 플레이어별 JSON 파일을 찾아보자. 폴더를 저장 컨테이너로 보면 level.dat_old가 월드 전체가 아닌 기본 정보 파일 하나의 백업임을 알 수 있다.',
    basis: 'analysis'
  },
  '37-16': {
    game: 'Minetest Game', title: '채굴한 지형을 좌표로 찾아 한 덩어리로 읽기',
    url: 'https://github.com/luanti-org/luanti/blob/1b95998d11fb0d51fbfeedc56de4ca2191ad3f7a/src/database/database-sqlite3.cpp#L260-L296',
    note: '돌을 캔 뒤 지형을 저장할 때 SQLite에는 가로·세로·높이가 각각 16칸인 지도 구역이 한 덩어리로 들어간다. saveBlock은 위치를 키로 삼고 sqlite3_bind_blob으로 바이트를 기록한다. loadBlock도 해당 구역을 통째로 읽는다. 돌 한 칸마다 별도의 블롭이 생기지는 않는다.',
    basis: 'dev'
  },
  '37-17': {
    game: 'Pocketbound', title: '두 사람이 같은 퍼즐에 투표할 때 먼저 들어온 표 지키기',
    url: 'https://github.com/heroiclabs/pocketbound-demo-game/blob/f16d2c14790b0979b166cab3043398c5cfe887a6/rpc_levels.go#L506-L657',
    note: '두 사람이 같은 퍼즐에 동시에 좋아요를 눌러도 나중에 쓴 값이 앞선 표를 덮어쓰지 않도록 한다. rpcSubmitLevelVote는 퍼즐 목록을 읽었을 때의 levelsObject.Version을 저장 요청에 넣는다. 버전이 달라졌으면 목록을 다시 읽어 표를 더하고, 이미 투표한 사람이라면 재시도하지 않는다.',
    basis: 'sample'
  },
  '37-20': {
    game: 'Minetest Game', title: '플레이어 한 명의 위치와 체력, 소지품을 함께 저장하기',
    url: 'https://github.com/luanti-org/luanti/blob/1b95998d11fb0d51fbfeedc56de4ca2191ad3f7a/src/database/database-sqlite3.cpp#L435-L520',
    note: '플레이어의 새 위치와 체력을 기록한 뒤 소지품을 다시 쓰는 도중에 저장이 끊기면 어디까지 반영될까? SQLite용 savePlayer에서 beginSave와 endSave 사이를 보자. 한 사람의 위치·체력·소지품·추가 정보를 한 트랜잭션으로 확정한다. 주변 지형의 변경까지 이 묶음에 들어가지는 않는다.',
    basis: 'dev'
  },
  '38-1': {
    game: 'SuperTuxKart', title: '조작 키를 배정하지 않은 항목이 언제부터 강조됐는지 추적하기',
    url: 'https://github.com/supertuxkart/stk-code/commit/60e79758c8147c6f8b862ad286b29e2592be85fd',
    note: '조작 설정에서 키가 비어 있는 동작을 강조하도록 바꾼 기록이다. 커밋 60e7975에서 부모 버전과 비교해 none일 때 emphasisItem을 호출하고 중복 키 검사로 넘어가지 않는 부분을 보자. 변경을 도입한 커밋을 찾아도 어떤 배포판에 처음 포함됐는지는 릴리스 기록을 더 봐야 한다.',
    basis: 'dev'
  },
  '38-4': {
    game: 'OpenTTD', title: '새 월드를 만들면서 게임 스크립트를 설정하는 버튼 제안하기',
    url: 'https://github.com/OpenTTD/OpenTTD/pull/10058',
    note: '새 월드를 만들다가 스크립트 설정을 바꾸려고 메인 메뉴로 돌아가는 불편을 줄이려는 제안이다. PR #10058의 Description에서 버튼 세 개를 추가하는 안을 보고, 댓글에서 다른 설정 창과의 일관성을 두고 나눈 의견을 읽어 보자. 최종 통합 여부는 상단의 Merged 표시로 확인한다.',
    basis: 'dev'
  },
  '38-5': {
    game: 'SuperTuxKart', title: '바나나 도전 과제를 합칠 때 충돌한 파일 찾기',
    url: 'https://github.com/supertuxkart/stk-code/commit/2e3adee1a2948d249d5f4382ed530dc4da478c11',
    note: '한 경기에서 바나나를 다섯 번 모으는 Banana Lover를 추가하면서 현재 플레이어의 기록만 세도록 했다. 병합 기록의 Conflicts에 적힌 achievement_info.hpp에서 ACHIEVE_BANANA가 9번으로 들어간 결과를 보자. 집계 조건을 고친 attachment.cpp도 함께 바뀌었지만 충돌 목록에는 없다.',
    basis: 'dev'
  },
  '38-6': {
    game: 'Fortnite', title: '섬을 함께 만들 때 소품의 편집 권한 확인하기',
    url: 'https://dev.epicgames.com/documentation/fortnite/unreal-revision-control-in-unreal-editor-for-fortnite#check-out-a-project-asset',
    note: '포트나이트 섬을 함께 편집할 때 한 팀원이 에셋을 체크아웃하면 다른 팀원은 그 에셋을 수정할 수 없다. Check Out a Project Asset의 그림에서 본인에게 보이는 빨간 체크 표시를 찾자. 로컬 저장과 팀에 변경을 공유하는 체크인은 별개다. 이 절차는 섬 제작 도구 UEFN에 적용된다.',
    basis: 'dev'
  },
});
