(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

  const catalog = new Map(window.GenreAtlas.map((genre, index) => [genre.slug, { ...genre, games: genre.games.map((game, i) => ({ ...game, video: window.GenreAtlasVideos[index][i] })) }]));
  const groups = window.GenreAtlasGroups.map(({ name, description, slugs, cover: [slug, game] }) => ({ name, description, genres: slugs.map((id) => catalog.get(id)), cover: catalog.get(slug).games[game] }));
  const genres = groups.flatMap((group) => group.genres);
  const genreURL = (g) => `#genre-${g.slug}`;
  const videoURL = (id) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  const thumbnail = (id) => window.GenreAtlasThumbnails?.[id] || `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

  const number = (n) => String(n).padStart(2, '0');
  const featureTracks = [['arcade', 1], ['puzzle', 1], ['platformer', 0], ['racing', 1]].map(([slug, i]) => ({ genre: catalog.get(slug), game: catalog.get(slug).games[i], slide: i }));
  const featureTabs = $('spotlight-tabs');
  featureTabs.innerHTML = featureTracks.map(({ game }, i) => `<button type="button" data-feature="${i}" aria-pressed="false">${esc(game.name)}</button>`).join('');
  function feature(index) {
    const { genre, game, slide } = featureTracks[index];
    $('spotlight-count').textContent = `${number(index + 1)} / ${number(featureTracks.length)}`;
    $('spotlight-frame').innerHTML = `<a class="spotlight-link" href="${genreURL(genre)}" data-feature-slide="${slide}" aria-label="Open ${esc(game.name)} gameplay notes">
      <img src="${esc(thumbnail(game.video.id))}" width="320" height="180" referrerpolicy="no-referrer" alt="">
      <div class="spotlight-caption"><div><span>${esc(genre.name)} · ${esc(genre.focus)}</span><strong>${esc(game.name)}</strong></div><span class="spotlight-arrow" aria-hidden="true">↗</span></div>
    </a>`;
    featureTabs.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  featureTabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-feature]');
    if (button) feature(+button.dataset.feature);
  });
  feature(0);

  function example(game, index) {
    const { id, time, title, channel } = game.video;
    const url = videoURL(id);
    return `<section class="example"${index ? ' hidden' : ''}>
      <a class="preview" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(game.name)} on YouTube (opens in a new tab)">
        <img src="${esc(thumbnail(id))}" width="320" height="180" loading="lazy" referrerpolicy="no-referrer" alt="">
        <span class="play" aria-hidden="true">▶</span><span class="duration" aria-hidden="true">${esc(time)}</span>
      </a>
      <div class="example-copy">
        <h4>${esc(game.name)}</h4>
        <a class="video-source" href="${url}" target="_blank" rel="noopener noreferrer" title="${esc(title)}">YouTube · ${esc(channel.trim())} <span aria-hidden="true">↗</span></a>
        <dl>
          <dt>Controls</dt><dd>${esc(game.controls)}</dd>
          <dt>Core loop</dt><dd>${esc(game.loop)}</dd>
          <dt>Interesting factor</dt><dd>${esc(game.hook)}</dd>
          <dt>How difficulty is added</dt><dd>${esc(game.difficulty)}</dd>
        </dl>
      </div>
    </section>`;
  }

  const indexIcons = [
    'M10 2 4 9h5l-3 7 8-9H9l1-5Z',
    'M6 6a2 2 0 1 1 3.4 1.4C8.6 8 8 8.5 8 10m0 3h.01M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Z',
    'M3 2h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm2 3h.01M8 8h.01m3 3h.01',
    'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm3 4-2 4-4 2 2-4 4-2Z',
    'M2 14h12M4 11V8m4 3V5m4 6V2',
    'M2 14V2m0 1c4-4 7 4 12 0v7c-5 4-8-4-12 0',
  ];
  const indexMark = (i) => `<span class="index-mark" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="${indexIcons[i]}"/></svg></span>`;
  $('index-filters').innerHTML = `<button type="button" data-filter="all" aria-pressed="true">All</button>${groups.map(({ name }, i) => `<button type="button" data-filter="${i}" data-group="${i}" aria-pressed="false">${esc(name)}</button>`).join('')}`;
  $('index-groups').innerHTML = groups.map(({ name, description, genres, cover }, i) => `<section class="index-group" data-group="${i}">
    <header class="index-group-head">
      <img src="${esc(thumbnail(cover.video.id))}" width="320" height="180" loading="lazy" referrerpolicy="no-referrer" alt="">
      <div class="index-title-row">${indexMark(i)}<h3>${esc(name)}</h3><span class="group-count" aria-hidden="true">${number(genres.length)}</span></div>
    </header>
    <div class="index-group-body">
      <p>${esc(description)}</p>
      <ul>${genres.map((g) => `<li data-genre="${g.slug}" data-group="${i}"><a href="${genreURL(g)}">${esc(g.name)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
    </div>
  </section>`).join('');
  $('feed').innerHTML = groups.map(({ name, genres }, i) => genres.map((g) => `<article class="genre" id="genre-${g.slug}" data-genre="${g.slug}" data-group="${i}" aria-labelledby="title-${g.slug}">
    <details class="genre-details">
      <summary id="title-${g.slug}" class="genre-head">${indexMark(i)}<span><strong class="genre-title">${esc(g.name)}</strong><span class="category">${esc(name)}</span></span><span class="post-focus">${esc(g.focus)}</span><span class="post-count" aria-hidden="true">${g.games.length} examples</span></summary>
      <div class="genre-body">
        <p class="summary">${esc(g.summary)}</p>
        <div class="carousel" data-current="0" role="group" aria-label="${esc(g.name)} gameplay examples">
          <div class="examples">${g.games.map(example).join('')}</div>
          <div class="carousel-controls" role="group" aria-label="Choose an example">
            <button type="button" class="carousel-arrow" data-step="-1" aria-label="Previous example"><span aria-hidden="true">‹</span></button>
            ${g.games.map((game, i) => `<button type="button" class="carousel-dot" data-slide="${i}" aria-label="Example ${i + 1}: ${esc(game.name)}" aria-pressed="${i === 0}"></button>`).join('')}
            <button type="button" class="carousel-arrow" data-step="1" aria-label="Next example"><span aria-hidden="true">›</span></button>
            <span class="example-count" aria-hidden="true">1 / ${g.games.length}</span>
            <span class="sr-only carousel-status" role="status"></span>
          </div>
        </div>
        <a href="#index" class="back">↑ Index</a>
      </div>
    </details>
  </article>`).join('')).join('');

  function showExample(carousel, next, announce = true) {
    const slides = [...carousel.querySelectorAll('.example')];
    const index = (next + slides.length) % slides.length;
    carousel.dataset.current = index;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    carousel.querySelectorAll('[data-slide]').forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
    carousel.querySelector('.example-count').textContent = `${index + 1} / ${slides.length}`;
    if (announce) carousel.querySelector('.carousel-status').textContent = `Example ${index + 1} of ${slides.length}: ${slides[index].querySelector('h4').textContent}`;
  }

  const feed = $('feed');
  let swipe, blockVideoClick;
  feed.addEventListener('click', (event) => {
    const button = event.target.closest('[data-step], [data-slide]');
    if (button) {
      const carousel = button.closest('.carousel');
      showExample(carousel, button.hasAttribute('data-slide') ? +button.dataset.slide : +carousel.dataset.current + +button.dataset.step);
    }
    const preview = event.target.closest('.preview');
    if (preview && blockVideoClick?.carousel === preview.closest('.carousel') && performance.now() < blockVideoClick.until && event.detail > 0) {
      event.preventDefault();
      blockVideoClick = undefined;
    }
  });
  feed.addEventListener('keydown', (event) => {
    if (!event.target.closest('.carousel-controls') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const carousel = event.target.closest('.carousel');
    showExample(carousel, +carousel.dataset.current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  feed.addEventListener('pointerdown', (event) => {
    const preview = event.target.closest('.preview');
    blockVideoClick = undefined;
    if (!preview || event.pointerType !== 'touch' || !event.isPrimary) return;
    swipe = { carousel: preview.closest('.carousel'), x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  feed.addEventListener('pointerup', (event) => {
    if (event.pointerId !== swipe?.id) return;
    const { carousel, x, y } = swipe;
    swipe = undefined;
    const dx = event.clientX - x;
    if (Math.abs(dx) < 44 || Math.abs(dx) <= Math.abs(event.clientY - y) * 1.4) return;
    blockVideoClick = { carousel, until: performance.now() + 400 };
    showExample(carousel, +carousel.dataset.current + (dx < 0 ? 1 : -1));
  });
  feed.addEventListener('pointercancel', (event) => {
    if (event.pointerId === swipe?.id) swipe = undefined;
  });

  const search = $('search');
  const text = new Map(genres.map((g) => [g.slug, [g.name, ...g.games.map((game) => game.name)].join(' ').toLowerCase()]));
  const filterables = [...document.querySelectorAll('[data-genre]')];
  const indexGroups = [...$('index-groups').children];
  const filterButtons = [...$('index-filters').querySelectorAll('button')];
  let activeGroup = 'all';
  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const scope = activeGroup === 'all' ? genres : groups[+activeGroup].genres;
    const match = new Set(scope.filter((g) => words.every((word) => text.get(g.slug).includes(word))).map((g) => g.slug));
    filterables.forEach((item) => { item.hidden = !match.has(item.dataset.genre); });
    indexGroups.forEach((group) => { group.hidden = !group.querySelector('li:not([hidden])'); });
    $('index-groups').classList.toggle('is-single', indexGroups.filter((group) => !group.hidden).length === 1);
    filterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === activeGroup)));
    $('results').textContent = `${match.size} ${match.size === 1 ? 'genre' : 'genres'}`;
    $('empty').hidden = Boolean(match.size);
    $('examples').hidden = !match.size;
  }
  function resetFilters() {
    activeGroup = 'all';
    search.value = '';
    filter();
  }
  search.addEventListener('input', filter);
  $('index-filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeGroup = button.dataset.filter;
    filter();
  });
  $('reset').addEventListener('click', () => { resetFilters(); search.focus(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    search.focus();
  });
  function followHash() {
    const id = location.hash.slice(1);
    if (!id.startsWith('genre-')) return;
    const target = $(id);
    if (!target) return;
    if (target.hidden) resetFilters();
    target.querySelector('details').open = true;
    target.querySelector('summary').focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#genre-"]');
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (link.hasAttribute('data-feature-slide')) showExample($(link.hash.slice(1)).querySelector('.carousel'), +link.dataset.featureSlide, false);
    if (link.hash === location.hash) { event.preventDefault(); followHash(); }
  });
  $('surprise').addEventListener('click', () => {
    const currentGenre = genres.find((genre) => genreURL(genre) === location.hash);
    const others = genres.filter((genre) => genre !== currentGenre);
    location.hash = genreURL(others[Math.floor(Math.random() * others.length)]);
  });
  window.addEventListener('hashchange', followHash);
  let collapsedForPrint = [];
  window.addEventListener('beforeprint', () => {
    $('examples').hidden = false;
    $('index-groups').classList.remove('is-single');
    [...filterables, ...indexGroups].forEach((element) => { element.hidden = false; });
    collapsedForPrint.push(...document.querySelectorAll('.genre-details:not([open])'));
    collapsedForPrint.forEach((details) => { details.open = true; });
    feed.querySelectorAll('.example').forEach((slide) => { slide.hidden = false; });
  });
  window.addEventListener('afterprint', () => {
    feed.querySelectorAll('.carousel').forEach((carousel) => showExample(carousel, +carousel.dataset.current, false));
    collapsedForPrint.forEach((details) => { details.open = false; });
    collapsedForPrint = [];
    filter();
  });
  filter();
  followHash();
})();
