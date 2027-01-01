// 로컬 Chromium 또는 설치된 Chrome에서 최종 도감과 학습 자료를 함께 검사한다.
const {pathToFileURL}=require('node:url');
const path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright-core',{paths:[__dirname,path.resolve(__dirname,'../ui-component-explorer')]}));
(async()=>{
  const browser=await chromium.launch({channel:process.env.ATLAS_BROWSER||'chrome'});
  try{
    const page=await browser.newPage({offline:true,reducedMotion:'reduce',viewport:{width:1366,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'||m.text().includes('연결 실패'))errors.push(m.text())});
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'#1-1?m=motion');
    const counts=await page.evaluate(()=>{
      const pairs=new Set(),decisions=Object.keys(atlasStudy),issues=[];
      const count=f=>terms.filter(f).length;
      filtered=[];find('list').replaceChildren();
      // 상세 렌더링 검사는 주소 기록을 생략한다. 주소 복원은 아래에서 별도 확인한다.
      history.replaceState=()=>{};
      for(const t of terms){
        const id=t.key,check=(condition,label)=>{if(!condition)issues.push(id+' '+label)};
        check(t.motion&&t.study.test?.trim()&&t.study.decide?.trim(),'필수 자료');
        check(t.clips.length,'게임 화면 없음');
        const visual=window.atlasVisuals?.[id];
        if(visual){
          const clip=t.clips.find(c=>c.asset===(visual.image||visual.asset));
          check(clip&&clip.game===visual.game&&clip.scene===visual.title&&clip.note===visual.note&&clip.visualKind===visual.kind,'화면 연결');
          check(clip?.visualLabel&&visual.title?.trim()&&visual.note?.trim()&&visual.game?.trim(),'화면 설명');
          check(clip?.caseHash||clip?.refs?.length||/^https?:\/\//.test(clip?.source),'화면 출처');
          if(visual.image)check(clip?.frames?.[0]?.asset===visual.image&&visual.by?.trim()&&clip.source===visual.url,'스크린샷');
        }
        const proof=window.atlasEvidence?.[id];
        if(proof){
          check(proof.game?.trim()&&proof.note?.trim()&&proof.title?.trim()&&/^https?:\/\//.test(proof.url),'게임 근거');
          check(['play','dev','sample','analysis'].includes(proof.basis),'게임 근거 유형');
          if(proof.from||proof.image)check(t.clips.some(c=>c.note===proof.note),'게임 자료 참조');
        }
        check(!sentenceQuery(t.ko)&&!sentenceQuery(t.en),'표제어 검색');
        const visited=new Set();
        for(let k=id;k;k=atlasStudy[k]?.before){
          if(visited.has(k)||!termByKey.has(k)){issues.push(id+' 학습 경로 '+k);break}
          visited.add(k);
        }
        select(t,false,false,'motion');
        check(!find('study-plan').hidden&&find('study-plan').textContent.includes(t.study.test),'검증 방법');
        check(!canvas.hidden&&canvas.clientWidth>0,'도형');
        progress=.72;paint();
        const others=[...find('study-compare').querySelectorAll('a')].map(a=>a.hash.slice(1));
        check(new Set(others).size===others.length,'구별 쌍 중복');
        if(t.study.pair)check(others.includes(t.study.pair[0]),'구별 쌍 연결');
        for(const other of others)pairs.add([id,other].sort().join('/'));
        for(const e of t.study.examples||[])if(e.from||e.image)check(t.clips.some(c=>c.note===e.note),'예시 '+e.from);
        if(t.readings.length){
          check(find('motion-note').querySelector('.read-example')?.textContent.includes(t.readings[0].title),'도형에서 사례 이동');
          show('sources');
          if(proof)check(find('sources').textContent.includes(proof.note),'사례 설명');
          const links=[...find('sources').querySelectorAll('a')];
          check(links.length===t.readings.length&&links.every(a=>/^https?:/.test(a.protocol)&&!a.textContent.includes('undefined')),'원문');
        }
        if(t.exercise){
          show('exercise');
          const inputs=[...find('exercise').querySelectorAll('input')];
          const test=()=>{
            const record=studyLab.record();
            check(record?.spec&&!/NaN|undefined|Infinity/.test(record.spec+record.details),'실험 출력');
            for(const [i,input] of inputs.entries()){
              const config=t.exercise.controls[i];
              check(record.details.includes(config[0]+' '+input.value+config[5]),'실험값과 단위');
            }
          };
          test();
          if(inputs.length)for(const prop of ['min','max']){
            inputs.forEach(r=>r.value=r[prop]);inputs[0].dispatchEvent(new Event('input',{bubbles:true}));test();
          }else{find('exercise').querySelector('button:enabled').click();test()}
          find('exercise').querySelector('button:last-child').click();test();
        }
      }
      const stats=list=>({terms:list.length,media:list.filter(t=>t.clips.length).length,video:list.filter(t=>t.clips.some(c=>!c.frames)).length,readingOnly:list.filter(t=>!t.clips.length&&t.readings.length).length,noCase:list.filter(t=>!t.clips.length&&!t.readings.length).length});
      for(const key in window.atlasEvidence)if(!termByKey.has(key))issues.push('없는 용어 '+key);
      for(const key in window.atlasVisuals)if(!termByKey.has(key))issues.push('화면의 용어 누락 '+key);
      return {total:stats(terms),added:stats(terms.filter(t=>t.category>=18)),evidence:Object.keys(atlasEvidence).length,decisions:decisions.length,pairs:pairs.size,before:count(t=>t.study.before),labs:count(t=>t.exercise),issues};
    });
    console.log(JSON.stringify(counts));assert.equal(counts.decisions,counts.total.terms);assert.deepEqual(counts.issues,[]);
    await page.reload();
    await page.evaluate(()=>{location.hash='#21-3?m=exercise&values=25,40'});
    await page.waitForFunction(()=>document.getElementById('spec-text').textContent.includes('165'));
    await page.reload();
    assert.match(await page.innerText('#spec-text'),/165/);
    await page.click('#study-bible');
    await page.click('#bible-check');
    assert.match(await page.inputValue('#bible-field-4'),/첫 효과 25% · 둘째 효과 40%/);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
