// 대표 적용 사례를 추가하거나 수정한 뒤 이 파일을 Node로 실행한다.
// 브라우저의 일반 진입점에 실제로 등록된 각 사례에는 로컬 영상과 출처가 있어야 한다.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const index = read('index.html');
const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["'](cases-[\w-]+\.js)["']/gi)].map(match => match[1]);
const context = vm.createContext({window: {atlasGameCases: {}}});
const kinds = new Set(['gameplay', 'presentation', 'comparison', 'screenshot']);
const videoFile = /\.(?:mp4|webm)$/i;
const imageFile = /\.(?:png|jpe?g|webp|gif)$/i;
const issues = [];
const totals = {};
const checkedAssets = new Map();
const groups = vm.runInContext(read('catalog.js') + '\ncatalog', context);
const terms = new Set(groups.flatMap((group, g) => group.items.map((_, i) => `${g + 1}-${i + 1}`)));

function hasMediaHeader(file, isVideo) {
  const fd = fs.openSync(file, 'r');
  try {
    const header = Buffer.alloc(32);
    if (fs.readSync(fd, header, 0, header.length, 0) < 12) return false;
    if (isVideo) {
      if (path.extname(file).toLowerCase() === '.webm') return header.readUInt32BE(0) === 0x1a45dfa3;
      return header.toString('ascii', 4, 8) === 'ftyp';
    }
    return header.subarray(0, 3).toString('hex') === 'ffd8ff'
      || header.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
      || ['GIF87a','GIF89a'].includes(header.toString('ascii', 0, 6))
      || (header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP');
  } finally {
    fs.closeSync(fd);
  }
}

function usableAsset(value, extension) {
  if (typeof value !== 'string' || !/^media\/[^:?#\\]+$/.test(value) || value.split('/').includes('..') || !extension.test(value)) return false;
  if (!checkedAssets.has(value)) {
    const file = path.join(__dirname, value);
    const info = fs.statSync(file, {throwIfNoEntry: false});
    const isVideo = /\.(mp4|webm)$/i.test(value);
    checkedAssets.set(value, Boolean(info?.isFile() && info.size && hasMediaHeader(file, isVideo)));
  }
  return checkedAssets.get(value);
}

function usableSource(source) {
  if (typeof source?.label !== 'string' || !source.label.trim() || typeof source.url !== 'string') return false;
  try { return ['http:', 'https:'].includes(new URL(source.url).protocol); }
  catch { return false; }
}

const dataFiles = fs.readdirSync(__dirname).filter(name => /^cases-[\w-]+\.js$/.test(name));
for (const name of dataFiles) if (!scripts.includes(name)) issues.push(`${name} · index.html에 등록되지 않음`);
for (const name of scripts) {
  if (scripts.indexOf(name) !== scripts.lastIndexOf(name)) issues.push(`${name} · 중복 로드`);
  vm.runInContext(read(name), context, {filename: name});
  const id = name.slice('cases-'.length, -'.js'.length);
  const game = context.window.atlasGameCases[id];
  if (!Array.isArray(game?.cases) || !game.cases.length) { issues.push(`${id} · 사례가 등록되지 않음`); continue; }
  const seen = new Set();
  for (const c of game.cases) {
    const missing = [];
    if (!terms.has(c.key) || seen.has(c.key)) missing.push('용어 키');
    seen.add(c.key);
    const archive = c.archiveDiagram;
    if (c.mediaKind !== 'screenshot' || c.clip || !archive) {
      if (!usableAsset(c.clip, videoFile)) missing.push('로컬 영상');
    }
    if (!usableAsset(c.poster, imageFile)) missing.push('화면 자료');
    if (!kinds.has(c.mediaKind)) missing.push('주 자료 유형');
    if (typeof c.mediaNote !== 'string' || !c.mediaNote.trim()) missing.push('관찰 지점');
    if (archive != null) {
      if (!usableAsset(archive.clip, videoFile)) missing.push('보관 도해 영상');
      if (!usableAsset(archive.poster, imageFile)) missing.push('보관 도해 포스터');
      if (typeof archive.mediaNote !== 'string' || !archive.mediaNote.trim()) missing.push('보관 도해 설명');
      if (archive.clip === c.clip || archive.poster === c.poster) missing.push('주 자료에 보관 도해가 중복됨');
    }
    if (!Array.isArray(c.sources) || !c.sources.length || !c.sources.every(ref => usableSource(game.sources?.[ref]))) missing.push('출처');
    if (missing.length) issues.push(`${id}/${c.key} · ${missing.join(', ')}`);
  }
  totals[id] = seen.size;
}
if (!scripts.length) issues.push('대표 사례 데이터가 없음');
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(Object.entries(totals).map(([game, count]) => `${game} ${count}건`).join(' · '));
  console.log('모든 대표 사례의 주 자료·재생 영상·관찰 지점·출처와 보관 도해를 확인했습니다.');
}
