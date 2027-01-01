window.atlasGuide={};
// 표제어/별칭과 게임명은 띄어쓰기와 하이픈을 생략해도 찾을 수 있다.
function foldName(value){
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
    .toLowerCase().replace(/[\s·,!?_–-]+/g,'');
}
const glossaryAliases={
  '1-1':['코요테타임','coyote jump'],'1-2':['점프 버퍼','jump buffer'],'1-3':['선입력','입력 버퍼'],
  '1-4':['hit stop','타격 정지'],'1-8':['카메라 데드존','camera deadzone','camera dead zone'],
  '1-9':['acceleration and friction'],'1-10':['acceleration and friction'],
  '1-37':['속도 계승','리프트 속도 저장'],'5-29':['fixed time step','고정 타임스텝'],
  '6-7':['드로우 콜','draw call','draw calls'],'6-12':['LOD','level of detail'],
  '6-15':['프러스텀 컬링','포탈 컬링','오클루전 컬링','절두체 컬링'],
  '6-17':['chunk streaming','청크 스트리밍'],'6-30':['오버드로우','overdraw'],
  '9-11':['PBR maps','PBR 맵','메탈릭','러프니스'],
  '9-12':['normal map','normal maps','노멀 맵','노말 맵','법선 맵','법선 매핑','normals','표면 법선'],
  '11-1':['빛 산란','빛의 산란','light scattering'],
  '12-24':['밉맵','밉맵핑','mipmap','mipmaps','mipmapping'],'12-25':['이방성 필터링'],
};
// 문장 추론 없이 용어와 게임명, 짧은 단어 조합을 찾는다. 정식 영문 표제어에는 길이 제한을 두지 않는다.
function sentenceQuery(value){
  const q=value.trim();
  return /[?？!！。]$|(?:인가요|나요|네요|해요|돼요|어요|아요|에요|예요|세요|죠|니다|니까|이란|뭐야|뭔가|무엇인가|알려줘|설명해|해야해|싶다|된다|한다|싶어|할까|왜이래|할까요)[.]*$/u.test(q)
    || /(?:^|\s)(?:어떻게|어떤가|왜|뭐가|뭔지|뭐지|무엇이|뭐야|알려\s*줘|설명해\s*줘|what is|how (?:do|to|can)|why is)(?:\s|$)/i.test(q);
}
function queryWords(value){
  const query=value.trim().toLowerCase();
  const shortcuts={'롤':'리그오브레전드','lol':'리그오브레전드','옵치':'오버워치','슬더스2':'슬레이더스파이어2'};
  return query.split(/\s+/).filter(Boolean).map(w=>Object.hasOwn(shortcuts,w)?shortcuts[w]:w);
}
function searchIndex(parts){
  const text=parts.filter(Boolean).join(' ').toLowerCase();
  return text+' '+parts.filter(Boolean).map(x=>foldName(String(x))).join(' ');
}
function hasWord(text,word){
  const folded=foldName(word);
  return text.includes(word)||Boolean(folded&&text.includes(folded));
}
function indexTerm(item){
  const extra=window.atlasGuide[item.key]||{};
  const aliases=[...(item.aliases||[]),...(extra.aliases||[]),...(glossaryAliases[item.key]||[])];
  Object.assign(item,extra,{aliases:[...new Set(aliases)]});
  item.names=[item.ko,item.en,...item.aliases].map(foldName);
}
function clipType(clip){
  if(clip.visualKind==='debug'&&clip.frames)return '개발 화면';
  if(clip.frames)return clip.frames.length>1?'화면 비교':'스크린샷';
  if(clip.kind?.includes('시연'))return '기술 시연';
  if(clip.kind?.includes('비교'))return '화면 비교';
  if(clip.kind)return '게임 영상';
  if(clip.asset==='media/field/factorio-compression.mp4')return '화면 비교';
  if(/\/systems-game\/(?!deliver-us-the-moon-)|\/depth-systems\/rocket-league-|\/depth-field\/(gtav-hlod|doom3-visportal|dust2-pvs)/.test(clip.asset))return '기술 시연';
  if(/\/graphics\/(mass-effect|far-cry|control|arkham|tomb-raider|witcher|yotei-pssr|yotei-wheel|portal-|justice-)/.test(clip.asset)||/\/depth-world\//.test(clip.asset))return '화면 비교';
  return '게임 영상';
}
