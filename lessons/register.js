// 19번부터의 각 장은 용어·작업 상황·세부 개념을 한 번에 등록한다.
// compare는 [조건, 짧은 결과, 설명] 두 줄이다. 그림의 수치는 가상 사례에만 쓰인다.
function addAtlasChapter(number,ko,en,sections){
  if(catalog.length+1!==number)throw new Error('도감 분류 순서 확인: '+number);
  const items=[];
  for(const [i,section] of sections.entries()){
    const keys=new Set();
    for(const row of section.items){
      const key=number+'-'+(items.length+1);
      keys.add(key);
      const {compare,topic,related,refs,plot, ...term}=row;
      term.cases=compare.map(([label,result,body])=>[label+' · '+result,body]);
      items.push(term);
      window.atlasDepth[key]={
        topics:[{name:topic[0],body:topic[1],related}],
        sources:refs.map(id=>lessonSources[id])
      };
      if(typeof registerLessonMotion==='function')registerLessonMotion(term,compare,plot);
    }
    // 검색 CLI에서는 작업 분야나 Canvas를 로드하지 않는다.
    if(typeof atlasAreas!=='undefined'){
      const area=atlasAreas.find(a=>a.id===section.area);
      const group={id:'lesson-'+number+'-'+(i+1),area:area.id,title:section.title,keys};
      area.groups.push(group);
      atlasSituations.push(group);
    }
  }
  catalog.push({ko,en,items});
}
