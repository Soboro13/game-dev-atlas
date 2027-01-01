// 재질·반사·하늘·물·톤 매핑 16개 용어의 실제 게임 사례.
// 코드 링크는 커밋을 고정했고, 문서의 쪽수·소제목은 2027-01-02에 원문에서 확인했다.
window.atlasEvidence=window.atlasEvidence||{};
Object.assign(window.atlasEvidence,{
'9-2':{
  game:'Quake II RTX',
  title:'거칠기 값 하나로 광택의 폭과 세기가 함께 바뀌는 GGX 계산 코드',
  url:'https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/src/refresh/vkpt/shader/brdf.glsl#L53-L77',
  note:'광원이 금속 벽에 비칠 때 매끈한 면에는 작고 밝은 점이, 거친 면에는 넓고 흐린 빛이 생긴다. 공개된 게임 소스의 GGX_times_NdotL 함수에서 D가 미세면의 방향 분포, G가 미세면끼리 가리는 정도, F가 각도에 따른 반사율이다. 이 식에 넣어 계산하면 거칠기 0.2는 0.4보다 하이라이트 중심의 D 값이 16배 크다. 코드는 거칠기를 제곱해 쓰고 D의 계산에는 하한 0.02를 둔다. 16배는 D만 비교한 값이며 최종 화면 밝기의 비율은 아니다.',
  basis:'dev'},
'9-3':{
  game:'Far Cry 시리즈 (Far Cry 5 이후 개발분)',
  title:'거친 금속 구에 정반사 다중 산란 보상을 껐다 켠 비교(발표 슬라이드 13~16)',
  url:'https://advances.realtimerendering.com/s2019/index.htm',
  note:'같은 금색 재질인데 거칠수록 어둡게 보이던 구가 보상을 켜면 밝아진다. 링크한 SIGGRAPH 2019 과정 페이지에서 Ubisoft의 Stephen McAuley 발표 슬라이드(PPTX, 약 42MB)를 받을 수 있다. 슬라이드 4~8은 기존 정반사 계산이 미세면 사이를 여러 번 튄 빛을 잃는다는 점과 그만큼을 더하는 식을 설명한다. 13·14의 비금속 구는 차이가 거의 없고, 15·16의 금색 구는 차이가 크다. 발표자는 자연물보다 차량과 무기의 금속에 효과가 크다고 말한다. Far Cry 5 출시 뒤 게임에 넣어 시험한 과정이며, 이후 어느 출시작에 최종 적용됐는지는 자료에 나오지 않는다.',
  basis:'dev'},
'9-4':{
  game:'BeamNG.drive',
  title:'차체 도색과 투명 코팅의 거칠기를 따로 정하는 도색 설정',
  url:'https://documentation.beamng.com/modding/vehicle/vehicle_paints/paint_definition/',
  note:'차량 도색은 색·금속성·거칠기와 별도로 clearCoat(코팅 세기)와 clearCoatRoughness(코팅 거칠기)를 가진다. 그래서 바탕 도료의 넓은 광택 위에 코팅의 또렷한 반사를 겹칠 수 있다. 게임의 차량 설정 화면에서 도색을 바꿔 가며 차체에 비친 주변 풍경의 선명도와 바탕색의 광택을 나눠 본다. 문서의 첫 예시 Mica는 clearcoat가 0이라 코팅이 없는 도색이다. 개발사 공식 문서로 항목의 뜻을 확인했으며, 셰이더의 내부 계산식은 이 문서에 나오지 않는다.',
  basis:'dev'},
'9-6':{
  game:'The Order: 1886',
  title:'결 방향과 그 직각 방향의 거칠기를 다르게 두는 재질 식(강의 노트 3~4쪽)',
  url:'https://blog.selfshadow.com/publications/s2013-shading-course/rad/s2013_pbs_rad_notes.pdf#page=3',
  note:'결이 있는 재질에서는 둥근 하이라이트가 한쪽으로 길게 늘어난다. 제작진은 「Anisotropic Specular BRDF」에서 접선 방향과 그 직각 방향의 거칠기를 나눈 GGX 식을 공개했다. 아티스트에게는 거칠기 두 개를 직접 맡기지 않고 거칠기 하나와 이방성 값 하나만 조절하게 했다. 이방성이 0이면 두 방향이 같고, 1에 가까울수록 한 방향만 매끈해진다. 출시 전인 2013년 개발 자료라서 완성판의 어느 소품에 어떤 값이 들어갔는지는 알 수 없다.',
  basis:'dev'},
'9-10':{
  game:'Half-Life 2',
  title:'물을 내려다보면 속이, 비스듬히 보면 반사가 강해지는 수면 코드',
  url:'https://github.com/ValveSoftware/source-sdk-2013/blob/93cc9fd08e7fcf31c91429bedf205f4d369eadea/src/materialsystem/stdshaders/water_ps2x_helper.h#L167-L218',
  note:'물가에서 발밑을 보면 물속이 보이고, 고개를 들어 먼 수면을 보면 풍경의 반사가 짙어진다. Valve가 공개한 물 셰이더는 시선과 수면 법선의 내적을 구해 (1-내적)의 5제곱을 반사 비율로 쓰고, 굴절색과 반사색을 그 비율로 섞는다. 식에 넣으면 내적이 1일 때 0%, 0.5일 때 약 3%, 0.2일 때 약 33%다. 정면 반사율을 0으로 둔 근사라서 실제 물의 약 2%와는 다르다. 얕은 물에서는 깊이에 따라 반사를 더 줄인다. 반사와 굴절을 모두 켠 고품질 물에 해당한다.',
  basis:'dev'},
'9-11':{
  game:'Minecraft (Bedrock Edition)',
  title:'블록 재질의 금속성·발광·거칠기를 한 장의 R·G·B에 나눠 담는 규격',
  url:'https://learn.microsoft.com/en-us/minecraft/creator/reference/content/texturesetsreference/texturesetsconcepts/texturesetsintroduction',
  note:'광선 추적이나 Vibrant Visuals를 켜면 같은 네모 블록도 금속은 주변을 비추고 흙은 빛을 흩뜨린다. 공식 문서의 「Metalness_emissive_roughness」 항목은 빨강에 금속성, 초록에 발광, 파랑에 거칠기를 넣는다고 정한다. 색 그림과 이 값을 분리하므로 블록 색을 그대로 두고 표면 성질만 바꿀 수 있다. 그림 대신 숫자 세 개를 적으면 블록 전체가 같은 값을 쓴다. 이 값은 해당 그래픽 모드에서 효과가 나며, 기본 그래픽의 블록에서는 차이를 볼 수 없다.',
  basis:'dev'},
'9-15':{
  game:'The Order: 1886',
  title:'옷의 큰 주름 위에 스캔한 옷감의 올을 겹치는 디테일 층(강의 노트 2·9쪽)',
  url:'https://blog.selfshadow.com/publications/s2013-shading-course/rad/s2013_pbs_rad_notes.pdf#page=2',
  note:'멀리서는 외투의 주름과 색이 보이고, 가까이 가면 천의 짜임이 보여야 한다. 제작진은 실제 옷감을 찍는 스캐너를 만들어 작은 요철과 색을 얻고, 2쪽에서 이를 재질의 디테일 층으로 겹쳐 세밀한 법선과 색 변화를 더했다고 설명한다. 9쪽의 「3D Textile Scanner」는 촬영 방식과 디테일 법선에 잡음이 적어야 하는 이유를 다룬다. 게임에서는 인물이 크게 잡히는 장면의 옷감을 본다. 출시 전 개발 자료이며, 거리에 따라 디테일을 얼마나 줄이는지는 여기서 확인되지 않는다.',
  basis:'dev'},
'9-17':{
  game:'Minecraft (Java Edition)',
  title:'같은 잔디 블록을 네 방향으로 돌려 놓는 1.21.4 블록 데이터',
  url:'https://github.com/misode/mcmeta/blob/1.21.4-assets/assets/minecraft/blockstates/grass_block.json',
  note:'넓은 잔디밭을 위에서 보면 같은 그림을 쓰는데도 얼룩이 일정한 줄로 늘어서지 않는다. 잔디 블록의 데이터에는 같은 모델이 0·90·180·270도 회전으로 네 번 적혀 있고, 게임은 놓인 자리마다 그중 하나를 쓴다. 모래도 네 방향을 쓰고, 돌은 좌우 반전 모델과 180도 회전을 섞는다. 새 그림 없이 반복을 흩는 방식이다. 회전은 타일 안의 튀는 무늬까지 없애지는 못한다. 링크는 게임 파일을 버전별로 정리한 외부 저장소이며 Mojang의 공식 배포처는 아니다.',
  basis:'analysis'},
'9-19':{
  game:'Counter-Strike 2',
  title:'마모 값이 커질수록 도장이 벗겨지고 때가 끼는 무기 스킨',
  url:'https://www.counter-strike.net/workshop/workshopfinishes',
  note:'같은 스킨도 마모 값이 높으면 긁힌 자국이 늘고 때가 짙어진다. Valve의 제작 안내 「Randomization」은 긁힘과 때의 위치를 무작위로 정해 마모 값이 같아도 자국이 다르다고 설명한다. 이어지는 「Durability and Masking」에서는 무기마다 부위별로 얼마나 빨리 벗겨질지를 정하는 전용 텍스처를 쓴다. 노출된 모서리에 걸친 괴물 그림의 눈을 오래 남기려고 그 부분의 내구도를 올리는 예시도 있다. 게임에서는 같은 스킨의 Factory New와 Battle-Scarred를 나란히 검사한다. 총을 쏜다고 마모가 늘지는 않는다.',
  basis:'dev'},
'9-23':{
  game:'RAGE',
  title:'거대한 한 장의 텍스처에서 보이는 조각만 불러오는 구조(논문 12·25쪽)',
  url:'https://www.quaddicted.com/webarchive/mrelusive.com_20170131/publications/papers/Software-Virtual-Textures.pdf#page=25',
  note:'황무지의 바위와 바닥에 같은 그림을 반복하지 않고 장소마다 고유한 색을 입힌다. id Software의 논문 25쪽에 따르면 대부분의 환경은 고정 지형용으로 120k×120k 텍스처 한 장을 쓴다. 전부 메모리에 둘 수 없으므로 12쪽의 「Feedback Rendering」처럼 화면에 필요한 조각과 해상도를 먼저 기록하고 그 조각만 가져온다. 아직 도착하지 않은 조각은 더 흐린 단계로 대신한다. 게임에서는 시점을 빠르게 돌린 직후 표면이 흐렸다가 또렷해지는지 본다. 저장 장치가 빠르면 그 순간이 거의 보이지 않을 수 있다.',
  basis:'dev'},
'10-3':{
  game:'Half-Life 2',
  title:'수면 아래로 뒤집은 카메라로 장면을 한 번 더 그리는 코드',
  url:'https://github.com/ValveSoftware/source-sdk-2013/blob/93cc9fd08e7fcf31c91429bedf205f4d369eadea/src/game/client/viewrender.cpp#L5265-L5290',
  note:'잔잔한 물에 건너편 건물과 하늘이 거꾸로 비친다. 공개된 게임 코드는 반사를 그릴 때 카메라의 상하 각도를 뒤집고, 높이를 수면 기준 반대편으로 옮긴다. 같은 파일 5970행의 CReflectionView는 수면 아래를 잘라내고 물 위의 장면만 반사용으로 그린다. 인물 같은 개체를 반사에 넣을지는 bReflectEntities로 따로 정한다. 화면 밖에 있는 건물도 비칠 수 있는 대신 장면을 더 그리는 비용이 든다. 먼 물이나 낮은 물 품질에서는 이 반사를 생략할 수 있다.',
  basis:'dev'},
'10-6':{
  game:'SuperTuxKart',
  title:'화면에서 반사를 찾고, 없으면 미리 만든 환경 반사로 바꾸는 코드',
  url:'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/data/shaders/IBL.frag#L68-L104',
  note:'매끈한 트랙 바닥에 화면 속 물체가 비치다가, 비칠 대상이 화면 밖이면 하늘과 주변을 담은 환경 반사로 바뀐다. 공개 셰이더는 먼저 환경 반사를 fallback에 넣고, 충분히 매끈한 면에서만 화면 공간 반사를 찾는다. 찾은 위치가 화면 밖이면 fallback을 쓰고, 화면 가장자리에 가까우면 GetEdgeFade로 둘을 섞어 경계가 튀지 않게 한다. 화면 공간 반사와 프로브 두 가지를 섞은 사례다. 광선 추적은 들어 있지 않으며, 화면 공간 반사를 끄면 환경 반사만 남는다.',
  basis:'dev'},
'11-1':{
  game:'Mirror’s Edge Catalyst',
  title:'태양 고도에 따라 하늘색을 계산하는 Frostbite 대기(강의 노트 17~22쪽)',
  url:'https://media.contentapi.ea.com/content/dam/eacom/frostbite/files/s2016_pbs_frostbite_sky_clouds.pdf#page=17',
  note:'옥상을 달리는 도시의 하늘이 낮에는 푸르고 해가 낮아지면 지평선부터 붉어진다. 3장 「Sky and Atmosphere」는 공기 분자·먼지·오존이 빛을 흩거나 흡수하는 양으로 하늘색을 구한다. 표 2에서 공기 분자의 산란값은 빨강보다 파랑이 약 5.7배 커서 낮 하늘이 푸르게 나온다. 22쪽은 이 기술을 처음 출시한 게임으로 Need for Speed와 이 작품을 적고, 50쪽에도 이 게임의 화면이 있다. 시간대별 구름 모양이나 도시 조명의 색까지 이 계산 하나로 정해진 것은 아니다.',
  basis:'dev'},
'11-11':{
  game:'The Last of Us Part II',
  title:'해변에 밀려온 파도가 모래를 적시고 내려가는 장면(작품 페이지의 첫 영상)',
  url:'https://www.artstation.com/artwork/ELLvPK',
  note:'파도가 모래 위로 밀려왔다가 내려가고, 남은 물이 모래에 스며든다. 이 효과를 맡은 Naughty Dog의 Quinn Kazamaki는 작품 설명에서 거품 투사와 젖은 모래의 재질 변화를 만들어 파도를 해안선에 연결했다고 밝힌다. 물 표면의 변형과 부서지는 파도는 Wataru Ikeda가, 모래 재질은 배경 아티스트 Malcolm Hee가 함께했다. 첫 영상에서 흰 거품 끝선과 그 옆의 어두운 모래를 나눠 보면 물과 젖음이 별개의 표현임을 알 수 있다. 마르는 시간이나 젖은 범위를 저장하는 방식은 설명에 나오지 않는다.',
  basis:'dev'},
'11-12':{
  game:'Subnautica',
  title:'깊이 내려갈수록 햇빛이 줄고 지역마다 물색이 달라지는 바다',
  url:'https://www.gamedeveloper.com/design/how-i-subnautica-i-plunges-deeper-into-rendering-realistic-water',
  note:'얕은 바다는 맑고 밝지만 깊이 내려가면 햇빛이 약해지고, 해초 숲에서는 물이 짙은 초록으로 바뀐다. 기술 책임자 Max McGuire는 H2.0 업데이트에서 깊이에 따른 햇빛 감쇠를 넣고 물속 산란 모델을 개선했다고 설명한다. 물과 조명 값을 공간마다 다르게 두어 지역 경계도 자연스럽게 이어진다. 실제 바다처럼 어둡고 푸르게 만든 첫 시도는 아티스트와 디자이너가 만족하지 않았다. 현실의 물을 그대로 재현한 것이 아니라 탐험할 수 있게 조정한 결과다. 기사에는 색별 흡수 계수가 나오지 않는다.',
  basis:'dev'},
'12-1':{
  game:'Uncharted 2: Among Thieves',
  title:'밝은 곳의 색을 남기면서 화면 범위로 줄이는 필름 곡선 비교',
  url:'http://filmicworlds.com/blog/filmic-tonemapping-operators/',
  note:'어두운 실내와 햇빛 드는 바깥이 한 화면에 있으면 밝은 쪽이 하얗게 날아가기 쉽다. 이 게임의 렌더링을 맡은 John Hable은 같은 사진에 단순 변환, Reinhard, 필름 곡선을 차례로 적용해 보여 준다. 글 끝의 Uncharted2Tonemap이 게임 이름을 딴 식이고, W=11.2는 화면의 흰색이 될 장면 밝기다. 창밖의 밝은 부분과 어두운 가구가 식마다 어떻게 달라지는지 비교한다. 예시는 게임 화면이 아닌 HDR 사진이며, 글의 A·B 값은 기본값에서 조금 바꿨다고 적혀 있다. ACES나 AgX와는 다른 곡선이다.',
  basis:'dev'}
});
