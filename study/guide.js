// 기존 대표 사례를 복제하지 않고 상세의 자료와 출처를 참조한다.
const studyGuide=(()=>{
  const db=window.atlasStudy||{}, pairs=new Map(), next=new Map();
  const basisNames={play:'게임 장면·규칙',dev:'개발 자료',analysis:'사례 분석',sample:'샘플 게임'};
  // 화면에서 관찰할 수 있는 동작만 붙인다. 개발 원문과 다른 게임인 경우 출처도 분리한다.
  const scenes={
    '4-5':[{from:'games/overwatch/2-15',title:'두 특전 사이의 거리와 목표 크기',note:'약 4초에 나란히 뜨는 두 특전의 원형 아이콘을 보세요. 왼쪽에서 오른쪽으로 옮긴다면 두 중심 사이가 이동 거리입니다. 간격이 같아도 선택 영역이 넓을수록 겨냥하기 쉬워집니다. 실제 클릭 범위와 걸린 시간은 영상만으로 알 수 없습니다.'}],
    '6-3':[{from:'games/elden-ring/6-4',title:'프레임 시간 그래프에서 느린 구간 찾기',note:'계단을 오를 때 아래쪽 그래프에서 갑자기 길어진 프레임을 찾으세요. 이 그래프는 시간순입니다. p99를 구하려면 같은 구간의 프레임 시간을 크기순으로 정렬해야 합니다. 계산 과정은 도형에서 확인하세요.'}],
    '18-2':[{from:'terms/12-25/0',title:'멀리 누운 바닥의 무늬 비교',note:'아래쪽의 Anisotropic Filtering이 Off에서 2×, 4×, 8×, 16×로 바뀝니다. 가까운 돌과 멀리 있는 흙길 중 어느 쪽 무늬가 더 달라지는지 보세요. 비스듬한 면을 작게 표시할 때 쓰는 필터링입니다.'}],
    '18-7':[
      {from:'terms/1-28/0',title:'적중 순간에 튀는 붉은 파편',note:'첫 1초를 천천히 재생하세요. 적중 지점에서 여러 개의 붉은 점이 튀어나와 서로 다른 방향으로 흩어집니다. 생성과 이동을 눈으로 구분할 수 있지만 실제 입자 수나 구현 방식은 이 화면에 표시되지 않습니다.'},
      {from:'games/stellar-blade/1-28',title:'검의 궤적과 불꽃의 움직임',note:'첫 전투에서 검을 따라 이어지는 밝은 선과 타격 지점에서 떨어져 나가는 불꽃을 구분해 보세요. 작은 불꽃들이 각자 이동하다 사라지는 모습이 도형의 입자 수명에 대응합니다.'}
    ]
  };
  const shortcuts={
    '1-1':['발판 이탈 점프','절벽 점프','낙하 점프','점프 유예','늦은 점프'],
    '1-2':['착지 전 점프','착지 직전 점프','점프 선입력','착지 점프','점프 입력 예약'],
    '1-3':['입력 예약','커맨드 선입력'],'1-4':['타격 정지','히트렉','히트랙'],
    '17-2':['구르기 무적','회피 무적','무적 시간','회피 판정','아이프레임','i frames'],
    '19-1':['선딜','공격 선딜','공격 발동','선딜레이','공격 준비 시간'],
    '19-2':['공격 판정 지속','유효 프레임'],'19-3':['공격 후딜','후딜','후딜레이'],
    '6-4':['프레임 드랍','프레임 드롭','화면 끊김','스터터링','순간 렉'],
    '6-2':['프레임 간격','화면 버벅임'],'12-19':['화면 잔상','고스트 잔상'],
    '24-18':['뽑기 천장','확정 지급'],'27-13':['덱 구축','카드 덱빌딩'],
    '27-17':['카드 스킵','보상 스킵','보상 건너뛰기']
  };
  const featured=[
    ['1-1','1-2','발판에서 떨어진 뒤에 누른 점프를 허용한다.','착지 직전에 누른 점프를 기억한다.'],
    ['21-3','21-4','기본값을 기준으로 증가율을 더한다. 100 × (1 + 0.2 + 0.2) = 140.','앞선 결과에 다음 배율을 곱한다. 100 × 1.2 × 1.2 = 144.'],
    ['10-1','10-2','현재 화면의 색과 깊이를 따라가므로 화면 밖 단서가 사라질 수 있다.','장면의 기하 정보에 반사 광선을 쏜다. 화면 밖 물체도 추적 대상이면 비친다.'],
    ['19-18','17-2','맞고 피해를 받아도 동작을 이어갈 수 있다.','보호 대상인 공격의 피격 판정 자체를 무시한다.'],
    ['12-7','12-19','움직임을 표현하기 위해 이동 방향으로 번지게 한다.','이전 영상이 잘못 남아 이동한 자리에서 윤곽이 겹친다.'],
    ['24-17','24-18','실패할 때 다음 시도의 성공 확률이 올라간다.','보장 순번에 도달하면 반드시 지급한다.'],
    ['27-13','27-17','보상으로 덱을 바꿔 다음 전투의 선택지를 늘린다.','불필요한 추가를 피해서 기존 카드의 등장 확률을 지킨다.']
  ];
  const references={
    '17-2':['Enter the Gungeon','구르는 동안 언제 다시 맞을까','https://blog.playstation.com/archive/2016/04/05/the-gungeoneers-guide/','개발자 데이브 크룩스는 구르기 전반에는 탄을 그대로 통과하지만 땅에 닿으면 다시 피해를 받는다고 설명한다. 다른 게임의 구르기에도 같은 길이의 무적 시간이 주어지는 것은 아니다.'],
    '1-35':['리그 오브 레전드','조이 Q의 전조','https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/','라이엇은 위협이 큰 기술에 시선을 끄는 단서를 둔다. 조이의 Q는 밝고 채도가 높은 색과 미리 들리는 소리를 함께 쓴다.'],
    '27-13':['매직 더 개더링','부스터 드래프트와 덱 구성 시점','https://magic.wizards.com/en/formats/booster-draft','한 장을 고르고 남은 카드를 옆으로 넘긴다. 이렇게 고른 카드로 대전 전에 덱을 구성한다. 전투 사이에 덱이 바뀌는 슬레이 더 스파이어 2와 선택 시점을 비교해 보자.'],
    '30-1':['발로란트','프랙처의 초기 집라인 배치','https://playvalorant.com/en-us/news/dev/controlled-ruptures-making-valorant-s-fracture/','회색 블록으로 만든 초기 맵과 집라인을 더 넣어 본 미니맵을 비교해 보자. 세부 미술 작업 전에 진입 경로를 실험한 사례다.'],
    '31-4':['Factorio','지형의 큰 굴곡과 잔굴곡','https://factorio.com/blog/post/fff-390','세 가지 크기의 기초 노이즈 그림에서 같은 폭 안에 밝고 어두운 영역이 몇 번 바뀌는지 비교해 보자. 변화가 촘촘할수록 주파수가 높다.'],
    '31-5':['Factorio','해안선에 굴곡을 더하는 과정','https://factorio.com/blog/post/fff-390','해안선에 옥타브를 추가하는 그림을 보자. 큰 만의 윤곽을 유지하면서 작은 굴곡이 겹친다.'],
    '34-11':['The Last of Us Part I','듀얼센스 조작 재지정','https://blog.playstation.com/2022/08/26/the-last-of-us-part-i-full-list-of-accessibility-features/','조작 설정에서 버튼뿐 아니라 터치패드 쓸기와 컨트롤러 흔들기에 연결된 명령도 다른 입력으로 옮길 수 있다.'],
    '34-17':['Factorio','비행 유닛이 무리를 지으면 물을 우회한 이유','https://factorio.com/blog/post/fff-345','각자 날 때는 물을 건너지만, 무리에는 지상용 충돌 마스크가 고정되어 있었다. 수정 뒤의 시연에서 무리 전체가 통과할 수 있는 길을 어떻게 고르는지 보자.']
  };
  function link(store,k,row){
    if(!store.has(k))store.set(k,[]);
    if(!store.get(k).some(a=>a[0]===row[0]))store.get(k).push(row);
  }
  function pair(k,b,left,right){
    if(!termByKey.has(k)||!termByKey.has(b)||k===b||!left||!right)return;
    link(pairs,k,[b,left,right]);link(pairs,b,[k,right,left]);
  }
  function init(){
    featured.forEach(row=>pair(...row));
    // 출처는 원래 순번으로 고정한다. 재사용한 영상을 다시 참조하지 않는다.
    const originals=new Map(terms.map(t=>[t.key,[...t.clips]]));
    const media=new Map();
    for(const clips of originals.values())for(const clip of clips){
      media.set(clip.asset,clip);
      for(const frame of clip.frames||[])if(!media.has(frame.asset))media.set(frame.asset,{...clip,asset:frame.asset,poster:frame.asset,frames:[frame]});
    }
    for(const entry of Object.values(db))for(const ref of entry.examples||[]){
      if(ref.image&&ref.url&&!media.has(ref.image))media.set(ref.image,{asset:ref.image,poster:ref.image,frames:[{asset:ref.image,title:ref.title}],by:ref.title,source:ref.url});
    }
    const limits={
      'ow-fp-ana-ik.mp4':'손을 총에 고정한 예시입니다. 발을 지면에 맞추는 과정은 도형에서 비교하세요.',
      'toem-camera.mp4':'사진을 찍는 과정이 플레이의 일부입니다. 마리오의 포토 모드처럼 시간이 멈추는지는 이 장면으로 판단할 수 없습니다.',
      'dave-underwater-photo.mp4':'임무의 촬영 조건을 맞추는 장면입니다. 자유롭게 장면을 멈추고 꾸미는 포토 모드와 비교해 보세요.',
      'er-dialog-menu.mp4':'입력을 거르는 방식은 화면에서 구별할 수 없습니다. 두 방식이 코드에서 갈리는 예는 사례 원문을 보세요.',
      'texture-levels.mp4':'해상도 옵션의 차이만 보입니다. 텍셀 밀도를 계산하려면 표면의 실제 길이와 그 위에 쓰인 텍셀 수가 필요합니다.'
    };
    for(const item of terms){
      const k=item.key,entry=db[k]||{};
      if(entry.pair)pair(k,...entry.pair);
      if(entry.before&&termByKey.has(entry.before))link(next,entry.before,[k]);
      item.study=entry;
      for(const clip of item.clips){
        const limit=limits[clip.asset.split('/').pop()];
        if(limit)clip.note+=' '+limit;
      }
      const [game,title,url,note]=references[k]||[];
      item.readings=url?[{game,title,url,note}]:[];
      const proof=window.atlasEvidence?.[k];
      const refs=[...(entry.examples||[]),...(scenes[k]||[])];
      if(proof){
        item.readings.unshift(proof);
        if(proof.from||proof.image)refs.push(proof);
      }
      for(const ref of refs){
        let example;
        if(ref.from){
          const [type,id,sub]=ref.from.replace(/^#/,'').split('/');
          example=type==='games'?gameCases.termExamples(sub).find(e=>e.caseHash==='#games/'+id+'/'+sub):originals.get(id)?.[+sub];
          if(!example){console.warn('자료 연결 실패',k,ref.from);continue}
          example={...example,note:ref.note,scene:ref.title||example.scene||'',termScene:true};
        }else if(ref.image&&ref.url){
          example={asset:ref.image,poster:ref.image,frames:[{asset:ref.image,title:ref.title}],by:ref.title,game:ref.game,note:ref.note,source:ref.url,termScene:true};
        }else if(ref.url?.startsWith('https://')||ref.url?.startsWith('http://')){
          item.readings.push(ref);continue;
        }
        if(!example||item.clips.some(x=>x.asset===example.asset))continue;
        item.clips.push(example);
      }
      const visual=window.atlasVisuals?.[k];
      if(visual){
        const {asset,image,game,title,by,url,note,kind}=visual;
        const source=asset?media.get(asset):null;
        const label={direct:'화면에서 확인',context:'원리 설명용 장면',debug:'개발 화면'}[kind];
        if(!label||item.clips.length||(!source&&!(image&&url&&by))){
          console.warn('자료 연결 실패',k,asset||image);
        }else{
          const base=source||{asset:image,poster:image,frames:[{asset:image,title}],source:url,by};
          item.clips.push({...base,game,scene:title,note,termScene:true,visualKind:kind,visualLabel:label});
        }
      }
      if(!item.video&&item.clips.length){item.video=item.clips[0];item.openExample=true}
      const extra=[...item.readings,...item.clips.slice(originals.get(k).length)];
      for(const ref of extra)ref.search=searchIndex([gameSearchName(ref),ref.title,ref.scene]);
      item.searchText+=' '+searchIndex([...(entry.words||[]),...(shortcuts[k]||[]),...extra.map(e=>e.search)]);
      item.keywords=(entry.words||[]).map(foldName);
    }
    const add=termByKey.get('21-3'),mul=termByKey.get('21-4');
    add.exercise=mul.exercise;
    mul.spec='기본값 100에 독립된 증가 효과 20%를 두 번 곱해 144로 계산한다.';
  }
  function readingMatch(item){
    if(!item.readings.length)return false;
    const query=foldName(queryWords(find('query').value).join(' '));
    const matches=c=>[c.game,c.english,...(gameAliases[c.game]||'').split(' ')].some(name=>{
      const alias=foldName(name||'');
      return alias&&(query.includes(alias)&&(alias.length>=2||alias===query));
    });
    return query&&item.readings.some(matches)&&!item.clips.some(matches);
  }
  function rank(item,query){
    if(shortcuts[item.key]?.some(x=>foldName(x)===query))return .15;
    if(item.keywords.includes(query))return .7;
    return Infinity;
  }
  function related(group,t,key){
    const a=element('a',t.ko+' →');a.href='#'+t.key;
    a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();
      openRelated(t,activeSituation?.keys.has(t.key)?activeSituation:t.situations.find(s=>s.keys.has(key)));
      find('results').scrollIntoView({block:'start'});
    };
    group.append(a);
  }
  function render(t){
    const cmp=find('study-compare'),box=find('study-plan'),info=t.study;
    cmp.replaceChildren();box.replaceChildren();
    const choices=pairs.get(t.key)||[];
    cmp.hidden=!choices.length;
    if(choices.length){
      const toggle=document.createElement('details'),summary=element('summary','비슷한 용어 구별 · '+termByKey.get(choices[0][0]).ko+(choices.length>1?' 외 '+(choices.length-1)+'개':''));
      toggle.append(summary);
      for(const [id,left,right] of choices){
        const other=termByKey.get(id),row=element('div',''),here=element('p',''),there=element('p','');
        row.className='distinction';here.append(element('strong',t.ko),left);related(there,other,t.key);there.append(right);row.append(here,there);toggle.append(row);
      }
      cmp.append(toggle);
    }
    if(info.decide||info.test)box.append(element('h3','내 게임에 적용하기'));
    for(const [label,body] of [['선택 기준',info.decide],['검증 방법',info.test]]){
      if(body){const p=element('p','');p.append(element('strong',label+'  '),body);box.append(p)}
    }
    const order=element('div','');order.className='study-path';
    const prev=termByKey.get(info.before);
    const after=next.get(t.key)||[];
    if(prev){order.append(element('strong','먼저 보기'));related(order,prev,t.key)}
    if(after.length){order.append(element('strong','이어서 보기'));for(const [id] of after.slice(0,3))related(order,termByKey.get(id),t.key)}
    if(order.children.length)box.append(order);
    const sources=find('sources');sources.replaceChildren();
    for(const ref of t.readings){
      const p=element('p','');
      if(ref.basis)p.append(element('strong',basisNames[ref.basis]),' ');
      p.append(depthLink(ref.game+' · '+ref.title+' ↗',ref.url),element('br',''),ref.note);sources.append(p);
    }
    box.hidden=!box.children.length;
  }
  function suggest(box,words,sentence){
    const tokens=words.filter(w=>w.length>=2);
    const candidates=atlasSituations.map(s=>{
      const title=searchIndex([s.title,situationKeywords[s.id]]);
      const score=tokens.reduce((sum,w)=>sum+(hasWord(title,w)?4:[...s.keys].some(k=>termByKey.get(k)?.names.some(n=>n.includes(foldName(w))))?1:0),0);
      return {s,score};
    }).filter(x=>x.score).sort((a,b)=>b.score-a.score);
    const group=element('div','');group.className='topic-links';
    if(!sentence&&candidates.length){
      group.append(element('span','관련 작업 상황'));
      for(const {s} of candidates.slice(0,3))group.append(depthAction(s.title,()=>openGroup(s)));
    }else{
      for(const key of ['구르기 무적','점프 선입력','공격 선딜'])group.append(depthAction(key,()=>{
        clearFilters();find('query').value=key;chooseArea('all');find('query').focus();
      }));
    }
    box.append(group);
  }
  return {init,rank,render,suggest,readingMatch};
})();
