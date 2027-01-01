window.atlasVisuals = window.atlasVisuals || {};
Object.assign(window.atlasVisuals, {
  "37-1": {
    "game": "Vegetables of Mass Destruction",
    "title": "동료 카드 세 장에서 반복되는 이름과 효과",
    "image": "media/study/v10/veg-companions.jpg",
    "url": "https://ronghuaa.itch.io/veggies-of-mass-destruction",
    "by": "ronghuaa · LeoHdz · Andy Chang · Max Huang · KubaB · lydiaFan · Kaiden-z",
    "note": "왼쪽 돼지와 가운데·오른쪽 닭의 카드는 같은 자리에 초상, 이름, 효과를 보여 준다. 이 항목들을 열로 두고 후보마다 한 행을 읽는다고 생각하면 같은 틀에 다른 내용이 들어가는 원리를 알 수 있다. 원문에서 표 사용을 확인한 대상은 무기이며 동료 카드의 저장 방식은 화면으로 판단할 수 없다.",
    "kind": "context"
  },
  "37-2": {
    "game": "Vegetables of Mass Destruction",
    "title": "체력 막대 옆의 빈 무기 칸과 채워진 칸",
    "image": "media/study/v10/veg-empty-slot.jpg",
    "url": "https://ronghuaa.itch.io/veggies-of-mass-destruction",
    "by": "ronghuaa · LeoHdz · Andy Chang · Max Huang · KubaB · lydiaFan · Kaiden-z",
    "note": "화면 아래 체력 막대 오른쪽에 빈 네모와 그림이 들어간 네모가 나란히 보인다. 빈칸도 Empty라는 이름으로 조회하면 표의 행 순서를 바꿔도 빈 무기 설정을 찾을 수 있다. Empty는 화면에 적힌 단어가 아니라 원문의 무기 코드에서 쓰는 이름이다.",
    "kind": "context"
  },
  "37-3": {
    "game": "Fortnite",
    "title": "상자에서 나온 아이템에 표시되는 이름과 수량",
    "image": "media/study/v10/fortnite-drop.jpg",
    "url": "https://dev.epicgames.com/documentation/fortnite/accolades-device-gameplay-examples-in-fortnite-creative?lang=en-US",
    "by": "Epic Games · 포트나이트 포크리",
    "note": "상자 앞의 파란 아이템을 겨냥하자 오른쪽에 CHUG SPLASH와 수량 2가 표시된다. 이런 보상에 행 핸들을 쓰면 상자가 지정한 표와 행 이름을 떨어진 아이템에 함께 넘겨, 다른 표에 같은 이름이 있어도 맞는 정의를 읽을 수 있다. 실제 코드 예시는 별도 게임인 Vegetables of Mass Destruction의 무기다.",
    "kind": "context"
  },
  "37-4": {
    "game": "SuperTuxKart",
    "title": "헛간 앞의 굽은 길에서 카트가 도는 반경",
    "image": "media/study/v10/stk-turn.jpg",
    "url": "https://supertuxkart.net/Gallery",
    "by": "SuperTuxKart Team",
    "note": "중앙의 노란 카트 앞에서 흙길이 휘어진다. 같은 속도로 코너에 진입해도 카트 종류별로 다른 회전 반경 곡선을 읽으면 핸들을 끝까지 꺾었을 때 그리는 원이 달라진다. 사진 한 장으로 속도와 반경을 잴 수는 없다. 원문에서 종류별 속도와 반경의 짝을 비교하자.",
    "kind": "context"
  },
  "37-5": {
    "game": "SuperTuxKart",
    "title": "수중 터널 너머 물고기가 두 위치 사이를 지날 때",
    "image": "media/study/v10/stk-aquarium.jpg",
    "url": "https://supertuxkart.net/Gallery",
    "by": "SuperTuxKart Team",
    "note": "카트가 달리는 터널의 유리 너머로 물고기 떼가 보인다. 물고기의 두 위치를 키로 정했다면 상수 보간에서는 다음 키까지 제자리에 머물고 선형 보간에서는 일정한 속도로 이동한다. 원문은 트랙 애니메이션이 지원하는 계산법을 보여 주며 이 물고기에 어떤 방식을 썼는지는 정지 화면으로 알 수 없다.",
    "kind": "context"
  },
  "37-6": {
    "game": "Valley of the Ancient",
    "title": "거인의 자세 아래에서 애니메이션 곡선 읽기",
    "image": "media/study/v10/ancient-control-rig.jpg",
    "url": "https://dev.epicgames.com/documentation/unreal-engine/valley-of-the-ancient-sample-game-for-unreal-engine?lang=en-US",
    "by": "Epic Games · 언리얼 엔진 공식 샘플",
    "note": "공식 샘플의 거인 아래에 색깔별 곡선과 키가 보인다. 아래쪽 곡선 편집기에서 키로 들어오고 나가는 접선을 눕히면 그 근처의 값이 천천히 변하고 가파르게 세우면 빠르게 변한다. 정확한 접선 수치나 각 색에 연결된 관절은 이 화면만으로 정할 수 없다.",
    "kind": "debug"
  },
  "37-7": {
    "game": "Boss Room",
    "title": "보스 앞의 방패 든 전사와 뒤쪽의 지팡이 든 동료",
    "image": "media/study/v10/bossroom-party.jpg",
    "url": "https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop/tree/1299ba4fc97d83b634e7d32a86c438ba668d7f9c/Documentation/Images",
    "by": "Unity Technologies · Boss Room 공식 샘플",
    "note": "공식 샘플에서 보스를 향해 방패를 든 전사와 뒤에서 지팡이를 든 동료를 보자. 직업별 기본 체력과 기술을 별도 에셋으로 두면 같은 직업을 고른 캐릭터들이 설정을 함께 쓰면서 각자의 현재 체력은 따로 관리할 수 있다. 장비 모양만으로 데이터 형식을 알 수는 없고 원문의 CharacterClass에서 확인할 수 있다.",
    "kind": "context"
  },
  "37-8": {
    "game": "Valley of the Ancient",
    "title": "빛의 화살이 돌무더기에 맞아 번쩍이는 순간",
    "image": "media/study/v10/ancient-beam.jpg",
    "url": "https://dev.epicgames.com/documentation/unreal-engine/valley-of-the-ancient-sample-game-for-unreal-engine?lang=en-US",
    "by": "Epic Games · 언리얼 엔진 공식 샘플",
    "note": "공식 샘플에서 왼쪽 인물이 쏜 빛의 화살과 오른쪽 돌무더기에서 번지는 섬광을 보자. 발사체 설정이 이 충돌 효과를 직접 참조하면 한 번도 명중하지 않아도 설정을 불러올 때 효과 자료가 함께 필요해진다. 이 장면에서 실제 로드 방식은 알 수 없다. 원문은 Project Orion에서 몬스터가 맞는 방향별로 동작을 직접 참조한 사례다.",
    "kind": "context"
  },
  "37-9": {
    "game": "Chop Chop",
    "title": "배에서 바라본 섬과 다음 장면의 주소",
    "image": "media/study/v10/chop-island.jpg",
    "url": "https://continis.io/game/chop-chop/",
    "by": "Ciro Continisio · Unity Open Project #1",
    "note": "오른쪽 배의 돼지 요리사가 바다 건너 섬을 바라본다. 이 공개 데모처럼 목적지 정보를 따로 두면 지역 목록에는 장면 주소만 두고 이동할 때 불러올 수 있다. 화면에서 로드 시점은 알 수 없다. 원문의 Unity AssetReference는 언리얼의 소프트 참조와 쓰임이 비슷하다.",
    "kind": "context"
  },
  "37-10": {
    "game": "Chop Chop",
    "title": "돼지 요리사와 횃불이 있는 숲속 공터",
    "image": "media/study/v10/chop-clearing.jpg",
    "url": "https://continis.io/game/chop-chop/",
    "by": "Ciro Continisio · Unity Open Project #1",
    "note": "왼쪽 횃불과 바위 앞의 캐릭터를 보자. 공개 데모에서 지역 이동을 요청하고 장면이 준비됐다는 신호를 받은 뒤 캐릭터를 배치하면 지면이 없는 곳에 등장하는 일을 피할 수 있다. 화면에는 배치 결과가 보이며 요청과 완료 순서는 원문의 SceneLoader에서 확인한다.",
    "kind": "context"
  },
  "37-11": {
    "game": "Valley of the Ancient",
    "title": "전투에 등장시킬 거인의 정의와 눈앞의 개체 구별하기",
    "image": "media/study/v10/ancient-guardian.jpg",
    "url": "https://dev.epicgames.com/documentation/unreal-engine/valley-of-the-ancient-sample-game-for-unreal-engine?lang=en-US",
    "by": "Epic Games · 언리얼 엔진 공식 샘플",
    "note": "화면을 가득 채운 돌 거인의 붉은 핵과 거대한 팔을 보자. 이처럼 특정 종류의 적을 등장시키려 할 때 유형과 이름을 짝지은 ID로 생성에 필요한 정의를 찾을 수 있다. 이 ID는 눈앞의 개체 하나에 붙인 번호와 다르다. 사진은 공식 샘플의 거인이며 실제 ID 조회 코드는 Project Orion 원문에 있다.",
    "kind": "context"
  },
  "37-12": {
    "game": "Minecraft: Java Edition · Worldly 모드",
    "title": "이름이 모두 New World인 월드 중 하나 고르기",
    "image": "media/study/v10/world-slots.jpg",
    "url": "https://modrinth.com/mod/worldly-real/gallery",
    "by": "MarkwRowe · Worldly 모드 갤러리 / Mojang Studios",
    "note": "중앙 목록에 New World가 여러 번 나오지만 미리보기와 아래쪽의 저장 정보가 다르다. 각 줄은 별도로 불러와 계속할 수 있는 진행 한 개에 해당한다. Worldly 모드를 적용한 월드 선택 화면이며 슬롯 하나가 파일 몇 개로 구성됐는지는 보이지 않는다.",
    "kind": "direct"
  },
  "37-13": {
    "game": "디즈니 드림라이트 밸리",
    "title": "기기와 클라우드에 저장된 진행 상황",
    "image": "media/study/v10/ddv-cloud.jpg",
    "url": "https://dreamlightvalleywiki.com/File%3ADDV_Cloud_Save_Popup.png",
    "by": "Gameloft · Dreamlight Valley Wiki",
    "note": "왼쪽 LOCAL SAVE에는 플레이 5분과 레벨 1, 오른쪽 CLOUD SAVE에는 15분과 레벨 2가 표시됩니다. 다른 기기에서 이어 하려면 계정에 연결된 서버 기록을 불러올 수 있습니다. 여기서는 두 저장본의 진행 상황이 달라 어떤 쪽을 유지할지 묻습니다.",
    "kind": "direct"
  },
  "37-14": {
    "game": "팜빌 2 컨트리 이스케이프",
    "title": "최근 접속과 진행도가 서로 다른 두 저장본",
    "image": "media/study/v10/farmville-conflict.jpg",
    "url": "https://zyngasupport.helpshift.com/hc/en/11-farmville-2-country-escape/faq/1666-how-do-i-choose-a-saved-game/",
    "by": "Zynga 고객지원",
    "note": "왼쪽 기기 기록은 1초 전이지만 레벨 1이고, 오른쪽 클라우드 기록은 41초 전이지만 레벨 38입니다. 두 기록 중 더 최근 것만 고르면 진행을 잃을 수 있습니다. 이 화면은 레벨과 열쇠 수를 나란히 보여 주고 클라우드 쪽을 추천한 뒤 플레이어가 직접 확정하도록 합니다.",
    "kind": "direct"
  },
  "37-15": {
    "game": "Minecraft: Java Edition · Datapack Viewer 모드",
    "title": "월드 한 줄을 골라 그 안의 데이터 팩 확인하기",
    "image": "media/study/v10/world-contained.jpg",
    "url": "https://modrinth.com/mod/datapack-viewer/gallery",
    "by": "den1k0_ · Datapack Viewer 모드 갤러리 / Mojang Studios",
    "note": "목록 아래 돋보기의 설명을 보면 선택한 월드에 딸린 데이터 팩과 구조물을 조사할 수 있다. 월드 하나를 옮길 때 기본 정보와 플레이어별 통계, 발전 과제까지 한 묶음으로 다뤄야 해당 진행을 온전히 가져갈 수 있다. 이 모드 화면은 관리 단위를 보여 주는 예로, 개별 파일 구성은 별도 월드 형식 문서에서 확인한다. Xbox의 저장 API를 썼다는 뜻은 아니다.",
    "kind": "context"
  },
  "37-16": {
    "game": "Minetest Game",
    "title": "숲의 나무와 풀밭을 지도 구역 단위로 저장하기",
    "image": "media/study/v10/minetest-forest.jpg",
    "url": "https://www.luanti.org/en/",
    "by": "Luanti 프로젝트 · Minetest Game",
    "note": "오른쪽 나무줄기와 발밑 흙은 각각 작은 칸으로 이루어져 있다. SQLite 저장 방식에서는 한 변이 16칸인 지도 구역의 내용을 바이트 덩어리로 넣고 구역 위치로 다시 찾는다. 화면의 한 칸이 블롭 하나를 뜻하지는 않는다. 저장 형식은 원문의 saveBlock과 loadBlock에서 확인한다.",
    "kind": "context"
  },
  "37-17": {
    "game": "Pocketbound",
    "title": "퍼즐마다 따로 표시되는 별점과 동시 투표",
    "image": "media/study/v10/pocketbound-rating.jpg",
    "url": "https://heroiclabs.com/docs/sample-projects/games/pocketbound/",
    "by": "Heroic Labs · Pocketbound 공식 샘플",
    "note": "공식 데모의 왼쪽 목록에서 퍼즐 이름 아래 별 모양 옆의 평점을 보자. 두 사람이 같은 퍼즐을 평가하면 나중에 저장한 쪽이 앞선 표를 덮지 않도록 읽었을 때의 버전과 현재 버전을 비교할 수 있다. 화면에는 평점만 보이며 버전이 다를 때 목록을 다시 읽는 처리는 별도 원문의 투표 코드에서 확인한다.",
    "kind": "context"
  },
  "37-18": {
    "game": "Factorio",
    "title": "서로 다른 물품이 지나가는 벨트 교차로",
    "image": "media/study/v10/factorio-belts.jpg",
    "url": "https://www.factorio.com/game/screenshots",
    "by": "Wube Software",
    "note": "화면 아래에서 초록색과 흰색 물품이 나란히 지나가고 오른쪽에는 빨간 벨트가 꺾여 이어진다. 이 공장을 다시 열었을 때 물류가 그대로 이어지려면 벨트의 위치와 방향, 운반 중인 물품 상태도 기록으로 바꿔야 한다. 원문은 모드에서 저장할 수 있는 값의 범위를 설명하며 장면만으로 실제 파일 구조를 알 수는 없다.",
    "kind": "context"
  },
  "37-19": {
    "game": "Factorio",
    "title": "구버전에서 만들어 둔 철도 분기점",
    "image": "media/study/v10/factorio-legacy-rail.jpg",
    "url": "https://www.factorio.com/blog/post/fff-377",
    "by": "Wube Software · Friday Facts #377",
    "note": "왼쪽 아래에 Factorio 1.1.x라고 적힌 화면에서 곡선 선로가 직선과 만나는 지점을 보자. 개발진은 2.0에서 이 옛 선로를 새로 놓을 수 없어도 이전 저장을 열면 기존 열차는 계속 다닌다고 설명했다. 업데이트 후 지켜야 할 연결 관계를 보여 주는 사례이며 모든 옛 선로를 새 곡선으로 변환했다는 뜻은 아니다.",
    "kind": "context"
  },
  "37-20": {
    "game": "Luanti · i3 모드",
    "title": "플레이어의 하트와 소지품을 같은 시점에 남기기",
    "image": "media/study/v10/minetest-inventory.jpg",
    "url": "https://www.luanti.org/en/",
    "by": "Luanti 프로젝트 · i3 모드",
    "note": "왼쪽 캐릭터 옆 하트와 아래쪽 소지품 칸을 보자. 체력이 줄고 물건도 쓴 직후에 저장한다면 두 값 중 하나만 예전 상태로 돌아가서는 안 된다. 화면은 i3 모드의 가방이며, 원문은 SQLite에서 플레이어의 체력과 소지품을 한 번에 확정하는 범위를 보여 준다.",
    "kind": "context"
  },
  "38-1": {
    "game": "SuperTuxKart",
    "title": "파란색으로 강조된 왼쪽 회전 키 미지정 항목",
    "image": "media/study/v10/stk-unbound.jpg",
    "url": "https://github.com/supertuxkart/stk-code/pull/5636",
    "by": "Khooaaa · SuperTuxKart PR #5636",
    "note": "가운데 조작 목록에서 왼쪽 회전인 Tourner à gauche 옆에 파란색 [aucun]이 보인다. 이 화면은 조작 키가 없는 항목을 강조하자는 변경 제안에 첨부됐다. 변경 이력에서 제안 당시 모습과 원문의 최종 커밋을 비교하면 미지정과 중복을 어떻게 구별하도록 바꿨는지 추적할 수 있다.",
    "kind": "context"
  },
  "38-2": {
    "game": "OpenTTD",
    "title": "높이맵 생성 창에서 설정 버튼이 생긴 변경 찾기",
    "image": "media/study/v10/heightmap-commit.jpg",
    "url": "https://github.com/OpenTTD/OpenTTD/pull/10058",
    "by": "Arastais · OpenTTD PR #10058",
    "note": "왼쪽에 높이맵 이름이 보이고 아래에 AI Settings와 Game Script Settings 버튼이 나란히 있다. 이처럼 눈으로 확인한 변경을 다시 찾으려면 저장소에서 커밋 번호로 당시 상태와 설명을 조회할 수 있다. 사진은 검토 중 첨부한 예시이며 최종 변경을 기록한 cbac243은 출처의 병합 이력에서 확인한다.",
    "kind": "context"
  },
  "38-4": {
    "game": "OpenTTD",
    "title": "월드 생성 버튼 위에 추가된 설정 버튼 세 개",
    "image": "media/study/v10/openttd-world.jpg",
    "url": "https://github.com/OpenTTD/OpenTTD/pull/10058",
    "by": "Arastais · OpenTTD PR #10058",
    "note": "맨 아래 초록색 Generate 위에 AI Settings, Game Script Settings, NewGRF Settings가 나란히 있다. 이 화면은 월드 생성을 나가지 않고 설정을 바꾸자는 풀 리퀘스트의 검토 자료다. 제안이 실제로 병합됐는지는 원문의 Merged 표시에서 확인한다.",
    "kind": "context"
  },
  "38-5": {
    "game": "SuperTuxKart",
    "title": "주유소 앞에 놓인 바나나와 도전 과제 집계",
    "image": "media/study/v10/stk-banana.jpg",
    "url": "https://supertuxkart.net/Gallery",
    "by": "SuperTuxKart Team",
    "note": "파란 카트 왼쪽 차로에 노란 바나나가 놓여 있다. 한 경기에서 바나나를 다섯 번 모으는 과제를 추가하던 중 두 작업의 과제 목록을 자동으로 합치지 못했다. 원문의 충돌 목록과 병합 후 ACHIEVE_BANANA가 9번으로 들어간 결과를 비교하자. 이 구버전 주행 장면으로는 충돌 원인이나 과제 달성 여부를 알 수 없다.",
    "kind": "context"
  },
  "38-6": {
    "game": "Fortnite",
    "title": "섬 편집기에서 물체와 변경 관리 메뉴 찾기",
    "image": "media/study/v10/uefn-island.jpg",
    "url": "https://dev.epicgames.com/documentation/en-us/fortnite/user-interface-reference-for-unreal-editor-for-fortnite",
    "by": "Epic Games · Unreal Editor for Fortnite",
    "note": "왼쪽 섬 화면과 오른쪽 위 4번 오브젝트 목록, 아래쪽 8번 버전 관리 영역을 보자. 팀원이 같은 에셋을 동시에 고치지 않도록 체크아웃하면 작업 권한이 한쪽에 잡힌다. 이 그림은 편집기의 위치 안내이며 실제 체크아웃 상태는 원문의 에셋 썸네일 표시에서 확인한다.",
    "kind": "debug"
  },
  "38-7": {
    "game": "0 A.D.",
    "title": "해안의 거대한 동상과 받침대",
    "image": "media/study/v10/zero-ad-colossus.jpg",
    "url": "https://play0ad.com/media/screenshots/",
    "by": "Wildfire Games · 0 A.D.",
    "note": "가운데 동상의 뻗은 팔과 받침대의 모서리를 보면 모델의 실루엣을 비교하기 좋다. 원본을 게임용 모델로 변환할 때 축이나 크기 설정이 맞지 않으면 팔 방향이 틀어지거나 발이 받침대에 파묻힐 수 있다. 사진에는 결과만 보이며 원문의 ColladaManager에서 변환 과정을 확인한다.",
    "kind": "context"
  },
  "38-8": {
    "game": "Daggerfall Unity",
    "title": "장비 창의 캐릭터와 무기 그림이 유지되는지 확인하기",
    "image": "media/study/v10/daggerfall-gear.jpg",
    "url": "https://www.dfworkshop.net/daggerfall-unity-march-builds/",
    "by": "Daggerfall Workshop",
    "note": "왼쪽의 장비를 착용한 캐릭터와 오른쪽 무기 목록을 보자. 프로젝트에서 연결된 에셋의 이름이나 폴더를 바꿔도 GUID를 유지하면 같은 대상을 계속 찾을 수 있다. 그림 자체에서는 식별자가 보이지 않는다. 원문에서 확인되는 연결은 게임 씬이 참조하는 플레이어 프리팹이다.",
    "kind": "context"
  },
  "38-9": {
    "game": "0 A.D.",
    "title": "극장과 주변 건물 중 다시 변환할 모델 고르기",
    "image": "media/study/v10/zero-ad-theatre.jpg",
    "url": "https://play0ad.com/media/screenshots/",
    "by": "Wildfire Games · 0 A.D.",
    "note": "앞쪽의 반원형 극장과 오른쪽 위 원형 건물을 비교해 보자. 극장 모델만 수정했다면 원본과 변환 조건이 그대로인 다른 모델은 이전 변환 결과를 다시 쓸 수 있다. 원문에는 이 게임의 캐시 확인 코드가 나온다. 이 장면이 언리얼의 캐시를 사용했다는 의미는 아니다.",
    "kind": "context"
  },
  "38-11": {
    "game": "League of Legends",
    "title": "상자 개봉 후 보상 표시를 검사할 실행 환경",
    "asset": "media/game-cases/league-of-legends/lol-hextech-chest.mp4",
    "note": "3초쯤 상자가 보인 뒤 6초쯤 화면 중앙에 닐라 챔피언 파편과 2 / 13 표시가 뜬다. 이 전환을 자동 검사한다면 클라이언트를 실행하고 개봉 입력을 보낸 뒤 보상 표시를 확인하는 작업을 맡은 컴퓨터가 러너다. 영상은 검사 대상의 예이며 Riot이 사용한 가상 머신과 작업 분담은 별도 기술 글에 나온다.",
    "kind": "context"
  },
  "38-12": {
    "game": "Stardew Valley",
    "title": "오른쪽 위 날짜와 시간이 언어에 따라 잘리는지 확인하기",
    "image": "media/study/v10/mobile-matrix.jpg",
    "url": "https://www.stardewvalley.net/press/",
    "by": "ConcernedApe · Stardew Valley 보도 자료",
    "note": "모바일 화면 오른쪽 위의 좁은 칸에 영문 요일과 오전 7시 50분이 나란히 보인다. 운영체제 두 가지와 표시 언어 두 가지를 조합하면 네 조건에서 같은 화면을 열어 글자가 잘리는지 검사할 수 있다. 사진은 한 조건의 예다. 별도 Riot 원문은 리그 오브 레전드 클라이언트의 플랫폼별 작업 구성을 보여 준다.",
    "kind": "context"
  },
  "38-14": {
    "game": "0 A.D.",
    "title": "새로 빌드한 게임에서 마을과 병사 표시 확인하기",
    "image": "media/study/v10/zero-ad-settlement.jpg",
    "url": "https://play0ad.com/media/screenshots/",
    "by": "Wildfire Games · 0 A.D.",
    "note": "가운데 나무 지붕 건물과 오른쪽 붉은 병사들이 함께 보인다. 이전 빌드에서 남은 파일에만 의존했다면 중간 결과를 비우고 다시 만든 뒤 같은 장면을 열 때 누락이 드러날 수 있다. 원문의 정리 스크립트는 빌드 작업 공간을 대상으로 하며 이 사진은 클린 빌드 성공을 증명하지 않는다.",
    "kind": "context"
  },
  "38-16": {
    "game": "Factorio",
    "title": "게임 화면 위에 켜진 처리 시간 통계",
    "image": "media/study/v10/time-usage.jpg",
    "url": "https://wiki.factorio.com/Tutorial:Diagnosing_performance_issues",
    "by": "Factorio Wiki 기여자 · Wube Software",
    "note": "왼쪽에는 처리 시간 통계가 두 열로 길게 뜨고 오른쪽에는 지도와 미니맵이 남아 있다. 개발용 빌드에만 이런 계측 기능을 넣는다면 출하용에서는 해당 통계를 불러올 수 없다. 팩토리오의 이 표시는 실행 중에도 켤 수 있어 개발용 빌드의 증거로 쓸 수 없다. 목적에 따라 빌드를 나눈 사례는 별도 Riot 원문에서 확인한다.",
    "kind": "context"
  },
  "38-17": {
    "game": "Satisfactory",
    "title": "바위 절벽 사이의 채굴 설비와 컨베이어",
    "image": "media/study/v10/satisfactory-outpost.jpg",
    "url": "https://www.satisfactorygame.com/",
    "by": "Coffee Stain Studios",
    "note": "뒤쪽 절벽과 앞쪽 컨베이어가 같은 지역에 놓여 있다. 배포할 맵과 필요한 에셋을 대상 플랫폼용으로 변환할 때 간접적으로 부르는 자료가 빠지면 맵은 열려도 일부 설비가 보이지 않을 수 있다. 화면은 완성된 지역을 보여 주며 원문의 쿠킹 목록은 모드 제작용 프로젝트에 한정된다.",
    "kind": "context"
  },
  "38-18": {
    "game": "OpenRA · Tiberian Dawn",
    "title": "게임 내 도감에서 대공 미사일 기지 항목 열기",
    "image": "media/study/v10/openra-database.jpg",
    "url": "https://www.openra.net/news/release-20250330/",
    "by": "OpenRA 개발팀",
    "note": "왼쪽에서 SAM Site를 고르면 오른쪽에 기지 화면과 아이콘, 비용, 설명이 함께 나타난다. 패키지를 만들기 전에 필요한 자료를 모으는 단계에서 설명 파일이 빠지면 실행 파일만 정상이어도 도감이 불완전해질 수 있다. 이 화면은 최종 표시 예시이며 실제 임시 폴더 구성은 원문의 Linux 빌드 스크립트에 나온다.",
    "kind": "context"
  },
  "38-19": {
    "game": "OpenRA · Tiberian Dawn",
    "title": "게임 실행 뒤 원작 콘텐츠 출처와 표시 방식 고르기",
    "image": "media/study/v10/openra-content.jpg",
    "url": "https://www.openra.net/",
    "by": "OpenRA 개발팀",
    "note": "Manage Content 화면에서는 원작 자료를 가져올 출처와 그래픽·음향 옵션을 고른다. 같은 게임을 설치본과 휴대용 ZIP으로 각각 포장했다면 설치 후와 압축 해제 후에 모두 이 화면까지 갈 수 있는지 확인해 보자. 사진으로 실행한 패키지 종류는 알 수 없고 두 배포물을 만드는 명령은 별도 빌드 스크립트에 나온다.",
    "kind": "context"
  },
  "38-20": {
    "game": "Call of Duty: Modern Warfare (2019)",
    "title": "게임 설치 목록에서 데이터 팩 하나를 선택한 화면",
    "image": "media/study/v10/mw-install.jpg",
    "url": "https://support.activision.com/content/atvi/support/web/en_gb/modern-warfare/articles/reducing-storage-for-call-of-duty-modern-warfare.html",
    "by": "Activision · Infinity Ward",
    "note": "GAME INSTALLS의 왼쪽 목록에서 Data Pack 1을 선택하면 오른쪽에 필요한 모드와 제거 버튼이 표시된다. 이렇게 묶음을 나누면 전체 게임을 다시 설치하지 않고 필요한 콘텐츠만 관리할 수 있다. 화면으로는 개별 팩 안의 파일 경계까지 알 수 없다.",
    "kind": "direct"
  },
  "38-22": {
    "game": "Stardew Valley",
    "title": "세 운영체제에서 같은 농장을 불러오는 데 필요한 설치 파일",
    "image": "media/study/v10/farm-depot.jpg",
    "url": "https://www.stardewvalley.net/press/",
    "by": "ConcernedApe · Stardew Valley 보도 자료",
    "note": "왼쪽 닭장과 오른쪽 호박밭이 똑같이 보여도 운영체제마다 게임 실행에 필요한 파일이 다를 수 있다. Steam은 이 게임을 설치할 때 Windows, macOS, Linux에 맞는 디포를 골라 파일을 전달한다. 화면만으로 어느 디포를 받았는지 알 수 없으므로 운영체제별 번호는 별도 앱 정보에서 확인한다.",
    "kind": "context"
  },
  "38-23": {
    "game": "Slay the Spire 2",
    "title": "캐릭터 선택 화면을 다시 열면 누구에게 맞춰질까",
    "image": "media/study/v10/spire-beta.jpg",
    "url": "https://store.steampowered.com/app/2868840/Slay_the_Spire_2/",
    "by": "Mega Crit · Steam 스토어",
    "note": "아래쪽 초상화 중 하나가 밝게 강조되고 왼쪽에 The Necrobinder가 표시된다. v0.113.0 베타 공지에 따르면 일반 모드 선택 화면은 싱글과 멀티에서 마지막으로 플레이한 캐릭터를 각각 기억한다. 기본 브랜치와 베타 브랜치에서 다른 인물로 한 판씩 마치고 다시 열면 이 동작을 비교할 수 있다. 사진은 선택 화면의 예이며 촬영 당시의 브랜치는 알 수 없다.",
    "kind": "context"
  }
});
