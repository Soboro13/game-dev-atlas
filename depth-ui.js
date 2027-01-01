let activeVariant = null;
// These clips and engine frames isolate the named technique within a compound entry.
const depthExamples={
  '1-2':{'버튼 유지 조건':{film:'media/celeste-2.mp4'}},
  '1-13':{'정점 속도 구간':{motion:'정점 전후 궤적 비교',film:'media/celeste-3.mp4'}},
  '1-37':{'발판 이탈 속도':{motion:'리프트 속도 비교',film:'media/celeste-7.mp4'}},
  '2-6':{'행위자와 환경의 관계':{film:'media/feel/metroid-morph-tunnel.mp4'}},
  '2-15':{'상대에게도 돌아가는 이득':{film:'media/depth-play/kart-spin-boost.mp4'}},
  '2-20':{'근접 반응':{film:'media/depth-play/tsushima-shore-crabs.mp4'}},
  '2-31':{'화각과 피사계 심도':{film:'media/depth-field/odyssey-snapshot.mp4'}},
  '4-14':{'포커스 순서':{film:'media/feel/tlou-controller-focus.mp4'}},
  '6-2':{'표시 주기 맞추기':{film:'media/systems-game/sekiro-frame-pacing.mp4'}},
  '6-15':{'가림 컬링':{frame:'occlusion_culling_enabled.png'}},
  '7-6':{'표본 수와 분산':{motion:'표본 평균의 변화 재생'}},
  '7-23':{'자체 발광과 주변 기여':{film:'media/depth-systems/minecraft-emissive-lava.mp4'}},
  '8-5':{'비교 결과 평균':{motion:'고정 폭과 가변 폭 비교'},'차폐물 탐색':{film:'media/graphics/far-cry-pcss.mp4',motion:'차폐물 높이 변화 재생'}},
  '9-11':{'바탕색의 역할 전환':{frame:'spatial_material13.png'},'거칠기 지도':{frame:'spatial_material14.png'}},
  '12-18':{'다중 표본 커버리지':{frame:'antialiasing_msaa_4x.webp',film:'media/graphics/mass-effect-edge-aa.mp4'},'빠른 근사 필터':{frame:'antialiasing_fxaa.webp'},'형태 기반 경계 탐색':{frame:'antialiasing_smaa.webp'}},
  '15-8':{'수직 레이어링':{film:'media/depth-field/smw-yoshi-music.mp4',audio:true}}
};
function matchingTopic(item) {
  const query=queryWords(find('query').value).join(' ');
  if (!query||query===item.ko.toLowerCase()||query===item.en.toLowerCase()) return null;
  const folded=foldName(query);
  return folded&&item.depth?.topics.find(topic=>[topic.name,topic.short,topic.aliases].some(name=>name&&foldName(String(name)).includes(folded)));
}
function availableExample(item,kind,topic){
  if(kind==='video')return !!item.video&&(!topic?.demo||!!topic.film);
  if(kind==='figure')return !!item.figure&&(!topic?.demo||!!depthExamples[item.key]?.[topic.name.split(' (')[0]]?.frame);
  return true;
}
function depthLink(label,url) {
  const link=element('a',label);
  link.href=url;link.target='_blank';link.rel='noreferrer';
  return link;
}
function depthAction(label,action) {
  const button=element('button',label);button.type='button';button.onclick=action;return button;
}
function focusExample(id) {
  const btn=find('tabs').querySelector('[data-mode="'+id+'"]');
  btn.focus({preventScroll:true});btn.scrollIntoView({block:'start'});
}
function renderDepth(item) {
  const data=item.depth,panel=find('depth-panel'),jump=find('depth-jump');
  panel.hidden=jump.hidden=!data?.topics.length;
  if (panel.hidden) return;
  jump.textContent='세부 개념 '+data.topics.length+'개 ↓';
  jump.onclick=()=>{find('depth-heading').focus({preventScroll:true});panel.scrollIntoView({block:'start'})};
  const match=activeVariant||matchingTopic(item);
  find('depth-topics').replaceChildren(...data.topics.map((topic,i)=>{
    const section=document.createElement('details'),title=element('summary',topic.name);
    if(topic.demo)section.dataset.variant=topic.demo;
    section.open=match?topic===match:i===0;section.append(title,element('p',topic.body));
    const links=element('div','');links.className='topic-links';
    const examples=depthExamples[item.key]?.[topic.name.split(' (')[0]];
    if(item.exercise&&(i===0||topic.name.includes('PBR maps')))links.append(depthAction('조건 바꿔 보기',()=>{show('exercise');storeRoute();focusExample('exercise')}));
    if(examples?.motion&&item.motion)links.append(depthAction(examples.motion,()=>{show('motion');storeRoute();focusExample('motion')}));
    if(examples?.audio&&item.sound)links.append(depthAction('두 소리 듣기',()=>{show('sound');storeRoute();focusExample('sound')}));
    if(examples?.frame){
      const i=item.figure?.frames.findIndex(f=>f[0]===examples.frame);
      if(i>=0)links.append(depthAction(item.figure.frames[i][1]+' 그림 비교',()=>{show('figure');renderFigure(i);storeRoute();focusExample('figure')}));
    }
    if (topic.demo) links.append(depthAction('이 기법 재생',()=>{
      activeVariant=topic;show('motion');storeRoute();focusExample('motion');
    }));
    if (topic.film||examples?.film) {
      const index=item.clips.findIndex(clip=>clip.asset===(topic.film||examples.film));
      if(index>=0) links.append(depthAction(item.clips[index].game+' 사례',()=>{
        show('video',index);storeRoute();focusExample('video');
      }));
    }
    if (Number.isFinite(topic.at)){
      const time=Math.floor(topic.at/60)+':'+String(topic.at%60).padStart(2,'0');
      links.append(depthLink('강좌 '+time+' ↗',lectureUrl+'&t='+topic.at+'s'));
    }
    if(topic.related&&termByKey.has(topic.related)){
      const next=termByKey.get(topic.related),a=element('a',next.ko+' →');a.href='#'+next.key;
      a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();
        openRelated(next);};links.append(a);
    }
    if(links.children.length)section.append(links);return section;
  }));
  const refs=find('depth-references');refs.open=false;
  refs.querySelector('ul').replaceChildren(...data.sources.map(source=>{
    const li=document.createElement('li');li.append(depthLink(source.title+' ↗',source.url));return li;
  }));
}
function syncVariants() {
  const enabled=mode==='motion'&&!!activeVariant;
  find('variant-bar').hidden=!enabled;
  if(!enabled)return;
  const note=cullingObservations[activeVariant.demo];
  find('motion-note').textContent=note;
  canvas.setAttribute('aria-label',activeVariant.name+' 애니메이션. '+note);
  for(const section of find('depth-topics').querySelectorAll('[data-variant]'))section.open=section.dataset.variant===activeVariant.demo;
  const bar=find('motion-variants');
  bar.replaceChildren(...selected.depth.topics.filter(t=>t.demo).map(t=>{
    const b=depthAction(t.short,()=>{activeVariant=t;syncVariants();paint();storeRoute();bar.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
    b.setAttribute('aria-label',t.name);b.setAttribute('aria-pressed',t===activeVariant);return b;
  }));
}
