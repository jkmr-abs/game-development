(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const number = (n) => String(n).padStart(2, '0');
  const svg = (path, size = 17) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const arrow = svg('<path d="M5 12h13m-5-5 5 5-5 5"/>');
  const diagonal = svg('<path d="M6 18 18 6M8 6h10v10"/>');
  const down = svg('<path d="M12 5v13m-5-5 5 5 5-5"/>');
  const play = '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M9 5.5v13l10-6.5Z"/></svg>';
  const modes = {
    pinboard: { name: 'Pinboard', label: 'The visual board', heading: 'Explore the board', icon: '<rect x="4" y="4" width="6" height="10" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="17" width="6" height="3" rx="1"/><rect x="14" y="13" width="6" height="7" rx="1"/>' },
    cinema: { name: 'Screening Room', label: 'The gameplay library', heading: 'Browse by collection', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>' },
    editorial: { name: 'Design Edit', label: 'The genre desk', heading: 'The complete index', icon: '<path d="M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h4"/>' },
    arcade: { name: 'Arcade Shelf', label: 'Select a cartridge', heading: 'The cartridge shelf', icon: '<path d="M8 7h8c3 0 4 2 5 7l.3 2c.2 2-2 3-3.3 1.5l-2-2.5H8l-2 2.5C4.7 19 2.5 18 2.7 16l.3-2c1-5 2-7 5-7Zm0 3v4m-2-2h4m5 0h.01m3-1h.01"/>' },
    explorer: { name: 'Genre Explorer', label: 'The research desk', heading: 'Find a genre', icon: '<circle cx="12" cy="12" r="8"/><path d="m15.7 8.3-2.3 5.1-5.1 2.3 2.3-5.1 5.1-2.3Z"/>' },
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
    return allKeys.includes(key) ? key : 'pinboard';
  };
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
  let inspection = 'arcade';
  let noteGenre;
  let noteIndex;
  let opener;

  nav.innerHTML = allKeys.map((key, i) => `<a href="?view=${key}" data-view-link="${key}">${svg(modes[key].icon, 15)}<span><small>${number(i + 1)}</small> ${modes[key].name}</span></a>`).join('');
  filterButtons.innerHTML = `<button type="button" data-category="all">All genres</button>${groups.map(({ name }, i) => `<button type="button" data-category="${i}"><span style="--dot: var(--tone-${i})" aria-hidden="true"></span>${esc(name)}</button>`).join('')}`;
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
      explorer: () => `<section class="hero explorer-hero" aria-label="Genre Atlas Explorer">
        ${intro('Genre Explorer / Research desk', 'Look closer.<br> <em>Compare genres.</em>', 'Pick a genre from the index to preview its two games and see the player decision they share.', 'Open the index')}
        <div class="explorer-map" aria-hidden="true"><svg viewBox="0 0 320 230" class="map-grid" fill="none"><path d="M16 115h288M160 8v214m-102-32L262 40M58 40l204 150"/><ellipse cx="160" cy="115" rx="117" ry="86"/><ellipse cx="160" cy="115" rx="87" ry="63"/><ellipse cx="160" cy="115" rx="54" ry="39"/><path class="map-shape" d="m160 34 95 48-27 77-68 31-92-39 30-70Z"/><g class="map-points"><circle cx="160" cy="34" r="4"/><circle cx="255" cy="82" r="4"/><circle cx="228" cy="159" r="4"/><circle cx="160" cy="190" r="4"/><circle cx="68" cy="151" r="4"/><circle cx="98" cy="81" r="4"/></g></svg><span class="map-center">✳</span><span class="map-key kicker">Six play patterns<br> One field guide</span></div>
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
  function inspect(g) {
    $('inspection').innerHTML = `<div class="inspection-top" ${genreAttrs(g)}><span class="kicker"><span class="inspection-dot"></span> ${esc(groups[g.group].name)}</span><span class="kicker">Genre ${number(g.number)}</span></div><h3>${esc(g.name)}</h3><p class="inspection-focus">${esc(g.focus)}</p><p class="inspection-summary">${esc(g.summary)}</p><div class="inspection-games">${g.games.map((_, i) => card(g, i)).join('')}</div>`;
  }
  function renderCollection() {
    const words = tokens();
    const matching = catalog.filter((g) => (activeCategory === 'all' || g.group === +activeCategory) && fits(`${genreText(g)} ${g.games.map(({ name }) => name).join(' ')}`.toLowerCase(), words));
    const ordered = [...features.map((slug) => bySlug.get(slug)).filter((g) => matching.includes(g)), ...matching.filter((g) => !features.includes(g.slug))];
    $('matches').textContent = `${matching.length} ${matching.length === 1 ? 'genre' : 'genres'}`;
    filterButtons.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory)));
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
      collection.innerHTML = `<div class="explorer-layout"><div class="index-panel"><header class="kicker">Genre index <span>${number(matching.length)}</span></header><div class="genre-list" role="group" aria-label="Choose a genre">${matching.map((g) => `<button type="button" class="index-option" data-inspect="${g.slug}" aria-pressed="${g.slug === inspection}"><span class="index-position">${number(g.number)}</span>${media(g, suggestedGame(g), { controls: false })}<span><strong>${esc(g.name)}</strong><small>${esc(g.focus)}</small></span>${arrow}</button>`).join('')}</div></div><section class="inspection" id="inspection" aria-label="Selected genre" aria-live="polite"></section></div>`;
      inspect(bySlug.get(inspection));
      const selected = collection.querySelector('[data-inspect][aria-pressed="true"]');
      const list = selected.parentElement;
      if (selected.offsetTop + selected.offsetHeight > list.clientHeight) list.scrollTop = selected.offsetTop;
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
  window.addEventListener('popstate', () => { if (viewFromURL() !== view) show(viewFromURL()); });
  window.addEventListener('resize', () => {
    collection.querySelectorAll('.reel-track').forEach((track) => track.dispatchEvent(new Event('scroll')));
  });
  query.addEventListener('input', renderCollection);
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
    const button = event.target.closest('[data-open], [data-inspect], [data-scroll]');
    if (!button) return;
    if (button.hasAttribute('data-open')) {
      opener = button;
      noteGenre = bySlug.get(button.dataset.open);
      noteIndex = +button.dataset.game;
      renderNote();
      dialog.showModal();
    } else if (button.hasAttribute('data-inspect')) {
      inspection = button.dataset.inspect;
      collection.querySelectorAll('[data-inspect]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      inspect(bySlug.get(inspection));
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
