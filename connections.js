// 기초 개념을 먼저 찾은 독자가 기존 심화 항목으로 이동할 수 있게 연결한다.
function extendTopic(key,topic,title,url){
  const data=window.atlasDepth[key];
  data.topics.push(topic);
  if(url&&!data.sources.some(source=>source.url===url))data.sources.push({title,url});
}
extendTopic('6-6',{
  name:'프래그먼트 셰이더 (Fragment shader)',aliases:'픽셀 셰이더 프래그먼트 셰이더 pixel shader',
  body:'삼각형을 화면에 투영하면 색을 계산할 후보 조각이 생긴다. 프래그먼트 셰이더는 이 조각의 재질과 텍스처 등을 읽어 색 같은 출력을 계산한다. 반투명 효과가 포개지면 같은 화면 위치에서도 계산이 반복될 수 있다.',related:'6-30'
},'Godot · Spatial shaders','https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/spatial_shader.html');
extendTopic('5-11',{
  name:'공간 분할 (Spatial partitioning)',aliases:'공간 파티셔닝 공간분할',
  body:'맵을 격자로 나눠 각 칸에 있는 개체를 기록한다. 플레이어 주변을 찾을 때는 관심 반경과 겹치는 칸을 먼저 고르고, 그 안에서 실제 거리를 검사한다. 칸 경계 반대편의 가까운 개체를 놓치지 않도록 이웃 칸도 확인한다.',related:'6-15'
},'Game Programming Patterns · Spatial Partition','https://gameprogrammingpatterns.com/spatial-partition.html');
extendTopic('17-7',{
  name:'조향 행동 (Steering behaviors)',aliases:'스티어링 행동 장애물 회피',
  body:'경로는 다음에 지날 지점을 정한다. 조향은 그 지점까지 가는 동안 현재 속도를 얼마나 바꿀지 정한다. 길 위로 다른 캐릭터가 들어오면 옆으로 비켜 가고, 목적지에 접근하면 미리 속도를 줄인다.',related:'1-10'
},'Craig Reynolds · Steering Behaviors','https://www.red3d.com/cwr/steer/');
extendTopic('14-4',{
  name:'시드 기반 노이즈 (Seeded noise)',aliases:'시드 노이즈 절차적 지형',
  body:'시드와 알고리즘, 설정을 고정하면 같은 좌표에서 같은 값을 다시 얻을 수 있다. 한 예로 완만하게 변하는 노이즈를 숲의 밀도로 쓰면 나무가 무리지어 나타난다. 그 안에서 나무끼리의 최소 간격은 별도로 검사한다.',related:'5-28'
},'Godot · FastNoiseLite','https://docs.godotengine.org/en/stable/classes/class_fastnoiselite.html');
extendTopic('6-17',{
  name:'구역 단위 스트리밍 (Chunk streaming)',aliases:'청크 스트리밍',
  body:'월드를 여러 구역으로 나눠 접근하는 쪽의 지형을 미리 읽는다. 바로 뒤로 돌아갈 때 다시 불러오는 일을 줄이려면 불러오는 거리보다 내리는 거리를 더 멀게 설정할 수 있다.',related:'3-8'
});
extendTopic('9-12',{
  name:'표면 법선 (Normals)',aliases:'법선 벡터 surface normal',
  body:'면에 수직인 방향을 법선이라고 한다. 조명 계산에서는 법선과 빛 방향의 관계에 따라 밝기가 달라진다. 노멀 맵은 픽셀마다 조명 계산에 쓰는 방향을 바꾼다. 바깥 윤곽은 그대로다.',related:'9-14'
});
extendTopic('9-11',{
  name:'PBR 재질 맵 (PBR maps)',aliases:'PBR 맵 물리 기반 재질',
  body:'같은 표면 위치에서도 바탕색 맵은 색을, 거칠기 맵은 반사광이 퍼지는 정도를, 금속성 맵은 금속과 비금속의 구분을 담는다. 노멀 맵은 조명 계산에 쓸 방향을 바꾼다. 직접 실험에서 거칠기와 금속성을 하나씩 바꿔 보자.',related:'9-12'
},'Godot · Standard Material 3D','https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html');
window.atlasDepth['1-8'].topics[0].aliases='카메라 데드존 camera deadzone camera dead zone';
extendTopic('2-31',{
  name:'촬영 임무와 자유 촬영',body:'슈퍼 마리오 오디세이는 멈춘 장면에서 카메라를 바꾸는 예다. TOEM과 데이브 더 다이버에서는 촬영 자체가 플레이 목표다. 한쪽은 구도를 자유롭게 바꾸는 과정에, 다른 쪽은 목표물이 프레임 안에 들어왔는지에 주목하자.',related:'2-17'
});
extendTopic('3-6',{
  name:'접수 반응과 결과 반응',body:'인벤토리 조작에서는 눌렀다는 반응과 실제 슬롯 변경을 구분해 본다. 하데스에서 번쩍임과 피해 숫자가 알려 주는 시점은 타격이 성립한 순간이다. 이 화면만으로 버튼 입력부터 걸린 시간은 알 수 없다.',related:'1-29'
});
