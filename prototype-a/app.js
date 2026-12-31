(() => {
  'use strict';
  const genres = window.GenreAtlas;
  const videoSets = window.GenreAtlasVideos;
  const groups = window.GenreAtlasGroups;
  if (!Array.isArray(genres) || genres.length !== 27 || !Array.isArray(videoSets) || !Array.isArray(groups)) return;

  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const levels = genres.map((_, i) => i < 5 ? 1 : i < 10 ? 2 : i < 15 ? 3 : i < 21 ? 4 : i < 23 ? 5 : 6);
  const levelMeta = [
    { name: 'One simple action', note: 'Act, get a result, try again.', color: '#e86f52' },
    { name: 'Rules and levels', note: 'Turns, rules, luck, and level design.', color: '#d0a443' },
    { name: 'Physics, space & enemies', note: 'Movement, physics, and simple AI.', color: '#67a38d' },
    { name: 'Many systems together', note: 'Combat, resources, and connected systems.', color: '#8096c4' },
    { name: 'Deep, open systems', note: 'World building and long-term growth.', color: '#a27bb7' },
    { name: 'Large online games', note: 'Persistent multiplayer and live services.', color: '#d36b85' },
  ];
  const palettes = [
    ['#ea805f', '#502c34'], ['#82ac83', '#243c4d'], ['#d5a558', '#563a58'],
    ['#5e9d9b', '#25424c'], ['#a886cb', '#3f3455'], ['#d66e7e', '#453047'],
  ];
  const aspectClasses = ['ratio-short', 'ratio-tall', 'ratio-medium', 'ratio-portrait', 'ratio-wide'];
  const catalog = genres.map((genre, index) => ({
    ...genre,
    index,
    level: levels[index],
    categoryIndex: groups.findIndex(({ slugs }) => slugs.includes(genre.slug)),
    games: genre.games.map((game, gameIndex) => ({ ...game, video: videoSets[index]?.[gameIndex] })),
  }));

  // The first six entries have prototype-ready notes based on the existing level guide and game examples.
  // All other genres intentionally keep their expanded design breakdown clearly marked as pending.
  const curated = {
    arcade: {
      actions: 'Spot fruit in the air, swipe through a target or a group, and keep the round alive.',
      controls: 'Swipe across the screen to slice fruit; avoid swiping through bombs in Classic mode.',
      challenge: 'Fruit arrives in short bursts. Missing fruit costs a life, while a bomb can end the run.',
      trigger: 'Several fruits in one swipe create a combo; hitting a bomb ends the run.',
      rewards: 'Immediate score and combo feedback; a better run gives the player a clear personal best to chase.',
      interesting: 'One smooth gesture can hit several targets, so a tiny action rewards reading the whole arc before committing.',
      mechanics: 'Spawn and animate tossed objects, track swipe paths, detect slices and bomb collisions, score combos, and manage round states.',
    },
    'endless-runner': {
      actions: 'Read the track ahead, switch lanes, jump or slide, and collect rewards while the run keeps moving.',
      controls: 'Swipe left or right to change lanes, up to jump, and down to roll.',
      challenge: 'The pace rises over time, leaving less room to read barriers, trains, and lane changes.',
      trigger: 'Coins and power-ups appear along the route; after a crash, the run offers a chance to continue.',
      rewards: 'Distance, collected coins, missions, and new characters give both short- and long-term goals.',
      interesting: 'Each lane presents a different risk. Waiting for a safe gap can matter as much as reacting quickly.',
      mechanics: 'Tile a repeating track, spawn obstacles and pickups, map lane and jump inputs, follow the runner with a camera, and ramp speed.',
    },
    music: {
      actions: 'Track incoming notes, tap or hold in time, build a streak, and replay to improve accuracy.',
      controls: 'Tap tiles as they reach the input area; hold long notes.',
      challenge: 'Faster songs and denser patterns shorten the time between actions; a missed note can break the streak.',
      trigger: 'Every correct tap plays the music; one miss can stop the performance.',
      rewards: 'A growing streak, accuracy feedback, and a better performance make improvement immediately audible.',
      interesting: 'The input becomes part of the song: feedback is both a score and a musical phrase.',
      mechanics: 'Map note charts to audio time, judge input windows, track streaks and timing feedback, and tune chart difficulty.',
    },
    trivia: {
      actions: 'Read a question, choose an answer before time runs out, then take the next turn or category.',
      controls: 'Tap one of the answer choices; category and turn controls depend on the mode.',
      challenge: 'Random categories test breadth, while a timer makes it harder to rely on a single strong subject.',
      trigger: 'Correct answers build a streak and can win characters.',
      rewards: 'Correct answers, character collection, and visible streak progress turn knowledge into a longer-term goal.',
      interesting: 'A random category creates a fresh question each turn, and limited time makes recall feel active.',
      mechanics: 'Prepare question sets and categories, validate answers, manage timers and turn state, and make scoring and reveals legible.',
    },
    word: {
      actions: 'Scan the letter wheel, connect a candidate word, and use filled crossword slots to find the next one.',
      controls: 'Swipe across the letters in the wheel to form a word.',
      challenge: 'Later boards may have more words to find, and valid-looking letter arrangements may not fit the grid.',
      trigger: 'An extra word earns a bonus; filling the board opens the next level.',
      rewards: 'Completed slots, bonus-word rewards, and a new board offer a steady rhythm of small discoveries.',
      interesting: 'Every solved word becomes a hint for the rest of the puzzle, so progress teaches you how to keep going.',
      mechanics: 'Validate words against a lexicon, generate letter layouts, manage crossword constraints and hints, and detect board completion.',
    },
    puzzle: {
      actions: 'Read the board goal, swap adjacent pieces to make a match, and plan around the remaining moves.',
      controls: 'Swipe to swap adjacent candies that can form a match.',
      challenge: 'Move limits and blockers make each turn matter; some goals need a carefully set-up special candy.',
      trigger: 'Matching four or five pieces creates a special candy; a near win can make another attempt tempting.',
      rewards: 'Board completion, stars, and access to another level make the goal easy to understand.',
      interesting: 'A small swap can trigger a cascade, so the result may be much larger than the action that started it.',
      mechanics: 'Implement match detection, cascades, special-piece effects, move budgets, level goals, and readable board feedback.',
    },
  };
  const catalogBySlug = new Map(catalog.map((genre) => [genre.slug, genre]));
  const host = $('level-sections');
  const dialog = $('genre-dialog');
  const detailContent = $('detail-content');
  let activeGenre = null;
  let returnFocus = null;
  let lastQuery = '';
  let activeLevel = 'all';
  let activeCategory = 'all';

  function previewURL(id) {
    const safeId = encodeURIComponent(id);
    return `https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${safeId}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`;
  }
  function detailURL(id) {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&controls=1&playsinline=1&rel=0&modestbranding=1`;
  }
  function makeIframe(video, title, detail = false) {
    const iframe = document.createElement('iframe');
    iframe.src = detail ? detailURL(video.id) : previewURL(video.id);
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.setAttribute('tabindex', '-1');
    return iframe;
  }
  function addPreview(card, genre) {
    if (card.querySelector('iframe') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const video = genre.games[0].video;
    if (video?.id) card.querySelector('.card-media').append(makeIframe(video, `${genre.name} muted gameplay preview`));
  }
  function stopPreview(card) {
    card.querySelector('.card-media iframe')?.remove();
  }
  function makeCard(genre) {
    const game = genre.games[0];
    const video = game.video;
    const card = document.createElement('button');
    const [colorA, colorB] = palettes[Math.max(0, genre.categoryIndex)];
    const curatedEntry = Boolean(curated[genre.slug]);
    const ratioClass = aspectClasses[(genre.index * 7 + genre.level) % aspectClasses.length];
    card.type = 'button';
    card.className = `genre-card ${ratioClass}`;
    card.dataset.genre = genre.slug;
    card.setAttribute('aria-label', `${genre.name}, development level ${genre.level}, example ${game.name}${curatedEntry ? '' : ', design notes coming soon'}. Open genre details.`);
    const imageURL = video?.id ? `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg` : '';
    card.style.setProperty('--card-a', colorA);
    card.style.setProperty('--card-b', colorB);
    card.style.setProperty('--level-color', levelMeta[genre.level - 1].color);
    card.innerHTML = `<span class="card-media"><img src="${esc(imageURL)}" alt="" loading="${genre.index < 5 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer"><span class="media-shade"></span><span class="media-topline"><span class="complexity-tag">LEVEL ${genre.level}</span>${curatedEntry ? '' : '<span class="placeholder-tag">Notes soon</span>'}</span><span class="hover-play" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 3.5v13L16 10 6 3.5Z"/></svg></span><span class="card-caption"><span><small>${esc(genre.focus)}</small><strong>${esc(genre.name)}</strong></span><span class="card-arrow" aria-hidden="true">↗</span></span></span><span class="card-info"><span class="card-info-main"><span class="card-game">${esc(game.name)}</span><span class="card-category">${esc(groups[genre.categoryIndex]?.name || 'Genre')}</span></span><span class="card-note ${curatedEntry ? 'ready' : ''}">${curatedEntry ? 'Design notes' : 'Placeholder'}</span></span>`;

    const image = card.querySelector('img');
    image.addEventListener('error', () => {
      if (!image.dataset.retried && video?.id) {
        image.dataset.retried = 'true';
        image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`;
      } else {
        image.remove();
      }
    });
    card.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') addPreview(card, genre); });
    card.addEventListener('pointerleave', () => stopPreview(card));
    card.addEventListener('focus', () => addPreview(card, genre));
    card.addEventListener('blur', () => stopPreview(card));
    card.addEventListener('click', () => openDetails(genre, card));
    return card;
  }
  function renderCatalog() {
    host.innerHTML = '';
    const filtered = catalog.filter((genre) => {
      if (activeLevel !== 'all' && genre.level !== Number(activeLevel)) return false;
      if (activeCategory !== 'all' && genre.categoryIndex !== Number(activeCategory)) return false;
      if (!lastQuery) return true;
      const haystack = [genre.name, genre.focus, genre.summary, genre.games.map((game) => `${game.name} ${game.controls} ${game.loop}`).join(' '), groups[genre.categoryIndex]?.name].join(' ').toLowerCase();
      return haystack.includes(lastQuery);
    });
    $('visible-count').textContent = String(filtered.length).padStart(2, '0');
    $('filter-status').textContent = filtered.length === catalog.length ? 'All 27 genres · grouped in the existing Level 1–6 order' : `Showing ${filtered.length} of 27 genres`;
    $('empty-state').hidden = filtered.length > 0;
    for (let level = 1; level <= 6; level += 1) {
      const genresInLevel = filtered.filter((genre) => genre.level === level);
      if (!genresInLevel.length) continue;
      const section = document.createElement('section');
      section.className = 'level-section';
      section.style.setProperty('--level-color', levelMeta[level - 1].color);
      section.setAttribute('aria-labelledby', `level-heading-${level}`);
      section.innerHTML = `<div class="level-heading"><span class="level-pill"><i></i> Level ${level}</span><h3 id="level-heading-${level}">${esc(levelMeta[level - 1].name)}</h3><p>${genresInLevel.length} ${genresInLevel.length === 1 ? 'genre' : 'genres'}</p></div><div class="card-grid"></div>`;
      const grid = section.querySelector('.card-grid');
      genresInLevel.forEach((genre) => grid.append(makeCard(genre)));
      host.append(section);
    }
  }
  function field(label, icon, text, pending = false, wide = false) {
    const value = pending ? `Content placeholder — ${text}` : text;
    return `<section class="detail-field${pending ? ' placeholder' : ''}${wide ? ' wide' : ''}"><h3><span aria-hidden="true">${icon}</span>${esc(label)}</h3><p>${esc(value)}</p></section>`;
  }
  function openDetails(genre, opener) {
    const game = genre.games[0];
    const video = game.video;
    const notes = curated[genre.slug];
    activeGenre = genre;
    returnFocus = opener;
    const pending = !notes;
    const level = levelMeta[genre.level - 1];
    const category = groups[genre.categoryIndex]?.name || 'Game genre';
    detailContent.innerHTML = `<div class="detail-layout"><div><div class="detail-visual" id="detail-visual"><img src="https://i.ytimg.com/vi/${esc(encodeURIComponent(video.id))}/hqdefault.jpg" alt="Gameplay thumbnail for ${esc(game.name)}" referrerpolicy="no-referrer"><span class="detail-video-label">Gameplay reference · ${esc(video.channel || 'Video source')}</span></div><button class="detail-watch" id="detail-watch" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5v13L16 10 6 3.5Z"/></svg> Play gameplay video</button></div><div class="detail-copy"><div class="detail-meta"><span>${esc(category)}</span><span aria-hidden="true">·</span><span class="detail-level" style="--level-color:${level.color}"><i></i> Level ${genre.level} / 6</span></div><h2 id="detail-title">${esc(genre.name)}</h2><p class="detail-game">Example game: ${esc(game.name)}</p><p class="detail-summary">${esc(genre.summary)}</p>${pending ? '<p class="placeholder-banner"><span aria-hidden="true">✳</span><span><b>Design notes placeholder.</b> This entry uses the existing genre name, classification, game reference, and video. Expanded mechanics are awaiting curated content.</span></p>' : ''}<div class="detail-fields">${field('Player actions','↗',notes?.actions || 'Add a verified description of the player’s moment-to-moment actions.',pending)}${field('Controls','⌘',notes?.controls || 'Add the controls used by the example game.',pending)}${field('Challenges','△',notes?.challenge || 'Add the genre’s key challenge and how it changes.',pending)}${field('Trigger points','✳',notes?.trigger || 'Add the moments that create anticipation, surprise, or urgency.',pending)}${field('Rewards','★',notes?.rewards || 'Add the feedback or rewards that follow player actions.',pending)}${field('What makes it interesting','◎',notes?.interesting || 'Add a verified design observation about this genre.',pending,true)}${field('Development mechanics','⚙',notes?.mechanics || 'Add the systems required to build a small example.',pending,true)}</div></div></div>`;
    const image = detailContent.querySelector('.detail-visual img');
    image.addEventListener('error', () => { image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`; }, { once: true });
    $('detail-watch').addEventListener('click', () => {
      const frame = $('detail-visual');
      if (frame.querySelector('iframe')) return;
      frame.querySelector('img')?.remove();
      frame.append(makeIframe(video, `${genre.name} gameplay video by ${video.channel || 'video creator'}`, true));
      $('detail-watch').textContent = 'Playing gameplay video · muted';
      const label = document.createElement('span');
      label.className = 'detail-video-label';
      label.textContent = `Gameplay reference · ${video.channel || 'Video source'}`;
      frame.append(label);
    });
    dialog.showModal();
  }

  function buildFilters() {
    for (let level = 1; level <= 6; level += 1) {
      const option = document.createElement('option');
      option.value = String(level);
      option.textContent = `Level ${level} · ${levelMeta[level - 1].name}`;
      $('level-filter').append(option);
    }
    groups.forEach((group, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = group.name;
      $('category-filter').append(option);
    });
    $('level-key').innerHTML = levelMeta.map((level, index) => `<button class="level-key-item" type="button" data-level="${index + 1}" style="--level-color:${level.color}" aria-label="Filter to Level ${index + 1}: ${esc(level.name)}"><strong><i></i>LEVEL ${index + 1} · ${esc(level.name)}</strong><span>${esc(level.note)}</span></button>`).join('');
  }
  function clearFilters() {
    $('search').value = '';
    $('level-filter').value = 'all';
    $('category-filter').value = 'all';
    lastQuery = '';
    activeLevel = 'all';
    activeCategory = 'all';
    renderCatalog();
  }

  buildFilters();
  renderCatalog();
  $('search').addEventListener('input', (event) => { lastQuery = event.target.value.trim().toLowerCase(); renderCatalog(); });
  $('level-filter').addEventListener('change', (event) => { activeLevel = event.target.value; renderCatalog(); });
  $('category-filter').addEventListener('change', (event) => { activeCategory = event.target.value; renderCatalog(); });
  $('clear-filters').addEventListener('click', clearFilters);
  $('empty-clear').addEventListener('click', clearFilters);
  $('level-key').addEventListener('click', (event) => {
    const button = event.target.closest('[data-level]');
    if (!button) return;
    $('level-filter').value = button.dataset.level;
    activeLevel = button.dataset.level;
    renderCatalog();
    $('explore').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('back-button').addEventListener('click', () => dialog.close());
  $('close-button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    detailContent.querySelectorAll('iframe').forEach((iframe) => iframe.remove());
    if (activeGenre && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    activeGenre = null;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !dialog.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      $('search').focus();
    }
  });
})();
