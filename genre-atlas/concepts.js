(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const number = (n) => String(n).padStart(2, '0');
  const svg = (path, size = 17) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const arrow = svg('<path d="M5 12h13m-5-5 5 5-5 5"/>');
  const diagonal = svg('<path d="M6 18 18 6M8 6h10v10"/>');
  const down = svg('<path d="M12 5v13m-5-5 5 5 5-5"/>');
  const shuffle = svg('<path d="M4 7h2c4 0 5 10 10 10h4m-3-3 3 3-3 3M4 17h2c1.8 0 3.1-2.1 4.2-4.4M13 8.7c.8-1 1.8-1.7 3-1.7h4m-3-3 3 3-3 3"/>');
  const play = '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M9 5.5v13l10-6.5Z"/></svg>';
  const modes = {
    pinboard: { name: 'Pinboard', label: 'The visual board', heading: 'Explore the board', icon: '<rect x="4" y="4" width="6" height="10" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="17" width="6" height="3" rx="1"/><rect x="14" y="13" width="6" height="7" rx="1"/>' },
    cinema: { name: 'Screening Room', label: 'The gameplay library', heading: 'Browse by collection', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>' },
    editorial: { name: 'Design Edit', label: 'The genre desk', heading: 'The complete index', icon: '<path d="M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h4"/>' },
    arcade: { name: 'Arcade Shelf', label: 'Select a cartridge', heading: 'The cartridge shelf', icon: '<path d="M8 7h8c3 0 4 2 5 7l.3 2c.2 2-2 3-3.3 1.5l-2-2.5H8l-2 2.5C4.7 19 2.5 18 2.7 16l.3-2c1-5 2-7 5-7Zm0 3v4m-2-2h4m5 0h.01m3-1h.01"/>' },
    explorer: { name: 'Genre Explorer', label: '01 / THE GENRE LIBRARY', heading: 'Find a genre', icon: '<circle cx="12" cy="12" r="8"/><path d="m15.7 8.3-2.3 5.1-5.1 2.3 2.3-5.1 5.1-2.3Z"/>' },
  };
  const catalog = window.GenreAtlas.map((genre, i) => ({
    ...genre,
    group: window.GenreAtlasGroups.findIndex(({ slugs }) => slugs.includes(genre.slug)),
    games: genre.games.map((game, j) => ({ ...game, video: window.GenreAtlasVideos[i][j] })),
  }));
  const bySlug = new Map(catalog.map((g) => [g.slug, g]));
  const groups = window.GenreAtlasGroups;
  const genreCount = catalog.length;
  const gameCount = catalog.reduce((count, g) => count + g.games.length, 0);
  const allKeys = Object.keys(modes);
  const features = ['arcade', 'puzzle', 'sandbox', 'racing', 'platformer', 'tower-defense', 'action', 'strategy'];
  const featuredGame = { arcade: 1, puzzle: 1, sandbox: 1, racing: 1 };
  const coverIndex = (g) => featuredGame[g.slug] ?? 0;
  const viewFromURL = () => {
    const key = new URLSearchParams(location.search).get('view');
    return allKeys.includes(key) ? key : 'explorer';
  };
  const genreFromURL = () => bySlug.get(new URLSearchParams(location.search).get('genre'))?.slug ?? 'arcade';
  const comparisonTopics = [
    ['loop', 'Core loop', 'What does the player do again and again?'],
    ['controls', 'Controls', 'How does the player act on screen?'],
    ['hook', 'Design hook', 'What makes each example interesting?'],
    ['difficulty', 'Difficulty', 'What changes as the game gets harder?'],
  ];
  const thumbnail = (id) => window.GenreAtlasThumbnails?.[id] || `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  const videoURL = (id) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  const image = (game, eager) => `<img src="${esc(thumbnail(game.video.id))}" width="320" height="180"${eager ? '' : ' loading="lazy"'} decoding="async" referrerpolicy="no-referrer" alt="">`;
  const genreAttrs = (g) => `data-tone="${g.group}"`;
  const media = (g, index, { eager = false, controls = true } = {}) => {
    const game = g.games[index];
    return `<span class="media" ${genreAttrs(g)}><span class="media-fallback" aria-hidden="true"><span>✳</span>${esc(g.name)}</span>${image(game, eager)}${controls ? `<span class="play" aria-hidden="true">${play}</span><span class="duration">${esc(game.video.time)}</span>` : ''}</span>`;
  };
  const openAttrs = (g, i = coverIndex(g)) => `data-open="${g.slug}" data-game="${i}" aria-haspopup="dialog"`;
  const meta = (g, i) => `<span class="kicker card-tag">${esc(g.name)}</span><strong>${esc(g.games[i].name)}</strong><span class="card-focus">${esc(g.focus)}</span>`;
  const card = (g, i, extra = '') => `<button type="button" class="tile ${extra}" ${openAttrs(g, i)} ${genreAttrs(g)}>${media(g, i)}<span class="tile-info">${meta(g, i)}<span class="tile-arrow">${diagonal}</span></span></button>`;
  const filterButtons = $('category-filters');
  const query = $('query');
  const collection = $('collection');
  const dialog = $('notes');
  const nav = $('view-nav');
  let view = viewFromURL();
  let activeCategory = 'all';
  let inspection = genreFromURL();
  let comparisonTopic = 'loop';
  let noteGenre;
  let noteIndex;
  let opener;

  nav.innerHTML = allKeys.map((key, i) => `<a href="?view=${key}" data-view-link="${key}">${svg(modes[key].icon, 15)}<span><small>${number(i + 1)}</small> ${modes[key].name}</span></a>`).join('');
  filterButtons.innerHTML = `<button type="button" data-category="all">All genres <small class="category-count"></small></button>${groups.map(({ name }, i) => `<button type="button" data-category="${i}" data-tone="${i}"><span class="category-dot" aria-hidden="true"></span>${esc(name)} <small class="category-count"></small></button>`).join('')}`;
  const intro = (kicker, heading, description, action = 'Browse the genres') => `<div class="hero-copy"><p class="kicker hero-kicker"><span class="spark" aria-hidden="true">✳</span> ${kicker}</p><h1>${heading}</h1><p class="hero-summary">${description}</p><div class="hero-actions"><a class="action" href="#library">${action} ${down}</a><span class="hero-count">${genreCount} genres <b>·</b> ${gameCount} videos</span></div></div>`;
  function renderHero() {
    const arcade = bySlug.get('arcade');
    const puzzle = bySlug.get('puzzle');
    const racing = bySlug.get('racing');
    const platformer = bySlug.get('platformer');
    const sandbox = bySlug.get('sandbox');
    const collage = (g, i, cls, subtitle) => `<button type="button" class="collage-card ${cls}" ${openAttrs(g, i)} ${genreAttrs(g)}>${media(g, i, { eager: true })}<span class="collage-caption"><span><small>${subtitle}</small><strong>${esc(g.games[i].name)}</strong></span>${diagonal}</span></button>`;
    const sections = {
      pinboard: () => `<section class="hero pin-hero" aria-label="Genre Atlas Pinboard">
        ${intro('The video-first field guide', 'Find your next<br> <em>game idea.</em>', 'Browse real gameplay, then open any card to see the controls, the core loop, and what makes it click.', 'Explore the board')}
        <div class="collage"><span class="collage-spark" aria-hidden="true">✳</span><span class="collage-loop" aria-hidden="true"></span>${collage(platformer, 0, 'collage-left', '01 / Platformer')}${collage(puzzle, 1, 'collage-right', '03 / Puzzle')}${collage(arcade, 1, 'collage-front', '02 / Arcade')}</div>
      </section>`,
      cinema: () => `<section class="hero cinema-hero" aria-label="Genre Atlas Screening Room">
        <div class="cinema-art" aria-hidden="true">${media(racing, 1, { eager: true, controls: false })}</div>
        ${intro('Now screening / Gameplay library', 'Study games<br> <em>in motion.</em>', 'Go from one standout gameplay moment to a whole collection of games that ask players to do something similar.', 'Browse collections')}
        <button type="button" class="cinema-feature" ${openAttrs(racing, 1)}><span class="feature-play">${play}</span><span><small>Featured / Racing</small><strong>${esc(racing.games[1].name)}</strong><small>${racing.games[1].video.time} · Open gameplay and notes</small></span>${diagonal}</button>
      </section>`,
      editorial: () => `<section class="hero editorial-hero" aria-label="Genre Atlas Design Edit">
        ${intro('The Design Edit / Field notes', 'What makes<br> a game <em>click?</em>', 'A gameplay field guide for designers: spot the decision, follow the loop, and see how the challenge grows.', 'Read the index')}
        <div class="editorial-stories"><button type="button" class="lead-story" ${openAttrs(puzzle, 1)}>${media(puzzle, 1, { eager: true })}<span><small class="kicker">Lead story / Puzzle</small><strong>${esc(puzzle.games[1].name)}</strong><span>${esc(puzzle.focus)}</span>${diagonal}</span></button>
        <div class="side-stories">${[[sandbox, 0], [platformer, 0]].map(([g, i]) => `<button type="button" ${openAttrs(g, i)}>${media(g, i, { eager: true, controls: false })}<span><small class="kicker">${esc(g.name)}</small><strong>${esc(g.games[i].name)}</strong></span>${diagonal}</button>`).join('')}</div></div>
      </section>`,
      arcade: () => `<section class="hero arcade-hero" aria-label="Genre Atlas Arcade Shelf">
        ${intro('Player one / Design lab', 'Pick a genre.<br> <em>Press start.</em>', 'Crack open a cartridge to find two gameplay examples and the design decisions behind them.', 'Start browsing')}
        <div class="arcade-machine"><div class="machine-label"><span>GENRE ATLAS <b>GAMEPLAY LAB</b></span><span>✳ ✳ ✳</span></div><button type="button" class="machine-screen" ${openAttrs(platformer, 0)}>${media(platformer, 0, { eager: true })}<span class="machine-caption"><span>01 / DEMO</span><strong>${esc(platformer.games[0].name)}</strong>${diagonal}</span></button><div class="machine-controls" aria-hidden="true"><span class="dpad">✚</span><i></i><span class="machine-buttons"><b></b><b></b></span></div></div>
      </section>`,
      explorer: () => `<section class="hero explorer-hero" aria-labelledby="explorer-title">
        <div class="hero-copy">
          <p class="kicker hero-kicker"><span class="eyebrow-line" aria-hidden="true"></span> A field guide to game design</p>
          <h1 id="explorer-title">Explore game<br><em>genres.</em></h1>
          <p class="hero-summary">Find a genre, then see how two real games put its ideas into play.</p>
          <div class="hero-actions"><a class="action" href="#library">Browse genres ${down}</a><button class="surprise" type="button" data-surprise>${shuffle} Surprise me</button></div>
        </div>
        <div class="explorer-map" aria-hidden="true">
          <div class="map-caption kicker"><span>Fig. 01</span><span>Play patterns</span></div>
          <svg viewBox="0 0 384 280" class="map-grid" fill="none">
            <path class="map-guides" d="M192 9v262M59 140h266M73 71l238 138M73 209 311 71"/>
            <circle cx="192" cy="140" r="112"/><circle cx="192" cy="140" r="86"/><circle cx="192" cy="140" r="59"/>
            <path class="map-shape" d="m192 43 86 48-12 91-74 65-87-57 16-91Z"/>
            <circle class="map-core" cx="192" cy="140" r="25"/>
            <path class="map-mark" d="M192 124v32m-16-16h32m-27-11 22 22m0-22-22 22"/>
            ${[[192, 43, 210, 46], [278, 91, 296, 94], [266, 182, 285, 185], [192, 247, 211, 250], [105, 190, 73, 193], [121, 99, 89, 102]].map(([x, y, lx, ly], i) => `<g class="map-node" data-tone="${i}"><circle cx="${x}" cy="${y}" r="10"/><circle cx="${x}" cy="${y}" r="3.5"/><text x="${lx}" y="${ly}">${number(i + 1)}</text></g>`).join('')}
          </svg>
          <div class="map-key kicker">${number(groups.length)} genre families</div>
        </div>
        <dl class="explorer-stats"><div><dt>Genres</dt><dd>${genreCount}</dd></div><div><dt>Gameplay examples</dt><dd>${gameCount}</dd></div><div><dt>Play patterns</dt><dd>${groups.length}</dd></div></dl>
      </section>`,
    };
    $('hero').innerHTML = sections[view]();
  }

  const tokens = () => query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const fits = (scope, words) => words.every((word) => scope.includes(word));
  const genreText = (g) => `${g.name} ${g.focus} ${groups[g.group].name}`;
  function suggestedGame(g) {
    const words = tokens();
    if (words.length && !fits(genreText(g).toLowerCase(), words)) {
      const index = g.games.findIndex(({ name }) => fits(`${genreText(g)} ${name}`.toLowerCase(), words));
      if (index >= 0) return index;
    }
    return coverIndex(g);
  }
  function renderComparison(g) {
    const [, label, question] = comparisonTopics.find(([topic]) => topic === comparisonTopic);
    $('comparison-question').textContent = question;
    $('inspection').querySelectorAll('[data-topic]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.topic === comparisonTopic));
    });
    $('inspection').querySelectorAll('.example-text').forEach((element, i) => {
      element.querySelector('dt').textContent = label;
      element.querySelector('dd').textContent = g.games[i][comparisonTopic];
    });
  }
  function inspect(g) {
    $('inspection').innerHTML = `<div class="inspection-intro" ${genreAttrs(g)}><div class="inspection-top"><span class="kicker inspection-group"><span class="inspection-dot" aria-hidden="true"></span>${esc(groups[g.group].name)}</span><span class="kicker">Genre ${number(g.number)} / ${number(genreCount)}</span></div><h3 id="inspection-title" tabindex="-1">${esc(g.name)}</h3><p class="inspection-focus">${esc(g.focus)}</p><p class="inspection-summary">${esc(g.summary)}</p></div>
      <div class="comparison"><div class="comparison-head"><div><h4>Compare the gameplay</h4><p id="comparison-question"></p></div><div class="comparison-topics" role="group" aria-label="Aspects to compare">${comparisonTopics.map(([topic, label]) => `<button type="button" data-topic="${topic}">${label}</button>`).join('')}</div></div>
      <div class="inspection-games">${g.games.map((game, i) => `<article class="example-card" aria-labelledby="example-${i}"><button class="example-preview" type="button" ${openAttrs(g, i)} aria-label="Open field notes for ${esc(game.name)}">${media(g, i, { controls: false })}<span class="duration">${esc(game.video.time)}</span></button><div class="example-copy"><p class="kicker">Example ${number(i + 1)}</p><h5 id="example-${i}">${esc(game.name)}</h5><dl class="example-text"><dt class="sr-only"></dt><dd aria-live="polite"></dd></dl><button class="example-notes" type="button" ${openAttrs(g, i)} aria-label="Open field notes for ${esc(game.name)}">Field notes ${arrow}</button></div></article>`).join('')}</div></div>`;
    renderComparison(g);
  }
  function keepIndexOptionVisible(option) {
    const list = option.parentElement;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top - 4;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 4;
  }
  function revealInspection() {
    const title = $('inspection-title');
    title.focus({ preventScroll: true });
    $('inspection').scrollIntoView({ block: 'start' });
  }
  function selectGenre(slug) {
    inspection = slug;
    const url = new URL(location.href);
    if (url.searchParams.get('genre') !== slug) {
      url.searchParams.set('genre', slug);
      history.replaceState(history.state, '', url);
    }
  }
  function renderCollection() {
    const words = tokens();
    const searchMatches = catalog.filter((g) => fits(`${genreText(g)} ${g.games.map(({ name }) => name).join(' ')}`.toLowerCase(), words));
    const matching = searchMatches.filter((g) => activeCategory === 'all' || g.group === +activeCategory);
    const ordered = [...features.map((slug) => bySlug.get(slug)).filter((g) => matching.includes(g)), ...matching.filter((g) => !features.includes(g.slug))];
    $('matches').textContent = `${matching.length} ${matching.length === 1 ? 'genre' : 'genres'}`;
    filterButtons.querySelectorAll('button').forEach((button) => {
      const category = button.dataset.category;
      button.setAttribute('aria-pressed', String(category === activeCategory));
      const count = category === 'all' ? searchMatches.length : searchMatches.filter((g) => g.group === +category).length;
      button.querySelector('.category-count').textContent = count;
    });
    $('empty').hidden = !!matching.length;
    if (!matching.length) { collection.replaceChildren(); return; }
    if (view === 'pinboard' || view === 'arcade') {
      collection.innerHTML = `<div class="${view === 'pinboard' ? 'masonry' : 'cartridges'}">${ordered.map((g, i) => card(g, suggestedGame(g), `shape-${i % 7}`)).join('')}</div>`;
    } else if (view === 'cinema') {
      collection.innerHTML = groups.map(({ name, description, slugs }, group) => {
        const genres = slugs.map((slug) => bySlug.get(slug)).filter((g) => matching.includes(g));
        return genres.length ? `<section class="reel" aria-labelledby="reel-${group}"><header><div><h3 id="reel-${group}">${esc(name)}</h3><p>${esc(description)}</p></div><div class="reel-arrows"><button type="button" aria-label="Scroll ${esc(name)} left" data-scroll="-1">${arrow}</button><button type="button" aria-label="Scroll ${esc(name)} right" data-scroll="1">${arrow}</button></div></header><div class="reel-track">${genres.flatMap((g) => {
          const first = suggestedGame(g);
          return [card(g, first), ...g.games.map((_, i) => i !== first ? card(g, i) : '')];
        }).join('')}</div></section>` : '';
      }).join('');
      collection.querySelectorAll('.reel').forEach((reel) => {
        const track = reel.querySelector('.reel-track');
        const update = () => {
          reel.querySelector('[data-scroll="-1"]').disabled = track.scrollLeft < 2;
          reel.querySelector('[data-scroll="1"]').disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        };
        track.addEventListener('scroll', update, { passive: true });
        update();
      });
    } else if (view === 'editorial') {
      collection.innerHTML = `<div class="story-grid">${matching.map((g) => `<article class="story"><button type="button" class="story-link" ${openAttrs(g, suggestedGame(g))}>
        <span class="story-overline kicker"><span>${number(g.number)} / ${esc(groups[g.group].name)}</span>${diagonal}</span>${media(g, suggestedGame(g))}
        <span class="story-title"><strong>${esc(g.name)}</strong><span>${esc(g.focus)}</span></span><span class="story-summary">${esc(g.summary)}</span><span class="story-more">${g.games.length} gameplay examples ${arrow}</span></button></article>`).join('')}</div>`;
    } else {
      if (!matching.some((g) => g.slug === inspection)) inspection = matching[0].slug;
      collection.innerHTML = `<div class="explorer-layout"><div class="index-panel"><header class="kicker">Genre index <span>${number(matching.length)}</span></header><p id="index-help" class="sr-only">Use Up and Down to move, then Enter or Space to select.</p><div class="genre-list" role="group" aria-label="Choose a genre" aria-describedby="index-help">${matching.map((g) => `<button type="button" class="index-option" data-inspect="${g.slug}" ${genreAttrs(g)} tabindex="${g.slug === inspection ? 0 : -1}" aria-pressed="${g.slug === inspection}"><span class="index-position" aria-hidden="true">${number(g.number)}</span><span class="index-label"><strong>${esc(g.name)}</strong><small>${esc(g.focus)}</small></span>${arrow}</button>`).join('')}</div></div><section class="inspection" id="inspection" aria-labelledby="inspection-title"></section></div>`;
      inspect(bySlug.get(inspection));
      keepIndexOptionVisible(collection.querySelector('[data-inspect][aria-pressed="true"]'));
    }
  }

  function show(next) {
    view = next;
    document.documentElement.dataset.view = next;
    document.title = `Genre Atlas · ${modes[next].name}`;
    nav.querySelectorAll('a').forEach((a) => {
      if (a.dataset.viewLink === next) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    $('library-label').textContent = modes[next].label;
    $('library-title').textContent = modes[next].heading;
    renderHero();
    renderCollection();
  }

  function renderNote(moveFocus = false) {
    const g = noteGenre;
    const game = g.games[noteIndex];
    const url = videoURL(game.video.id);
    const titles = [['Controls', 'controls'], ['Core loop', 'loop'], ['What makes it interesting', 'hook'], ['How difficulty is added', 'difficulty']];
    $('note-body').innerHTML = `<header class="note-header"><div><p class="kicker">Field notes / Genre ${number(g.number)}</p><h2 id="note-title">${esc(g.name)}</h2></div><button class="close" type="button" data-close aria-label="Close gameplay notes" autofocus>×</button></header>
      <p class="note-intro"><strong>${esc(g.focus)}.</strong> ${esc(g.summary)}</p><div class="note-tabs" role="group" aria-label="Choose a gameplay example">${g.games.map((example, i) => `<button type="button" data-note-game="${i}" aria-pressed="${i === noteIndex}">${number(i + 1)} <span>${esc(example.name)}</span></button>`).join('')}</div>
      <div class="note-content"><div><a class="note-video" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(game.name)} on YouTube (opens in a new tab)">${media(g, noteIndex, { eager: true })}<span>Watch on YouTube ${diagonal}</span></a><p class="video-title">${esc(game.video.title.trim())}<br><strong>${esc(game.video.channel.trim())}</strong></p></div>
      <dl class="note-facts">${titles.map(([title, key]) => `<div><dt>${title}</dt><dd>${esc(game[key])}</dd></div>`).join('')}</dl></div>`;
    if (moveFocus) $('note-body').querySelector(`[data-note-game="${noteIndex}"]`).focus({ preventScroll: true });
  }

  nav.addEventListener('click', (event) => {
    const link = event.target.closest('[data-view-link]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.dataset.viewLink === view) return;
    history.pushState(null, '', link.href);
    show(link.dataset.viewLink);
    window.scrollTo(0, 0);
  });
  window.addEventListener('popstate', () => {
    const next = viewFromURL();
    if (next === 'explorer') inspection = genreFromURL();
    if (next !== view) show(next);
    else if (view === 'explorer') renderCollection();
  });
  window.addEventListener('resize', () => {
    collection.querySelectorAll('.reel-track').forEach((track) => track.dispatchEvent(new Event('scroll')));
  });
  query.addEventListener('input', renderCollection);
  collection.addEventListener('keydown', (event) => {
    const option = event.target.closest('[data-inspect]');
    if (!option || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const list = option.parentElement;
    const next = { ArrowUp: option.previousElementSibling, ArrowDown: option.nextElementSibling, Home: list.firstElementChild, End: list.lastElementChild }[event.key];
    if (!next || next === option) return;
    option.tabIndex = -1;
    next.tabIndex = 0;
    next.focus({ preventScroll: true });
    keepIndexOptionVisible(next);
  });
  filterButtons.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button || button.dataset.category === activeCategory) return;
    activeCategory = button.dataset.category;
    renderCollection();
  });
  $('reset').addEventListener('click', () => { activeCategory = 'all'; query.value = ''; renderCollection(); query.focus(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      query.focus();
    }
  });
  document.addEventListener('error', (event) => {
    if (event.target.matches?.('.media img')) event.target.hidden = true;
  }, true);
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open], [data-inspect], [data-scroll], [data-topic], [data-surprise]');
    if (!button) return;
    if (button.hasAttribute('data-open')) {
      opener = button;
      noteGenre = bySlug.get(button.dataset.open);
      noteIndex = +button.dataset.game;
      renderNote();
      dialog.showModal();
    } else if (button.hasAttribute('data-inspect')) {
      selectGenre(button.dataset.inspect);
      collection.querySelectorAll('[data-inspect]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
        item.tabIndex = item === button ? 0 : -1;
      });
      inspect(bySlug.get(inspection));
      if (matchMedia('(max-width: 690px)').matches) revealInspection();
    } else if (button.hasAttribute('data-topic')) {
      comparisonTopic = button.dataset.topic;
      renderComparison(bySlug.get(inspection));
    } else if (button.hasAttribute('data-surprise')) {
      const choices = catalog.filter((g) => g.slug !== inspection);
      selectGenre(choices[Math.floor(Math.random() * choices.length)].slug);
      activeCategory = 'all';
      query.value = '';
      renderCollection();
      revealInspection();
    } else {
      const track = button.closest('.reel').querySelector('.reel-track');
      track.scrollBy({ left: +button.dataset.scroll * track.clientWidth * .9, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });
  dialog.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-note-game]');
    if (tab) { noteIndex = +tab.dataset.noteGame; renderNote(true); }
    else if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus({ preventScroll: true }); });
  show(view);
})();
