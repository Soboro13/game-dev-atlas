// 도감과 게임 프로젝트는 서로 다른 폴더에 있을 수 있어 참고 주소는 해시로 보관한다.
const openBible=(()=>{
  const el=id=>document.getElementById('bible-'+id);
  const dialog=document.getElementById('bible'), picker=el('project');
  const fields=[
    ['프로젝트 이름','게임 이름 또는 작업명'],
    ['핵심 재미와 플레이 흐름','어떤 선택을 반복하나요? 예) 발판 끝까지 달릴수록 멀리 뛰지만 추락할 위험도 커진다.'],
    ['확정 규칙','확정한 조건, 결과와 예외를 적으세요.'],
    ['가설과 미결 사항','놓치기 쉬운 상황이나 아직 정하지 않은 수치는 무엇인가요?'],
    ['플레이 검증','테스트할 장면과 통과 조건, 실제 결과를 구분하세요.'],
    ['아트·대본·참고 자료','스타일 기준, 대본, 시안, 영상의 경로나 링크'],
    ['다음 작업','프로토타입 위치와 다음에 확인할 내용'],
    ['도감 참고','용어 또는 사례에서 담은 항목과 적용할 이유']
  ];
  const inputs=fields.map(([title,hint],i)=>{
    const label=document.createElement('label'),input=document.createElement(i?'textarea':'input');
    label.textContent=title;input.placeholder=hint;input.id='bible-field-'+i;
    if(i)input.rows=2;
    label.append(input);el('fields').append(label);
    input.oninput=()=>{current()[i]=input.value;save();if(!i)names();if(input===refs)links()};
    return input;
  });
  const refs=inputs.at(-1),chips=document.createElement('div');
  chips.id='bible-links';
  const referenceBox=document.createElement('div');
  refs.parentNode.before(referenceBox);referenceBox.append(refs.parentNode,chips);
  const blank=()=>fields.map(()=>''),key='dev-atlas.bibles.v1';
  let data={active:0,projects:[blank()]},snapshot=null,blocked=false,source=null;
  const current=()=>data.projects[data.active];
  function error(message=''){
    el('error').hidden=!message;el('error').textContent=message;
  }
  function status(saved){
    el('status').textContent=saved?'이 브라우저에 임시 저장됨':'이 탭에만 보관 중';
  }
  function load(){
    if(blocked)return;
    try{
      snapshot=localStorage.getItem(key);
      if(snapshot===null)return;
      const stored=JSON.parse(snapshot);
      if(!Array.isArray(stored.projects)||!Number.isInteger(stored.active)||!stored.projects[stored.active]||
        !stored.projects.every(p=>Array.isArray(p)&&p.length===fields.length&&p.every(s=>typeof s==='string')))throw Error();
      data=stored;
    }catch{blocked=true}
  }
  function save(){
    try{
      if(blocked||localStorage.getItem(key)!==snapshot)throw Error();
      const next=JSON.stringify(data);
      localStorage.setItem(key,next);snapshot=next;
      error();status(true);
    }catch{
      blocked=true;status(false);
      error('저장소를 사용할 수 없거나 다른 탭에서 변경했습니다. 탭을 닫기 전에 MD로 내보내세요.');
    }
  }
  function names(){
    picker.replaceChildren(...data.projects.map((p,i)=>new Option((i+1)+' · '+(p[0].trim()||'이름 없는 프로젝트'),String(i))));
    picker.selectedIndex=data.active;
  }
  // 프로젝트 파일의 임의 HTML과 URL은 실행하지 않고 실제 도감에 있는 키만 링크로 만든다.
  function links(){
    const routes=new Set(),nodes=[];
    for(const match of refs.value.matchAll(/#(?:games\/([a-z0-9-]+)\/)?(\d+-\d+)(?![\w/-])/g)){
      const [route,id,key]=match,term=termByKey.get(key),game=id&&window.atlasGameCases[id];
      if(!term||routes.has(route)||(id&&!game?.cases?.some(c=>c.key===key)))continue;
      routes.add(route);
      const a=document.createElement('a');a.href=route;a.textContent=(game?game.title+' · ':'')+term.ko+' ↗';
      a.onclick=()=>dialog.close();nodes.push(a);
    }
    chips.replaceChildren(...nodes);
    const added=routes.has(source?.route);
    el('add').disabled=added;el('add').textContent=added?'추가됨':'참고에 추가';
  }
  function display(){
    names();inputs.forEach((input,i)=>input.value=current()[i]);links();
    updateDraft();
    dialog.querySelector('.bible-body').scrollTop=0;
  }
  function create(values){
    if(current().some(Boolean))data.active=data.projects.push(values)-1;
    else data.projects[data.active]=values;
    save();display();inputs[0].focus();
  }
  picker.onchange=()=>{data.active=picker.selectedIndex;save();display()};
  el('new').onclick=()=>create(blank());
  el('close').onclick=()=>dialog.close();
  el('add').onclick=()=>{
    refs.value+=(refs.value&&!refs.value.endsWith('\n')?'\n':'')+'- '+source.label+' · `'+source.route+'`';
    refs.dispatchEvent(new Event('input'));
    el('status').textContent='참고에 추가됨 · '+(blocked?'이 탭에만 보관 중':'이 브라우저에 임시 저장됨');
  };
  const headings=fields.map(([title])=>'## '+title);
  function markdown(){
    return '# '+current()[0]+'\n\n'+current().slice(1).map((text,i)=>headings[i+1]+(text?'\n\n'+text:'')).join('\n\n')+'\n';
  }
  function parse(text){
    const lines=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
    if(!lines[0].startsWith('# ')||!lines[0].slice(2).trim())return null;
    const result=[lines[0].slice(2)];
    let n=1;
    if(lines[n]==='')n++;
    for(let i=1;i<fields.length;i++){
      if(lines[n++]!==headings[i])return null;
      const start=n;
      while(n<lines.length&&!headings.includes(lines[n],1))n++;
      const section=lines.slice(start,n);
      if(section[0]==='')section.shift();
      if(section.at(-1)==='')section.pop();
      result.push(section.join('\n'));
    }
    return n===lines.length?result:null;
  }
  el('export').onclick=()=>{
    if(!current()[0].trim()){error('프로젝트 이름을 입력하세요.');inputs[0].focus();return}
    const text=markdown();
    if(!parse(text)){error('본문에서 항목 제목과 같은 줄은 ###으로 시작해 주세요.');return}
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));
    a.download='GAME_BIBLE.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    if(!blocked)error();
  };
  el('import').onclick=()=>el('file').click();
  el('file').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    try{
      const values=parse(new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer()));
      if(!values)throw Error();
      create(values);
    }catch{error('도감에서 내보낸 UTF-8 Markdown 파일인지, 제목과 항목 순서가 유지됐는지 확인하세요.')}
  };
  function updateDraft(){
    for(const [name,field] of [['rule',3],['check',4]]){
      const value=source?.[name];
      el(name).hidden=!value;
      el(name).disabled=!!value&&inputs[field].value.includes(value);
    }
  }
  for(const [name,field] of [['rule',3],['check',4]]){
    el(name).onclick=()=>{
      const input=inputs[field],value=source?.[name];
      if(!value||input.value.includes(value))return;
      input.value+=(input.value&&!input.value.endsWith('\n')?'\n':'')+value;
      input.dispatchEvent(new Event('input'));
      updateDraft();input.focus();input.setSelectionRange(input.value.length,input.value.length);
    };
    inputs[field].addEventListener('input',updateDraft);
  }
  function open(term,game,entry){
    load();error();status(!blocked&&snapshot!==null);
    if(blocked)error('자동 저장이 중단됐습니다. 탭을 닫기 전에 MD로 내보내세요.');
    el('context').hidden=!term;
    source=null;
    el('draft').hidden=true;
    if(term){
      const label=game?game.title+' · '+term.ko:term.ko+' ('+term.en+')';
      source={label,route:game?'#games/'+game.id+'/'+term.key:'#'+term.key};
      el('source').textContent=label;
      el('hint').textContent=entry?.scene||term.definition;
      if(!game){
        const recorded=studyLab.record();
        const spec=recorded?.spec||term.spec;
        const test=term.study?.test||term.question;
        const prefix='- '+term.ko+' · ';
        source.rule=spec?prefix+spec+' ('+source.route+')':'';
        const result=recorded&&recorded.details!==spec?recorded.details:'';
        source.check=test?prefix+test+(result?'\n  실험 기록 · '+result:''):'';
        el('preview').textContent=[spec,test&&'검증 · '+test,result].filter(Boolean).join('\n');
        el('draft').hidden=!spec&&!test;
      }
    }
    display();dialog.showModal();
  }
  el('open').onclick=()=>open();
  el('term').onclick=()=>open(selected);
  return open;
})();
