/* One player at a time across gallery cards, including native media controls. */
const previewKinds={video:'게임 영상',motion:'도형 애니메이션',figure:'엔진 자료',sound:'소리 비교',exercise:'직접 실험',case:'조건 비교',story:'단계 도해'};
// 재생 조작 아이콘 한 벌(16px, 선 굵기 1.5). 방향과 링크는 화살표 문자(← → ↑ ↓ ↗)로 통일한다.
const icon={
  play:'<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.25v9.5L12.25 8z"/></svg>',
  pause:'<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.75 3.25h2v9.5h-2zM9.25 3.25h2v9.5h-2z"/></svg>'
};
function setIconLabel(button,name,text){button.innerHTML=icon[name];button.append(text)}
let stopActivePreview=null;
function stopPreviews(){const stop=stopActivePreview;stopActivePreview=null;if(stop)stop()}
function activatePreview(stop){if(stopActivePreview!==stop){stopPreviews();stopActivePreview=stop}}
function preferredPreview(item){
  const filter=formatMode();
  if(filter)return filter;
  if(matchingTopic(item)?.demo)return 'motion';
  if(studyGuide.readingMatch(item))return 'sources';
  const query=find('query').value.trim().toLowerCase();
  if(!item.openExample&&item.motion&&!item.sound&&(query===item.ko.toLowerCase()||query===item.en.toLowerCase()))return 'motion';
  return item.video?'video':item.figure?'figure':item.sound?'sound':item.motion?'motion':'exercise';
}
function previewButton(text,label,fn){
  const button=element('button',text);button.type='button';button.className='preview-action';
  button.setAttribute('aria-label',label);button.onclick=fn;return button;
}
function previewCard(item,open,override=null){
  const kind=override||preferredPreview(item),card=element('article',''),stage=element('div',''),body=element('div','');
  const topic=matchingTopic(item);
  card.className='term-card';card.dataset.key=item.key;stage.className='preview-stage type-'+kind;body.className='card-body';
  let note=item.definition,source=item.group.ko,credit='',typeName='';
  const observation=element('p','');observation.className='preview-observation';observation.hidden=true;
  function showObservation(){if(note&&note!==item.definition){observation.textContent=note;observation.hidden=false}}
  if(kind==='video'){
    const clip=item.clips[preferredClipIndex(item)];
    credit=clip.game;note=clip.note;typeName=clipType(clip);
    if(clip.frames){
      const img=new Image();let index=0;
      function display(){const frame=clip.frames[index];img.src=frame.asset;img.alt=clip.game+' · '+item.ko+' · '+frame.title}
      display();
      const link=element('a','');link.className='still-preview';
      link.href='#'+item.key+'?m=video&clip='+preferredClipIndex(item);
      link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open(item,'video');find('clip-frames').children[index]?.click()};
      link.append(img);stage.append(link);
      if(clip.frames.length>1)stage.append(previewButton('다음 화면 →',item.ko+' 다음 비교 화면',()=>{
        index=(index+1)%clip.frames.length;display();showObservation();
      }));
    }else{
      const movie=document.createElement('video');
      movie.poster=clip.poster;movie.playsInline=true;movie.preload='none';movie.loop=true;movie.setAttribute('aria-label',clip.game+' · '+item.ko);
      const stop=()=>movie.pause();
      const button=previewButton('',item.ko+' 게임 영상 미리 재생',async()=>{
        activatePreview(stop);showObservation();if(!movie.getAttribute('src'))movie.src=clip.asset;
        movie.controls=true;button.hidden=true;
        try{await movie.play()}catch{button.hidden=false;movie.controls=false}
      });setIconLabel(button,'play','재생');
      movie.onplay=()=>{activatePreview(stop);showObservation()};
      movie.onclick=()=>{if(!movie.controls)button.click()};
      stage.append(movie,button);
    }
  }else if(kind==='motion'){
    // 비교 실험은 415px 논리 폭을 유지하고, 16:9 카드 안에서 원래 비율로 표시한다.
    const compare=compareStill.has(item.en),W=compare?415:600,H=compare?213:260,k=compare?2:1;
    const cv=document.createElement('canvas');cv.width=W*k;cv.height=H*k;cv.setAttribute('role','img');cv.setAttribute('aria-label',item.ko+' 도형 미리보기');
    const cx=cv.getContext('2d'),draw=p=>{cx.setTransform(k,0,0,k,0,0);cx.clearRect(0,0,W,H);cx.save();
      if(topic?.demo)cullingDrawing(cx,W,H,p,topic.demo);else motions.get(item.en)(cx,W,H,p,item.en);
      cx.restore()};
    let raf=0,running=false,started=false,visible=true,watcher=null,t=stillPoint(item),previous=null;draw(t);
    const stop=()=>{cancelAnimationFrame(raf);running=false;previous=null;watcher?.disconnect();watcher=null;setIconLabel(button,'play','재생');button.setAttribute('aria-label',item.ko+' 애니메이션 미리 재생')};
    function tick(now){if(!running||!visible){previous=null;return}if(previous!==null)t=(t+Math.min(100,now-previous)/4400)%1.12;previous=now;draw(Math.min(1,t));raf=requestAnimationFrame(tick)}
    const button=previewButton('',item.ko+' 애니메이션 미리 재생',()=>{
      if(running){stop();return}activatePreview(stop);showObservation();if(!started){t=0;started=true}running=true;setIconLabel(button,'pause','정지');button.setAttribute('aria-label',item.ko+' 미리보기 일시정지');raf=requestAnimationFrame(tick);
      // 재생 중에만 보임 여부를 살핀다. 카드가 화면 밖으로 나가면 멈췄다가 돌아오면 이어 간다.
      watcher??=whenVisible(cv,v=>{visible=v;if(v&&running){cancelAnimationFrame(raf);previous=null;raf=requestAnimationFrame(tick)}});
    });setIconLabel(button,'play','재생');cv.onclick=()=>button.click();stage.append(cv,button);note=(topic?.demo&&topic.body)||motionNotes.get(item.en)||note;
  }else if(kind==='figure'){
    const img=new Image(),frames=item.figure.frames;let index=0;credit='Godot Engine';
    function change(){const [file,title,caption]=frames[index];img.src='media/godot/'+file;img.alt=item.ko+' · '+title;return caption}
    note=change();stage.append(img);
    if(frames.length>1){
      const next=previewButton('다음 그림 →',item.ko+' 다음 비교 그림',()=>{index=(index+1)%frames.length;note=change();showObservation()});
      img.onclick=()=>next.click();img.style.cursor='pointer';stage.append(next)
    }
  }else if(kind==='sound'){
    const id=item.sound,labels=soundLabels[id-1],wave=new Image(),audio=document.createElement('audio');
    wave.src='media/waves/'+id+'.png';wave.alt=labels[1]+' 예시의 파형';audio.preload='none';
    note=labels[2];const buttons=element('div','');buttons.className='sample-buttons';
    const stop=()=>{audio.pause();for(const b of buttons.children)b.setAttribute('aria-pressed','false')};
    for(const [i,name] of labels.slice(0,2).entries()){
      const b=previewButton('',name+' 듣기',async()=>{
        if(!audio.paused&&b.getAttribute('aria-pressed')==='true'){stop();return}
        activatePreview(stop);stop();showObservation();audio.src='media/audio/'+id+'-'+i+'.wav';b.setAttribute('aria-pressed','true');try{await audio.play()}catch{stop()}
      });setIconLabel(b,'play',name);b.setAttribute('aria-pressed','false');buttons.append(b)
    }
    audio.onended=stop;stage.append(wave,audio,buttons);
  }else if(kind==='exercise'){
    stage.classList.add('text-sample');renderExercise(stage,item.exercise);note=item.exercise.prompt;
  }else if(kind==='sources'){
    const query=queryWords(find('query').value);
    const ref=item.readings.find(r=>query.length&&query.every(q=>hasWord(r.search,q)))||item.readings[0];
    const read=element('button','');read.type='button';read.className='source-teaser';
    read.append(element('b',ref.game),element('span',ref.title),element('small',item.readings.length>1?'사례 '+item.readings.length+'건 읽기 →':'사례 읽기 →'));
    read.onclick=()=>open(item,kind);stage.append(read);
  }else if(kind==='story'){
    stage.classList.add('text-sample');const steps=element('ol','');for(const line of item.diagram)steps.append(element('li',line));stage.append(steps);
  }else{
    stage.classList.add('text-sample');for(const [title,detail] of item.cases){const p=element('p','');p.append(element('b',title),document.createTextNode('  '+detail));stage.append(p)}note=item.question;
  }
  const meta=element('div','');meta.className='card-meta';
  const alternatives=[['motion','도형',item.motion],['video',exampleLabel(item),availableExample(item,'video',topic)],['sound','소리',item.sound],['figure','엔진 그림',availableExample(item,'figure',topic)]].filter(([, ,available])=>available);
  if(item.readings.length)alternatives.push(['sources','사례 원문']);
  if(alternatives.length>1&&!find('format').value&&alternatives.some(([id])=>id===kind)){
    const switcher=element('div','');switcher.className='preview-switch';switcher.setAttribute('role','group');switcher.setAttribute('aria-label',item.ko+' 미리보기 형식');
    for(const [id,name] of alternatives){
      const b=element('button',name);b.type='button';b.setAttribute('aria-pressed',kind===id);
      b.onclick=()=>{if(kind===id)return;stopPreviews();const replacement=previewCard(item,open,id);card.replaceWith(replacement);replacement.querySelector('.preview-switch [aria-pressed=true]').focus({preventScroll:true})};
      switcher.append(b);
    }meta.append(switcher);
  }else meta.append(element('span',kind==='video'?typeName:kind==='sources'?'사례·원문 '+item.readings.length:previewKinds[kind]));
  // 게임·엔진 이름은 무대 왼쪽 아래에 출처로 적는다. 꼬리표 줄에는 자료 유형과 분야만 남아 서로 밀어내지 않는다. 원문 분류는 형식 전환 버튼이 없을 때만 덧붙인다.
  if(credit){const by=element('span',credit);by.className='stage-credit';stage.append(by)}else if(!meta.querySelector('.preview-switch'))meta.append(element('span',source));
  const area=atlasAreas.find(a=>a.id===item.situations[0]?.area);
  if(!activeArea&&area){
    const scope=element('button',area.name);scope.className='card-area';scope.type='button';
    scope.setAttribute('aria-label',area.name+' 분야의 용어 보기');
    scope.onclick=()=>{chooseArea(area.id);find('browse-heading').focus()};
    meta.append(scope);
  }
  const title=element('a',item.ko),route=new URLSearchParams({m:kind});
  const english=element('small',item.en);
  english.lang='en';
  const arrow=element('span','\u00a0→');
  arrow.setAttribute('aria-hidden','true');
  title.append(arrow,english);
  if(topic?.demo&&kind==='motion')route.set('v',topic.demo);
  if(kind==='video'&&item.clips.length>1)route.set('clip',preferredClipIndex(item));
  title.href='#'+item.key+'?'+route;title.className='card-title';
  title.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open(item,kind)};
  const heading=element('div','');heading.className='card-heading';heading.append(title);
  const button=stage.querySelector(':scope > .preview-action');if(button)heading.append(button);
  // 카드에는 쉬운 한 줄 풀이만 둔다. 긴 정의는 상세에서 보여 주고, 풀이가 아직 없는 용어만 정의로 대신한다.
  const p=element('p',item.tagline||item.definition);p.className=item.tagline?'card-tagline':'card-note';body.append(meta,heading,p);
  if(topic){const hit=element('p','세부 개념 · '+topic.name);hit.className='depth-hit';body.append(hit)}
  body.append(observation);card.append(stage,body);
  return card;
}
