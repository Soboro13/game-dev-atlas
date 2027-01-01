window.atlasEvidence=window.atlasEvidence||{};
Object.assign(window.atlasEvidence,{
  '7-14':{
    game:'Cyberpunk 2077',title:'오버드라이브 모드의 야간 거리에서 노면의 빛 비교하기',
    url:'https://intro-to-restir.cwyman.org/presentations/2023ReSTIR_Course_Cyberpunk_2077_Integration.pdf#page=20',
    note:'나이트 시티의 거리에서는 한 픽셀에 영향을 줄 광원을 고를 때 이전 프레임과 이웃 픽셀이 골라 둔 표본도 후보로 쓴다. 발표 자료의 Steps 2–4에서 두 재사용 단계를 확인하고, 20쪽에서 같은 노면의 Single Frame과 Denoised를 비교해 보자. 두 화면 모두 이미 ReSTIR를 쓴다. 입자 차이만으로 표본 재사용의 효과를 따로 잴 수는 없다.',
    basis:'dev'
  },
  '7-15':{
    game:'Quake II RTX',title:'벽을 비출 여러 조명 중 어느 것을 더 자주 뽑을까',
    url:'https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/src/refresh/vkpt/shader/light_lists.h#L233-L345',
    note:'벽의 한 점에서 볼 때 더 넓고 밝게 보이는 발광면은 다른 조건이 같으면 더 자주 뽑힌다. sample_polygonal_lights에서 보이는 면적과 휘도를 반영한 가중치가 light_masses에 쌓이는 부분과 마지막의 light_color /= pdf를 함께 보자. 자주 뽑힌 광원의 빛을 과대평가하지 않도록 선택 확률로 나눈다. 가장 밝은 등만 고르면 다른 등의 빛이 빠진다.',
    basis:'dev'
  },
  '7-16':{
    game:'Quake II RTX',title:'표면에서 광원까지 직접 광선을 보내 가림 판정하기',
    url:'https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/src/refresh/vkpt/shader/path_tracer_rgen.h#L655-L766',
    note:'복도 바닥이 조명을 직접 받는지 계산할 때는 바닥에서 선택한 광원 위의 점까지 별도로 광선을 보낸다. get_direct_illumination에서 pos_on_light가 get_shadow_ray의 목적지가 되고, trace_shadow_ray 결과가 가시성에 곱해진다. 중간에 불투명한 벽이 있으면 그 광원의 직접광이 막힌다. 다른 벽을 거쳐 들어오는 간접광은 이 검사로 판정할 수 없다.',
    basis:'dev'
  },
  '7-17':{
    game:'Portal with RTX',title:'시험실에서 여러 번 반사되는 빛의 추적을 언제 멈출까',
    url:'https://github.com/NVIDIAGameWorks/dxvk-remix/blob/fd5615daa85c9710af4ceeeadaba1296958ce308/src/dxvk/shaders/rtx/algorithm/integrator_indirect.slangh#L963-L1021',
    note:'시험실 벽에서 여러 번 튕기는 간접광을 예로 들어 이 게임에 쓰인 RTX Remix의 공개 코드를 읽어 보자. 러시안룰렛을 적용할 때 난수 continueSample이 생존 확률 이상이면 추적을 끝낸다. 예를 들어 생존 확률이 절반이면 살아남은 경로의 기여량은 두 배로 보정한다. 최대 반사 횟수는 별도로 검사한다. 예시 확률은 출시판 설정값이 아니다.',
    basis:'analysis'
  },
  '7-13':{
    game:'Phasmophobia',title:'손전등이 직접 닿지 않는 방 구석의 밝기 비교하기',
    url:'https://steamcommunity.com/games/739630/announcements/detail/3883856311529290905?l=english',
    note:'조사 중 벽에 손전등을 비추고 빛이 직접 닿지 않는 구석을 보자. v0.9.4.0 공지의 Journal 항목은 SSGI가 반사된 빛을 흉내 내 그림자를 덜 어둡게 만든다고 설명한다. 화면 속 표면에서 튕긴 빛의 효과를 비교하려면 시점과 눈의 밝기 적응 설정을 고정하고 SSGI만 바꿔 보자. 이 업데이트에서는 주변광과 창문으로 들어오는 빛도 함께 바뀌었다.',
    basis:'dev'
  },
  '7-21':{
    game:'The Callisto Protocol',title:'직접 본 등과 반사면에 비친 등의 빛 분포 맞추기',
    url:'https://advances.realtimerendering.com/s2023/SIGGRAPH2023-Advances-The-Rendering-of-The-Callisto-Protocol-JimenezPetersen.pdf#page=292',
    note:'교도소의 조명이 벽에 만드는 밝고 어두운 무늬는 반사면에서 보아도 같은 방향으로 퍼져야 한다. 제작진은 292쪽 Raytraced Reflections에서 일반 화면과 광선 추적 반사에 같은 IES 배광 정보를 적용하는 이유를 설명한다. IES는 등에서 어느 방향으로 얼마나 강한 빛이 나오는지 나타낸다. 앞쪽 290~291쪽은 화면 정보 재사용 비교라서 IES만의 효과를 보여 주지는 않는다.',
    basis:'dev'
  },
  '7-22':{
    game:'Detroit: Become Human',title:'Night of the Long Knives에서 구역별로 광원 추리기',
    url:'https://media.gdcvault.com/gdc2018/presentations/Marchalot_Ronan_ClusteredRenderingAnd.pdf#page=54',
    note:'이 레벨에는 일반 광원 124개와 이미지 기반 광원 32개가 함께 등장한다. 제작진은 카메라가 보는 공간을 깊이까지 나눠 각 칸에 영향을 줄 광원을 미리 추렸다. 48~54쪽 Fill clusters의 교차 검사와 두 단계 격자를 본 뒤 60쪽의 측정 장면을 확인하자. 이 숫자는 장면 전체의 광원 수다. 픽셀마다 156개를 모두 계산한다는 뜻은 아니다.',
    basis:'dev'
  },
  '8-9':{
    game:'Call of Duty: WWII',title:'물웅덩이 위 상자 곁에서 반사광이 얼마나 사라지는지 보기',
    url:'https://advances.realtimerendering.com/s2018/MaterialAdvancesInWWII-course_notes.pdf#page=22',
    note:'상자가 주변 빛을 가리면 바로 옆 물 표면에 비치는 환경광도 줄어든다. 그림 20의 왼쪽은 반사광이 과하게 사라지고 오른쪽은 너무 많이 남는다. 4.7절에 따르면 플레이어가 비스듬히 내려다보는 총기가 지나치게 어두워져 광택과 시선 각도에 따라 보정한 오른쪽 방식을 출시판에 썼다. 물웅덩이에서는 그 보정의 단점이 드러난다.',
    basis:'dev'
  },
  '8-10':{
    game:'Call of Duty: WWII',title:'물체가 자기 표면을 가릴 때 빛이 들어올 방향 찾기',
    url:'https://advances.realtimerendering.com/s2018/MaterialAdvancesInWWII-course_notes.pdf#page=14',
    note:'물체의 오목한 부분에서는 표면이 향하는 쪽과 주변 빛이 들어오기 쉬운 쪽이 다를 수 있다. 제작진은 14쪽에서 물체 자체에 가리지 않는 방향을 정점별 벤트 노멀로 기록한다고 설명한다. 이어지는 4.1절의 높이 맵은 재질 무늬가 만드는 작은 굴곡을 따로 다루기 위한 것이다. 정점 사이의 미세한 홈까지 벤트 노멀 하나로 표현하지는 않는다.',
    basis:'dev'
  },
  '7-18':{
    game:'DOOM Eternal',title:'이동하는 물체의 부드러운 밝기와 반짝이는 반사 구별하기',
    url:'https://advances.realtimerendering.com/s2025/content/SOUSA_SIGGRAPH_2025_Final.pdf#page=8',
    note:'이동하는 물체가 받는 간접광 중 표면 전체에 부드럽게 퍼지는 빛은 정점마다 가까운 프로브 여덟 개의 값을 섞어 구한다. 반짝이는 부분에는 아티스트가 지정한 위치에서 주변을 담은 큐브맵을 쓴다. 8쪽의 Irradiance Volumes와 Reflection Probes를 비교하자. 여덟 개를 섞는다는 설명은 앞쪽의 확산광에만 해당한다.',
    basis:'dev'
  },
  '7-19':{
    game:'Forza Motorsport 4',title:'베르네 알프스에서 여러 노출로 찍은 사진을 차체 조명에 쓰기',
    url:'https://godisageek.com/2011/09/interview-turn-10-creative-director-dan-greenawalt-forza-4-working-title/',
    note:'베르네 알프스 트랙의 밝은 하늘과 그늘진 산이 차체에 어떤 밝기 차이를 만드는지 살펴보자. 디렉터 댄 그리너월트는 Bernese Alps 촬영에 관한 답변에서 여러 노출로 찍은 사진을 HDR 조명 지도로 만들어 IBL에 썼다고 설명한다. 배경 사진에 담긴 방향별 밝기가 조명 계산에 쓰인 사례다. 실시간으로 주변을 다시 촬영한다는 뜻은 아니다.',
    basis:'dev'
  },
  '7-20':{
    game:'The Order: 1886',title:'등불의 크기를 어느 단계에서 조명에 반영했을까',
    url:'https://blog.selfshadow.com/publications/s2015-shading-course/rad/s2015_pbs_rad_slides.pdf#page=78',
    note:'등불이 주변을 비추는 모습을 미리 계산할 때 제작진은 구형·원판형·사각형처럼 빛이 나오는 면에 크기가 있는 광원을 썼다. 78쪽 Local Lights in The Order에서 오른쪽의 등기구와 왼쪽의 광원 목록을 대조해 보자. 플레이 중에는 주로 점광원과 스포트라이트를 썼다. 화면에 보이는 등갓의 크기만으로 실시간 광원 형태를 판단하기는 어렵다.',
    basis:'dev'
  },
  '7-25':{
    game:'Quake II RTX',title:'태양 쪽과 그 옆 하늘을 바라볼 때 달라지는 빛',
    url:'https://github.com/NVIDIA/Q2RTX/blob/f2526e9a165949f66e91e82f0d63aa7bb2567b4d/src/refresh/vkpt/shader/physical_sky.comp#L378-L410',
    note:'야외에서 태양을 바라보면 대기에서 흩어진 빛 위에 태양 원반의 강한 빛이 더해진다. physical_sky.comp의 GetSkyRadiance는 시선과 태양 방향을 받아 대기의 산란과 투과를 반영한다. 이어서 시선이 태양과 얼마나 일치하는지에 따라 sun_direct_radiance를 더한다. 구름을 그리는 경우에는 그 뒤에 구름의 산란과 투과를 따로 합성한다.',
    basis:'dev'
  },
  '8-2':{
    game:'SuperTuxKart',title:'카트 가까이와 트랙 끝의 햇빛 그림자 이어 붙이기',
    url:'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/data/shaders/sunlightshadow.frag#L125-L150',
    note:'트랙을 달리며 멀리 있던 그림자에 다가가면 참조하는 그림자 지도가 바뀐다. 셰이더는 카메라 기준 깊이인 xpos.z를 경계값과 비교해 0~3번 지도 중 하나를 고른다. blend_start를 지나면 mix로 이웃 구간의 결과를 섞어 경계를 완화한다. 가장 먼 구간의 끝에서는 다음 지도 대신 그림자가 없는 밝기로 넘어간다.',
    basis:'dev'
  },
  '8-7':{
    game:'SuperTuxKart',title:'경사진 트랙이 자기 그림자로 얼룩지지 않게 하는 보정',
    url:'https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/data/shaders/sunlightshadow.frag#L104-L128',
    note:'햇빛이 비스듬히 닿는 경사로에서는 깊이 오차로 노면이 자기 자신을 가린 것처럼 판정될 수 있다. getShadowFactor에 넘기는 위치를 보면 빛 방향 보정값 lbias와 표면 기울기에 따른 nbias가 더해진다. 옆 구간은 같은 nbias에 다른 크기의 텍셀 값을 곱한다. 그림자 검사 위치만 조정하므로 카트가 달리는 경사면 자체는 움직이지 않는다.',
    basis:'dev'
  },
  '9-1':{
    game:'Horizon Zero Dawn',title:'같은 기계의 금속판을 다른 각도에서 바라보기',
    url:'https://80.lv/articles/horizon-zero-dawn-interview-with-the-team',
    note:'기계의 금속판에 햇빛이 닿을 때 카메라를 돌리면 유독 밝게 빛나는 부분이 옮겨 간다. 입사 방향과 관찰 방향에 따라 표면이 빛을 얼마나 반사하는지 나타내는 함수가 BRDF다. 인터뷰의 Lighting 절에서 조명 팀장은 재질의 표현 범위를 넓히려고 GGX를 채택했다고 밝혔다. 화면에서 반짝임이 움직인다는 사실만으로는 어떤 반사 모델을 썼는지 알 수 없다.',
    basis:'dev'
  }
});
