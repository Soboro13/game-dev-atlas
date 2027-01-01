const find = id => document.getElementById(id);
// 동작의 결정적 순간을 카드와 동작 줄이기 모드에서 함께 쓴다.
const keyPoses={'1-4':.51,'1-5':.47,'1-21':.5,'1-35':.51,'4-13':.25,'6-3':.36,'7-6':.98,'7-13':.19};
function stillPoint(t){return keyPoses[t.key]??compareStill.get(t.en)??.57}

const soundLabels=[
  ['왼쪽의 종','오른쪽의 종','같은 종을 HRTF로 왼쪽과 오른쪽에 배치했습니다. 헤드폰에서 좌우 위치를 비교하세요.'],
  ['문 열림','문 닫힘','같은 음형에 저역 통과 필터를 적용한 예입니다. 닫힌 쪽의 높은 성분이 줄어듭니다.'],
  ['마른 박수','잔향을 더한 박수','같은 짧은 충격음에 합성 공간 응답을 컨볼루션했습니다. 소리가 끝난 뒤의 꼬리를 들으세요.'],
  ['접근 중','멀어지는 중','고정된 440Hz 경적의 수신음을 예시 속도 28m/s와 음속 343m/s로 계산했습니다. 두 음의 높이를 비교하세요.'],
  ['발걸음만','발걸음과 숲 배경','발걸음 사이의 빈 구간을 들어 보세요. 두 번째에는 바람과 새소리를 본뜬 합성음이 남습니다.'],
  ['같은 걸음 반복','음높이와 세기 변주','걸음 간격은 같습니다. 네 번의 접촉음이 같은 높이와 세기로 반복되는지 들어 보세요.'],
  ['가까운 군중 · 4개 음원','먼 군중 · 1개 음원','목소리를 대신한 합성음입니다. 가까운 군중의 여러 음형을 멀리서는 하나의 단순한 층으로 대표합니다.'],
  ['탐험 리듬','전투 층 추가','두 예시의 기본 선율은 같습니다. 두 번째에서는 중간 박자부터 타악기 층이 합류합니다.'],
  ['두 배경 보이스','경고음에 한 자리 배정','두 음까지 허용한 예입니다. 두 번째에서는 중간부터 높은 경고음이 배경음 하나를 대신합니다.']
];
const terms = catalog.flatMap((group,category)=>group.items.map((item,index)=>({
  ...item,group,category,key:(category+1)+'-'+(index+1),motion:motions.has(item.en),figure:figures.get(item.en),sound:group.en==='Audio'?index+1:0,exercise:exercises.get(item.en)
})));
terms.forEach(indexTerm);
const canvas=find('canvas'), ctx=canvas.getContext('2d'), video=find('movie').querySelector('video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let filtered=[], selected, mode, playing=!reduced, progress=0, speed=1, last=null, frame=0, endHold=0;
const termByKey=new Map(terms.map(item=>[item.key,item]));
const situationByKey=new Map(atlasSituations.map(group=>[group.id,group]));
const gameAliases={
  'Super Mario World':'슈퍼 마리오 월드 슈퍼마리오월드 요시','Super Mario Odyssey':'슈퍼 마리오 오디세이 슈퍼마리오오디세이 스냅숏 모드 뉴동크시티',
  'Mario Kart 8 Deluxe':'마리오 카트 8 디럭스 마리오카트',
  'Rocket League':'로켓 리그 로켓리그','Minecraft with RTX':'마인크래프트 마크 RTX','Cyberpunk 2077: Phantom Liberty':'사이버펑크 2077 팬텀 리버티 사이버펑크2077',
  'DOOM 3':'둠 3 둠3 둠쓰리','Counter-Strike: Global Offensive':'카운터 스트라이크 글로벌 오펜시브 카스 CS:GO 더스트2 더스트 II','Grand Theft Auto V':'그랜드 테프트 오토 5 GTA5 GTA V',
  'Celeste':'셀레스트','Baba Is You':'바바 이즈 유','Dead Space':'데드 스페이스 데드스페이스',
  'Townscaper':'타운스케이퍼','Unpacking':'언패킹','Viewfinder':'뷰파인더','Teardown':'티어다운',
  'Mini Metro':'미니 메트로 미니메트로','TOEM':'토엠','Factorio':'팩토리오','Noita':'노이타',
  'Super Smash Bros. Ultimate':'슈퍼 스매시브라더스 얼티밋 대난투','Guilty Gear -Strive-':'길티기어 스트라이브',
  'Kirby and the Forgotten Land':'별의 커비 디스커버리','Rain World':'레인 월드','Overgrowth':'오버그로스',
  'Dead Cells':'데드 셀 데드셀','Metroid Dread':'메트로이드 드레드','The Legend of Zelda: Tears of the Kingdom':'젤다의 전설 티어스 오브 더 킹덤 왕국의 눈물',
  'Botany Manor':'보태니 매너','DAVE THE DIVER':'데이브 더 다이버','Hades':'하데스',
  'Resident Evil HD Remaster':'바이오하자드 레지던트 이블','Slay the Spire':'슬레이 더 스파이어',
  'TUNIC':'튜닉','The Last of Us Part II':'더 라스트 오브 어스 파트 2 라오어','God of War Ragnarök':'갓 오브 워 라그나로크',
  'VALORANT':'발로란트','Overwatch':'오버워치','Killer Instinct':'킬러 인스팅트',
  'Sekiro: Shadows Die Twice':'세키로 섀도우 다이 트와이스','Horizon Zero Dawn':'호라이즌 제로 던',
  'Deliver Us The Moon':'딜리버 어스 더 문','Ghost of Yōtei':'고스트 오브 요테이',
  'Ghost of Tsushima':'고스트 오브 쓰시마 대마도','Portal with RTX':'포탈 포털 RTX',
  'Justice Online (逆水寒)':'역수한','Mass Effect 3':'매스 이펙트 3 매스이펙트',
  'Shadow of the Tomb Raider':'섀도우 오브 더 툼 레이더 툼레이더','Far Cry 4':'파 크라이 4 파크라이',
  'Control':'컨트롤','Half-Life: Alyx':'하프라이프 알릭스','Batman: Arkham City':'배트맨 아캄 시티',
  'Horizon Forbidden West: Burning Shores':'호라이즌 포비든 웨스트 버닝 쇼어스',
  'Counter-Strike 2':'카운터 스트라이크 2 카스','Sea of Thieves':'씨 오브 시브즈',
  'The Witcher 3: Wild Hunt':'더 위쳐 3 와일드 헌트',"Luigi's Mansion 3":'루이지 맨션 3 루이지맨션',
  'Quake III Arena':'퀘이크 3 아레나','DOOM 3':'둠 3','Quake II RTX':'퀘이크 2 RTX','Half-Life 2':'하프라이프 2',
  'Minecraft':'마인크래프트 마크','Mindustry':'민더스트리','SuperTuxKart':'슈퍼턱스카트',
  'Cookie Cats':'쿠키 캣츠','Balatro':'발라트로','Overgrowth':'오버그로스','Hearthstone':'하스스톤',
  'Team Fortress 2':'팀 포트리스 2 팀포2','Slay the Spire 2':'슬레이 더 스파이어 2 슬더스2',
  'Street Fighter 6':'스트리트 파이터 6 스파6','osu!':'오스','osu! (lazer)':'오스 레이저'
};
function gameSearchName(clip){
  const name=(clip.game+' '+(clip.english||'')+' '+(gameAliases[clip.game]||'')).toLowerCase();
  const folded=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
  return name+' '+folded+' '+folded.replace(/\s+/g,'');
}
for(const clip of window.atlasAdditionalFilms){
  if(!gameFootage.has(clip.key))gameFootage.set(clip.key,[]);
  gameFootage.get(clip.key).push(clip);
}
const featuredGames={'2-6':'Metroid Dread','2-18':'The Legend of Zelda: Tears of the Kingdom','2-31':'Super Mario Odyssey','3-6':'Hades'};
for(const item of terms){
  item.depth=window.atlasDepth[item.key];
  item.clips=[...(gameFootage.get(item.key)||[])];
  const originallyEmpty=!item.clips.length;
  // Preserve published clip indices, including URLs to a particular culling technique.
  for(const example of gameCases.termExamples(item.key)){
    const prior=item.clips.find(c=>c.asset===example.asset);
    if(prior)Object.assign(prior,{caseHash:example.caseHash,english:example.english,scene:example.scene});
    else item.clips.push(example);
  }
  item.openExample=originallyEmpty&&item.clips.length>0||item.clips.some(clip=>clip.termScene);
  const featured=item.clips.findIndex(clip=>clip.game===featuredGames[item.key]);
  if(featured>0)item.clips.unshift(item.clips.splice(featured,1)[0]);
  item.video=item.clips[0];
  item.situations=atlasSituations.filter(group=>group.keys.has(item.key));
  const workAreas=atlasAreas.filter(area=>item.situations.some(s=>s.area===area.id));
  for(const c of item.clips)c.search=searchIndex([gameSearchName(c),c.game,c.english,c.scene]);
  item.searchText=searchIndex([item.ko,...item.aliases,item.en,item.group.ko,item.group.en,item.definition,...item.steps,
    item.tagline,item.question,item.spec,item.mistake,...item.diagram,...item.cases.flat(),
    ...(item.figure?.frames||[]).map(frame=>frame[1]),
    ...(item.depth?.topics||[]).map(t=>[t.name,t.short,t.aliases,t.body].filter(Boolean).join(' ')),
    ...item.situations.map(s=>s.title+' '+(situationKeywords[s.id]||'')),...workAreas.map(a=>a.name),...item.clips.map(c=>c.search)]);
}
studyGuide.init();
let activeArea=null,activeSituation=null,view='browse',galleryPage=1;
const pageSize=9;
const areaKeys=new Map(atlasAreas.map(a=>[a.id,new Set(a.groups.flatMap(g=>[...g.keys]))]));
function element(tag,txt){const el=document.createElement(tag);el.textContent=txt;return el}
for(const [i,group] of catalog.entries()){
  const option=element('option',group.ko);option.value=i;find('category').append(option);
}
find('summary').textContent=terms.length+'개 용어 · '+atlasSituations.length+'가지 작업 상황';
for(const [value,label] of [['film','재생 가능한 영상'],['still','스크린샷'],['sources','사례·참고 원문'],['figure','엔진 자료'],['sound','소리 비교'],['exercise','직접 실험'],['case','조건 비교']]){
  const o=element('option',label);o.value=value;find('format').append(o);
}
function stopAudio(){document.querySelectorAll('#listening audio').forEach(a=>a.pause());}
function renderFigure(index){
  const {frames,url}=selected.figure,[file,title,note]=frames[index];
  find('engine-image').dataset.index=index;
  find('engine-image').src='media/godot/'+file;find('engine-image').alt=selected.ko+' · '+title;
  find('figure-note').textContent=note;find('figure-credit').href=url;
  find('frame-buttons').replaceChildren(...frames.map((f,i)=>{
    const b=element('button',f[1]);b.setAttribute('aria-pressed',i===index);b.onclick=()=>{renderFigure(i);storeRoute();find('frame-buttons').children[i].focus({preventScroll:true})};return b;
  }));
}
function renderSound(){
  const section=find('listening'),id=selected.sound,labels=soundLabels[id-1];
  section.replaceChildren(element('p',labels[2]));
  for(const side of [0,1]){const row=element('div',''),a=document.createElement('audio');a.controls=true;a.preload='metadata';a.src='media/audio/'+id+'-'+side+'.wav';
    a.setAttribute('aria-label',labels[side]);a.onplay=()=>section.querySelectorAll('audio').forEach(other=>{if(other!==a)other.pause()});row.append(element('strong',labels[side]),a);section.append(row);}
}
function clearFilters(){find('query').value='';find('category').value='';find('format').value=''}
function hasFilters(){return Boolean(find('query').value.trim()||find('category').value||find('format').value)}
function showSearchScope(){
  const hint=activeSituation?'이 상황에서 단어 검색':activeArea?'이 분야에서 단어 검색':'용어·게임·키워드 검색  예) 구르기 무적';
  find('query').placeholder=hint;find('query').setAttribute('aria-label',hint);
}
function storeRoute(push=false){
  const params=new URLSearchParams();
  if(activeSituation)params.set('s',activeSituation.id);
  if(view==='results'){if(activeArea)params.set('a',activeArea.id);else params.set('all','1')}
  if(view==='results'&&mode)params.set('m',mode);
  window.atlasLayout?.writeRoute(params);
  if(view==='results'&&mode==='exercise')studyLab.write(params);
  if(view==='results'&&activeVariant&&(mode==='motion'||(mode==='video'&&video.dataset.index==='-1')))params.set('v',activeVariant.demo);
  if(view==='results'&&mode==='video'&&selected?.clips.length>1)params.set('clip',video.dataset.index);
  if(view==='results'&&mode==='figure'&&Number(find('engine-image').dataset.index)>0)params.set('img',find('engine-image').dataset.index);
  if(galleryPage>1)params.set('p',galleryPage);
  for(const [id,key] of [['query','q'],['category','c'],['format','f']])if(find(id).value)params.set(key,find(id).value);
  const hash=(view==='browse'?'browse/'+(activeArea?.id||'all'):(selected?.key||'search'))+(params.size?'?'+params:'');
  if(location.hash!=='#'+hash)try{history[push?'pushState':'replaceState'](null,'','#'+hash)}catch{}
}
function option(text,value){const el=element('option',text);el.value=value;return el}
function renderAreas(){
  const areas=[{id:'all',name:'모든 작업 분야'},...atlasAreas],current=activeArea?.id||'all';
  find('areas').replaceChildren(...areas.map(a=>{
    const btn=element('button','');btn.append(element('span',a.name),element('small',String(areaKeys.get(a.id)?.size||terms.length)));btn.setAttribute('aria-pressed',a.id===current);
    btn.onclick=()=>{chooseArea(a.id);find('areas').querySelector('[aria-pressed="true"]').focus({preventScroll:true})};return btn;
  }));
  const mobile=find('area-mobile');mobile.replaceChildren(...areas.map(a=>option(a.name,a.id)));mobile.value=current;
  const menu=find('situation-filter');menu.replaceChildren(option('모든 작업 상황',''));
  for(const a of activeArea?[activeArea]:atlasAreas){
    const group=document.createElement('optgroup');group.label=a.name;
    for(const s of a.groups)group.append(option(s.title,s.id));menu.append(group)
  }menu.value=activeSituation?.id||'';
}
function chooseArea(id){
  activeArea=atlasAreas.find(a=>a.id===id)||null;activeSituation=null;galleryPage=1;gallery(true);
  const heading=find('browse-heading');if(heading.getBoundingClientRect().bottom<0)heading.scrollIntoView({block:'start'});
}
function openGroup(group){
  activeSituation=group;activeArea=atlasAreas.find(a=>a.id===group.area);galleryPage=1;clearFilters();gallery(true);find('browse-heading').focus();
}
function matchingTerms(){
  if(sentenceQuery(find('query').value))return [];
  const words=queryWords(find('query').value);
  const cat=find('category').value,type=find('format').value;
  const keys=activeSituation?.keys||(activeArea&&areaKeys.get(activeArea.id));
  const candidates=keys?[...keys].map(key=>termByKey.get(key)):terms;
  const filtered=candidates.filter(item=>(cat===''||item.category===Number(cat))&&
    (type!=='motion'||item.motion)&&(type!=='sound'||item.sound)&&(type!=='exercise'||item.exercise)&&
    (!isMediaFilter(type)||item.clips.some(c=>matchesMedia(c,type)))&&
    (type!=='sources'||item.readings.length)&&words.every(word=>hasWord(item.searchText,word))&&
    (type!=='video'&&type!=='figure'||availableExample(item,type,matchingTopic(item))));
  if(words.length){
    const query=foldName(words.join(' ')),rank=item=>{
      const names=item.names;
      if(query===names[0]||query===names[1])return 0;
      if(words.length>1&&item.clips.some(c=>[c.game,c.english].some(game=>game&&
        (query===foldName(game)+names[0]||query===foldName(game)+names[1]||
         query===names[0]+foldName(game)||query===names[1]+foldName(game)))))return 0;
      const priority=studyGuide.rank(item,query);
      if(priority<.5)return priority;
      if(names.includes(query))return .5;
      if(priority<1)return priority;
      if(words.length>1&&item.clips.some(c=>words.some(word=>hasWord(gameSearchName(c),word)))&&
        words.every(w=>hasWord(item.ko+' '+item.en.toLowerCase(),w)||item.clips.some(c=>hasWord(gameSearchName(c),w))))return .8;
      if(names.some(name=>name.startsWith(query)))return 1;
      if(names.some(name=>name.includes(query)))return 2;
      return matchingTopic(item)?3:4;
    };
    const scores=new Map(filtered.map(item=>[item,rank(item)]));
    filtered.sort((a,b)=>scores.get(a)-scores.get(b));
  }
  if(!keys&&!words.length&&cat===''&&(!type||type==='video'))return sampleOrder(filtered);
  return filtered;
}
function sampleOrder(items){
  // Cover different production questions before introducing a second clip from the same game.
  const first=[],games=new Set();
  const examples=['1-1','6-15','2-5','10-2','15-8','4-17','5-6','6-2','11-5','16-2'];
  for(const t of [...examples.map(key=>termByKey.get(key)),...items]){
    if(t?.video&&items.includes(t)&&!games.has(t.video.game)){first.push(t);games.add(t.video.game)}
  }
  if(!find('format').value){
    for(const [i,key,kind] of [[3,'1-11','motion'],[5,'9-6','figure'],[8,'15-3','sound']]){
      const t=[termByKey.get(key),...items].find(item=>item&&items.includes(item)&&preferredPreview(item)===kind);
      if(t&&!first.includes(t))first.splice(i,0,t)
    }
  }
  return [...first,...items.filter(item=>!first.includes(item))];
}
function stopDetail(){cancelAnimationFrame(frame);mode=null;playing=false;video.pause();stopAudio()}
function gallery(push=false,focusKey=null){
  stopDetail();stopPreviews();view='browse';selected=null;find('results').hidden=true;find('browse').hidden=false;
  showSearchScope();renderAreas();filtered=matchingTerms();const total=Math.max(1,Math.ceil(filtered.length/pageSize));
  galleryPage=Math.max(1,Math.min(total,galleryPage));find('browse-heading').textContent=activeSituation?.title||activeArea?.name||'용어 미리보기';
  find('gallery-count').textContent=filtered.length+'개 용어';
  const section=find('gallery'),start=(galleryPage-1)*pageSize;
  section.replaceChildren(...filtered.slice(start,start+pageSize).map(item=>previewCard(item,(t,kind)=>{
    refresh(t,true,kind);find('term').focus({preventScroll:true});find('results').scrollIntoView({block:'start'});
  })));
  if(!filtered.length){
    const empty=element('div','');empty.className='gallery-empty';const reset=element('button','모든 필터 지우기');
    reset.onclick=()=>{clearFilters();chooseArea('all')};empty.append(element('p','조건에 맞는 용어가 없습니다.'));
    const words=queryWords(find('query').value);
    const sentence=sentenceQuery(find('query').value);
    if(sentence)empty.querySelector('p').textContent='문장 대신 핵심 단어를 입력하세요. 예) 구르기 무적, 공격 선딜';
    const similar=!sentence&&words.length?terms.filter(t=>words.every(w=>hasWord(t.searchText,w))).slice(0,4):[];
    if(similar.length){
      const group=element('div','');group.className='topic-links';group.append(element('span','가까운 용어'));
      for(const t of similar)group.append(depthAction(t.ko,()=>openRelated(t)));empty.append(group);
    }
    if(!similar.length&&words.length)studyGuide.suggest(empty,words,sentence);
    empty.append(reset);section.append(empty)
  }
  const pages=find('gallery-pages');pages.replaceChildren();
  if(total>1){
    const prev=element('button','← 이전'),next=element('button','다음 →'),select=document.createElement('select');
    select.setAttribute('aria-label','미리보기 페이지 선택');for(let i=1;i<=total;i++)select.append(option(i+' / '+total+' 페이지',i));select.value=galleryPage;
    const go=n=>{galleryPage=n;gallery(true);find('browse-heading').focus();find('browse-heading').scrollIntoView({block:'start'})};
    prev.disabled=galleryPage===1;next.disabled=galleryPage===total;prev.onclick=()=>go(galleryPage-1);next.onclick=()=>go(galleryPage+1);select.onchange=()=>go(Number(select.value));pages.append(prev,select,next)
  }
  storeRoute(push);
  if(focusKey)find('gallery').querySelector('[data-key="'+focusKey+'"] .card-title')?.focus();
}
function refresh(preferred=selected,push=false,preferredMode=null,variant=null,clip=null){
  stopPreviews();filtered=matchingTerms();
  if(!filtered.length){gallery(push);return}
  view='results';find('browse').hidden=true;find('results').hidden=false;showSearchScope();
  find('result-title').textContent=activeSituation?.title||activeArea?.name||(hasFilters()?'검색 결과':'전체 용어');
  find('widen').hidden=!activeArea&&!activeSituation;
  const only=filtered.length===1?filtered[0]:null;
  const nearby=only?Array.from(new Set(only.situations.flatMap(group=>[...group.keys]))).map(key=>termByKey.get(key)).filter(t=>t&&t!==only):[];
  const shown=only?[only,...nearby]:filtered;
  find('list-heading').textContent=nearby.length?'같은 상황의 용어':find('result-title').textContent;
  const list=find('list');list.replaceChildren();list.scrollTop=0;find('count').textContent=shown.length+'개 용어';
  for(const item of shown){
    const btn=element('button','');btn.dataset.key=item.key;btn.append(element('strong',item.ko),element('small',item.en));
    btn.onclick=()=>{if(!filtered.includes(item))return openRelated(item,only?.situations.find(group=>group.keys.has(item.key)));select(item,true,true);find('term').focus({preventScroll:true})};list.append(btn);
  }
  select(filtered.includes(preferred)?preferred:filtered[0],false,push,preferredMode,variant,clip);
}
function select(item,scroll,push=false,preferredMode=null,variant=null,clip=null){
  lastExercise=null;
  selected=item;find('detail').hidden=false;find('crumb').textContent=item.group.ko+'  /  '+item.group.en;
  studyGuide.render(item);
  find('term').textContent=item.ko;find('english').textContent=item.en;
  find('tagline').textContent=item.tagline||'';find('tagline').hidden=!item.tagline;renderSpec(item);
  find('question').textContent=item.question;
  find('definition').textContent=item.definition;
  find('mistake').hidden=!item.mistake;
  find('mistake-text').textContent=item.mistake||'';
  const variants=item.depth?.topics.filter(t=>t.demo)||[];
  const match=matchingTopic(item);
  activeVariant=variants.find(t=>t.demo===variant)||(match?.demo?match:variants[0])||null;
  find('variant-ghost').checked=true;renderDepth(item);gameCases.termLinks(item);
  find('term-situations').replaceChildren(...item.situations.map(group=>{
    const b=element('button',group.title+' →');b.setAttribute('aria-pressed',group===activeSituation);
    b.onclick=()=>openGroup(group);return b;
  }));
  find('case-pair').replaceChildren(...item.cases.map(([title,body])=>{const card=element('div','');card.append(element('strong',title),element('p',body));return card;}));
  video.pause();video.removeAttribute('src');video.load();delete video.dataset.index;delete find('engine-image').dataset.index;
  const steps=find('steps'), story=find('story'), tabs=find('tabs');steps.replaceChildren();story.replaceChildren();tabs.replaceChildren();
  item.steps.forEach((text,i)=>{
    steps.append(element('li',text));const node=element('div','');node.className='node';
    node.append(element('i',String(i+1)),element('span',item.diagram[i]));story.append(node);
  });
  const choices=[...(item.sound?[['sound','소리 비교']]:[]),...(item.motion?[['motion','도형 애니메이션']]:[]),...(item.video?[['video',exampleTabLabel(item)]]:[]),...(item.exercise?[['exercise','직접 실험']]:[]),...(item.figure?[['figure','엔진 자료']]:[]),['case','조건 비교'],['story','단계 도해']];
  if(item.readings.length)choices.splice(-2,0,['sources','사례·원문 '+item.readings.length]);
  choices.forEach(([id,name])=>{
    const b=element('button',name);b.dataset.mode=id;b.onclick=()=>{
      const paired=id==='video'&&mode==='motion'&&activeVariant?item.clips.findIndex(c=>c.asset===activeVariant.film):null;
      show(id,paired);storeRoute();
    };tabs.append(b);
  });
  const idx=filtered.indexOf(item);find('prev').disabled=idx<=0;find('next').disabled=idx>=filtered.length-1;
  if(filtered.length===1&&find('list').children.length>1)find('next').disabled=false;
  document.querySelectorAll('#list button').forEach(btn=>{
    const on=btn.dataset.key===item.key;btn.classList.toggle('active',on);if(on)btn.setAttribute('aria-current','true');else btn.removeAttribute('aria-current');
    if(on){const box=find('list'),offset=btn.getBoundingClientRect().top-box.getBoundingClientRect().top;if(offset<0||offset+btn.offsetHeight>box.clientHeight)box.scrollTop+=offset}
  });
  const requested=preferredMode||formatMode()||(match?.demo?'motion':studyGuide.readingMatch(item)?'sources':item.openExample?'video':'');
  const clipIndex=clip!==null&&Number.isInteger(+clip)&&(item.clips[+clip]||(+clip===-1&&activeVariant&&!activeVariant.film))?+clip:null;
  show(choices.some(([key])=>key===requested)?requested:choices[0][0],clipIndex);
  storeRoute(push);
  if(scroll)find('results').scrollIntoView({block:'start'});
}
function renderSpec(item){
  const box=find('spec'),text=find('spec-text');box.hidden=!item.spec;if(!item.spec)return;
  // 수치와 단위는 굵게 보여 기획서에서 조정할 값을 먼저 찾게 한다.
  text.replaceChildren(...item.spec.split(/(D\d+|[+−-]?\d+(?:,\d{3})*(?:\.\d+)?(?:m\/s²?|ms|%p?|fps|dB|kg|N·[sm]|MB|F|m|px)?)/).map((part,i)=>i%2?element('em',part):document.createTextNode(part)));
  find('spec-note').hidden=!/\d\s*(?:ms|%|초|프레임|픽셀|fps|개|회|칸|배|장|도|m\b|F\b|dB|원|점|명)/i.test(item.spec);find('spec-copy').textContent='복사';
}
async function copySpec(button){
  const text=find('spec-text');let ok=false;
  try{await navigator.clipboard.writeText(text.textContent);ok=true}catch{}
  if(!ok){
    // file:// 처럼 클립보드 API가 막힌 곳에서는 글을 선택해 복사 명령으로 대신한다.
    const range=document.createRange(),selection=getSelection();range.selectNodeContents(text);selection.removeAllRanges();selection.addRange(range);
    try{ok=document.execCommand('copy')}catch{}selection.removeAllRanges();
  }
  button.textContent=ok?'복사됨':'복사 실패';clearTimeout(button.resetTimer);button.resetTimer=setTimeout(()=>{button.textContent=button.id==='study-copy'?'문장 복사':'복사'},1400);
}
for(const id of ['spec-copy','study-copy'])find(id).onclick=e=>copySpec(e.currentTarget);
find('study-bible').onclick=()=>openBible(selected);
for(const event of ['input','click'])find('exercise').addEventListener(event,e=>{
  if(event==='click'&&!e.target.closest('button'))return;
  if(event==='click')studyLab.action(e.target.closest('button'));
  lastExercise=new URLSearchParams();studyLab.write(lastExercise);
  studyLab.refresh();storeRoute();
});
find('tabs').addEventListener('keydown',e=>{
  const buttons=[...find('tabs').querySelectorAll('button:not([hidden])')];
  const i=buttons.indexOf(e.target);
  if(i<0)return;
  const pos={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:buttons.length-1}[e.key];
  if(typeof pos!=='number')return;
  e.preventDefault();const b=buttons[(pos+buttons.length)%buttons.length];
  b.focus();if(b.dataset.mode)b.click();
});
find('jump-content').onclick=e=>{
  e.preventDefault();
  const target=find(!find('games').hidden?'game-query':view==='results'?'term':'browse-heading');
  const dest=target.getClientRects().length?target:find('games-heading');
  dest.tabIndex=dest.tabIndex<0?-1:dest.tabIndex;dest.focus();dest.scrollIntoView({block:'start'});
};
let lastExercise=null;
function show(id,clipIndex=null){
  displayMode(id,clipIndex);
  studyLab.sync(id);
  if(id==='exercise'&&lastExercise)studyLab.restore(lastExercise);
  window.atlasLayout?.sync();
}
function displayMode(id,clipIndex){
  cancelAnimationFrame(frame);video.pause();stopAudio();mode=id;progress=reduced?stillPoint(selected):0;endHold=0;last=null;playing=!reduced;
  find('lab').hidden=id!=='motion'&&id!=='story';find('movie').hidden=id!=='video';
  find('figure').hidden=id!=='figure';find('listening').hidden=id!=='sound';
  find('exercise').hidden=id!=='exercise';
  find('sources').hidden=id!=='sources';
  find('reading').hidden=id!=='story';find('contrast').hidden=id!=='case';
  find('lab').querySelector('.controls').hidden=id!=='motion';
  find('motion-note').hidden=id!=='motion';find('motion-note').textContent=motionNotes.get(selected.en)||'';
  if(id==='motion'){
    const note=find('motion-note'),ref=selected.readings[0];
    canvas.setAttribute('aria-label',selected.ko+' 도형 애니메이션. '+note.textContent);
    if(ref){
      const jump=element('button',ref.game+' · '+ref.title+' →');
      jump.className='read-example';
      jump.onclick=()=>{
        const tab=find('tabs').querySelector('[data-mode="sources"]');
        tab.click();tab.focus({preventScroll:true});tab.scrollIntoView({block:'nearest'});
      };
      note.append(jump);
    }
  }
  canvas.hidden=id!=='motion';find('story').hidden=id!=='story';
  syncVariants();
  [...find('tabs').children].forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.mode===id));
  if(id==='video'){renderClip(clipIndex??(video.dataset.index===undefined?preferredClipIndex(selected):Number(video.dataset.index)));return}
  if(id==='figure'){renderFigure(Number(find('engine-image').dataset.index)||0);return}
  if(id==='sound'){renderSound();return}
  if(id==='exercise'){renderExercise(find('exercise'),selected.exercise);return}
  if(id==='case'||id==='story'||id==='sources'){playing=false;return}
  paint();if(playing)frame=requestAnimationFrame(tick);
}
function paint(){
  const state=playing?'pause':'play',play=find('play');
  if(play.dataset.icon!==state){play.dataset.icon=state;play.innerHTML=icon[state];play.setAttribute('aria-label',playing?'일시정지':'재생')}
  find('seek').value=Math.round(progress*1000);
  if(mode!=='motion'||!selected)return;
  const rect=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);
  const width=Math.round(rect.width*ratio),height=Math.round(rect.height*ratio);
  if(!width||!height)return;
  if(width!==canvas.width||height!==canvas.height){canvas.width=width;canvas.height=height}
  const scale=Math.min(1,rect.width/415);
  ctx.setTransform(ratio*scale,0,0,ratio*scale,0,0);
  const w=rect.width/scale,h=rect.height/scale;
  ctx.clearRect(0,0,w,h);
  ctx.save();
  if(activeVariant)cullingDrawing(ctx,w,h,progress,activeVariant.demo,find('variant-ghost').checked);
  else motions.get(selected.en)(ctx,w,h,progress,selected.en);
  ctx.restore();
}
function tick(now){
  if(last!==null){
    const elapsed=Math.min(now-last,100)*speed;
    if(progress<1)progress=Math.min(1,progress+elapsed/4000);
    else if((endHold+=elapsed)>=650){progress=0;endHold=0}
  }
  last=now;paint();if(playing&&stageVisible)frame=requestAnimationFrame(tick);
}
// 무대가 화면 밖으로 나가면 멈추고, 다시 보이면 그 자리부터 이어 재생한다.
let stageVisible=true;
whenVisible(canvas,visible=>{stageVisible=visible;if(mode==='motion'&&playing){cancelAnimationFrame(frame);last=null;if(visible)frame=requestAnimationFrame(tick)}});
function run(on){playing=on;last=null;cancelAnimationFrame(frame);paint();if(on)frame=requestAnimationFrame(tick)}
find('play').onclick=()=>run(!playing);
find('variant-ghost').onchange=paint;
find('reset').onclick=()=>{progress=0;endHold=0;run(true)};
find('seek').oninput=e=>{progress=+e.target.value/1000;endHold=0;run(false)};
find('speed').onclick=()=>{speed=speed===1?.5:speed===.5?2:1;find('speed').textContent=speed+'×'};
find('prev').onclick=()=>select(filtered[filtered.indexOf(selected)-1],false);
find('next').onclick=()=>{if(filtered.length===1)find('list').children[1]?.click();else select(filtered[filtered.indexOf(selected)+1],false)};
function isMediaFilter(type){return type==='film'||type==='still'}
function matchesMedia(clip,type){return !isMediaFilter(type)||Boolean(clip.frames)===(type==='still')}
function formatMode(){const type=find('format').value;return isMediaFilter(type)?'video':type}
function preferredClipIndex(item){
  const type=find('format').value;
  const first=Math.max(0,item.clips.findIndex(c=>matchesMedia(c,type)));
  const query=find('query').value.toLowerCase().trim();
  if(item.key==='3-6'&&(!query||item.names.includes(foldName(query)))){
    const factorio=item.clips.findIndex(c=>c.game==='Factorio'&&matchesMedia(c,type));
    if(factorio!==-1)return factorio;
  }
  if(!query)return first;
  const words=queryWords(query);
  const topicAsset=matchingTopic(item)?.film;
  let best=item.clips.findIndex(clip=>clip.asset===topicAsset&&matchesMedia(clip,type)),bestScore=0;
  if(best<0)best=first;
  item.clips.forEach((clip,index)=>{
    if(!matchesMedia(clip,type))return;
    const title=gameSearchName(clip);
    const exact=[clip.game,clip.english].some(name=>name&&foldName(words.join(' ')).includes(foldName(name)));
    const score=words.reduce((total,word)=>total+word.length*(hasWord(title,word)?3:hasWord(clip.search,word)?1:0),exact?100:0);
    if(score>bestScore){best=index;bestScore=score}
  });
  return best;
}
function exampleLabel(item){
  return item.video?clipType(item.clips[preferredClipIndex(item)]):'게임 예시';
}
function exampleTabLabel(item){
  const kinds=new Set(item.clips.map(clipType));
  const label=kinds.size===1?clipType(item.clips[0]):'게임 예시';
  return item.clips.length>1?label+' '+item.clips.length:label;
}
function renderClip(index){
  video.dataset.index=index;
  const clip=selected.clips[index];video.pause();
  video.hidden=!clip||!!clip.frames;
  find('clip-note').hidden=find('clip-credit').hidden=!clip;
  const still=find('clip-image'),buttons=find('clip-frames'),sources=find('clip-sources');
  still.hidden=!clip?.frames;buttons.replaceChildren();sources.replaceChildren();
  buttons.hidden=!(clip?.frames?.length>1);
  if(clip?.frames){
    video.removeAttribute('src');video.removeAttribute('poster');video.load();
    const display=i=>{
      const frame=clip.frames[i];still.src=frame.asset;still.alt=clip.game+' · '+selected.ko+' · '+frame.title;
      [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    };
    if(clip.frames.length>1)clip.frames.forEach((frame,i)=>{
      const b=element('button',frame.title);b.type='button';b.onclick=()=>display(i);buttons.append(b);
    });
    display(0);
  }else still.removeAttribute('src');
  const context=find('clip-context');context.hidden=!!clip;
  if(!clip){
    context.textContent=activeVariant.name.split(' (')[0]+'의 원리는 도형에서 볼 수 있습니다. 아래에서 게임 사례가 있는 기법을 고르세요.';
  }else{
    if(!clip.frames){video.poster=clip.poster;if(video.getAttribute('src')!==clip.asset)video.src=clip.asset}
    const paired=selected.depth?.topics.find(t=>t.demo&&t.film===clip.asset);
    if(paired){
      activeVariant=paired;
      for(const section of find('depth-topics').querySelectorAll('[data-variant]'))section.open=section.dataset.variant===paired.demo;
    }
    video.setAttribute('aria-label',clip.game+' · '+selected.ko);
    const note=find('clip-note');
    note.replaceChildren();
    if(clip.visualLabel)note.append(element('strong',clip.visualLabel),' ');
    note.append(clip.note);
    find('clip-game').textContent=[clip.game,clip.scene].filter(Boolean).join(' · ');find('clip-by').textContent=[clip.kind,clip.by].filter(Boolean).join(' · ');
    const link=find('clip-source');link.hidden=!clip.source;
    if(clip.source){link.href=clip.source;link.textContent='자료 출처 ↗';link.title=clip.refs?.find(r=>r.url===clip.source)?.label||clip.by}
    if(clip.caseHash){
      const a=element('a','대표 사례와 전체 출처 →');a.href=clip.caseHash;sources.append(a);
    }else{
      for(const ref of clip.refs||[]){
        const a=element('a',ref.label+' ↗');a.href=ref.url;a.target='_blank';a.rel='noreferrer';sources.append(a);
      }
    }
  }
  const menu=find('clip-options');menu.replaceChildren();menu.hidden=selected.clips.length<2;
  if(!menu.hidden)selected.clips.forEach((s,i)=>{
    const b=element('button',[s.game,s.scene,clipType(s)].filter(Boolean).join(' · '));b.setAttribute('aria-pressed',i===index);
    b.onclick=()=>{renderClip(i);storeRoute();menu.children[i].focus({preventScroll:true})};menu.append(b)
  })
}
function filterChanged(){galleryPage=1;gallery(view==='results')}
find('query').oninput=filterChanged;find('category').onchange=filterChanged;find('format').onchange=filterChanged;
find('query').onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing||view!=='browse')return;
  const title=find('gallery').querySelector('.card-title');if(!title)return;
  const query=find('query').value.trim().toLowerCase(),first=filtered[0];
  const folded=foldName(queryWords(query).join(' '));
  const exact=filtered.filter(t=>t.names.includes(folded));
  if(filtered.length===1||first.names.slice(0,2).includes(folded)||studyGuide.rank(first,folded)<.5||exact.length===1&&exact[0]===first)title.click();else title.focus();
};
function openRelated(item,situation=null){
  clearFilters();activeSituation=situation||null;activeArea=atlasAreas.find(area=>area.id===activeSituation?.area)||null;
  galleryPage=1;refresh(item,true);find('term').focus();
}
find('more-filters').onclick=()=>{const toggle=find('more-filters');toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded')!=='true')};
find('area-mobile').onchange=e=>chooseArea(e.target.value);
find('situation-filter').onchange=e=>{
  activeSituation=situationByKey.get(e.target.value)||null;
  if(activeSituation)activeArea=atlasAreas.find(a=>a.id===activeSituation.area);
  galleryPage=1;gallery(true)
};
find('term').tabIndex=-1;
find('back').onclick=e=>{e.preventDefault();backToGallery()};
function backToGallery(){const key=selected?.key;if(key)galleryPage=Math.floor(filtered.indexOf(selected)/pageSize)+1;gallery(true,key)}
find('choose-situation').onclick=backToGallery;
find('widen').onclick=()=>{activeSituation=null;activeArea=null;galleryPage=1;gallery(true)};
function readRoute(){
  const [entry,search='']=location.hash.slice(1).split('?'),params=new URLSearchParams(search);
  if(gameCases.route(entry,params))return;
  clearFilters();for(const [id,key] of [['query','q'],['category','c'],['format','f']])find(id).value=params.get(key)||'';
  if(find('category').value||find('format').value)find('more-filters').setAttribute('aria-expanded','true');
  galleryPage=Math.max(1,parseInt(params.get('p'),10)||1);
  const item=termByKey.get(entry),area=entry.startsWith('browse/')?entry.slice(7):params.get('a');
  activeSituation=situationByKey.get(params.get('s'))||null;
  if(item&&!params.size)activeSituation=item.situations[0];
  activeArea=atlasAreas.find(a=>a.id===(activeSituation?.area||area))||null;
  if(item){
    refresh(item,false,params.get('m'),params.get('v'),params.get('clip'));
    const img=Number(params.get('img'));
    if(mode==='figure'&&img>0&&selected.figure.frames[img]){renderFigure(img);storeRoute()}
    if(view==='results'){
      if(mode==='exercise')studyLab.restore(params);
      if(window.atlasLayout)window.atlasLayout.restore(params);else window.atlasLayoutPending=params;
      find('results').scrollIntoView({block:'start'});
    }
  }else gallery();
}
window.addEventListener('hashchange',readRoute);
new ResizeObserver(()=>{if(mode==='motion')paint()}).observe(canvas);
readRoute();
