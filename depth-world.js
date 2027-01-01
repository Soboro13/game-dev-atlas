/* 심화 개념과 개발 문서. 출처 객체는 같은 자료를 가리키는 항목끼리 공유한다. */
(() => {
  const sources = {
    filament: { title: "Google Filament · Physically Based Rendering", url: "https://google.github.io/filament/main/filament.html" },
    skin: { title: "NVIDIA GPU Gems 3 · Advanced Techniques for Realistic Real-Time Skin Rendering", url: "https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-14-advanced-techniques-realistic-real-time-skin" },
    material: { title: "Godot 4.5 · Standard Material 3D", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/standard_material_3d.html" },
    volumeMat: { title: "Khronos · KHR_materials_volume", url: "https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md" },
    iri: { title: "Khronos · KHR_materials_iridescence", url: "https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_iridescence/README.md" },
    glass: { title: "Pharr et al. · Specular Reflection and Transmission", url: "https://www.pbr-book.org/4ed/Reflection_Models/Specular_Reflection_and_Transmission" },
    gltf: { title: "Khronos · glTF 2.0 specification", url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html" },
    tess: { title: "Microsoft · Tessellation stages", url: "https://learn.microsoft.com/en-us/windows/win32/direct3d11/direct3d-11-advanced-stages-tessellation" },
    bomb: { title: "NVIDIA GPU Gems · Texture Bombing", url: "https://developer.nvidia.com/gpugems/gpugems/part-iii-materials/chapter-20-texture-bombing" },
    decal: { title: "Godot 4.5 · Using decals", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/using_decals.html" },
    wear: { title: "Adobe Substance 3D Painter · Curvature generator", url: "https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/effects/generators/curvature" },
    water: { title: "Sébastien Lagarde · Water drop 3a, physically based wet surfaces", url: "https://seblagarde.wordpress.com/2013/03/19/water-drop-3a-physically-based-wet-surfaces/" },
    yotei: { title: "Sucker Punch · Ghost of Yōtei tech deep dive", url: "https://blog.playstation.com/2025/10/23/ghost-of-yotei-tech-deep-dive/" },
    uv: { title: "Blender Manual · UV tools", url: "https://docs.blender.org/manual/en/latest/modeling/meshes/uv/editing.html" },
    vt: { title: "Epic Games · Streaming Virtual Texturing", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/streaming-virtual-texturing-in-unreal-engine" },
    scan: { title: "Unity Technologies · De-Lighting Tool", url: "https://github.com/Unity-Technologies/DeLightingTool" },
    layers: { title: "Epic Games · Landscape Materials", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-materials-in-unreal-engine" },
    ssr: { title: "AMD FidelityFX · Stochastic Screen-Space Reflections", url: "https://gpuopen.com/manuals/fidelityfx_sdk/techniques/stochastic-screen-space-reflections/" },
    hybrid: { title: "AMD FidelityFX · Hybrid Reflections Sample", url: "https://gpuopen.com/manuals/fidelityfx_sdk/samples/hybrid-reflections/" },
    lumen: { title: "Epic Games · Lumen Technical Details", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine" },
    planar: { title: "Epic Games · Planar Reflections", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine" },
    probe: { title: "Unity · Advanced Reflection Probe Features", url: "https://docs.unity3d.com/Manual/AdvancedRefProbe.html" },
    sky: { title: "Epic Games · Sky Atmosphere", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/sky-atmosphere-component-in-unreal-engine" },
    transmit: { title: "Pharr et al. · Transmittance", url: "https://www.pbr-book.org/4ed/Volume_Scattering/Transmittance" },
    fog: { title: "Godot 4.5 · Volumetric fog and fog volumes", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/volumetric_fog.html" },
    medium: { title: "Pharr et al. · Volume Scattering Processes", url: "https://www.pbr-book.org/4ed/Volume_Scattering/Volume_Scattering_Processes" },
    cloud: { title: "Guerrilla · Horizon Forbidden West Burning Shores cloud rendering", url: "https://blog.playstation.com/2023/03/29/pushing-the-envelope-achieving-next-level-clouds-in-horizon-forbidden-west-burning-shores/" },
    height: { title: "Epic Games · Exponential Height Fog", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/exponential-height-fog-in-unreal-engine" },
    rain: { title: "NVIDIA · Rain SDK white paper", url: "https://developer.download.nvidia.com/SDK/10/direct3d/Source/rain/doc/RainSDKWhitePaper.pdf" },
    wetRain: { title: "Sébastien Lagarde · Water drop 2b, dynamic rain and its effects", url: "https://seblagarde.wordpress.com/2013/01/03/water-drop-2b-dynamic-rain-and-its-effects/" },
    sea: { title: "Rare · The Technical Art of Sea of Thieves", url: "https://history.siggraph.org/wp-content/uploads/2022/09/2018-Talks-Ang_The-Technical-Art-of-Sea-of-Thieves.pdf" },
    blcolor: { title: "Blender 4.5 Manual · Color Management", url: "https://docs.blender.org/manual/en/4.5/render/color_management.html" },
    aces: { title: "Academy Color Encoding System · Output Transforms", url: "https://docs.acescentral.com/system-components/output-transforms/" },
    exposure: { title: "Epic Games · Auto Exposure", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/auto-exposure-in-unreal-engine" },
    env: { title: "Godot 4.5 · Environment and post-processing", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/environment_and_post_processing.html" },
    post: { title: "Epic Games · Post Process Effects", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/post-process-effects-in-unreal-engine" },
    camera: { title: "Unity · HDRP Camera", url: "https://docs.unity.cn/Packages/com.unity.render-pipelines.high-definition@10.2/manual/HDRP-Camera.html" },
    focus: { title: "Epic Games · Cinematic Depth of Field", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/cinematic-depth-of-field-in-unreal-engine" },
    motion: { title: "Epic Games · Setting Up Motion Blur", url: "https://dev.epicgames.com/documentation/unreal-engine/setting-up-motion-blur?lang=en-US" },
    lens: { title: "Blender Manual · Lens Distortion Node", url: "https://docs.blender.org/manual/en/latest/compositing/types/transform/lens_distortion.html" },
    vig: { title: "Unity Post-processing · Vignette", url: "https://docs.unity3d.com/Packages/com.unity.postprocessing@3.2/manual/Vignette.html" },
    grain: { title: "Unity Post-processing · Grain", url: "https://docs.unity3d.com/Packages/com.unity.postprocessing@3.2/manual/Grain.html" },
    halation: { title: "Dehancer · Halation", url: "https://www.dehancer.com/learn/article/halation" },
    taa: { title: "Yang et al. · A Survey of Temporal Antialiasing Techniques", url: "https://www.leiy.cc/publications/TAA/TemporalAA.pdf" },
    fsr: { title: "AMD · FidelityFX Super Resolution 2", url: "https://gpuopen.com/manuals/fidelityfx_sdk/techniques/super-resolution-temporal/" },
    aa: { title: "Godot 4.5 · 3D antialiasing", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/3d_antialiasing.html" },
    svgf: { title: "Schied et al. · Spatiotemporal Variance-Guided Filtering", url: "https://research.nvidia.com/labs/rtr/publication/schied2017spatiotemporal/" },
    reconstruction: { title: "NVIDIA · DLSS 3.5 Ray Reconstruction", url: "https://www.nvidia.com/en-eu/geforce/news/nvidia-dlss-3-5-ray-reconstruction/" },
    mip: { title: "Pharr et al. · Image Texture", url: "https://www.pbr-book.org/4ed/Textures_and_Materials/Image_Texture" },
    noise: { title: "NVIDIA · Rendering in Real Time with Spatiotemporal Blue Noise", url: "https://developer.nvidia.com/blog/rendering-in-real-time-with-spatiotemporal-blue-noise-textures-part-1/" },
    nanite: { title: "Epic Games · Nanite Virtualized Geometry", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine" },
    mesh: { title: "Microsoft DirectX · Mesh Shader Specification", url: "https://microsoft.github.io/DirectX-Specs/d3d/MeshShader.html" },
    coverage: { title: "Microsoft · Configuring Blending Functionality", url: "https://learn.microsoft.com/en-us/windows/win32/direct3d11/d3d10-graphics-programming-guide-blend-state" },
    oit: { title: "McGuire & Bavoil · Weighted Blended Order-Independent Transparency", url: "https://jcgt.org/published/0002/02/09/paper.pdf" },
    guides: { title: "AMD · TressFX 5.0 Developer Guide", url: "https://gpuopen.com/download/TressFX5.0_DeveloperGuide.pdf" },
    hair: { title: "AMD GPUOpen · TressFX", url: "https://gpuopen.com/tressfx/" },
    cloth: { title: "Blender Manual · Cloth physical properties", url: "https://docs.blender.org/manual/en/latest/physics/cloth/settings/physical_properties.html" },
    lod: { title: "Godot 4.5 · Mesh level of detail", url: "https://docs.godotengine.org/en/4.5/tutorials/3d/mesh_lod.html" },
    bevel: { title: "Blender Manual · Bevel modifier", url: "https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/bevel.html" },
    leaf: { title: "Epic Games · Shading Models", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/shading-models-in-unreal-engine" },
    wind: { title: "NVIDIA GPU Gems 3 · Vegetation Procedural Animation in Crysis", url: "https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-16-vegetation-procedural-animation-and-shading-crysis" },
    grass: { title: "NVIDIA GPU Gems · Rendering Countless Blades of Waving Grass", url: "https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-7-rendering-countless-blades-waving-grass" },
    poisson: { title: "Robert Bridson · Fast Poisson Disk Sampling in Arbitrary Dimensions", url: "https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf" },
    ghost: { title: "Matt Vainio · Ghost of Tsushima visual effects", url: "https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/" },
    lsystem: { title: "Prusinkiewicz & Lindenmayer · The Algorithmic Beauty of Plants", url: "https://algorithmicbotany.org/papers/abop/abop-ch1.pdf" },
    branch: { title: "Runions et al. · Modeling Trees with a Space Colonization Algorithm", url: "https://algorithmicbotany.org/papers/colonization.egwnp2007.html" },
    rvt: { title: "Epic Games · Runtime Virtual Texturing", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/runtime-virtual-texturing-in-unreal-engine" },
    erosion: { title: "SideFX Houdini · HeightField Erode", url: "https://www.sidefx.com/docs/houdini/nodes/sop/heightfield_erode.html" },
    webAudio: { title: "W3C · Web Audio API", url: "https://www.w3.org/TR/webaudio-1.0/" },
    spatial: { title: "Valve · Steam Audio, Unity integration", url: "https://valvesoftware.github.io/steam-audio/doc/unity/guide.html" },
    audio: { title: "Godot 4.5 · Audio streams", url: "https://docs.godotengine.org/en/4.5/tutorials/audio/audio_streams.html" },
    sync: { title: "Godot 4.5 · AudioStreamSynchronized", url: "https://docs.godotengine.org/en/4.5/classes/class_audiostreamsynchronized.html" },
    random: { title: "Godot 4.5 · AudioStreamRandomizer", url: "https://docs.godotengine.org/en/4.5/classes/class_audiostreamrandomizer.html" },
    audioLOD: { title: "Unity · Audio Profiler module", url: "https://docs.unity3d.com/Manual/ProfilerAudio.html" },
    adaptive: { title: "Godot 4.5 · AudioStreamInteractive", url: "https://docs.godotengine.org/en/4.5/classes/class_audiostreaminteractive.html" },
    flags: { title: "Martin Fowler · Feature Toggles", url: "https://martinfowler.com/articles/feature-toggles.html" },
    snap: { title: "Playwright · Visual comparisons", url: "https://playwright.dev/docs/test-snapshots" },
    blind: { title: "ITU-R BT.500-8 · Subjective assessment of television pictures", url: "https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.500-8-199802-S!!PDF-E.pdf" },
    look: { title: "Unity · Look Dev Views", url: "https://docs.unity.cn/560/Documentation/Manual/LookDevViewsMenus.html" },
    telemetry: { title: "Unity Analytics · Funnels", url: "https://docs.unity.com/ugs/en-us/manual/analytics/manual/funnels" },
    test: { title: "GOV.UK Service Manual · Using moderated usability testing", url: "https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing" },
    crash: { title: "Epic Games · Crash Reporting", url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/crash-reporting-in-unreal-engine" },
    bisect: { title: "Git · git bisect", url: "https://git-scm.com/docs/git-bisect" },
  };

  Object.assign(window.atlasDepth, {
    "9-1": {
      topics: [
        { name: "상반성과 에너지 보존 (Reciprocity and energy conservation)", body: "빛이 들어온 방향과 눈의 방향을 맞바꿔도 상반적인 BRDF 값은 같다. 또 한 방향에서 받은 빛을 반구 전체로 합산했을 때 입사량을 넘지 않아야 한다. 균일한 흰 조명 안에서 흰 공만 더 밝게 빛나면 에너지 예산을 점검한다." },
      ],
      sources: [sources.filament],
    },
    "9-2": {
      topics: [
        { name: "미세면 분포와 자기 가림 (GGX distribution and Smith visibility)", body: "GGX는 정반사가 눈으로 향할 미세면의 분포를 정한다. 그중 조명이나 눈에서 가려진 미세면은 가시성 항이 걸러낸다. 거친 금속을 비스듬히 볼 때 하이라이트 폭과 밝기가 함께 달라지는 이유다." },
      ],
      sources: [sources.filament],
    },
    "9-3": {
      topics: [
        { name: "백색 용광로 시험 (White furnace test)", body: "흡수 없는 흰 반사체를 모든 방향이 똑같이 흰 환경에 둔다. 단일 산란만 계산하면 표면이 거칠어질수록 배경보다 어두워질 수 있다. 다중 산란 보상 전후에 같은 거칠기에서 이 차이를 본다." },
      ],
      sources: [sources.filament],
    },
    "9-4": {
      topics: [
        { name: "코팅층 통과 에너지 (Clear-coat attenuation)", body: "광택 코팅에서 먼저 반사된 빛만큼 아래 도장에 닿는 빛이 줄어든다. 자동차 문을 스치듯 볼 때 코팅 하이라이트가 강해지는 동안 바탕색도 함께 달라지는지 비교한다." },
      ],
      sources: [sources.filament],
    },
    "9-5": {
      topics: [
        { name: "직물의 역광택 (Charlie sheen distribution)", body: "기모 원단에서는 비스듬히 볼 때 드러나는 얇은 섬유 광택을 별도 분포로 근사할 수 있다. 벨벳 구를 돌려 보면 몸통의 색과 윤곽 근처에 맺히는 부드러운 광택 띠를 구분하기 쉽다." },
      ],
      sources: [sources.filament],
    },
    "9-6": {
      topics: [
        { name: "접선 방향 거칠기 (Tangent-space roughness)", body: "표면 접선과 그에 수직인 방향에 서로 다른 거칠기를 준다. 헤어라인 금속의 결 방향만 90도 회전하면 물체와 광원이 그대로여도 길게 늘어진 반사 무늬가 함께 돈다." },
      ],
      sources: [sources.filament],
    },
    "9-7": {
      topics: [
        { name: "산란 거리와 색 (Scattering distance)", body: "옆으로 얼마나 멀리 빛이 퍼지는지는 재질과 파장에 따라 달라진다. 피부에서 붉은 성분을 더 넓게 퍼뜨리면 좁은 그림자 경계에 붉은 기운이 남지만 눈썹 무늬까지 번지면 퍼짐이 과하다." },
      ],
      sources: [sources.skin, sources.material],
    },
    "9-8": {
      topics: [
        { name: "두께에 따른 감쇠 (Volume attenuation)", body: "같은 색 유리라도 경로가 길어지는 두꺼운 병 바닥에서는 특정 파장의 빛이 더 많이 줄어든다. 얇은 목과 두꺼운 바닥을 흰 배경 앞에서 비교하면 유리색과 단순한 반투명도 차이를 구분할 수 있다." },
      ],
      sources: [sources.volumeMat],
    },
    "9-9": {
      topics: [
        { name: "광학 경로차 (Optical path difference)", body: "막의 실제 두께뿐 아니라 굴절률과 막 안에서의 진행각이 두 반사광의 경로차를 정한다. 비눗막 두께를 고정하고 카메라만 기울여도 보강되는 파장이 바뀌어 색 띠가 이동한다." },
      ],
      sources: [sources.iri],
    },
    "9-10": {
      topics: [
        { name: "정면 반사율 (Normal-incidence reflectance, F₀)", body: "공기에서 굴절률 1.5인 무색 유리를 정면으로 보면 한 경계에서 약 4%가 반사된다. 옆으로 갈수록 반사율이 높아진다. 금속에는 재료별로 색이 있는 정면 반사율을 쓸 수 있다." },
      ],
      sources: [sources.filament, sources.glass],
    },
    "9-11": {
      topics: [
        { name: "바탕색의 역할 전환 (Metallic workflow)", body: "비금속에서 바탕색은 주로 확산광의 색이다. 금속에서는 바탕색이 정반사의 색이 된다. 황색 페인트와 금을 같은 구형 조명 아래 두면 금에는 주변 광원의 모양이 황색으로 비친다." },
        { name: "거칠기 지도 (Roughness map)", body: "손이 자주 닿은 손잡이만 더 매끈하게 만들 때는 해당 영역의 거칠기를 낮춘다. 같은 금속 재질 안에서도 닳은 부분의 하이라이트는 좁고 선명해진다." },
      ],
      sources: [sources.filament],
    },
    "9-12": {
      topics: [
        { name: "접선 공간과 좌표 규약 (Tangent-space normal map)", body: "노멀 맵의 방향은 메시의 접선 기준으로 해석한다. 제작 도구와 엔진의 녹색 채널 방향이 맞지 않으면 위에서 비춘 글자 홈의 상하 음영이 뒤집힌다. 같은 조명을 회전시키며 확인한다." },
      ],
      sources: [sources.material, sources.gltf],
    },
    "9-13": {
      topics: [
        { name: "시선각에 따른 탐색 횟수 (Parallax layer count)", body: "벽을 스치듯 볼수록 높이 지도 안을 더 길게 훑는다. 이때 탐색 층이 적으면 벽돌 홈이 계단처럼 끊기고, 층을 늘리면 픽셀당 조회 횟수가 늘어난다." },
      ],
      sources: [sources.material],
    },
    "9-14": {
      topics: [
        { name: "분할 계수와 공유 변 (Tessellation factors)", body: "인접한 두 패치가 맞닿은 변을 서로 다른 자리에 쪼개면 변위 후 틈이 보일 수 있다. 카메라가 다가갈 때 두 패치가 공유하는 변의 분할 계수를 같은 기준으로 맞춘다." },
        { name: "도메인 셰이더 (Domain shader)", body: "분할기는 새 표본의 패치 좌표를 만들고 도메인 셰이더가 최종 위치를 계산한다. 돌벽의 높이 지도를 여기서 읽으면 비스듬히 본 꼭대기 윤곽도 울퉁불퉁해진다." },
      ],
      sources: [sources.tess],
    },
    "9-15": {
      topics: [
        { name: "보조 UV와 상세 마스크 (Detail UV and mask)", body: "큰 벽돌 배열에는 원래 UV를 쓰고 모래 입자에는 더 촘촘한 두 번째 좌표를 쓴다. 마스크로 줄눈을 제외하면 벽돌의 색 배치는 그대로 두고 돌 표면에만 미세한 굴곡을 넣을 수 있다." },
      ],
      sources: [sources.material],
    },
    "9-16": {
      topics: [
        { name: "로컬·월드 투영 (Local vs. world triplanar)", body: "월드 좌표로 무늬를 읽으면 나란한 두 바위 사이의 바위결을 맞추기 쉽다. 같은 바위를 들어 옮기면 무늬가 표면 위를 미끄러질 수 있다. 로컬 좌표에서는 바위를 따라 무늬도 움직인다." },
      ],
      sources: [sources.material],
    },
    "9-17": {
      topics: [
        { name: "셀 경계를 넘는 표본 (Neighbour-cell lookup)", body: "현재 셀에 속한 얼룩만 그리면 경계에서 큰 얼룩이 잘린다. 이웃 셀의 후보도 검사하고, 겹친 곳은 표본별 우선순위로 정하면 타일 경계 양쪽에서 같은 얼룩이 이어진다." },
      ],
      sources: [sources.bomb],
    },
    "9-18": {
      topics: [
        { name: "투영각 제한 (Normal fade)", body: "벽에 붙인 페인트 자국의 투영 상자가 옆면까지 닿으면 자국이 옆면에서 길게 늘어난다. 투영축과 표면 법선의 각도가 큰 부분을 희미하게 하면 벽 모서리에 묻는 범위를 줄일 수 있다." },
      ],
      sources: [sources.decal],
    },
    "9-19": {
      topics: [
        { name: "볼록·오목 곡률 마스크 (Convexity and concavity)", body: "낡은 철제 상자에서는 볼록한 턱에 벗겨진 도장을, 오목한 틈에 먼지를 배치할 수 있다. 곡률은 모양을 알려 주므로 손이 닿은 한쪽만 닳게 하려면 위치 마스크도 곱해야 한다." },
      ],
      sources: [sources.wear],
    },
    "9-20": {
      topics: [
        { name: "미세면 침수와 고인 물 (Pore filling and puddles)", body: "젖은 보도는 작은 공극이 물로 차며 반응이 달라지고, 더 깊은 웅덩이에서는 수면이 바닥 요철을 덮는다. 비가 그친 뒤 벽돌색은 여전히 어두운데 간판 윤곽이 또렷하게 비치는 곳은 어디인지 본다." },
      ],
      sources: [sources.water],
    },
    "9-21": {
      topics: [
        { name: "쌓임과 변형 기록 (Accumulation and deformation)", body: "눈이 쌓일 수 있는 위치를 정하는 일과 이미 쌓인 눈을 캐릭터가 헤쳐 나간 자국을 남기는 일은 별개다. 발이 지나간 홈과 건드리지 않은 눈더미가 다음 프레임에도 구별되는지 본다." },
      ],
      sources: [sources.yotei],
    },
    "9-22": {
      topics: [
        { name: "UV 섬의 상대 축척 (Average island scale)", body: "같은 텍스처를 쓰는 손잡이와 문짝의 UV 면적을 실제 표면적에 맞춰 정규화한다. 1m 간격의 체크 무늬를 얹으면 어느 부품만 네모가 크게 보이는지 알 수 있다. 이후의 일괄 패킹 배율은 두 부품에 함께 적용된다." },
      ],
      sources: [sources.uv],
    },
    "9-23": {
      topics: [
        { name: "페이지 지연과 밉 대체 (Page residency)", body: "카메라를 급히 돌리면 고해상도 타일 요청이 아직 처리되지 않아 먼저 준비된 거친 밉이 보일 수 있다. 순간적으로 흐렸던 간판이 몇 프레임 뒤 선명해지는지 살피면 누락과 로딩 지연을 구분하기 쉽다." },
      ],
      sources: [sources.vt],
    },
    "9-24": {
      topics: [
        { name: "촬영 조명 제거 (De-lighting)", body: "사진 색에 접힌 부분의 그림자나 촬영 장소의 빛이 남으면 엔진에서 조명을 옮긴 뒤에도 원래 그림자가 붙어 다닌다. 스캔 바위를 반대 방향에서 비추어 표면색에 굳은 그늘을 찾는다." },
      ],
      sources: [sources.scan],
    },
    "9-25": {
      topics: [
        { name: "높이 혼합의 빈 구간 (Height-blend weights)", body: "흙과 자갈의 경계에서 두 층의 높이 기여가 동시에 0에 가까우면 검은 얼룩이 생길 수 있다. 기본층을 남기거나 가중치 합을 점검하면 구멍 없이 자갈이 높은 곳부터 드러난다." },
      ],
      sources: [sources.layers],
    },
    "10-1": {
      topics: [
        { name: "계층 깊이 탐색 (Hierarchical depth traversal)", body: "반사 광선을 큰 깊이 셀로 진행시키다가 교차 가능성이 있는 곳에서 작은 셀로 내려간다. 화면 한가운데서도 깊이 버퍼에 없는 간판 뒷면은 이 탐색만으로 복원할 수 없다." },
      ],
      sources: [sources.ssr],
    },
    "10-2": {
      topics: [
        { name: "반사 광선 예산 (Ray allocation)", body: "화면에서 찾지 못한 표본만 장면 광선으로 넘기면 모든 픽셀에 광선을 쓰는 비용을 줄일 수 있다. 카메라 옆으로 빠진 기둥이 거울에는 계속 보이는지, 거친 금속에는 잡음이 남는지 함께 본다." },
        { name: "적중점 조명 (Hit lighting)", body: "Lumen의 하드웨어 반사에서는 광선이 닿은 표면의 조명을 미리 저장한 캐시에서 읽거나 적중점에서 계산할 수 있다. 작은 거울 속 조명이 납작해 보일 때는 경로가 맞는지와 적중점 음영이 충분한지를 나눠 확인한다." },
      ],
      sources: [sources.hybrid, sources.lumen],
    },
    "10-3": {
      topics: [
        { name: "거울 평면 클리핑 (Reflection clip plane)", body: "반사 카메라에서 거울 뒤편까지 그리면 비치면 안 되는 물체가 거울에 나타날 수 있다. 수면에 놓은 클립 평면으로 반대편 기하를 잘라 낸다. 이 방식은 반사 시점의 장면을 다시 그리는 비용이 든다." },
      ],
      sources: [sources.planar],
    },
    "10-4": {
      topics: [
        { name: "상자 보정의 적용 범위 (Box-projected cubemap)", body: "벽이 가까운 방에서는 프로브 중심에서 위를 본 색과 창가에서 위를 본 색이 달라야 한다. 방 경계 상자로 교점을 보정하면 위치 차이가 반영되지만, 상자 안의 작은 가구 형상까지 재구성하지는 않는다." },
      ],
      sources: [sources.probe],
    },
    "10-5": {
      topics: [
        { name: "거칠기별 반사 필터 (Prefiltered environment)", body: "미리 흐림 정도를 달리해 저장한 환경 지도를 표면 거칠기에 따라 읽을 수 있다. 같은 창문이 광택 도기에는 사각형으로, 거친 도기에는 넓은 밝은 띠로 비친다. 정적인 캡처에는 뒤늦게 지나가는 사람의 상이 없다." },
      ],
      sources: [sources.filament, sources.ssr],
    },
    "10-6": {
      topics: [
        { name: "화면 적중·장면 광선·대체 환경 (Reflection fallback)", body: "화면 깊이에서 적중한 선은 저렴하게 유지하고, 실패한 선에 장면 광선 예산을 먼저 쓸 수 있다. 둘 다 정보를 주지 못하면 환경 지도를 사용한다. 카메라를 돌려 간판이 화면 경계를 넘을 때 반사상의 밝기가 튀는지 본다." },
      ],
      sources: [sources.hybrid, sources.ssr],
    },
    "11-1": {
      topics: [
        { name: "분자와 에어로졸 (Rayleigh and Mie scattering)", body: "분자 산란은 짧은 파장에서 강해 맑은 하늘의 푸른색에 기여한다. 큰 입자의 전방 산란을 높이면 태양 근처의 밝은 헤이즈가 도드라진다. 태양을 향할 때와 반대편을 볼 때를 비교한다." },
      ],
      sources: [sources.sky],
    },
    "11-2": {
      topics: [
        { name: "투과광과 경로 산란광 (Transmittance and in-scattering)", body: "먼 산에서 출발한 빛은 경로를 지나며 줄고, 관찰자 쪽으로 산란한 대기광은 더해진다. 먼 흰 절벽과 그 옆의 검은 숲이 비슷한 대기색으로 수렴하는지 보면 단순 채도 감소와 구별된다." },
      ],
      sources: [sources.sky, sources.transmit],
    },
    "11-3": {
      topics: [
        { name: "격자 길이와 재투영 (Froxel extent and reprojection)", body: "같은 깊이 칸 수로 더 먼 곳까지 덮으면 가까운 가는 광선에 배정되는 표본이 줄 수 있다. 이전 프레임으로 잡음을 줄이기도 하지만 빠르게 휘두른 손전등 뒤에 빛이 늦게 남을 수 있다." },
      ],
      sources: [sources.fog],
    },
    "11-4": {
      topics: [
        { name: "가려진 산란 영역 (Volumetric shadow)", body: "구름의 틈으로 들어오는 햇빛은 산란할 매질과 그림자가 함께 있을 때 밝고 어두운 줄을 만든다. 바람에 구름이 옆으로 밀릴 때 산 위의 틈도 이동하는지 보면 화면에 고정해 둔 줄과 구별된다." },
      ],
      sources: [sources.yotei, sources.medium],
    },
    "11-5": {
      topics: [
        { name: "구름 내부 시차 (Voxel cloud traversal)", body: "카메라가 구름 사이를 날 때 가까운 층은 먼 봉우리보다 빨리 옆으로 벗어난다. Guerrilla는 입체 구름을 비행 경로 가까이에 놓기 위해 밀도장을 복셀로 다뤘다. 가장자리를 통과할 때 내부가 열리는지 보자." },
      ],
      sources: [sources.cloud],
    },
    "11-6": {
      topics: [
        { name: "소광과 단일 산란 알베도 (Extinction and scattering albedo)", body: "소광은 흡수와 시선 밖으로 빠지는 산란을 함께 센다. 같은 정도로 배경을 가리는 두 연기라도 흡수 비율이 크면 검고, 옆에서 받은 빛을 눈 쪽으로 많이 산란시키면 연기 자체가 밝다." },
      ],
      sources: [sources.medium, sources.transmit],
    },
    "11-7": {
      topics: [
        { name: "높이 감쇠율 (Fog height falloff)", body: "기준 높이의 밀도를 유지한 채 감쇠율을 올리면 높아질 때 안개가 더 빠르게 옅어진다. 탑 아래 출입구는 그대로 흐린데 중간 발코니만 선명해지는지 본다. 다른 높이의 두 번째 안개층을 더할 수도 있다." },
      ],
      sources: [sources.height],
    },
    "11-8": {
      topics: [
        { name: "노출 중의 궤적과 충돌 (Streak exposure and splashes)", body: "공중의 빗줄기는 노출 동안 움직인 자취라 속도와 셔터 시간에 따라 길이가 바뀐다. 바닥의 튀는 물은 별도 현상이다. 공중 궤적을 짧게 했을 때도 젖은 땅에 닿는 위치에서 작은 튐이 시작되는지 본다." },
      ],
      sources: [sources.rain, sources.wetRain],
    },
    "11-9": {
      topics: [
        { name: "파도 스펙트럼의 반복 영역 (Periodic wave patch)", body: "유한 격자의 역 FFT는 가장자리가 이어지는 수면을 만든다. 같은 패치를 넓게 반복하면 높은 곳에서 같은 파도 배열이 보일 수 있다. 크기가 다른 물결이 겹치는 구간에서 반복이 얼마나 눈에 띄는지 살핀다." },
      ],
      sources: [sources.sea],
    },
    "11-10": {
      topics: [
        { name: "파도 마루와 포말 이력 (Wave-crest foam and feedback)", body: "Rare는 파도 마루와 수면에 닿는 물체 둘레에 포말을 더한다. 포말 마스크가 생긴 뒤 퍼지고 약해지면 파도 마루가 지나간 자리에도 잠시 흰 흔적이 남는다." },
      ],
      sources: [sources.sea],
    },
    "11-11": {
      topics: [
        { name: "잔류 수막 (Residual wet film)", body: "해변을 표현할 때 현재 물이 덮은 범위와 직전에 젖은 모래의 범위를 따로 둘 수 있다. 물이 빠지는 순간 반사하는 수면은 뒤로 물러나지만 얇은 젖은 띠는 그 자리에 남아 서서히 옅어진다." },
      ],
      sources: [sources.water],
    },
    "11-12": {
      topics: [
        { name: "파장별 광학 두께 (Spectral optical depth)", body: "같은 물이라도 수중 조명에서 물체까지의 경로와 물체에서 눈까지의 경로가 모두 색에 영향을 준다. 멀리 있는 붉은 표식이 어두워졌을 때 가까운 수중 등에 비추면 붉은색이 다시 드러날 수 있다." },
      ],
      sources: [sources.medium, sources.transmit],
    },
    "11-13": {
      topics: [
        { name: "임계각과 전반사 (Critical angle and total internal reflection)", body: "물속에서 공기 쪽을 올려다볼 때 입사각이 임계각을 넘으면 밖으로 나가는 굴절광이 사라진다. 머리 위의 원형 창 안에는 하늘이 보이지만 그 바깥 수면에는 물속 풍경이 반사된다." },
      ],
      sources: [sources.glass],
    },
    "12-1": {
      topics: [
        { name: "표시 변환과 노출 (View transform and exposure)", body: "노출을 한 스톱 올리면 선형 장면 값이 두 배가 된다. 그다음 적용할 표시 변환에 따라 간판의 밝은 빨강이 화면에서 얼마나 밝고 옅어지는지는 달라진다." },
        { name: "에이지엑스 (AgX)", body: "AgX는 아주 밝은 유색광의 채도를 누그러뜨리는 표시 변환이다. 밝은 빨강 네온의 중심과 아직 어두운 주변 띠를 함께 보면 흰색에 접근하는 정도를 비교할 수 있다." },
        { name: "에이시스 출력 변환 (ACES Output Transform)", body: "ACES는 목표 디스플레이에 맞게 장면을 렌더링하고 표시 장치의 신호로 인코딩한다. 같은 불꽃을 SDR과 HDR로 비교할 때는 대상 화면의 최대 밝기와 적용한 출력 변환을 함께 기록한다." },
      ],
      sources: [sources.blcolor, sources.aces],
    },
    "12-2": {
      topics: [
        { name: "측광 마스크와 적응 속도 (Metering mask and adaptation speed)", body: "화면 중앙의 비중을 높여 측광하면 화면 구석에 잠깐 비친 등불이 전체 밝기를 덜 흔든다. 밝아지는 속도와 어두워지는 속도를 각각 조절할 수 있어 동굴에 들어갈 때와 나올 때의 시간을 따로 검사한다." },
      ],
      sources: [sources.exposure],
    },
    "12-3": {
      topics: [
        { name: "삼차원 색 조회 (3D LUT interpolation)", body: "입력의 빨강·초록·파랑 값이 큐브 안의 한 위치를 가리킨다. 따라서 같은 빨강 값이라도 초록 성분이 다르면 다른 출력이 된다. 회색은 중립으로 두고 청록 간판만 푸르게 돌리는 보정을 시험해 보자." },
      ],
      sources: [sources.env],
    },
    "12-4": {
      topics: [
        { name: "색온도와 틴트 (Temperature and tint)", body: "주황과 파랑 사이의 색온도를 맞춘 뒤에도 형광등 아래 회색 카드가 초록빛일 수 있다. 이때는 초록–자홍 축의 틴트를 조정한다. 먼저 회색 카드로 기준을 잡고 피부색도 함께 확인한다." },
      ],
      sources: [sources.post],
    },
    "12-5": {
      topics: [
        { name: "조리개와 피사계 심도 (Aperture)", body: "같은 초점 거리와 초점면에서 f값을 낮추면 개구가 커진다. 얼굴의 밝기를 다른 노출 변수로 맞춰도 뒤쪽 전등의 흐림 원은 더 커질 수 있다." },
        { name: "셔터와 감도 (Shutter time and ISO)", body: "셔터를 빠르게 하고 ISO를 올려 정지한 벽의 밝기를 유지할 수 있다. 이때 회전하는 바퀴의 노출 중 이동 거리는 줄어든다. 엔진에서 모션 블러가 물리 셔터에 연결되어 있는지도 확인한다." },
      ],
      sources: [sources.camera, sources.focus],
    },
    "12-6": {
      topics: [
        { name: "흐림 원과 조리개 날 (Circle of confusion and aperture blades)", body: "점광원 앞뒤로 초점면을 움직이면 점이 원판으로 퍼진다. 조리개 날 수와 날의 굽힘을 바꾸면 흐린 야간 전구가 둥글거나 다각형으로 보인다. 이미 초점이 맞은 글자의 윤곽은 그대로여야 한다." },
      ],
      sources: [sources.focus],
    },
    "12-7": {
      topics: [
        { name: "속도 버퍼의 단일 방향 (Velocity-buffer limitation)", body: "화면 한 픽셀에 하나의 속도만 저장하는 방식에서는 빠른 바퀴와 그 뒤로 비친 배경의 운동을 모두 표현하기 어렵다. 물체 그림자나 거울 반사까지 원본과 같은 방향으로 번지는지도 따로 본다." },
      ],
      sources: [sources.motion],
    },
    "12-8": {
      topics: [
        { name: "임곗값과 번짐 반경 (Bloom threshold and radius)", body: "밝기 임곗값은 어떤 픽셀이 번짐에 기여할지, 반경은 뽑힌 빛이 어디까지 퍼질지 정한다. 야간 간판과 흰 셔츠를 함께 두고 간판에만 후광이 생기도록 각각 조절한다." },
      ],
      sources: [sources.post, sources.env],
    },
    "12-9": {
      topics: [
        { name: "렌즈 고스트의 상과 색 (Ghost images)", body: "화면 안의 강한 광원에 대해 렌즈 내부 반사를 흉내 낸 상을 여러 개 만들 수 있다. 밝은 점이 중앙을 가로지르면 원형 고스트가 그 점과 다른 거리·방향으로 움직이는지 보자." },
      ],
      sources: [sources.post],
    },
    "12-10": {
      topics: [
        { name: "색 분산과 왜곡 중심 (Dispersion)", body: "색 채널에 조금씩 다른 렌즈 왜곡을 주면 화면 중앙에서는 겹치던 선들이 가장자리에서 분리된다. 흰 창틀을 중앙에서 모서리로 옮겨 빨강과 파랑 테두리의 간격을 비교한다." },
      ],
      sources: [sources.lens],
    },
    "12-11": {
      topics: [
        { name: "모서리 감쇠 곡선 (Vignette falloff)", body: "비네팅의 세기를 고정한 채 완만함과 둥글기를 바꾼다. 같은 중앙 회색 패치 옆에서 화면 끝이 갑자기 꺼지는지, 넓은 범위에 걸쳐 서서히 어두워지는지 읽을 수 있다." },
      ],
      sources: [sources.vig],
    },
    "12-12": {
      topics: [
        { name: "휘도에 따른 입자량 (Luminance contribution)", body: "색 노이즈와 밝기 노이즈를 분리해 설정할 수 있다. 같은 매끈한 회색 벽에서 색 얼룩이 흔들리는지 밝기만 흔들리는지를 보고, 어두운 구간에 입자가 얼마나 남는지도 비교한다." },
      ],
      sources: [sources.grain],
    },
    "12-13": {
      topics: [
        { name: "방사 왜곡과 화면 맞춤 (Radial distortion and fit)", body: "왜곡으로 좌표를 밀면 원본에 없던 빈 모서리가 드러날 수 있다. 화면에 맞게 확대한 결과와 비교하면 직선은 보정되어도 원래 가장자리의 표지판 일부가 잘릴 수 있다." },
      ],
      sources: [sources.lens],
    },
    "12-14": {
      topics: [
        { name: "밝은 경계의 따뜻한 테두리 (Halation fringe)", body: "필름 기반 할레이션은 매우 밝은 부위 옆의 어두운 경계에서 붉거나 주황색으로 잘 드러난다. 검은 밤하늘 앞의 흰 간판을 사용하면 글자 전체에 흰 후광이 생기는 블룸과 붉은 테두리를 따로 확인할 수 있다." },
      ],
      sources: [sources.halation],
    },
    "12-15": {
      topics: [
        { name: "정지와 운동 중 수렴 (Temporal convergence)", body: "카메라를 멈추면 여러 서브픽셀 위치의 표본이 쌓여 가는 울타리도 안정될 수 있다. 천천히 좌우로 이동한 뒤 정지해 윤곽이 다시 안정되기까지 걸리는 프레임 수를 따로 본다." },
      ],
      sources: [sources.taa, sources.fsr],
    },
    "12-16": {
      topics: [
        { name: "이력 검증과 이웃 제한 (History validation and clipping)", body: "과거 색을 현재 픽셀의 이웃 색 범위에 맞춰 제한하면 지나간 검이 남기는 꼬리를 줄인다. 제한을 너무 강하게 걸면 이전 표본이 거의 남지 않아 검날이 다시 반짝일 수 있다." },
      ],
      sources: [sources.taa, sources.fsr],
    },
    "12-17": {
      topics: [
        { name: "입력 지터와 출력 격자 (Jittered upsampling)", body: "작은 해상도에서 매 프레임 조금씩 다른 지점을 읽어 큰 출력 격자를 채운다. 움직임 벡터의 방향이나 스케일이 맞지 않으면 카메라가 이동할 때 고정 창살의 세부가 겹쳐 보인다." },
      ],
      sources: [sources.fsr],
    },
    "12-18": {
      topics: [
        { name: "다중 표본 커버리지 (MSAA)", body: "픽셀 안의 여러 위치가 삼각형에 덮였는지 기록한다. 삼각형 경계에는 효과적이지만 폴리곤 안쪽 셰이더의 반짝이는 점까지 같은 원리로 안정화하지는 못한다." },
        { name: "빠른 근사 필터 (FXAA)", body: "완성된 화면의 명암 경계를 찾아 짧게 매끈하게 한다. 사선뿐 아니라 작은 글자처럼 대비가 높은 부분도 부드러워질 수 있다." },
        { name: "형태 기반 경계 탐색 (SMAA)", body: "이웃 경계의 배열을 읽어 형태에 맞는 혼합 가중치를 고른다. 얇은 난간을 같은 해상도로 비교하면 FXAA와 세부가 유지되는 정도가 다를 수 있다." },
      ],
      sources: [sources.aa],
    },
    "12-19": {
      topics: [
        { name: "반응성 마스크 (Reactive mask)", body: "반투명 불꽃이나 반사처럼 표면 속도만으로 추적하기 어려운 곳은 이전 색의 비중을 낮출 수 있다. 잔상은 줄지만 현재 프레임의 깜박임이 더 잘 보일 수 있어 밝은 불꽃의 꼬리와 끝을 함께 본다." },
      ],
      sources: [sources.fsr],
    },
    "12-20": {
      topics: [
        { name: "깊이 불일치에 따른 이력 폐기 (Disocclusion rejection)", body: "기둥이 지나간 자리의 벽은 지난 화면에서 기둥 깊이로 기록되어 있다. 재투영한 깊이가 맞지 않으면 과거 색을 버리고 새 벽 표본으로 시작해야 기둥색 띠가 남지 않는다." },
      ],
      sources: [sources.fsr],
    },
    "12-21": {
      topics: [
        { name: "변형 물체의 이전 위치 (Deformed motion vectors)", body: "카메라가 정지해 있어도 바람에 흔들리는 풀잎이나 스키닝된 손끝은 움직인다. 양 프레임의 변형 위치를 사용해야 이력도 잎끝을 따라오며, 뿌리의 벡터만 쓰면 끝부분이 번질 수 있다." },
      ],
      sources: [sources.fsr],
    },
    "12-22": {
      topics: [
        { name: "시간 분산 추정 (SVGF luminance variance)", body: "같은 표면에서 여러 프레임 동안 밝기가 얼마나 출렁이는지 추정해 필터 세기를 조절한다. 평평한 벽의 무작위 밝은 점은 줄이되 옆 기둥의 경계까지 녹이지 않는지 본다." },
        { name: "간격을 넓힌 웨이블릿 필터 (À-trous filtering)", body: "커널의 표본 간격을 단계별로 벌려 넓은 영역을 적은 단계로 걸러낸다. 깊이와 법선 차이가 큰 이웃의 가중치를 낮추면 얇은 기둥 양쪽의 색이 섞이는 일을 줄일 수 있다." },
        { name: "학습 기반 레이 재구성 (Ray Reconstruction)", body: "DLSS 3.5는 광선 추적 조명에 쓰던 수동 조정 디노이저들을 학습한 네트워크로 대체한다. 젖은 길의 간판에서 잡음이 줄어드는지와 함께 글자의 가는 획이 지워지거나 이전 색이 남는지도 본다." },
      ],
      sources: [sources.svgf, sources.reconstruction],
    },
    "12-23": {
      topics: [
        { name: "곡률 기반 정반사 필터 (Specular anti-aliasing)", body: "한 픽셀 안에서 표면 법선이 크게 달라지는 곳의 거칠기를 넓히면 짧게 번쩍이는 광택을 안정화할 수 있다. 멀어지는 금속 메시가 덜 깜박이는 대신 가느다란 하이라이트가 넓어지는지 본다." },
      ],
      sources: [sources.filament, sources.aa],
    },
    "12-24": {
      topics: [
        { name: "인접 밉 사이 보간 (Trilinear filtering)", body: "가까운 밉 하나만 고르면 전환 거리에서 바닥 무늬가 띠처럼 한 번에 바뀔 수 있다. 이웃한 두 해상도의 결과를 섞으면 전환은 부드러워지지만 더 높은 해상도 정보가 새로 생기지는 않는다." },
      ],
      sources: [sources.mip],
    },
    "12-25": {
      topics: [
        { name: "길쭉한 표본 발자국 (Anisotropic footprint)", body: "멀어지는 도로에서는 한 픽셀이 텍스처의 한 방향으로 긴 영역을 덮는다. 두 축을 같은 폭으로 흐리면 도로 폭 방향의 선까지 지워진다. 이방성 한도를 올릴 때 옆 차선 무늬가 어디까지 남는지 본다." },
      ],
      sources: [sources.mip],
    },
    "12-26": {
      topics: [
        { name: "프레임 사이 표본 상관 (Temporal sample correlation)", body: "정지 화면에서 비슷하게 보이는 두 샘플 배열도 시간축에서는 다르게 깜박일 수 있다. 고정 카메라로 같은 벽 픽셀의 밝기를 연속 기록하면 규칙적인 진동과 고르게 분산된 변동을 구분할 수 있다." },
      ],
      sources: [sources.taa, sources.noise],
    },
    "12-27": {
      topics: [
        { name: "공간·시간 블루 노이즈 (Spatiotemporal blue noise)", body: "각 프레임에 좋은 공간 무늬를 쓰더라도 매번 무관한 무늬로 바꾸면 한 픽셀의 시간열은 백색 잡음에 가까워질 수 있다. 여러 프레임을 누적한 저표본 안개에서 뭉침이 사라지는 속도를 비교한다." },
      ],
      sources: [sources.noise],
    },
    "13-1": {
      topics: [
        { name: "클러스터 단위 선택 (Cluster LOD)", body: "큰 조각상을 통째로 한 LOD로 바꾸는 대신 화면 오차에 따라 작은 클러스터를 선택할 수 있다. 가까운 얼굴의 세부를 남기면서 화면에서 작게 보이는 받침은 성긴 기하를 사용할 수 있다." },
        { name: "메시렛 경계 (Meshlet bounds)", body: "작은 삼각형 묶음에 경계와 방향 정보를 두면 묶음 단위로 가시성을 검사할 수 있다. 메시렛을 사용하는 것만으로 스트리밍이나 자동 LOD까지 생기지는 않는다." },
      ],
      sources: [sources.nanite, sources.mesh],
    },
    "13-2": {
      topics: [
        { name: "증폭 단계와 출력 개수 (Amplification and mesh stages)", body: "증폭 셰이더가 보이는 묶음만 메시 셰이더 작업으로 보낼 수 있다. 메시 셰이더는 출력 꼭짓점·프리미티브 수를 지정한다. 멀리 가려진 바위 묶음에서 발생한 작업 수가 줄었는지 비교한다." },
      ],
      sources: [sources.mesh],
    },
    "13-3": {
      topics: [
        { name: "표본 마스크의 단계 수 (Coverage mask quantization)", body: "4× MSAA에서 균일 색 픽셀의 덮인 표본 수는 0~4개다. 잎의 알파를 연속적으로 올려도 한 픽셀의 커버리지 결과는 유한한 단계로 변하며 표본 수와 배치에 따라 경계가 달라진다." },
      ],
      sources: [sources.coverage],
    },
    "13-4": {
      topics: [
        { name: "깊이 판정과 임계값 (Alpha cutoff)", body: "잘린 잎의 빈 구멍에는 깊이를 남기지 않아 뒤쪽 줄기가 보인다. 임계값을 올리면 희미한 잎 끝부터 끊어진다." },
        { name: "후면부터 색 혼합 (Back-to-front blending)", body: "반투명한 두 색판은 그리는 순서에 따라 앞쪽에 남는 색이 달라진다. 서로 교차하는 유리를 물체 중심만으로 정렬하면 카메라 각도에 따라 경계에 오류가 나타날 수 있다." },
      ],
      sources: [sources.material, sources.gltf],
    },
    "13-5": {
      topics: [
        { name: "가중 혼합과 투과율 (Weighted blended OIT)", body: "반투명 색 기여와 남은 투과율을 별도로 누적해 제한된 버퍼로 처리한다. 겹치는 먼지 입자에는 유용하지만 앞뒤 색이 강하게 다른 불투명에 가까운 유리에서는 정확한 층별 합성과 차이가 날 수 있다." },
      ],
      sources: [sources.oit],
    },
    "13-6": {
      topics: [
        { name: "가이드와 추종 가닥 (Guide and follow hairs)", body: "대표 가닥 일부의 움직임을 계산하고 주변 가닥이 이를 따라가게 하면 풀어야 할 곡선 수가 줄어든다. 바람에 머리숱 전체가 한 묶음처럼 움직인다면 가이드 간격과 추종 가닥의 벌어짐을 살펴본다." },
      ],
      sources: [sources.guides, sources.hair],
    },
    "13-7": {
      topics: [
        { name: "늘어남과 굽힘 강성 (Tension and bending stiffness)", body: "길이는 잘 늘어나지 않아도 쉽게 접히는 천을 만들 수 있다. 두 모서리에 걸친 천에서 가장자리 길이는 비슷하게 유지하면서 가운데 주름의 폭만 달라지는지 살펴본다." },
      ],
      sources: [sources.cloth],
    },
    "13-8": {
      topics: [
        { name: "관절 가중치 (Joint weights)", body: "팔꿈치 주변 꼭짓점을 위팔과 아래팔 양쪽에 분배한다. 가중치가 한쪽으로 쏠리면 팔을 굽힐 때 관절 주위에 날카로운 접힘이 생긴다." },
        { name: "변위 형태의 합성 (Morph target deltas)", body: "웃는 표정은 기준 얼굴에 입꼬리의 위치 차이를 가중해서 더할 수 있다. 턱뼈의 회전과 이 변형을 함께 쓸 때 glTF에서는 형태 변형을 먼저 적용한 뒤 스키닝한다." },
      ],
      sources: [sources.gltf],
    },
    "13-9": {
      topics: [
        { name: "화면 오차와 윤곽 (Screen-space silhouette error)", body: "동일한 메시에서 면을 줄여도 카메라가 멀면 외곽의 변화가 한 픽셀보다 작을 수 있다. 구멍이 난 손잡이처럼 윤곽 인식에 중요한 부분은 화면 크기가 줄 때 구멍이 닫히는 거리부터 본다." },
      ],
      sources: [sources.lod],
    },
    "13-10": {
      topics: [
        { name: "모따기 폭과 분할 수 (Bevel width and segments)", body: "폭은 모서리 하이라이트를 받을 면적을, 분할 수는 단면의 둥근 정도를 바꾼다. 광원을 움직였을 때 좁은 빛띠가 모서리를 따라 흐르는지 본다." },
        { name: "도장 벗겨짐 (Edge-wear mask)", body: "곡률 마스크로 밝은 금속을 드러내더라도 메시의 모서리 각은 그대로다. 조명을 껐을 때 남는 색 자국과 조명을 따라 움직이는 모따기 반사를 구별한다." },
      ],
      sources: [sources.bevel, sources.wear],
    },
    "14-1": {
      topics: [
        { name: "잎맥과 투과색 (Foliage subsurface color)", body: "한 장짜리 잎에 뒷면 조명을 적용할 때도 잎맥과 얇은 부분의 투과색을 달리할 수 있다. 해가 잎 뒤로 왔을 때 얇은 부분은 밝은 녹색이 되고 두꺼운 잎맥은 상대적으로 어둡게 남는지 본다." },
      ],
      sources: [sources.leaf],
    },
    "14-2": {
      topics: [
        { name: "부위별 강성과 위상 (Stiffness and phase)", body: "줄기의 큰 휨에 가지와 잎의 작은 진동을 더한다. 잎마다 위상을 조금씩 달리하고 잎몸 가장자리에만 세부 휨을 주면 이웃 잎들이 한 판처럼 동시에 뒤집히는 현상이 줄어든다." },
      ],
      sources: [sources.wind],
    },
    "14-3": {
      topics: [
        { name: "교차 카드와 시선 방향 (Crossed grass cards)", body: "풀잎 실루엣을 그린 판 한 장은 옆으로 보면 거의 사라진다. 서로 다른 각도의 판을 별 모양으로 교차시키면 둘레를 돌 때 밀도가 덜 변하지만 투명 부분까지 겹쳐 그리는 비용이 늘어난다." },
      ],
      sources: [sources.grass],
    },
    "14-4": {
      topics: [
        { name: "포아송 디스크 후보 생성 (Poisson-disk sampling)", body: "이미 뽑은 점 주위의 고리에서 다음 후보를 만들고 최소 간격보다 가까운 점이 있으면 버린다. 배경 격자로 가까운 이웃만 검사하면 넓은 숲에서도 나무끼리 겹치지 않게 배치하기 쉽다." },
      ],
      sources: [sources.poisson],
    },
    "14-5": {
      topics: [
        { name: "서식 마스크와 방출 영역 (Biome mask)", body: "Ghost of Tsushima에서는 숲과 초원의 경계가 낙엽 입자의 발생 구역을 제한한다. 숲의 안쪽과 경계를 가로질러 이동해 보자. 캐릭터 근처라는 이유만으로 초원 위에서도 낙엽이 생기면 경계 규칙이 맞지 않는다." },
      ],
      sources: [sources.ghost],
    },
    "14-6": {
      topics: [
        { name: "병렬 문법 치환 (L-system rewriting)", body: "한 세대의 기호를 동시에 치환하고 거북이 명령으로 줄기와 분기를 그린다. 같은 시작 기호·규칙이라면 세대 수만 늘려도 큰 가지와 비슷한 작은 분기가 반복된다." },
        { name: "유인점과 제거 거리 (Space colonization)", body: "주변 공간에 유인점을 놓고 가까운 가지 끝을 그쪽으로 성장시킨다. 이미 도달한 유인점은 제거하므로 옆의 비어 있는 공간에 남은 점을 따라 수관이 한쪽으로 더 뻗을 수 있다." },
      ],
      sources: [sources.lsystem, sources.branch],
    },
    "14-7": {
      topics: [
        { name: "접촉 후 낙엽의 정착 (Displacement and settling)", body: "결투장의 낙엽은 인물이 급히 움직일 때 옆으로 밀린 뒤 잠시 감쇠하고 다시 바닥에 머문다. 달리는 인물이 멈춘 뒤에도 벌어진 자국이 남는지 보면 바닥과 무관하게 흩뿌린 입자와 구별된다." },
      ],
      sources: [sources.ghost],
    },
    "14-8": {
      topics: [
        { name: "지형 값의 공유 (Runtime virtual texture sampling)", body: "바위 하단에서 지형이 기록한 바탕색·법선 또는 높이를 같은 위치로 읽어 섞을 수 있다. 바위를 황토에서 풀밭으로 옮겼을 때 밑부분의 색은 바뀌되 꼭대기의 원래 재질은 남는지 확인한다." },
      ],
      sources: [sources.rvt],
    },
    "14-9": {
      topics: [
        { name: "수력 침식과 퇴적 (Hydraulic erosion and deposition)", body: "물이 흙을 깎는 양과 부유 퇴적물이 가라앉는 양을 따로 누적한다. 골짜기가 깊어진 곳만 보지 말고 경사가 완만해지는 아래쪽에 퇴적층이 두꺼워졌는지도 본다." },
        { name: "열적 붕괴 (Thermal erosion)", body: "가파른 흙 경사에서 위쪽 물질이 아래로 미끄러져 비탈이 완만해지는 과정이다. 물길이 깎은 좁은 골과 경사 전체가 무너져 넓어진 비탈을 비교한다." },
      ],
      sources: [sources.erosion],
    },
    "15-1": {
      topics: [
        { name: "두 귀의 시간·대역 차이 (Binaural HRTF)", body: "오른쪽에 난 클릭음은 오른귀에 먼저 닿고 왼귀에는 머리의 차폐를 거친 신호가 들어온다. 같은 좌우 음량으로 맞춰도 귓바퀴가 만드는 방향별 주파수 변화가 남아 단순 팬과 구별된다." },
      ],
      sources: [sources.webAudio, sources.spatial],
    },
    "15-2": {
      topics: [
        { name: "직접 경로와 우회 경로 (Direct and indirect paths)", body: "상자 하나가 직선 경로만 막으면 직접음이 줄어도 방 안의 반사음은 남을 수 있다. 닫힌 두꺼운 벽을 통과한 소리에는 재질별 대역 감쇠도 적용할 수 있다. 직선 경로와 잔향을 따로 들어본다." },
      ],
      sources: [sources.spatial, sources.audio],
    },
    "15-3": {
      topics: [
        { name: "구역의 전송량 (Reverb zone send)", body: "문턱을 지날 때 직접 발소리를 유지한 채 홀 잔향 버스로 보내는 양만 바꾸면 발소리가 다른 공간에 들어간 듯 이어진다." },
        { name: "임펄스 응답의 합성 (Impulse response convolution)", body: "같은 박수를 펼쳐 놓고 초기 반사의 시각과 뒤의 감쇠를 비교한다. 임펄스 응답의 첫 강한 반사를 늦추면 직접음과 벽에서 돌아온 첫 메아리 사이가 벌어진다." },
      ],
      sources: [sources.audio, sources.webAudio],
    },
    "15-4": {
      topics: [
        { name: "시선 방향 상대속도 (Radial velocity)", body: "같은 속력의 차라도 관찰자에게 곧장 다가올 때는 음높이 변화가 크고, 원 궤도로 같은 거리를 유지하면 거리 변화율은 0이다. 지나가는 차의 음량이 가장 큰 순간과 음높이가 가장 높은 순간도 다를 수 있다." },
      ],
      sources: [sources.audio],
    },
    "15-5": {
      topics: [
        { name: "지속 루프와 국소 사건 (Bed and spot sounds)", body: "바람 루프는 공간의 바탕으로 지속하고 새 울음은 특정 위치와 시간에 얹을 수 있다. 새소리를 잠시 끈 사이에도 장소의 연속성이 들리는지, 바람의 반복 이음에서 소리가 튀지 않는지 들어본다." },
      ],
      sources: [sources.audio, sources.sync],
    },
    "15-6": {
      topics: [
        { name: "무반복 추첨 (No-repeat randomization)", body: "발소리 샘플 세 개를 무작위로 고를 때 직전 샘플을 제외하면 같은 녹음이 연속으로 나오는 일을 막을 수 있다." },
        { name: "재생률과 세기 분산 (Pitch and gain variation)", body: "단순 재생률 변경에서는 음높이가 높아질수록 같은 녹음이 더 짧게 끝난다. 게인만 바뀐 발소리는 파형 높이가 달라져도 길이는 같다. 두 변수를 따로 들어본다." },
      ],
      sources: [sources.random, sources.webAudio],
    },
    "15-7": {
      topics: [
        { name: "가상 보이스와 처리 예산 (Virtual voices)", body: "멀어서 거의 들리지 않는 군중 소리를 실제 믹싱에서 잠시 빼는 방식이 있다. 청취자가 돌아올 때 기존 재생 위치에서 이어질지 처음부터 시작할지는 수명 정책으로 결정한다. 프로파일러의 실제·가상 보이스 수를 함께 본다." },
      ],
      sources: [sources.audioLOD, sources.spatial],
    },
    "15-8": {
      topics: [
        { name: "수직 레이어링 (Vertical layering)", body: "같은 박자로 출발한 타악기와 현악기 트랙의 음량을 따로 조절한다. 전투에 들어가도 멜로디 위치는 이어지고 타악기만 커질 수 있다." },
        { name: "수평 전환 (Horizontal resequencing)", body: "다음 마디에 전투 구간으로 넘어가도록 예약하면 입력과 동시에 음악을 자르지 않아도 된다. 같은 입력을 마디 초반과 끝에 줘 전환 대기 시간이 달라지는지 듣는다." },
      ],
      sources: [sources.adaptive, sources.sync],
    },
    "15-9": {
      topics: [
        { name: "보이스 예산과 가청성 (Voice budget and audibility)", body: "실제 출력할 보이스가 부족하면 우선순위와 들리는 세기를 함께 고려할 수 있다. 가까운 경고음과 멀리 있는 반복 환경음을 동시에 요청해 어떤 소리가 가상화되는지 프로파일러에서 확인한다." },
      ],
      sources: [sources.audioLOD],
    },
    "16-1": {
      topics: [
        { name: "배포와 노출 분리 (Release toggle)", body: "비활성 경로도 함께 배포하면 다음 배포 없이 제한된 이용자에게 기능을 열 수 있다. 끈 상태에서도 기존 저장 데이터로 정상 진행되는지 켜기·끄기 양쪽을 검사한다." },
        { name: "운영 차단 플래그 (Ops toggle)", body: "비용이 큰 선택적 효과를 일괄 끄더라도 핵심 조작은 지속하도록 대체 경로를 둔다. 예를 들어 반사 업데이트가 중단된 화면에서도 이동과 메뉴가 작동하는지 본다." },
      ],
      sources: [sources.flags],
    },
    "16-2": {
      topics: [
        { name: "비교 환경 고정 (Controlled capture)", body: "같은 리플레이 시점·해상도·카메라와 렌더러로 영상을 짝짓는다. 변화가 없는 기준도 두 번 캡처해 보면 텍스처 로딩이나 애니메이션 때문에 원래부터 달라지는 픽셀을 구분할 수 있다." },
      ],
      sources: [sources.snap],
    },
    "16-3": {
      topics: [
        { name: "이중 자극과 제시 순서 (Double stimulus and order balancing)", body: "같은 장면의 버전을 익명 A·B로 제시하고 사람마다 제시 순서를 나눈다. 순서를 바꿔도 같은 쪽의 가독성이 높게 평가되는지 보고, 선호도와 결함 발견은 별도 질문으로 기록한다." },
      ],
      sources: [sources.blind],
    },
    "16-4": {
      topics: [
        { name: "촬영 조건 맞추기 (Camera and display matching)", body: "참조 사진 속 직선과 소실점으로 먼저 화각·카메라 위치를 맞춘 다음 노출과 표시 변환을 고정한다. 회색 표본도 함께 놓으면 재질 색 차이와 화면 전체의 노출 차이를 구별하기 쉽다." },
      ],
      sources: [sources.camera, sources.blcolor],
    },
    "16-5": {
      topics: [
        { name: "중립 표본과 조명 교체 (Lighting validation)", body: "같은 모델과 카메라로 흐린 환경광과 방향성 강한 환경광을 번갈아 본다. 거친 금속의 윤곽은 두 조건에서 남으면서 반사 폭은 조명에 맞게 달라지는지 보면 특정 환경에만 맞춘 값을 찾을 수 있다." },
      ],
      sources: [sources.look, sources.filament],
    },
    "16-6": {
      topics: [
        { name: "분모와 관찰 집단 (Cohort and denominator)", body: "계단 A의 낙사 30건과 B의 10건을 비교할 때 각 계단 진입 횟수를 함께 센다. 같은 튜토리얼 버전에 진입한 플레이어로 모집단을 맞춰야 방문량 차이를 난도 차이로 읽지 않는다." },
      ],
      sources: [sources.telemetry],
    },
    "16-7": {
      topics: [
        { name: "비유도 과제와 행동 기록 (Moderated task observation)", body: "“왼쪽 버튼을 누르세요” 대신 “장비를 바꾸세요”처럼 목표를 준다. 처음 누른 곳과 막힌 시각을 적고 플레이 뒤 기대한 결과를 물으면 조작 실패와 메뉴 이름 오해를 나눌 수 있다." },
      ],
      sources: [sources.test],
    },
    "16-8": {
      topics: [
        { name: "호출 스택과 실행 맥락 (Call stack and crash context)", body: "서로 다른 이용자의 종료가 같은 빌드·같은 스택에 모이면 함께 검토할 수 있다. 로딩 중인지 전투 중인지 같은 최소 상태와 오류 식별자를 함께 기록해 같은 스택 안의 서로 다른 경로를 구분한다." },
      ],
      sources: [sources.crash],
    },
    "16-9": {
      topics: [
        { name: "검사 불가능 버전 건너뛰기 (Bisect skip)", body: "중간 빌드가 이전 도구 문제로 실행되지 않으면 실패로 단정하지 않고 건너뛴다. 첫 문제 변경 근처를 계속 건너뛰면 결과가 여러 후보로 남을 수 있으므로 최종 후보에는 같은 재현 조건을 남긴다." },
      ],
      sources: [sources.bisect],
    },
    "16-10": {
      topics: [
        { name: "픽셀 허용치와 기준 승인 (Pixel tolerance and baseline review)", body: "글꼴 래스터화·운영체제·브라우저가 다르면 정상 화면도 바뀔 수 있다. 환경을 고정한 뒤 허용 픽셀 수를 정하고, 기준을 갱신할 때는 작은 아이콘이 사라진 부분까지 차이 이미지에서 확인한다." },
      ],
      sources: [sources.snap],
    },
  });
})();
