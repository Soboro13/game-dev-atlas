/* 대표 적용 사례: 게임별로 근거가 확인된 용어만 모아 보여 준다.
   자료는 cases-<게임>.js 가 window.atlasGameCases[게임 id] 에 등록한다. 파일이 없거나 형식이 틀린 항목은 건너뛴다.
   주소: #games · #games/<게임> · #games/<게임>/<용어 key>?field=<분류 번호>&q=<검색어>&ev=<근거 유형>&media=<자료 유형>
   주 자료는 실제 게임 화면·영상만 쓴다. 직접 그린 도해는 archiveDiagram 으로 받아 사례 설명 뒤에서 펼칠 때만 불러온다.
   옛 자료(mediaKind:'diagram')는 주 자료 없이 '제작 중'으로 알리고 도해는 같은 보관 칸으로 돌린다. 옛 주소 ?media=diagram 은 보관 도해가 있는 사례 목록으로 읽는다. */
window.atlasGameCases=window.atlasGameCases||{};
const gameCases=(()=>{
  const order=['elden-ring','stellar-blade','overwatch','league-of-legends'];
  const mediaKinds={gameplay:'실제 게임 장면',screenshot:'원본 스크린샷',presentation:'발표·기술 시연',comparison:'게임 화면 비교'};
  // 목록 필터 값. 주 자료 유형에 더해, 보관 도해가 있는 사례만 추리는 diagram 을 옛 주소와 같은 값으로 남겨 둔다.
  const mediaFilters={...mediaKinds,diagram:'보관 도해 있음'};
  const hasMedia=(game,value)=>Boolean(game)&&Object.hasOwn(mediaFilters,value)&&game.cases.some(c=>value==='diagram'?c.archive:c.kind===value);
  const evidenceKinds={
    observed:{name:'장면에서 확인',short:'장면',note:'게임 화면에서 직접 확인할 수 있는 장면입니다.'},
    documented:{name:'자료로 확인',short:'자료',note:'제작진 발표·패치 노트·기술 분석 등 연결된 자료에서 확인한 내용입니다.'}
  };
  const imageFile=/\.(?:jpe?g|png|webp|gif)$/i,videoFile=/\.(?:mp4|webm)$/i;
  let games=null,state={game:null,key:null,field:0,q:'',ev:'',media:''},lastTerms='#browse/all',lastGames='#games';
  const text=value=>typeof value==='string'?value.trim():'';
  const isGames=hash=>/^#games(?:[/?]|$)/.test(hash);
  const plainClick=e=>!(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey);
  // 자료 파일의 값은 그대로 믿지 않는다. 링크는 http(s)만, 미디어는 도감 폴더 안의 media/ 경로만 쓴다.
  function webUrl(value){try{const url=new URL(text(value));return url.protocol==='https:'||url.protocol==='http:'?url.href:''}catch{return ''}}
  function mediaPath(value,kind){const file=text(value);return /^media\/[^:?#\\]+$/.test(file)&&!file.split('/').includes('..')&&kind.test(file)?file:''}
  function outLink(label,url){const a=element('a',label+' ↗');a.href=url;a.target='_blank';a.rel='noreferrer';return a}
  function tag(label,kind){const el=element('span',label);el.className='tag tag-'+kind;return el}

  function build(){
    games=new Map();
    const data=window.atlasGameCases&&typeof window.atlasGameCases==='object'?window.atlasGameCases:{};
    const position=new Map(terms.map((item,index)=>[item,index]));
    for(const id of [...order.filter(id=>Object.hasOwn(data,id)),...Object.keys(data).filter(id=>!order.includes(id))]){
      const raw=data[id];if(!raw||typeof raw!=='object')continue;
      const sources=raw.sources&&typeof raw.sources==='object'?raw.sources:{},byKey=new Map(),skipped=[];
      for(const c of Array.isArray(raw.cases)?raw.cases:[]){
        const key=text(c?.key),term=termByKey.get(key),scene=text(c?.scene),body=text(c?.body);
        // 옛 자료의 도해는 주 자료로 쓰지 않는다. archiveDiagram 이 따로 없으면 그 도해를 보관 칸으로 옮겨 읽는다.
        const legacy=c?.mediaKind==='diagram',from=c?.archiveDiagram&&typeof c.archiveDiagram==='object'?c.archiveDiagram:legacy?c:null;
        const archiveClip=mediaPath(from?.clip,videoFile),archive=archiveClip?{clip:archiveClip,poster:mediaPath(from.poster,imageFile),note:text(from.mediaNote)}:null;
        const kind=!legacy&&Object.hasOwn(mediaKinds,c?.mediaKind)?c.mediaKind:'';
        const clip=legacy?'':mediaPath(c?.clip,videoFile),poster=legacy?'':mediaPath(c?.poster,imageFile);
        const problem=!term?'도감에 없는 key':byKey.has(key)?'중복 key':!scene?'scene 없음':!body?'body 없음':!clip&&!(kind==='screenshot'&&poster)&&!archive?'로컬 자료 없음':'';
        if(problem){skipped.push({key,problem});continue}
        const refs=(Array.isArray(c.sources)?c.sources:[]).map(ref=>Object.hasOwn(sources,ref)?sources[ref]:null)
          .filter(source=>source&&text(source.label)).map(source=>({label:text(source.label),url:webUrl(source.url)}));
        const entry={key,term,scene,body,evidence:Object.hasOwn(evidenceKinds,c.evidence)?c.evidence:'',edition:text(c.edition),refs,
          clip,poster,watch:webUrl(c.watch),kind,mediaNote:legacy?'':text(c.mediaNote),archive,
          // pending: 실제 화면 자료를 아직 잇지 못한 사례. 설명·출처와 보관 도해만 있다.
          pending:!clip&&!(kind==='screenshot'&&poster)};
        entry.search=searchIndex([raw.title,raw.english,term.ko,...term.aliases,...(window.atlasStudy?.[key]?.words||[]),term.en,term.group.ko,term.group.en,scene,body,entry.edition,
          evidenceKinds[entry.evidence]?.name||'',...refs.map(source=>source.label)]);
        byKey.set(key,entry);
      }
      const cases=[...byKey.values()].sort((a,b)=>position.get(a.term)-position.get(b.term)),count=test=>cases.filter(test).length;
      games.set(id,{id,title:text(raw.title)||id,english:text(raw.english),cover:mediaPath(raw.cover,imageFile),coverSource:webUrl(raw.coverSource),cases,byKey,skipped,
        fields:new Set(cases.map(c=>c.term.category)).size,clips:count(c=>c.clip),stills:count(c=>!c.clip&&!c.pending),pending:count(c=>c.pending),archived:count(c=>c.archive),observed:count(c=>c.evidence==='observed'),documented:count(c=>c.evidence==='documented')});
    }
    find('view-terms-count').textContent=terms.length;
    find('view-games-count').textContent=games.size?'게임 '+games.size+'개':'자료 없음';
    find('view-games-covers').replaceChildren(...[...games.values()].filter(game=>game.cover).slice(0,4).map(game=>{const img=new Image();img.alt='';img.onerror=()=>img.remove();img.src=game.cover;return img}));
    find('game-query').oninput=e=>setFilter({q:e.target.value});
    find('game-query').onkeydown=e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      const rows=find('game-list').querySelectorAll('.case-row');if(rows.length===1)rows[0].click();else rows[0]?.focus();
    };
    find('game-field').onchange=e=>setFilter({field:Number(e.target.value)},true);
    find('game-evidence').onchange=e=>setFilter({ev:e.target.value});
    find('game-media').onchange=e=>setFilter({media:e.target.value});
    // 목록은 한 번의 Tab 으로 지나가고, 행 사이는 방향키로 옮긴다.
    find('game-list').onkeydown=e=>{
      const rows=[...find('game-list').querySelectorAll('.case-row')],at=rows.indexOf(document.activeElement);
      const to={ArrowDown:at+1,ArrowUp:at-1,Home:0,End:rows.length-1}[e.key];
      if(at<0||to===undefined||!rows[to])return;
      e.preventDefault();rows[at].tabIndex=-1;rows[to].tabIndex=0;rows[to].focus();
    };
  }

  const filtering=()=>Boolean(state.q.trim()||state.ev||state.media);
  function matching(game,anyField=false){
    const words=queryWords(state.q);
    if(sentenceQuery(state.q))return [];
    return game.cases.filter(c=>(anyField||!state.field||c.term.category+1===state.field)&&(!state.ev||c.evidence===state.ev)&&(!state.media||(state.media==='diagram'?c.archive:c.kind===state.media))&&words.every(word=>hasWord(c.search,word)));
  }
  function hashFor(change={}){
    const next={...state,...change},params=new URLSearchParams();
    if(!next.game)return '#games';
    if(next.field)params.set('field',next.field);
    if(next.q.trim())params.set('q',next.q.trim());
    if(next.ev)params.set('ev',next.ev);
    if(next.media)params.set('media',next.media);
    return '#games/'+encodeURIComponent(next.game)+(next.key?'/'+next.key:'')+(params.size?'?'+params:'');
  }
  function store(push){const hash=hashFor();if(location.hash!==hash)try{history[push?'pushState':'replaceState'](null,'',hash)}catch{}}
  // 두 보기를 오갈 때 각자 마지막으로 보던 자리로 돌아가도록 직전 주소를 기억한다.
  function remember(hash){if(isGames(hash))lastGames=hash;else if(hash.length>1)lastTerms=hash}
  window.addEventListener('hashchange',e=>remember(new URL(e.oldURL).hash));
  function reveal(el){const top=el.getBoundingClientRect().top;if(top<0||top>innerHeight*.6)el.scrollIntoView({block:'start'})}
  function jump(hash,focusId){
    remember(location.hash);
    try{history.pushState(null,'',hash)}catch{location.hash=hash;return}
    readRoute();
    const target=find(focusId);if(!target)return;
    target.focus({preventScroll:true});reveal(target.closest('article')||target);
  }

  function route(entry,params){
    if(!games)build();
    const on=entry==='games'||entry.startsWith('games/'),termsTab=find('view-terms'),gamesTab=find('view-games');
    termsTab.href=on?lastTerms:'#browse/all';gamesTab.href=on?'#games':lastGames;
    for(const [tab,current] of [[termsTab,!on],[gamesTab,on]])if(current)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
    find('games').hidden=!on;document.querySelector('.finder').hidden=on;document.body.classList.toggle('games-mode',on);
    if(!on){stopMedia();return false}
    stopDetail();stopPreviews();view='games';selected=null;find('browse').hidden=find('results').hidden=true;
    let [,id='',key='']=entry.split('/');try{id=decodeURIComponent(id)}catch{id=''}
    const game=games.get(id),field=Number(params.get('field')),ev=params.get('ev');
    state={game:game?game.id:null,key:game?.byKey.has(key)?key:null,
      field:game&&Number.isInteger(field)&&game.cases.some(c=>c.term.category+1===field)?field:0,
      q:game?params.get('q')||'':'',ev:game&&Object.hasOwn(evidenceKinds,ev)&&game[ev]?ev:'',
      media:hasMedia(game,params.get('media'))?params.get('media'):''};
    if(state.key&&!matching(game).some(c=>c.key===state.key))state.key=null;
    store(false);   // 알 수 없는 게임·용어·필터 값은 주소에서도 지운다
    render();showRow();
    return true;
  }

  function render(){
    const game=games.get(state.game);
    find('games').dataset.pane=!game?'landing':state.key?'case':'list';
    find('games-intro').hidden=Boolean(game);find('game-view').hidden=!game;
    find('games-lead').textContent=games.size?'게임을 고르면 근거가 확인된 용어만 기술 분야별로 볼 수 있습니다.':'대표 적용 사례 자료를 불러오지 못했습니다. 도감 폴더에 cases-게임.js 파일이 있는지 확인하세요.';
    renderPicker(game);
    if(!game){stopMedia();return}
    renderFilters(game);renderResults(game);renderCase(game);
  }
  function coverBox(game,alt){
    const box=element('span','');box.className='game-cover';
    const fallback=()=>{box.classList.add('missing');box.replaceChildren(element('span',game.english||game.title))};
    if(!game.cover){fallback();return box}
    const img=new Image();img.alt=alt;img.onerror=fallback;img.src=game.cover;box.append(img);return box;
  }
  const gameChange=game=>({game:game.id,key:null,field:0,ev:state.ev&&game[state.ev]?state.ev:'',media:hasMedia(game,state.media)?state.media:''});
  function renderPicker(current){
    const picker=find('game-picker');
    if(!picker.children.length)for(const game of games.values()){
      const item=element('div',''),a=document.createElement('a'),body=element('span',''),english=element('span',game.english),count=element('span','');
      const facts=element('span',['기술 분야 '+game.fields+'개',game.observed&&'장면 확인 '+game.observed,game.documented&&'자료 확인 '+game.documented,game.clips&&'영상 '+game.clips,game.stills&&'스크린샷 '+game.stills].filter(Boolean).map(fact=>fact.replace(/ /g,'\u00a0')).join('\u00a0· '));
      item.className='game-card';item.setAttribute('role','listitem');body.className='game-card-body';
      english.className='game-english';english.lang='en';count.className='game-count';facts.className='game-facts';
      if(game.english===game.title)english.hidden=true;
      body.append(element('strong',game.title),english,count,facts);a.append(coverBox(game,''),body);item.append(a);
      if(game.coverSource){const credit=outLink('대표 프레임 출처',game.coverSource);credit.className='game-credit';credit.setAttribute('aria-label',game.title+' 대표 프레임 출처');item.append(credit)}
      a.onclick=e=>{
        if(!plainClick(e))return;e.preventDefault();
        const landing=!state.game;Object.assign(state,gameChange(game));store(true);render();
        const heading=find('game-heading');
        if(landing||heading.getBoundingClientRect().top>=innerHeight){
          heading.focus({preventScroll:true});reveal(heading);
        }else a.focus({preventScroll:true});
      };
      Object.assign(game,{card:item,link:a,count});picker.append(item);
    }
    picker.className=current?'is-strip':'is-landing';picker.hidden=!games.size;
    for(const game of games.values()){
      game.link.href=hashFor(gameChange(game));game.card.classList.toggle('current',game===current);
      if(game===current)game.link.setAttribute('aria-current','true');else game.link.removeAttribute('aria-current');
      game.count.textContent=current&&filtering()?'일치 '+matching(game,true).length+' / '+game.cases.length:'용어 '+game.cases.length+'개';
    }
  }
  function renderFilters(game){
    const query=find('game-query'),hint=game.title+' 사례에서 용어·장면 검색';
    if(query.value!==state.q)query.value=state.q;
    query.placeholder=hint;query.setAttribute('aria-label',hint);
    find('game-evidence').replaceChildren(option('모든 근거',''),...Object.entries(evidenceKinds).filter(([id])=>game[id]).map(([id,kind])=>option(kind.name+' '+game[id],id)));
    find('game-evidence').value=state.ev;
    const select=find('game-media');
    select.replaceChildren(option('모든 자료 유형',''),...Object.entries(mediaFilters)
      .filter(([id])=>hasMedia(game,id)).map(([id,label])=>option(label,id)));
    select.value=state.media;
  }
  function setFilter(change,push=false){
    Object.assign(state,change);
    const game=games.get(state.game),gone=Boolean(state.key)&&!matching(game).some(c=>c.key===state.key);
    // 보던 사례가 새 조건에서 빠지면 상세와 영상을 치운다. 이때는 주소를 새 항목으로 쌓아 뒤로가기로 그 사례에 돌아갈 수 있게 한다.
    if(gone)state.key=null;
    store(push||gone);renderPicker(game);renderFilters(game);renderResults(game);
    if(gone){find('games').dataset.pane='list';renderCase(game)}else renderNav(game);
  }
  function renderResults(game){
    const list=matching(game),all=matching(game,true),counts=new Map();
    for(const c of all)counts.set(c.term.category,(counts.get(c.term.category)||0)+1);
    const fields=[[0,'모든 분야',all.length],...[...new Set(game.cases.map(c=>c.term.category))].map(index=>[index+1,catalog[index].ko,counts.get(index)||0])];
    find('game-fields').replaceChildren(...fields.map(([id,name,count])=>{
      const b=element('button','');b.type='button';b.append(element('span',name),element('small',String(count)));
      b.setAttribute('aria-pressed',id===state.field);b.disabled=!count&&id!==state.field;
      b.onclick=()=>{setFilter({field:id},true);find('game-fields').querySelector('[aria-pressed=true]').focus({preventScroll:true})};return b;
    }));
    const menu=find('game-field');
    menu.replaceChildren(...fields.map(([id,name,count])=>{const o=option(name+' '+count,id);o.disabled=!count&&id!==state.field;return o}));menu.value=state.field;
    find('game-heading').textContent=game.title+' 적용 사례';
    find('game-count').textContent=list.length===game.cases.length?'용어 '+list.length+'개':list.length+'개 / 전체 '+game.cases.length+'개';
    const box=find('game-list');box.replaceChildren();
    if(!list.length){box.append(emptyList(game,all.length));return}
    const tabStop=list.find(c=>c.key===state.key)||list[0];let group=null,items=null;
    for(const c of list){
      if(c.term.group!==group){
        group=c.term.group;items=document.createElement('ul');
        const heading=element('h3','');heading.append(element('span',group.ko),element('small',counts.get(c.term.category)+'개'));box.append(heading,items);
      }
      const li=document.createElement('li'),row=document.createElement('a'),main=element('span',''),tags=element('span',''),scene=element('span',c.scene);
      row.className='case-row';row.dataset.key=c.key;row.href=hashFor({key:c.key});row.tabIndex=c===tabStop?0:-1;
      if(c.key===state.key)row.setAttribute('aria-current','true');
      const name=element('strong',c.term.ko+' '),english=element('small',c.term.en);
      english.lang='en';name.append(english);
      main.className='case-row-main';scene.className='case-row-scene';tags.className='case-row-tags';main.append(name,scene);
      if(c.evidence)tags.append(tag(evidenceKinds[c.evidence].short,c.evidence));
      // 영상은 ▶, 정지 화면은 유형 이름만, 실제 자료가 아직 없는 사례는 그 사실을 적는다.
      if(c.clip)tags.append(tag(mediaKinds[c.kind]||'영상','play'));else if(c.pending)tags.append(tag('실제 자료 제작 중','pending'));else tags.append(tag(mediaKinds[c.kind],'still'));
      row.onclick=e=>{if(!plainClick(e))return;e.preventDefault();openCase(c,true);find('case-term').focus({preventScroll:true});reveal(find('game-case'))};
      row.append(main,tags);li.append(row);items.append(li);
    }
  }
  function emptyList(game,elsewhere){
    const box=element('div',''),links=element('div','');box.className='game-empty';links.className='topic-links';
    if(!game.cases.length){box.append(element('p','이 게임에서 확인된 사례가 아직 없습니다.'));return box}
    box.append(element('p',sentenceQuery(state.q)?'문장 대신 용어 또는 장면의 핵심 단어를 입력하세요.':'조건에 맞는 사례가 없습니다.'));
    if(state.field&&elsewhere){const widen=element('button','모든 분야에서 '+elsewhere+'건 보기');widen.type='button';widen.onclick=()=>{setFilter({field:0},true);find('game-heading').focus()};links.append(widen)}
    for(const other of games.values()){
      const count=other===game?0:matching(other,true).length;if(!count)continue;
      const a=element('a',other.title+' '+count+'건 →');a.href=hashFor(gameChange(other));a.onclick=e=>{if(!plainClick(e))return;e.preventDefault();other.link.click()};links.append(a);
    }
    if(state.q.trim()){const a=element('a','도감 전체 용어에서 찾기 →');a.href='#browse/all?'+new URLSearchParams({q:state.q.trim()});links.append(a)}
    const reset=element('button','필터 지우기');reset.type='button';reset.onclick=()=>{setFilter({field:0,q:'',ev:'',media:''});find('game-query').focus()};
    if(links.children.length)box.append(links);
    box.append(reset);return box;
  }
  function showRow(){
    const box=find('game-list'),row=box.querySelector('[aria-current]');if(!row||box.scrollHeight<=box.clientHeight)return;
    const top=row.getBoundingClientRect().top-box.getBoundingClientRect().top;
    if(top<34||top+row.offsetHeight>box.clientHeight)box.scrollTop+=top-box.clientHeight/3;
  }
  function openCase(c,push){
    state.key=c.key;store(push);
    const rows=[...find('game-list').querySelectorAll('.case-row')],current=rows.find(row=>row.dataset.key===c.key);
    for(const row of rows){if(row===current)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current');row.tabIndex=row===(current||rows[0])?0:-1}
    find('games').dataset.pane='case';renderCase(games.get(state.game));showRow();
  }
  function stopMedia(box=find('game-case')){for(const video of box.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load()}}

  function overview(game){
    const box=element('div',''),figure=document.createElement('figure'),caption=element('figcaption','대표 프레임'),head=element('div',''),english=element('div',game.english),legend=document.createElement('dl');
    box.className='game-overview';head.className='case-head';english.className='case-english';english.lang='en';legend.className='case-facts';
    if(game.coverSource)caption.append(' · ',outLink('출처',game.coverSource));
    figure.append(coverBox(game,game.title+' 대표 장면'),caption);
    head.append(element('h2',game.title),english,element('p','근거를 확인한 용어 '+game.cases.length+'개 · 기술 분야 '+game.fields+'개. 목록에서 용어를 고르면 장면 설명과 근거가 여기에 표시됩니다.'));
    for(const [id,kind] of Object.entries(evidenceKinds))if(game[id]){const dd=element('dd',kind.note);legend.append(element('dt',kind.name+' '+game[id]),dd)}
    if(game.clips)legend.append(element('dt','영상 '+game.clips),element('dd','사례를 선택하면 도감 안에서 재생할 수 있습니다.'));
    if(game.stills)legend.append(element('dt','스크린샷 '+game.stills),element('dd','원본 화면을 그대로 담은 정지 화면으로 확인합니다.'));
    if(game.pending)legend.append(element('dt','제작 중 '+game.pending),element('dd','실제 화면 자료를 아직 잇지 못한 사례입니다. 설명과 출처는 지금도 볼 수 있습니다.'));
    box.append(figure,head,legend);return box;
  }
  function termLink(term,label,mode){
    const situation=term.situations[0],params=new URLSearchParams(situation?{s:situation.id,a:situation.area}:{all:'1'});
    if(mode)params.set('m',mode);
    const a=element('a',label);a.href='#'+term.key+(mode?'?'+params:'');
    a.onclick=e=>{if(!plainClick(e))return;e.preventDefault();jump(a.getAttribute('href'),'term')};return a;
  }
  function renderCase(game){
    const box=find('game-case'),c=game.byKey.get(state.key);stopMedia();
    if(!c){box.replaceChildren(overview(game));return}
    const term=c.term,back=element('a','← '+game.title+' 사례 목록'),head=element('div',''),crumb=element('div',game.title+'  /  '+term.group.ko),title=element('h2',term.ko),english=element('div',term.en);
    const scene=element('p',''),body=c.body.split(/\n\s*\n/).map(part=>{const p=element('p',part.trim());p.className='case-text';return p}),facts=document.createElement('dl'),about=element('section',''),links=element('div',''),nav=document.createElement('nav');
    back.className='case-back';back.href=hashFor({key:null});
    back.onclick=e=>{
      if(!plainClick(e))return;e.preventDefault();state.key=null;store(true);render();
      const row=[...find('game-list').querySelectorAll('.case-row')].find(row=>row.dataset.key===c.key);
      if(row){find('game-list').querySelector('.case-row[tabindex="0"]').tabIndex=-1;row.tabIndex=0;row.focus({preventScroll:true});row.scrollIntoView({block:'center'})}else find('game-heading').focus();
    };
    head.className='case-head';crumb.className='case-crumb';title.id='case-term';title.tabIndex=-1;english.className='case-english';english.lang='en';
    scene.className='case-scene';scene.append(element('span','적용 장면'),element('strong',c.scene));const line=element('div',''),save=element('button','＋ 바이블에 담기');
    if(c.evidence)scene.append(tag(evidenceKinds[c.evidence].name,c.evidence));
    line.className='bible-line';save.className='bible-action';save.setAttribute('aria-haspopup','dialog');
    save.onclick=()=>openBible(term,game,c);
    line.append(crumb,save);head.append(line,title,english,scene);
    facts.className='case-facts';
    const fact=(name,...content)=>{const dd=element('dd','');dd.append(...content);facts.append(element('dt',name),dd)};
    fact('버전',c.edition||'표기 없음');
    const kind=evidenceKinds[c.evidence];if(kind)fact('근거',tag(kind.name,c.evidence),' '+kind.note);else fact('근거','유형 표기 없음');
    if(c.refs.length){const list=document.createElement('ul');for(const source of c.refs){const li=document.createElement('li');li.append(source.url?outLink(source.label,source.url):source.label);list.append(li)}fact('출처',list)}else fact('출처','표기 없음');
    if(c.watch)fact('관련 영상 시점',outLink('해당 시점 열기',c.watch),' 인터넷 연결이 필요합니다.');
    about.className='case-term-box';links.className='topic-links';
    links.append(termLink(term,'용어 정의·예시 보기 →'));
    if(term.motion)links.append(termLink(term,'도형 애니메이션 →','motion'));
    for(const other of games.values())if(other!==game&&other.byKey.has(c.key)){
      const a=element('a',other.title+' 사례 →');a.href='#games/'+encodeURIComponent(other.id)+'/'+c.key;
      a.onclick=e=>{if(!plainClick(e))return;e.preventDefault();jump(a.getAttribute('href'),'case-term')};links.append(a);
    }
    about.append(element('h3','용어 정의'),element('p',term.definition),links);
    nav.id='case-nav';nav.setAttribute('aria-label','사례 이동');
    box.replaceChildren(back,head,...caseMedia(game,c),...body,...(c.archive?[archiveBox(game,c)]:[]),facts,about,nav);renderNav(game);
  }
  // 자료를 열지 못했을 때 그 자리에 띄우는 안내. 다시 시도와 출처 링크를 함께 준다.
  function mediaError(figure,c,title,retryLabel,retry){
    const message=document.createElement('dl'),description=element('dd',''),button=element('button',retryLabel),links=c.refs.filter(ref=>ref.url);
    message.className='case-facts case-error';message.append(element('dt',title),description);
    button.type='button';button.onclick=()=>{message.remove();retry()};
    message.setAttribute('role','status');description.append(button);
    // 출처는 이름에 가운뎃점이 들어 있어 한 줄에 이으면 경계가 안 보인다. 한 줄에 하나씩 적는다.
    if(links.length){
      const sources=element('dd',''),list=document.createElement('ul');
      for(const ref of links){const li=document.createElement('li');li.append(outLink(ref.label,ref.url));list.append(li)}
      sources.append(list);message.append(element('dt','출처'),sources);
    }
    figure.querySelector('[role=status]')?.remove();figure.append(message);
  }
  function mediaFigure(c,{clip,poster,name,note,label,kind}){
    const figure=document.createElement('figure'),caption=element('figcaption','');figure.className='case-media';
    if(kind)figure.dataset.kind=kind;
    caption.append(element('strong',name),note?' · '+note:'');
    if(!clip){
      // 정지 화면: 작은 메뉴 글자까지 읽을 수 있게 원본 크기로 여는 링크를 붙인다.
      const img=new Image(),zoom=document.createElement('a');img.alt=label;
      img.onerror=()=>mediaError(figure,c,'화면 자료를 열 수 없습니다.','다시 불러오기',()=>{img.src=poster});
      zoom.className='case-zoom';zoom.href=poster;zoom.target='_blank';zoom.rel='noreferrer';zoom.textContent='원본 크기로 보기 ↗';
      img.src=poster;caption.append(' ',zoom);figure.append(img,caption);return figure;
    }
    const video=document.createElement('video');video.controls=true;video.playsInline=true;video.loop=true;video.preload='metadata';
    if(poster)video.poster=poster;video.setAttribute('aria-label',label);
    // 한 사례 안에서는 고른 플레이어 하나만 재생한다. 다른 영상은 보던 자리와 주소를 둔 채 멈춘다.
    video.onplay=()=>{for(const other of find('game-case').querySelectorAll('video'))if(other!==video)other.pause()};
    video.onerror=()=>{
      if(!figure.isConnected||!video.hasAttribute('src'))return;
      mediaError(figure,c,'영상을 열 수 없습니다.','다시 재생',()=>{video.load();video.play().catch(()=>{});video.focus()});
    };
    video.src=clip;figure.append(video,caption);return figure;
  }
  function caseMedia(game,c){
    if(c.pending){
      const note=element('div','');note.className='case-pending';note.setAttribute('role','note');
      note.append(element('strong','실제 화면 자료 제작 중'),element('p','이 사례에 맞는 실제 게임 화면이나 원본 자료를 아직 연결하지 못했습니다. 아래 설명과 출처로 내용을 확인할 수 있습니다.'+(c.archive?' 직접 그린 도해는 설명 아래 ‘보관된 자체 제작 도해’에서 펼쳐 볼 수 있습니다.':'')));
      return [note];
    }
    return [mediaFigure(c,{clip:c.clip,poster:c.poster,name:mediaKinds[c.kind]||'영상',note:c.mediaNote,label:game.title+' · '+c.scene,kind:c.kind})];
  }
  // 보관 도해: 접혀 있는 동안에는 영상도 포스터도 불러오지 않는다. 펼치면 만들어 재생하고, 접으면 멈추고 치운다.
  function archiveBox(game,c){
    const box=document.createElement('details'),summary=document.createElement('summary'),hold=element('div','');
    box.className='case-archive';hold.className='case-archive-body';
    summary.append(element('strong','보관된 자체 제작 도해'),element('span','실제 게임 화면이 아니라 원리를 설명하려고 직접 그린 그림입니다. 펼치면 재생됩니다.'));
    box.ontoggle=()=>{
      stopMedia(hold);hold.replaceChildren();
      if(!box.open)return;
      const figure=mediaFigure(c,{clip:c.archive.clip,poster:c.archive.poster,name:'자체 제작 도해',note:c.archive.note,label:game.title+' · '+c.scene+' · 자체 제작 도해',kind:'diagram'});
      hold.append(figure);figure.querySelector('video').play().catch(()=>{});
    };
    box.append(summary,hold);return box;
  }
  function renderNav(game){
    const nav=find('case-nav');if(!nav)return;
    const list=matching(game),index=list.findIndex(c=>c.key===state.key);
    const prev=element('button','← 이전 사례'),next=element('button','다음 사례 →'),where=element('span',(index+1)+' / '+list.length);
    const move=(c,id)=>{openCase(c,false);const button=find(id);(button.disabled?find('case-term'):button).focus({preventScroll:true})};
    prev.id='case-prev';next.id='case-next';prev.type=next.type='button';
    prev.disabled=index<=0;next.disabled=index>=list.length-1;
    prev.onclick=()=>move(list[index-1],'case-prev');next.onclick=()=>move(list[index+1],'case-next');
    nav.replaceChildren(prev,where,next);
  }

  // 용어 상세 화면에서 그 용어를 다룬 게임 사례로 건너가는 링크.
  function termExamples(key){
    if(!games)build();
    const examples=[];
    for(const game of games.values()){
      const entry=game.byKey.get(key);
      if(!entry||entry.pending)continue;
      const still=!entry.clip&&entry.kind==='screenshot',asset=still?entry.poster:entry.clip;
      if(!asset)continue;
      examples.push({game:game.title,english:game.english,scene:entry.scene,asset,poster:entry.poster,
        frames:still?[{asset,title:'원본 스크린샷'}]:null,kind:mediaKinds[entry.kind],note:entry.mediaNote||entry.body,
        by:entry.edition,refs:entry.refs,source:entry.refs.find(ref=>ref.url)?.url,
        caseHash:'#games/'+encodeURIComponent(game.id)+'/'+key});
    }
    return examples;
  }
  function termLinks(item){
    const links=[...games.values()].filter(game=>game.byKey.has(item.key)).map(game=>{
      const a=element('a',game.title+' · '+game.byKey.get(item.key).scene+' →');a.href='#games/'+encodeURIComponent(game.id)+'/'+item.key;
      a.onclick=e=>{if(!plainClick(e))return;e.preventDefault();jump(a.getAttribute('href'),'case-term')};return a;
    });
    find('term-games').hidden=!links.length;find('term-games').replaceChildren(...links);
  }
  // 검수용: 자료 파일에서 화면에 쓰인 것과 건너뛴 것을 집계한다.
  function audit(){
    if(!games)build();
    return [...games.values()].map(game=>({id:game.id,title:game.title,english:game.english,cover:game.cover,coverSource:game.coverSource,cases:game.cases.length,fields:game.fields,
      observed:game.observed,documented:game.documented,clips:game.clips,stills:game.stills,pending:game.pending,archived:game.archived,pendingKeys:game.cases.filter(c=>c.pending).map(c=>c.key),posters:game.cases.filter(c=>c.poster).length,watch:game.cases.filter(c=>c.watch).length,
      noEvidence:game.cases.filter(c=>!c.evidence).map(c=>c.key),noEdition:game.cases.filter(c=>!c.edition).map(c=>c.key),noSource:game.cases.filter(c=>!c.refs.length).map(c=>c.key),
      deadLink:game.cases.filter(c=>c.refs.some(source=>!source.url)).map(c=>c.key),skipped:game.skipped}));
  }
  return {route,termLinks,termExamples,audit};
})();
