// 기존 예시 탭과 재생기를 그대로 사용한다. 나란히 볼 때도 도형의 재생 상태는 app.js가 관리한다.
(() => {
  const tabs = find('tabs'), lab = find('lab'), movie = find('movie');
  const still = find('clip-image'), options = find('clip-options');
  const wide = matchMedia('(min-width: 1080px)');
  const stages = element('div',''), left = element('div',''), notes = element('div','');
  stages.id = 'atlas-stages';
  notes.id = 'atlas-notes';
  lab.before(stages);
  left.append(lab, find('motion-note'));
  stages.append(left, movie);
  // 자료를 먼저 보고, 긴 선택 목록과 출처는 그 아래에서 확인한다.
  still.after(find('clip-frames'));
  find('clip-note').after(options);
  find('depth-panel').before(notes);
  notes.append(find('spec'), find('mistake'), find('term-situations'), find('term-games'), find('depth-jump'));
  tabs.setAttribute('role','group');
  lab.setAttribute('aria-label','도형과 단계 도해');
  movie.setAttribute('aria-label','게임 예시');

  const toggle = depthAction('나란히 보기', () => {
    if (paired) leave();
    else enter();
    storeRoute();
  });
  toggle.id = 'pair-toggle';
  toggle.setAttribute('aria-controls','atlas-stages');
  const bar = element('div',''), title = element('strong',''), source = element('strong','');
  const together = depthAction('', () => {
    if (playing && !video.paused) {
      run(false);
      video.pause();
    } else {
      run(true);
      playVideo();
    }
    updateControls();
  });
  together.id = 'pair-play';
  together.setAttribute('aria-controls','lab movie');
  bar.id = 'pair-bar';
  bar.append(title, together, source);
  stages.before(bar);
  const status = element('p','');
  status.id = 'clip-status';
  status.setAttribute('role','status');
  status.hidden = true;
  find('clip-note').before(status);
  let paired = false, returnMode = 'motion';

  function updateControls() {
    if (!paired) return;
    const clip = selected.clips[video.dataset.index];
    title.textContent = activeVariant ? '도형 · ' + activeVariant.short : '도형 애니메이션';
    source.textContent = clip ? clip.game + ' · ' + clipType(clip) : '연결된 영상 없음';
    together.hidden = video.hidden;
    const both = playing && !video.paused;
    setIconLabel(together, both ? 'pause' : 'play', both ? '함께 일시정지' : '함께 재생');
  }

  function message(text) {
    status.textContent = text;
    status.hidden = !text;
  }
  function loading() {
    if (movie.hidden || find('results').hidden) return;
    if (!video.hidden && video.error) message('영상을 열 수 없습니다. 자료 출처를 확인해 주세요.');
    else if (!still.hidden && still.complete && !still.naturalWidth) message('그림을 열 수 없습니다. 자료 출처를 확인해 주세요.');
    else if ((!video.hidden && !video.paused && video.readyState < 3) || (!still.hidden && !still.complete)) message('자료를 불러오는 중…');
    else message('');
  }
  function playVideo() {
    video.play().catch(error => {
      if (error.name !== 'AbortError' && !movie.hidden) message('영상의 재생 버튼을 눌러 주세요.');
    });
  }

  function sync() {
    const available = view === 'results' && selected?.motion && selected.video;
    // 복사 대체 경로가 선택하는 원문(#spec-text)을 실험 버튼 바로 앞에 둔다.
    const spec = find('spec'), save = find('study-save');
    const parent = mode === 'exercise' && !save.hidden && !spec.hidden ? save : notes;
    if (spec.parentNode !== parent) parent.prepend(spec);
    // show()는 단일 탭만 남긴다. 다른 탭의 미디어를 다시 중지하거나 초기화하지 않는다.
    if (!available || mode !== 'motion' || movie.hidden) paired = false;
    if (available && toggle.parentNode !== tabs) tabs.append(toggle);
    toggle.hidden = !available || !wide.matches;
    toggle.setAttribute('aria-pressed',String(paired));
    if (paired) tabs.querySelector('[data-mode="motion"]').setAttribute('aria-pressed','false');
    // 컬링 조작부의 키보드 순서도 두 열의 화면 순서에 맞춘다.
    if (paired !== stages.classList.contains('paired')) {
      if (paired) lab.append(find('variant-bar'));
      else lab.prepend(find('variant-bar'));
    }
    bar.hidden = !paired;
    stages.classList.toggle('paired',paired);
    if (!movie.hidden) loading();
    updateControls();
  }

  function enter(index) {
    if (!wide.matches || view !== 'results' || !selected?.motion || !selected.video) return;
    const resume = mode === 'video' && !video.paused;
    returnMode = mode === 'video' ? 'video' : 'motion';
    if (mode !== 'motion') show('motion');
    const variant = activeVariant;
    if (index == null || !Number.isInteger(+index) || !selected.clips[+index]) {
      index = Number(video.dataset.index);
      if (!selected.clips[index]) index = preferredClipIndex(selected);
    } else index = Number(index);
    if (returnMode === 'motion' && variant) index = selected.clips.findIndex(c => c.asset === variant.film);
    movie.hidden = false;
    if (Number(video.dataset.index) !== index) renderClip(index);
    // renderClip은 기본적으로 영상의 기법을 고른다. 도형에서 선택한 독립 조건은 유지한다.
    if (returnMode === 'motion') activeVariant = variant;
    paired = true;
    syncVariants();
    sync();
    paint();
    if (resume && !video.hidden) playVideo();
  }

  function leave() {
    const restoreFocus = toggle === document.activeElement || stages.contains(document.activeElement) || bar.contains(document.activeElement);
    paired = false;
    if (returnMode === 'video') {
      const resume = !video.paused;
      show('video',Number(video.dataset.index));
      if (resume) playVideo();
    } else {
      video.pause();
      movie.hidden = true;
      tabs.querySelector('[data-mode="motion"]').setAttribute('aria-pressed','true');
    }
    sync();
    if (restoreFocus && toggle.hidden) tabs.querySelector('[aria-pressed=true]')?.focus();
  }

  // renderClip과 syncVariants가 버튼을 새로 생성하므로 부모에만 이벤트를 연결한다.
  options.addEventListener('click',() => {
    if (paired) {
      syncVariants();
      paint();
      updateControls();
    }
    loading();
  });
  find('motion-variants').addEventListener('click',() => {
    if (!paired) return;
    const index = selected.clips.findIndex(c => c.asset === activeVariant.film);
    if (index !== Number(video.dataset.index)) renderClip(index);
    updateControls();
    storeRoute();
  });
  lab.addEventListener('click',updateControls);
  find('seek').addEventListener('input',updateControls);
  for (const event of ['play','pause','error','waiting','canplay','loadedmetadata']) video.addEventListener(event,() => {
    loading();
    updateControls();
  });
  still.addEventListener('load',loading);
  still.addEventListener('error',loading);
  new MutationObserver(sync).observe(find('results'),{attributes:true,attributeFilter:['hidden']});
  wide.addEventListener('change',() => {
    if (paired && !wide.matches) {
      leave();
      storeRoute();
    } else sync();
  });

  function writeRoute(params) {
    if (paired && view === 'results' && mode === 'motion' && !movie.hidden) {
      params.set('pair','1');
      params.set('clip',video.dataset.index);
    }
  }
  function restore(params) {
    if (params?.get('pair') !== '1' || mode !== 'motion') return;
    enter(params.get('clip'));
    storeRoute();
  }
  window.atlasLayout = {sync,writeRoute,restore};
  sync();
  restore(window.atlasLayoutPending);
  delete window.atlasLayoutPending;
})();
