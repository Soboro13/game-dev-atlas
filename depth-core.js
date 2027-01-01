/* Loaded before the per-discipline lesson files. Term keys are stable catalog IDs. */
window.atlasDepth = {};
window.atlasAdditionalFilms = [];
const lectureUrl = 'https://www.youtube.com/watch?v=LvFQyDeVfQg';
window.atlasDepth['6-15'] = {
  topics: [
    {name:'시야 절두체 컬링 (View frustum culling)',short:'시야 범위',aliases:'프러스텀 프러스트럼 프러스텀 컬링 프러스트럼 컬링 뷰 프러스텀',demo:'frustum',at:228,film:'media/systems-game/horizon-frustum-culling.mp4',body:'카메라의 시야를 여섯 평면으로 둘러싼 뒤 물체의 경계가 바깥에 완전히 놓이면 제외합니다. 화면 가장자리에 일부라도 걸친 물체는 다음 검사에 남깁니다. 도형에서는 위에서 본 시야가 회전합니다.'},
    {name:'가림 컬링 (Occlusion culling)',short:'가림',aliases:'오클루전 오클루전 컬링 오클루젼 오클루젼 컬링',demo:'occlusion',at:238,related:'6-16',body:'같은 시야 안에서도 가까운 불투명 벽이 물체를 전부 가릴 수 있습니다. 카메라가 벽 옆으로 이동해 물체의 한쪽 모서리라도 드러나면 그 물체를 다시 그려야 합니다. 실제 엔진에서는 깊이 버퍼나 가림 질의 등으로 판정합니다.'},
    {name:'거리 컬링 (Distance culling)',short:'거리',demo:'distance',at:257,related:'6-12',body:'이 장면에서 작은 소품은 카메라로부터 정해진 반경을 벗어나면 그리기 후보에서 빠집니다. 크기와 중요도에 맞춰 거리를 다르게 정할 수 있습니다. LOD는 먼 물체도 간략한 형태로 계속 그릴 수 있다는 차이가 있습니다.'},
    {name:'포털 컬링 (Portal culling)',short:'포털',aliases:'포탈 포탈 컬링 포탈컬링',demo:'portal',at:266,film:'media/depth-field/doom3-visportal.mp4',body:'방을 잇는 개구부가 시야에 들어올 때 그 너머 방을 검사합니다. 두 번째 문은 첫 번째 문으로 좁혀진 시야와도 겹쳐야 합니다. 카메라를 돌려 A에서 B까지만 후보가 되는 각도와 C까지 이어지는 각도를 비교하세요.'},
    {name:'잠재적 가시 집합 (Potentially Visible Set · PVS)',short:'PVS',demo:'pvs',at:294,film:'media/depth-field/dust2-pvs.mp4',body:'맵을 만들 때 각 구역에서 보일 가능성이 있는 구역들을 표에 저장합니다. 실행 중에는 카메라가 속한 구역의 표를 읽습니다. 후보에는 지금 등 뒤에 있거나 다른 물체에 가려진 방도 들어갈 수 있어 시야·가림 검사를 이어서 적용합니다.'},
    {name:'화면 크기 컬링 (Small-object culling)',short:'화면 크기',demo:'size',body:'같은 거리에 있어도 나사와 간판은 화면을 차지하는 크기가 다릅니다. 예시에서는 화면에 투영된 지름이 6픽셀보다 작은 원을 제외합니다. 확대하면 카메라가 제자리에 있어도 작은 원이 다시 후보가 됩니다.'},
    {name:'후면 컬링 (Back-face culling)',short:'후면',aliases:'백페이스 백페이스 컬링 뒷면',demo:'backface',body:'후면 컬링의 단위는 삼각형입니다. 화면에 투영된 꼭짓점의 감김 방향이 뒷면에 해당하면 해당 면을 제외합니다. 얇은 잎처럼 양쪽을 보여 줘야 하는 재질은 뒷면도 그리도록 설정할 수 있습니다.'}
  ],
  sources:[
    {title:'게임만드는사람 · 레벨 디자인 강좌',url:lectureUrl+'&t=213s'},
    {title:'Guerrilla · Horizon Zero Dawn의 가시성 판정',url:'https://www.guerrilla-games.com/read/decima-engine-visibility-in-horizon-zero-dawn'},
    {title:'Epic Games · 가시성과 오클루전 컬링',url:'https://dev.epicgames.com/documentation/en-us/unreal-engine/visibility-and-occlusion-culling-in-unreal-engine'},
    {title:'id Software · DOOM 3의 가시성 포털',url:'https://iddevnet.dhewm3.org/doom3/visportals.html'},
    {title:'MDN · WebGL에서 삼각형의 앞면과 뒷면 지정하기',url:'https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/frontFace'}
  ]
};
window.atlasAdditionalFilms.push(
  {key:'2-31',game:'Super Mario Odyssey',scene:'스냅숏 모드',by:'Nintendo of America · Nintendo Direct',source:'https://www.youtube.com/watch?v=EKWBv-djiKk&t=315s',asset:'media/depth-field/odyssey-snapshot.mp4',poster:'media/depth-field/odyssey-snapshot.jpg',note:'뉴동크시티에서 뛰어오른 마리오의 팔과 다리가 공중에 멈춰 있습니다. 카메라가 주위를 돌아 얼굴을 가까이 잡고, 같은 자세를 유지한 채 뒤쪽 거리의 초점과 화면 색이 바뀝니다.'},
  {key:'15-8',game:'Super Mario World',by:'Nintendo · 「사장이 묻는다」 제작진 인터뷰',source:'https://www.nintendo.com/en-gb/Iwata-Asks/Super-Mario-Bros-25th-Anniversary/Vol-4-The-Developers-2-/6-Playing-and-Making-Super-Mario-Bros-/6-Playing-and-Making-Super-Mario-Bros-209904.html',asset:'media/depth-field/smw-yoshi-music.mp4',poster:'media/depth-field/smw-yoshi-music.jpg',note:'공개 영상은 무음입니다. 요시에 올라타고 내리는 순간을 보세요. 악기 층이 바뀌는 효과는 ‘소리 비교’에서 들을 수 있습니다. 같은 곡이 이어지는 동안 탑승하면 북 리듬이 더해지고, 내리면 그 리듬이 빠집니다. 플레이 상태에 맞춰 악기 한 층을 바꾸는 사례입니다.'},
  {key:'6-15',game:'DOOM 3',scene:'포털 · 개발자 캡처 4장',by:'id Software · SDK 예제 맵',source:'https://iddevnet.dhewm3.org/doom3/visportals.html',asset:'media/depth-field/doom3-visportal.mp4',poster:'media/depth-field/doom3-visportal.jpg',note:'같은 시점에서 포털을 검사하는 순서를 개발자 캡처 네 장으로 재생합니다. 3초에는 왼쪽 문으로 5번 구역이 보이고, 6초에는 그 문과 겹친 다음 문을 통해 8번도 후보가 됩니다. 9초에는 두 문을 통과한 범위와 7번 문의 사각형이 겹치지 않아 탐색이 멈춥니다.'},
  {key:'6-15',game:'Counter-Strike: Global Offensive',scene:'PVS · Dust II',by:'게임만드는사람 · Dust II 가시성 분석',source:lectureUrl+'&t=338s',asset:'media/depth-field/dust2-pvs.mp4',poster:'media/depth-field/dust2-pvs.jpg',note:'Dust II 전체를 본 다음 터널에서 가시성 상태를 고정한 화면을 보세요. 카메라가 밖으로 나와도 터널과 연결된 일부 공간만 남습니다. 이 비교는 당시 그리기 후보를 보여 줍니다. 맵 데이터가 메모리에서 사라졌는지는 이 장면으로 알 수 없습니다.'},
  {key:'6-13',game:'Grand Theft Auto V',by:'게임만드는사람 · GTA V 도시 데이터 분석',source:lectureUrl+'&t=185s',asset:'media/depth-field/gtav-hlod.mp4',poster:'media/depth-field/gtav-hlod.jpg',note:'도시 데이터 뷰어가 거리에서 항공 시점으로 물러납니다. 가까울 때는 개별 건물에 붙어 있던 경계 상자가 멀어질수록 여러 건물을 한 번에 감쌉니다. 한 건물의 삼각형 수와 여러 건물을 대표하는 묶음을 구분해 보세요.'}
);
