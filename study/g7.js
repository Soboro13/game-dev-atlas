// 실제 게임 적용 사례 g7. 소스 링크는 커밋이나 태그에 고정했다. 확인 기록은 03_tools/tmp/atlas-full-0102/g7/report.md에 있다.
window.atlasEvidence=window.atlasEvidence||{};
Object.assign(window.atlasEvidence,{
  '15-3':{
    game:'HITMAN 2 (2018)',
    title:'듣는 위치의 방에 맞춰 실제 공간의 울림을 입힌다',
    url:'https://www.intel.com/content/dam/develop/external/us/en/documents/hitman2-enhancing-reverb-on-modern-cpus.pdf',
    note:'레벨을 방 단위로 나누고, 듣는 위치가 속한 방의 잔향을 소리에 입힌다. IO Interactive와 인텔이 함께 쓴 글의 “Simple Reverb System and Its Drawbacks”에서 방마다 잔향 프리셋을 지정하는 방식과 임펄스 응답을 이용한 컨볼루션 설명을 볼 수 있다. HITMAN 2는 컨볼루션 잔향을 주로 쓰고, 대표 환경을 나타내는 수십 개의 잔향 버스 중 하나를 사운드 디자이너가 방마다 배정했다. 방을 나누는 일은 잔향 구역, 녹음한 울림을 합성하는 일은 컨볼루션에 해당한다. 어느 미션의 어느 방에 어떤 응답을 썼는지는 이 글만으로 알 수 없다.',
    basis:'dev'
  },
  '15-4':{
    game:'Half-Life (1998)',
    title:'아파치 헬기가 다가오면 로터음이 높아진다',
    url:'https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/dlls/apache.cpp#L713-L738',
    note:'아파치가 플레이어 쪽으로 다가오면 로터음의 음높이가 올라가고 멀어지면 내려간다. 코드는 헬기와 플레이어의 상대 속도에서 둘을 잇는 방향의 성분만 뽑아 50으로 나눈 뒤 기본값 100에 더한다. 초당 500유닛으로 다가오면 110, 같은 속도로 멀어지면 90이 된다. 옆으로 스쳐 가는 순간에는 이 성분이 0에 가까워진다. 음속을 넣은 물리 공식이 아니라 변화 방향을 살린 간단한 근사이며, 결과는 50~250으로 제한한다. 코드 주석에는 멀티플레이어에서 사람마다 다른 소리를 보내는 처리가 미완성이라고 적혀 있다.',
    basis:'dev'
  },
  '15-6':{
    game:'Half-Life (1998)',
    title:'권총을 쏠 때마다 총성의 크기와 높이가 조금씩 다르다',
    url:'https://github.com/ValveSoftware/halflife/blob/b1b5cf5892918535619b2937bb927e46cb097ba1/cl_dll/ev_hldm.cpp#L504',
    note:'글록을 연달아 쏘면 같은 총성 파일이 매번 조금 다르게 들린다. EV_FireGlock1은 pl_gun3.wav를 재생할 때 음량을 0.92~1.0, 음높이를 98~101 사이에서 무작위로 고른다. 기본 음높이가 100이므로 변화 폭은 −2%에서 +1%로 작다. 같은 파일의 산탄총 단발은 음높이를 93~124에서 골라 폭이 훨씬 넓다. 녹음 파일 여러 개를 번갈아 쓰는 방식과 달리, 여기서는 한 파일의 재생 값만 바꾼다. 반복감이 얼마나 줄었는지를 측정한 자료는 아니다.',
    basis:'dev'
  },
  '15-7':{
    game:'Planet Coaster (2016)',
    title:'눈앞의 소수만 자세히, 나머지는 공원 분위기로 들려준다',
    url:'https://mcvuk.com/development-news/interview-designing-the-audio-for-planet-coaster/',
    note:'놀이공원이 커져도 모든 대상에 정밀한 소리를 붙이지 않는다. 인터뷰의 “MIXING IT UP”에서 Frontier 제작진은 세계를 무대의 전경과 배경으로 나눈다고 설명한다. 중요한 전경 대상 몇 개에만 비용이 큰 세밀한 동기화 음을 쓰고, 대부분을 차지하는 배경은 구역의 분위기 같은 데이터로 만든다. 카메라가 빠르게 움직이면 전경 대상만 바꾸면 된다. 거리 하나로 단계를 정하는 방식이라기보다 중요도에 따라 세부를 나눈 사례다. 전환 거리나 동시에 재생하는 음원 수는 인터뷰에 나오지 않는다.',
    basis:'dev'
  },
  '16-3':{
    game:'osu!',
    title:'월간 비트맵 공모전에서 제작자 이름을 가리고 심사한다',
    url:'https://osu.ppy.sh/wiki/en/Contests/Monthly_Beatmapping_Contest',
    note:'참가자가 만든 비트맵을 예선 심사와 본심사에서 제작자를 모르는 상태로 평가한다. 공식 위키의 “Results”에 두 단계 모두 출품자가 익명이라고 적혀 있다. 공식 지원 공모전의 기준 문서(Contests/Official support)는 이름과 작품의 연결을 끊어 심사 편향을 줄이려는 규칙이라고 이유를 밝힌다. 익명 제출, 정해진 기준의 평가, 결과 공개로 이어지는 흐름을 볼 수 있다. 플레이어가 만든 콘텐츠의 공모전 사례이므로 게임 개발팀의 내부 시안 검토와는 구분한다. 작품의 개성만으로 제작자를 짐작할 가능성까지 없애지는 못한다.',
    basis:'dev'
  },
  '16-10':{
    game:'A/B Street',
    title:'지도를 다시 만든 뒤 화면을 기준 이미지와 비교한다',
    url:'https://a-b-street.github.io/docs/tech/dev/testing.html#screenshot-diffs',
    note:'실제 도시의 교통을 바꿔 보는 게임으로, 지도 변환 코드를 고치면 교차로나 차선이 엉뚱하게 그려질 수 있다. 개발 문서의 “Screenshot diffs”는 지도를 일정한 크기로 나눠 모두 캡처하고, 변경 뒤 다시 찍어 이전 기준 이미지와 비교하는 절차를 설명한다. 차이가 의도한 변경인지 사람이 확인한 다음에만 새 화면을 기준으로 승인한다. 저장된 이미지와 창 크기가 다르면 비교가 성립하지 않는다는 주의도 있다. 캡처와 비교는 도구가 돕지만 실행과 판정에는 사람이 필요하므로 완전 자동 검사는 아니다.',
    basis:'dev'
  },
  '17-1':{
    game:'Super Smash Bros. Melee (2001)',
    title:'뮤츠의 위 공중 공격에서 빨간 공격 판정이 잠깐만 나타난다',
    url:'https://www.ssbwiki.com/Hitbox',
    note:'문서 맨 위의 움직이는 그림에서 뮤츠가 꼬리를 위로 휘두른다. 노란 영역은 맞을 수 있는 허트박스, 빨간 영역은 공격이 닿는 히트박스다. 꼬리를 뻗은 장면에는 빨간 영역이 몸 위로 크게 생기고, 동작이 끝나 가는 장면에는 노란 영역만 남는다. 모습이 공격 동작이어도 빨간 영역이 없는 순간에는 맞힐 수 없다는 점을 확인할 수 있다. 판정 표시는 개발용 디버그 메뉴의 기능이라 일반 플레이 화면에는 나오지 않는다. 설명은 공식 문서가 아닌 팬 위키 SmashWiki를 따랐다.',
    basis:'play'
  },
  '17-3':{
    game:'Celeste (2018)',
    title:'매들린은 평상시·매달리기·대시 상태를 오간다',
    url:'https://github.com/NoelFB/Celeste/blob/1b0ce45c75e05649ae91b44a8bb6b196684e4352/Source/Player/Player.cs#L3102-L3134',
    note:'벽에 매달린 매들린은 점프하거나 잡기를 놓으면 평상시 움직임으로 돌아가고, 대시하면 대시 상태로 바뀐다. 공개된 Player.cs의 ClimbUpdate가 이 조건을 차례로 검사해 다음 상태인 StNormal을 돌려주거나 StartDash를 부른다. 323~345행에서는 상태마다 갱신·시작·종료 함수를 등록한다. 현재 상태는 하나지만 스태미나나 바라보는 방향 같은 값은 상태 밖에 따로 둔다. 제작진이 학습용으로 공개한 플레이어 코드이며 게임 전체 소스는 아니다.',
    basis:'dev'
  },
  '17-4':{
    game:'Quake III Arena (1999)',
    title:'지난 시간을 곱해 이동하고, 긴 간격은 잘라 계산한다',
    url:'https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/game/bg_pmove.c#L1894-L1909',
    note:'플레이어의 중력과 가속은 직전 명령부터 흐른 시간만큼 적용된다. PmoveSingle은 두 명령의 시각 차이를 밀리초로 구하고 0.001을 곱해 초 단위 frametime으로 바꾼다. 457행에서는 중력에 이 값을 곱해 수직 속도를 줄인다. 2042~2062행은 한 번에 계산할 시간이 66ms를 넘으면 나눠 처리하며, 주석에 프레임 속도에 따른 차이를 막기 위한 것이라고 적혀 있다. 델타 타임을 곱해도 간격이 다르면 결과가 완전히 같아지지는 않는다. 그래서 간격을 지정한 값 이하로 제한하는 pmove_fixed 선택지도 함께 있다.',
    basis:'dev'
  },
  '17-5':{
    game:'Wolfenstein 3D (1992)',
    title:'화면의 세로줄마다 광선을 보내 첫 벽을 찾는다',
    url:'https://github.com/id-Software/wolf3d/blob/05167784ef009d0d0daefe8d012b027f39dc8541/WOLFSRC/WL_DR_A.ASM#L180-L210',
    note:'복도를 바라보면 가까운 벽은 높고 먼 벽은 낮게 그려진다. AsmRefresh는 화면의 가로 픽셀마다 각도를 정해 광선을 추적한다. 이어지는 “CORE LOOP”에서 격자의 세로 경계와 가로 경계를 번갈아 검사하고, 벽 칸을 만나면 그 광선을 멈춘다. WL_DRAW.C의 CalcHeight는 찾은 지점까지의 거리로 벽 높이를 계산한다. 여기서는 벽을 그리려고 광선을 쓴다. 총알의 명중이나 상호작용 대상을 찾는 광선 검사와 목적은 다르지만, 한 방향에서 처음 만나는 대상을 구한다는 원리는 같다.',
    basis:'dev'
  },
  '17-6':{
    game:'Mindustry (v7, build 146)',
    title:'빠른 포탄이 한 번에 여러 칸을 움직여도 중간 건물을 검사한다',
    url:'https://github.com/Anuken/Mindustry/blob/v146/core/src/mindustry/entities/comp/BulletComp.java#L128-L137',
    note:'건물과 부딪히는 포탄은 도착한 칸만 보지 않고 지나온 칸을 차례로 검사한다. update는 직전 위치와 현재 위치를 타일 좌표로 바꿔 tileRaycast에 넘긴다. 176행부터 이어지는 이 함수는 두 지점 사이의 칸을 따라가며 건물과 지형을 확인하고, 관통하지 않는 포탄이 맞으면 제거한다. 도착점만 검사했다면 얇은 벽을 건너뛰는 터널링이 생길 수 있는 구간을 메우는 처리다. 원본 주석이 터널링을 직접 언급하지는 않으므로 용어와의 연결은 코드를 해석한 것이다. 유닛과의 충돌은 이 함수가 맡지 않는다.',
    basis:'analysis'
  },
  '17-7':{
    game:'Factorio',
    title:'바이터가 호수를 돌아가는 길을 더 적은 탐색으로 찾는다',
    url:'https://www.factorio.com/blog/post/fff-317',
    note:'바이터가 절벽이나 호수를 피해 목표로 갈 때 A*로 길을 찾는다. 개발 블로그 317호의 첫 영상에서 흰 점은 탐색한 위치다. 각 점은 출발점에서의 거리와 목표까지의 추정 거리를 가진다. 직선거리만 추정값으로 쓰면 호수 앞에서 탐색이 넓게 퍼진다. 개선한 방식은 지도를 큰 덩어리로 묶어 먼저 거리를 어림하고, 그 값을 실제 탐색의 추정치로 쓴다. 마지막 영상에서는 파란 원이 큰 덩어리 탐색, 흰 점이 실제 탐색이다. 영상은 과정을 보여 주려고 속도를 크게 늦춘 것이며 게임에서는 몇 틱 만에 끝난다.',
    basis:'dev'
  },
  '17-8':{
    game:'Quake III Arena (1999)',
    title:'연기와 파편이 미리 준비한 512칸을 돌려 쓴다',
    url:'https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/cgame/cg_localents.c#L29-L97',
    note:'로켓 연기, 탄피, 파편처럼 잠깐 보이는 효과는 미리 만든 512개 칸에서 하나를 빌려 쓴다. CG_AllocLocalEntity는 빈 칸을 꺼내 이전 내용을 0으로 지운 뒤 사용 목록에 넣는다. 수명이 끝나면 CG_FreeLocalEntity가 빈 목록으로 돌려보낸다. 모두 사용 중일 때는 가장 오래된 효과를 먼저 비워 새 효과에 준다. 화면이 아주 복잡하면 오래된 효과가 일찍 사라질 수 있는 방식이다. 이 풀은 각 플레이어의 화면에만 필요한 효과용이며, 서버가 판정하는 로켓 자체와는 별개다.',
    basis:'dev'
  },
  '18-1':{
    game:'Minecraft (Bedrock Edition)',
    title:'크리퍼의 머리 상자가 그림 왼쪽 위의 얼굴을 읽는다',
    url:'https://github.com/Mojang/bedrock-samples/blob/8f675ac1018d3c170a8cc1027421275c7867ad2b/resource_pack/models/entity/creeper.geo.json#L9-L50',
    note:'크리퍼의 입체 모델은 64×32픽셀 그림 한 장에서 부위별 무늬를 가져온다. 모장이 공개한 모델 파일에서 머리는 8×8×8 상자이고 uv 시작점은 [0, 0]이다. 같은 저장소의 textures/entity/creeper/creeper.png를 열면 가로 8~16, 세로 8~16픽셀에 얼굴이 있다. 상자를 펼친 배치에서 앞면에 해당하는 자리다. 몸통은 [16, 16]에서 시작하고, 다리 네 개는 모두 [0, 16]을 가리켜 같은 그림을 함께 쓴다. 이 파일은 상자마다 시작점만 적는 방식이다. 꼭짓점마다 좌표를 지정하는 일반적인 3D 모델과 표기법이 다르다.',
    basis:'dev'
  },
  '18-2':{
    game:'Minecraft: Java Edition 1.21.11',
    title:'비스듬하거나 먼 블록 무늬를 읽는 방법을 설정에서 바꾼다',
    url:'https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-11',
    note:'넓은 바닥을 낮은 각도로 바라본 채 비디오 설정의 Texture Filtering을 바꾸면 먼 블록 무늬의 선명도를 비교할 수 있다. 공식 변경 내역의 “Texture Filtering”에는 None, RGSS, Anisotropic 세 값이 있다. RGSS는 셰이더로 여러 지점을 읽는 방식, Anisotropic은 하드웨어를 이용하는 방식이며 2x·4x·8x를 고를 수 있다. 비등방성 필터링은 비디오 메모리를 많이 쓸 수 있다고 안내한다. 이 사례는 먼 거리와 비스듬한 면의 처리다. 작은 그림을 가까이 확대할 때 픽셀을 그대로 두거나 섞는 선택과는 구분한다.',
    basis:'play'
  },
  '18-3':{
    game:'Shattered Pixel Dungeon (v2.5.4)',
    title:'영웅이 달릴 때 그림 한 장의 여섯 칸을 차례로 보여 준다',
    url:'https://github.com/00-Evan/shattered-pixel-dungeon/blob/v2.5.4/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/sprites/HeroSprite.java#L40-L98',
    note:'영웅이 이동하면 12×15픽셀 칸의 2번부터 7번까지를 차례로 반복해 달리는 모습을 만든다. HeroSprite는 달리기를 초당 20장으로 정하므로 여섯 장을 한 번 도는 데 0.3초가 걸린다. 공격은 13, 14, 15, 0번을 초당 15장으로 한 번만 재생한다. 대기 동작은 0번을 여러 번 적어 같은 그림을 오래 보여 준다. 갑옷 단계가 바뀌면 같은 시트의 다른 줄을 읽는다. 칸 번호와 재생 속도는 코드에서 확인한 값이며, 이동 속도가 바뀌면 sprint 함수가 달리기 간격을 조정한다.',
    basis:'dev'
  }
});

// 36장 보강: 실제 게임의 발표 수치와 분석 글. 직접 계산한 값은 note에 계산이라고 밝혔다.
Object.assign(window.atlasEvidence,{
  '36-7':{
    game:'Once Upon a Tower',
    title:'전면 광고를 누구에게 보여 줄지 원격 설정으로 나눠 시험한다',
    url:'https://firebase.google.com/case-studies/pomelo-games',
    note:'Pomelo Games의 무료 모바일 게임에 전면 광고를 넣을지 정하려고, 모두에게 보이는 조건과 일부 집단에만 보이는 조건을 비교했다. 사례 글의 “Challenge”에 Firebase Remote Config와 A/B Testing을 함께 썼다고 적혀 있다. 원격 설정은 조건별 값을 전달하고, A/B 테스트는 결과를 비교하는 역할이다. 2주 시험 뒤 광고 매출은 평균 25%, 앱 내 구매는 35% 늘었고 리텐션에는 거의 변화가 없었다고 한다. 도구를 제공하는 회사가 실은 홍보 사례이며, 실제 설정값과 표본 수는 공개하지 않았다.',
    basis:'dev'
  },
  '36-8':{
    game:'Candy Crush Saga',
    title:'2013년 12월, 하루 평균 9,300만 명이 플레이했다',
    url:'https://www.goodmorningamerica.com/news/story/candy-crush-maker-key-differences-zynga-22563927',
    note:'King이 상장을 신청하며 공개한 수치를 전한 기사다. 본문에서 2013년 12월 Candy Crush Saga의 평균 일간 활성 이용자가 9,300만 명이고, 회사 전체는 1억 2,800만 명이라는 문장을 확인할 수 있다. 한 달 동안의 일별 이용자 수를 평균한 값이므로, 그달에 한 번이라도 플레이한 사람의 수와는 다르다. 실제로 같은 수치를 “지난달 플레이한 사람”이라고 옮긴 기사도 있어 기간을 확인해야 한다. 다운로드 수나 동시 접속자 수로 읽어서도 안 된다. 당시 수치이며 현재 규모를 뜻하지 않는다. 상장 신청서 원문은 열지 못해 기사로 확인했다.',
    basis:'analysis'
  },
  '36-9':{
    game:'Minecraft',
    title:'판매량 2억 장과 월간 이용자 1억 2,600만 명을 따로 발표한다',
    url:'https://news.xbox.com/en-us/2020/05/18/minecraft-connecting-more-players-than-ever-before/',
    note:'2020년 5월 공식 글은 누적 판매량이 2억 장을 넘었고 매달 1억 2,600만 명이 플레이한다고 한 문장에 적었다. 앞의 수는 출시 뒤 계속 쌓인 판매량이고, 뒤의 수는 한 달이라는 기간에 활동한 사람의 규모다. 예전에 샀지만 그달에 접속하지 않은 사람은 월간 이용자에 들어가지 않는다. 발표문에는 달력상 한 달인지 최근 30일인지, 여러 기기를 쓰는 사람을 어떻게 세는지가 나오지 않는다. 다른 게임의 월간 이용자와 비교하려면 이 기준부터 확인해야 한다.',
    basis:'dev'
  },
  '36-11':{
    game:'Counter-Strike',
    title:'인기 서버의 접속은 대부분 짧고 99% 이상이 2시간 안에 끝났다',
    url:'https://static.usenix.org/events/imc05/tech/full_papers/chambers/chambers_html/node5.html',
    note:'연구진은 이용자가 몰리는 Counter-Strike 서버의 기록에서 접속별 지속 시간을 뽑았다. 논문의 “Gamers have short attention spans”와 그림 2를 보면 짧게 하고 나가는 접속이 많고, 시간이 길어질수록 수가 급히 줄어든다. 전체의 99% 이상은 2시간 미만이었다. 이런 분포에서는 평균 하나만 보면 짧은 접속이 많다는 사실을 놓칠 수 있어 중앙값과 분포를 함께 봐야 한다. 서버 한 곳의 접속 시간이므로 다른 서버로 옮겨 계속한 시간은 이어지지 않는다. 게임 한 판의 길이나 전체 이용자의 하루 플레이 시간과도 다르다.',
    basis:'analysis'
  },
  '36-13':{
    game:'EVE Online',
    title:'한 해에 새로 시작한 60만 명을 묶어 7일 뒤를 본다',
    url:'https://www.pcgamer.com/eve-online-to-implement-grief-counselling-when-new-players-lose-their-first-ship/',
    note:'전년도에 EVE Online을 새로 시작한 약 60만 명 가운데 7일 넘게 플레이한 사람은 10% 정도였다. CCP 대표의 팬페스트 기조연설을 다룬 기사 첫 부분에 나온다. “지난해 시작한 신규 이용자”라는 공통 출발점으로 사람을 묶었기 때문에 이후 변화를 같은 기준에서 볼 수 있다. 오래 즐긴 이용자까지 섞으면 신규 이용자가 초반에 떠나는 문제가 가려진다. 1년치를 한 집단으로 묶은 수치라 월별 차이나 업데이트 전후의 변화는 알 수 없다. 첫 함선을 잃은 일이 이탈의 원인이라는 점도 이 수치만으로 증명되지는 않는다.',
    basis:'analysis'
  },
  '36-14':{
    game:'Cookie Cats',
    title:'설치 1일 뒤 44.5%, 7일 뒤 18.6%가 돌아왔다',
    url:'https://github.com/ryanschaub/Mobile-Games-A-B-Testing-with-Cookie-Cats/blob/ad75e91cd0d5a6e6ca2197e4d8f2ed65a2994e54/cookie_cats.csv',
    note:'고양이에게 과자를 먹이는 퍼즐 게임의 실험 데이터에는 이용자 90,189명이 한 줄씩 들어 있다. retention_1과 retention_7은 설치 1일 뒤와 7일 뒤에 다시 플레이했는지를 나타낸다. True를 직접 세어 전체 인원으로 나누면 각각 44.5%와 18.6%다. 분모는 두 경우 모두 처음 설치한 90,189명이며, 1일 뒤 돌아온 사람만 7일 뒤 계산의 분모로 쓰면 안 된다. 널리 쓰이는 공개 실습 데이터의 사본으로 계산했다. 수집 시기가 적혀 있지 않아 현재 게임의 리텐션으로 볼 수는 없다.',
    basis:'analysis'
  },
  '36-15':{
    game:'Cuphead',
    title:'첫 보스부터 엔딩까지 도전 과제 달성률이 단계별로 줄어든다',
    url:'https://steamcommunity.com/stats/268910/achievements',
    note:'Steam의 전체 달성률을 진행 순서로 놓으면 보스 한 명 격파 76.5%, 첫째 섬 완료 53.2%, 둘째 섬 31.3%, 셋째 섬 22.0%, 카지노 18.6%, 보통 난이도 엔딩 17.6%로 이어진다. 페이지에서 Taking Names, 각 Inkwell Isle 완료, Casino Night, Souls Saved를 차례로 찾으면 된다. 어느 구간에서 사람이 많이 줄어드는지 보여 주는 퍼널로 읽을 수 있다. 2027년 1월 2일에 확인한 누적값이며 계속 바뀐다. 아직 플레이 중인 사람도 포함하고 단계별 제한 시간이 없어, 기간을 정해 추적한 정식 퍼널과는 다르다.',
    basis:'analysis'
  },
  '36-16':{
    game:'Portal',
    title:'실험실을 벗어나기 전에는 많이 줄고, 그 뒤에는 거의 끝까지 간다',
    url:'https://steamcommunity.com/stats/400/achievements',
    note:'Steam 전체 달성률은 포털건 완성 80.9%, 파티 호송 자세 선택 55.4%, 게임 완료 52.1%다. 페이지에서는 Lab Rat, Partygoer, Heartbreaker로 표시된다. 앞 단계를 분모로 계산하면 첫 구간에서 31.5%가 줄고, 다음 구간에서는 6.0%만 줄어든다. 80.9에서 55.4를 빼서 나온 25.5는 퍼센트포인트 차이이며 이탈률과 다르다. 2027년 1월 2일의 누적값으로 계산했다. 잠시 쉬는 사람도 포함하고 관찰 기간이 없으므로 영구 이탈률로 볼 수 없다. 줄어든 이유도 이 숫자만으로는 알 수 없다.',
    basis:'analysis'
  },
  '36-17':{
    game:'World of Warcraft',
    title:'유료 가입자 1,200만 명에 누구를 포함했는지 밝힌다',
    url:'https://www.gamedeveloper.com/game-platforms/-i-world-of-warcraft-i-reaches-12-million-subscribers-worldwide',
    note:'2010년 10월 Blizzard는 가입자가 1,200만 명을 넘었다고 발표했다. 기사에 실린 기준에는 이용료를 낸 사람과 유효한 선불 카드를 가진 사람이 들어간다. 게임을 사고 첫 무료 한 달을 쓰는 사람, 최근 30일 안에 PC방에서 접속한 사람도 포함된다. 따라서 이 수를 그달에 직접 결제한 고유 이용자 수로 그대로 옮길 수는 없다. 결제 이용자 수를 발표하거나 비교할 때 결제 시점, 무료 기간, PC방 이용을 어떻게 세는지가 결과를 바꾼다는 점을 보여 주는 사례다.',
    basis:'dev'
  },
  '36-18':{
    game:'Angry Birds 2 등 Rovio 상위 5개 게임',
    title:'월간 이용자 1,740만 명 중 결제자는 38만 5천 명이다',
    url:'https://www.rovio.com/wp-content/uploads/2024/02/Rovio-Q3-2022_interim-report.pdf#page=8',
    note:'Rovio의 2022년 3분기 보고서 7쪽에는 상위 5개 게임의 월간 이용자 1,740만 명과 월간 고유 결제자 38만 5천 명이 나온다. 결제자를 이용자로 나누면 약 2.2%다. 이 비율은 회사가 발표한 값이 아니라 두 수치로 직접 계산한 것이다. Angry Birds 2는 그중 매출이 가장 큰 게임이지만 단독 결제 전환율은 공개되지 않았다. 한 사람이 두 게임을 하면 월간 이용자에 두 번 들어간다는 정의가 부록에 있고, 결제자는 확인할 수 있는 결제 수단만 센다. 그래서 정확한 개인 비율이라기보다 근삿값이다.',
    basis:'analysis'
  },
  '36-19':{
    game:'Angry Birds 2 등 Rovio 상위 5개 게임',
    title:'분기 매출을 월간 이용자로 나누면 한 달 약 1.18유로다',
    url:'https://www.rovio.com/wp-content/uploads/2024/02/Rovio-Q3-2022_interim-report.pdf#page=9',
    note:'2022년 3분기 상위 5개 게임의 총결제액은 6,160만 유로, 월간 이용자는 평균 1,740만 명이었다. 석 달 금액을 3으로 나눈 뒤 이용자 수로 나누면 한 사람당 월 약 1.18유로다. 이 값은 7~8쪽의 수치로 직접 계산했으며 Rovio가 발표한 지표는 아니다. 총결제액에는 앱 내 구매와 광고가 모두 들어가고, 분모에는 돈을 쓰지 않은 사람도 들어간다. 석 달 금액을 그대로 나누면 월 기준보다 세 배 커지므로 기간을 맞춰야 한다. Angry Birds 2 한 게임만의 값은 아니다.',
    basis:'analysis'
  },
  '36-20':{
    game:'Angry Birds 2 등 Rovio 상위 5개 게임',
    title:'결제한 사람만 놓고 보면 한 달 평균 46.3유로를 썼다',
    url:'https://www.rovio.com/wp-content/uploads/2024/02/Rovio-Q3-2022_interim-report.pdf#page=8',
    note:'같은 보고서는 상위 5개 게임의 결제자당 월평균 매출을 46.3유로로 발표했다. 부록의 정의는 한 달 앱 내 구매액을 그달의 고유 결제자 수로 나눈 값이다. 전체 이용자로 나눠 계산한 월 1.18유로와 차이가 큰 까닭은 분모에서 결제하지 않은 사람이 빠지기 때문이다. 분자도 달라서 여기에는 광고 매출이 들어가지 않는다. 평균이므로 대부분의 결제자가 46유로 안팎을 썼다는 뜻은 아니다. 2021년에 인수한 Ruby Games는 이 지표에서 제외했고, 게임별 값은 공개하지 않았다.',
    basis:'dev'
  },
  '36-21':{
    game:'Angry Birds 2 등 Rovio 상위 5개 게임',
    title:'하루 이용자 한 명이 평균 22센트의 매출을 만든다',
    url:'https://www.rovio.com/wp-content/uploads/2024/02/Rovio-Q3-2022_interim-report.pdf#page=8',
    note:'2022년 3분기 상위 5개 게임의 일간 이용자당 매출은 0.22유로였다. 직전 분기의 0.20유로보다 올랐지만 일간 이용자는 330만 명에서 310만 명으로 줄었다. 1인당 값이 올랐다고 이용자까지 늘어난 것은 아니라는 점을 함께 볼 수 있다. 부록은 분기 총결제액을 날짜 수와 평균 일간 이용자 수로 차례로 나눈다고 정의한다. 6,160만 유로를 92일과 310만 명으로 나누면 약 0.216유로여서 발표값과 맞는다. 광고와 앱 내 구매를 합친 값이며 한 게임의 수치는 아니다.',
    basis:'dev'
  },
  '36-22':{
    game:'Destiny (2014)',
    title:'무기와 전투 방식으로 이용자를 다섯 집단으로 나눈다',
    url:'https://kotaku.com/a-fascinating-study-on-destiny-player-behavior-1788837515',
    note:'같은 직업을 골라도 싸우는 방식은 다르다. 기사에 소개된 연구는 번지가 제공한 기록으로 PvE 이용자를 다섯 집단으로 나눴다. 초당 피해량이 높은 무기를 쓰는 집단이 23.5%, 근접전 중심이 22.9%, 한자리에서 저격하는 집단이 18.8%다. 움직이며 쏘는 집단은 18.1%, 무기를 자주 바꾸는 집단은 16.7%다. 게임 속 직업이 아니라 실제 행동을 조건으로 묶었다는 점이 핵심이다. 비율은 확장팩 Rise of Iron 이전 표본의 결과다. 번지가 이 구분을 운영이나 보상 대상 선정에 썼다는 뜻은 아니며, 논문 대신 기사로 확인했다.',
    basis:'analysis'
  },
  '36-26':{
    game:'Foldit',
    title:'신규 이용자를 여덟 가지 튜토리얼 중 하나에 무작위로 보낸다',
    url:'https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf',
    note:'단백질을 접는 퍼즐 게임 Foldit에 처음 온 사람은 여덟 가지 튜토리얼 조건 가운데 하나를 받았다. 논문의 “Metrics” 다음 설명에서 신규 이용자만 대상으로 삼고 기존 이용자는 분석에서 뺐다는 점을 볼 수 있다. 조건 목록은 표 2에 있다. 먼저 실험 대상을 고르고, 그 안에서 조건별로 사람을 나누는 두 단계가 드러난다. 약 2주 동안 Foldit 이용자 9,743명의 자료를 모았다. 조건마다 몇 퍼센트를 배정했는지는 본문에 적혀 있지 않으므로 똑같이 12.5%씩이었다고 단정하지 않는다.',
    basis:'dev'
  },
  '36-28':{
    game:'Cookie Cats',
    title:'반반 배정이라면 44,700명과 45,489명의 차이는 드문 편이다',
    url:'https://github.com/ryanschaub/Mobile-Games-A-B-Testing-with-Cookie-Cats/blob/ad75e91cd0d5a6e6ca2197e4d8f2ed65a2994e54/cookie_cats.csv',
    note:'진행을 막는 관문을 30레벨에 둔 집단은 44,700명, 40레벨에 둔 집단은 45,489명이다. 50 대 50 배정을 의도했다고 가정하고 카이제곱 검정을 직접 계산하면 통계량은 6.90, p값은 약 0.0086이다. 기준을 0.01로 잡으면 표본 비율을 점검하라는 경고가 뜨고, 더 엄격한 0.001로 잡으면 뜨지 않는다. 비율로는 49.6%와 50.4%여서 눈으로만 보면 지나치기 쉽다. 데이터에 의도한 배정 비율이 적혀 있지 않으므로 오류가 있었다고 확정할 수는 없다. 배정 기록과 누락 여부를 확인할 출발점으로 봐야 한다.',
    basis:'analysis'
  },
  '36-29':{
    game:'Cookie Cats',
    title:'관문 위치에 따른 7일 리텐션 차이를 구간으로 나타낸다',
    url:'https://github.com/ryanschaub/Mobile-Games-A-B-Testing-with-Cookie-Cats/blob/ad75e91cd0d5a6e6ca2197e4d8f2ed65a2994e54/cookie_cats.csv',
    note:'7일 리텐션은 관문이 30레벨일 때 19.0%, 40레벨일 때 18.2%다. 두 비율의 차이 0.82퍼센트포인트에 정규 근사를 적용하면 95% 신뢰구간은 약 0.31~1.33퍼센트포인트다. 구간에 0이 없어 30레벨 쪽이 높다는 해석과 맞는다. 1일 리텐션의 차이는 0.59퍼센트포인트이고 구간은 −0.06~1.24퍼센트포인트로 0을 포함한다. 모두 공개 데이터에서 직접 계산했다. 참값이 이 구간에 있을 확률이 95%라는 뜻은 아니다. 두 집단의 인원 차이에 점검할 부분이 있으므로 배정이 올바르다는 전제도 함께 확인해야 한다.',
    basis:'analysis'
  }
});
