(() => {
  'use strict';
  const genres = window.GenreAtlas;
  const videoSets = window.GenreAtlasVideos;
  if (!Array.isArray(genres) || genres.length !== 27 || !Array.isArray(videoSets)) return;

  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const levels = genres.map((_, i) => i < 5 ? 1 : i < 10 ? 2 : i < 15 ? 3 : i < 21 ? 4 : i < 23 ? 5 : 6);

  // Genre-specific moments and systems complement the source guide's game examples.
  const designNotes = [
    ['A fruit cluster arcs into reach; a bomb appears among the targets.', 'Combos, high scores and unlockable blades make each short run feel worth improving.', 'Spawn and animate tossed objects; detect swipe paths, slicing and collisions; score combos and resolve round states.'],
    ['A barrier, train or collectible appears in the next stretch of track.', 'Distance, coins, missions and character unlocks give each run a longer horizon.', 'Tile a repeating route; spawn readable obstacles and pickups; map lane, jump and slide inputs; ramp speed.'],
    ['A note lands exactly on the beat, or a streak is close to breaking.', 'Accuracy grades, song unlocks and personal-best scores invite another performance.', 'Author or map note charts to audio time; judge input windows; track streaks, timing feedback and chart difficulty.'],
    ['A category is revealed and the answer timer starts to shrink.', 'Correct answers, streaks, characters or prize milestones make knowledge visible.', 'Build question sets and category selection; handle timers, answer validation, scoring and clear reveal feedback.'],
    ['A crossing letter reveals a word, or the last empty slot comes into view.', 'A completed board, daily puzzles and bonus words reward vocabulary and persistence.', 'Create or validate word lists; generate letter layouts; manage grid constraints, hints and completion states.'],
    ['A four- or five-piece match creates a special candy or a cascade.', 'Stars, level completion and new board mechanics keep goals changing.', 'Implement match detection, cascades, special-piece effects, move budgets, level goals and board generation.'],
    ['A token rolls a six, captures an opponent, or reaches the home stretch.', 'Reaching home, winning a match and shared play turn a simple board into a social ritual.', 'Represent a path board and legal moves; implement dice, turns, capture rules, AI and synchronized multiplayer state.'],
    ['A wild card changes the color, or a draw card interrupts a planned turn.', 'Emptying a hand wins the round; score, rematches and social play extend it.', 'Model deck and hands, legal plays, turn order, action cards, reshuffling and multiplayer synchronization.'],
    ['A spin lands on a raid, attack or collection of matching symbols.', 'Virtual rewards and village or collection milestones provide the next visible target.', 'Implement weighted random outcomes, clear probability presentation, virtual balances, reward rules and progression.'],
    ['A near-perfect jump clears a tight gap and pushes the progress marker forward.', 'Level completion, checkpoints, unlocks and mastering a route reward repeated attempts.', 'Tune jump physics and collision shapes; author obstacle sequences; build a camera, checkpoints and responsive retries.'],
    ['A clean landing preserves momentum, or a boost opens a passing window.', 'Finish positions, vehicle unlocks and upgrade choices give races a broader arc.', 'Simulate vehicle movement and terrain; build camera follow, track boundaries, race rules and upgrade tuning.'],
    ['A fast enemy leaks through a lane, or a new wave changes the attack mix.', 'Holding a wave earns resources, stars and access to harder stages or towers.', 'Route enemies through waves; balance tower range, targeting and upgrades; budget resources and telegraph enemy traits.'],
    ['A discovered object fits a clue, or an opened route reveals another part of the story.', 'New scenes, story revelations and solved mysteries mark meaningful progress.', 'Build scene navigation, inventory interactions, clue dependencies, dialog flags and a paced hint system.'],
    ['A dropped object makes noise, a hiding place buys time, or an exit is almost reachable.', 'Escaping the space, discovering the story and learning the threat make each attempt rewarding.', 'Build a navigable 3D space, perception-based enemy behavior, stealth states, item gates, audio cues and saveable attempts.'],
    ['A successful dodge creates an opening, or a charged ability turns a fight.', 'A win, objective score and character or ability growth supply short- and long-term rewards.', 'Tune movement and hit response; model attacks, health and ability cooldowns; build readable arenas and feedback.'],
    ['An opponent commits to a move and leaves a brief punish window.', 'Winning rounds and learning a matchup make player skill easy to feel.', 'Implement animation timing, hitboxes, recovery, blocking, state transitions, camera framing and versus rules.'],
    ['A well-timed pass creates a clear shot or a close contest changes possession.', 'Goals, match wins and league or team progression make performance legible.', 'Model ball movement and contact; coordinate team positioning, match rules, player switching and camera behavior.'],
    ['A crop is ready, a machine saves time, or a planned task earns a sale.', 'A harvest funds more capable equipment and opens additional production choices.', 'Simulate vehicles and tools; track crop stages, production, prices, time and a persistent economy.'],
    ['A limited resource can go toward expansion, defense or a future technology.', 'Claimed territory, completed upgrades and strategic victories reveal compounding plans.', 'Model resources, units, build queues and combat resolution; create opponent decisions, map state and long-term balance.'],
    ['A mission objective appears, a chase escalates, or exploration uncovers a new place.', 'Mission completion, new areas, story beats and useful equipment keep the world opening up.', 'Connect traversal, vehicles, combat, mission scripting, world streaming, NPC behavior and persistent progression.'],
    ['Food, health or daylight runs low just as a valuable resource comes into reach.', 'Returning with gathered materials unlocks safer shelter, stronger tools and riskier expeditions.', 'Track needs and inventory; simulate gathering and crafting recipes; spawn threats and tune scarcity over time.'],
    ['Night approaches, a rare material is found, or a player-made build starts to take shape.', 'Crafting, exploration and self-set milestones let players invent their own progression.', 'Generate or load a block world; support building and mining, crafting, persistence, chunk streaming and configurable rules.'],
    ['A new ability changes a team combination or a quest points toward a fresh region.', 'Character growth, gear, quests and party combinations build long-term attachment.', 'Build character data and combat states; manage quests, inventory, progression curves, world content and party synergies.'],
    ['A sightline opens, a reload leaves a player exposed, or the round objective is contested.', 'Round wins, skill mastery and equipment choices reward both individual and team learning.', 'Implement responsive aiming, weapon behavior, maps, hit validation, networking, matchmaking and anti-cheat systems.'],
    ['The safe zone shifts, better loot tempts a detour, or late-game space gets crowded.', 'Surviving longer, finding useful gear and reaching the final placement mark progress.', 'Stream a large map; manage drops, loot, movement, networked combat, a shrinking zone and many concurrent players.'],
    ['A coordinated score or team objective turns a small lead into a decisive push.', 'Experience, ability upgrades, team wins and ranked progress connect each match to the next.', 'Balance heroes, roles and abilities; manage lanes, shared objectives, matchmaking and real-time team networking.'],
    ['A valuable resource appears in a dangerous region, or a market trade completes.', 'Skills, crafted goods, reputation and a persistent character create long-term goals.', 'Build server-authoritative characters, persistent worlds, economy and social systems, combat, guilds and scalable infrastructure.'],
  ];

  const cardsHost = $('cards');
  const cards = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const spherePoints = genres.map((genre, i) => {
    const y = 1 - 2 * (i + 0.5) / genres.length;
    const lat = Math.asin(y);
    const lon = i * goldenAngle;
    const videos = videoSets[i] || [];
    const video = videos[0] || { id: 'hI8AoSVkScA', title: genre.name };
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'genre-card';
    card.dataset.index = i;
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Explore ${genre.name}, development level ${levels[i]}`);
    card.title = `${pad(i + 1)} · ${genre.name}`;
    card.innerHTML = `<img src="https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="card-index">${pad(i + 1)}</span><span class="card-name">${esc(genre.name)}</span>`;
    const image = card.querySelector('img');
    image.addEventListener('error', () => {
      if (!image.dataset.fallback) {
        image.dataset.fallback = '1';
        image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`;
      }
    });
    cardsHost.append(card);
    cards.push(card);
    return { lat, lon, video };
  });

  let selected = -1;
  let rotationX = -9;
  let rotationY = 0;
  let velocityX = 0;
  let velocityY = 0;
  let targetRotation = null;
  let radius = 240;
  let lastFrame = performance.now();
  let lastInput = lastFrame;
  let pointer = null;
  let suppressClickUntil = 0;
  let modalReturnFocus = null;
  const stage = $('stage');
  const world = $('world');
  const currentWorld = $('current-name').parentElement;

  function measure() {
    const rect = stage.getBoundingClientRect();
    radius = Math.max(135, Math.min(rect.width * (innerWidth <= 760 ? 0.45 : 0.405), rect.height * (innerWidth <= 760 ? 0.45 : 0.43)));
  }
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(stage);
  measure();

  function wrapNear(value, current) {
    return current + ((value - current + 540) % 360) - 180;
  }
  function selectGenre(index, animate = true) {
    selected = (index + genres.length) % genres.length;
    const genre = genres[selected];
    const game = genre.games[0];
    const level = levels[selected];
    const note = designNotes[selected];
    const point = spherePoints[selected];
    cards.forEach((card, i) => card.setAttribute('aria-pressed', String(i === selected)));

    $('intro').hidden = true;
    $('genre-info').hidden = false;
    $('genre-index').innerHTML = `${pad(selected + 1)} <b>/ 27</b>`;
    $('complexity-badge').hidden = false;
    $('complexity-badge').textContent = `BUILD LEVEL ${level} / 6`;
    $('genre-focus').textContent = `GENRE ${pad(selected + 1)} · ${genre.focus}`;
    $('genre-name').textContent = genre.name;
    $('game-name').textContent = game.name;
    $('genre-description').textContent = genre.summary;
    $('player-loop').textContent = game.loop;
    $('main-controls').textContent = game.controls;
    $('core-challenge').textContent = game.difficulty;
    $('trigger-points').textContent = note[0];
    $('rewards').textContent = note[1];
    $('engagement-hook').textContent = game.hook;
    $('development-mechanics').textContent = note[2];
    $('selected-count').textContent = pad(selected + 1);
    $('current-name').textContent = genre.name.toUpperCase();
    $('current-level').textContent = `LEVEL ${level} / 6`;
    currentWorld.classList.add('selected');
    $('watch-video').disabled = false;
    $('stage-caption').textContent = `${pad(selected + 1)} / 27 · ${genre.name.toUpperCase()}`;

    velocityX = velocityY = 0;
    lastInput = performance.now();
    if (animate) {
      targetRotation = {
        x: wrapNear(point.lat * 180 / Math.PI, rotationX),
        y: wrapNear(-point.lon * 180 / Math.PI, rotationY),
      };
    }
  }

  function clearSelection() {
    selected = -1;
    cards.forEach((card) => card.setAttribute('aria-pressed', 'false'));
    $('intro').hidden = false;
    $('genre-info').hidden = true;
    $('genre-index').innerHTML = '00 <b>/ 27</b>';
    $('complexity-badge').hidden = true;
    $('selected-count').textContent = '00';
    $('current-name').textContent = 'NO WORLD SELECTED';
    $('current-level').textContent = '—';
    currentWorld.classList.remove('selected');
    $('watch-video').disabled = true;
    $('stage-caption').textContent = '27 GAME WORLDS · ROTATE TO DISCOVER';
  }

  function draw(now) {
    const dt = Math.min(40, Math.max(0, now - lastFrame));
    lastFrame = now;
    if (pointer) {
      // The pointer handler owns the rotation while a drag is in progress.
    } else if (targetRotation) {
      const blend = 1 - Math.exp(-dt / 300);
      rotationX += (targetRotation.x - rotationX) * blend;
      rotationY += (targetRotation.y - rotationY) * blend;
      if (Math.abs(targetRotation.x - rotationX) < .08 && Math.abs(targetRotation.y - rotationY) < .08) {
        rotationX = targetRotation.x;
        rotationY = targetRotation.y;
        targetRotation = null;
      }
    } else if (Math.abs(velocityX) > .008 || Math.abs(velocityY) > .008) {
      rotationY += velocityX * dt;
      rotationX += velocityY * dt;
      const friction = Math.exp(-dt / 510);
      velocityX *= friction;
      velocityY *= friction;
      if (Math.abs(velocityX) < .008) velocityX = 0;
      if (Math.abs(velocityY) < .008) velocityY = 0;
    } else if (now - lastInput > 2000) {
      rotationY += dt * .009;
    }

    world.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    const rx = rotationX * Math.PI / 180;
    const ry = rotationY * Math.PI / 180;
    const cosX = Math.cos(rx), sinX = Math.sin(rx), cosY = Math.cos(ry), sinY = Math.sin(ry);
    spherePoints.forEach(({ lat, lon }, i) => {
      const x = Math.cos(lat) * Math.sin(lon);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon);
      const depth = sinX * y + cosX * (-sinY * x + cosY * z);
      const front = (depth + 1) / 2;
      const scale = .80 + front * .20;
      const card = cards[i];
      card.style.transform = `translate(-50%,-50%) rotateY(${lon * 180 / Math.PI}deg) rotateX(${-lat * 180 / Math.PI}deg) translateZ(${radius}px) scale(${scale})`;
      card.style.opacity = String(.16 + front * .84);
      card.style.filter = `brightness(${.53 + front * .52}) saturate(${.74 + front * .32})`;
      card.style.zIndex = String(10 + Math.round((depth + 1) * 500));
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    targetRotation = null;
    lastInput = performance.now();
    velocityX = velocityY = 0;
    const captureTarget = event.target.closest('.genre-card') || stage;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, time: performance.now(), moved: false, captureTarget };
    stage.classList.add('is-dragging');
    captureTarget.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.lastX;
    const dy = event.clientY - pointer.lastY;
    const now = performance.now();
    const elapsed = Math.max(1, now - pointer.time);
    if (Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 5) pointer.moved = true;
    rotationY += dx * .34;
    rotationX += dy * .30;
    velocityX = dx * .34 / elapsed;
    velocityY = dy * .30 / elapsed;
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    pointer.time = now;
    lastInput = now;
  });
  function endDrag(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    if (pointer.moved) suppressClickUntil = performance.now() + 300;
    const captureTarget = pointer.captureTarget;
    pointer = null;
    stage.classList.remove('is-dragging');
    lastInput = performance.now();
    if (captureTarget.hasPointerCapture(event.pointerId)) captureTarget.releasePointerCapture(event.pointerId);
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('click', (event) => {
    const card = event.target.closest('.genre-card');
    if (!card) return;
    if (performance.now() < suppressClickUntil) {
      event.preventDefault();
      return;
    }
    const index = Number(card.dataset.index);
    if (index === selected) openVideo();
    else selectGenre(index);
  });

  $('previous').addEventListener('click', () => selectGenre(selected < 0 ? genres.length - 1 : selected - 1));
  $('next').addEventListener('click', () => selectGenre(selected < 0 ? 0 : selected + 1));
  $('reset-view').addEventListener('click', () => {
    targetRotation = { x: -9, y: wrapNear(0, rotationY) };
    lastInput = performance.now();
    velocityX = velocityY = 0;
    clearSelection();
  });

  const modal = $('video-modal');
  function openVideo() {
    if (selected < 0) return;
    const genre = genres[selected];
    const video = videoSets[selected]?.[0];
    if (!video?.id) return;
    modalReturnFocus = document.activeElement;
    $('modal-title').textContent = `${genre.name} · ${genre.games[0].name}`;
    $('video-frame').querySelector('iframe')?.remove();
    $('video-loading').hidden = false;
    const iframe = document.createElement('iframe');
    iframe.title = `${genre.name} gameplay video`;
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    iframe.addEventListener('load', () => { $('video-loading').hidden = true; }, { once: true });
    $('video-frame').append(iframe);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('close-modal').focus();
  }
  function closeVideo() {
    if (modal.hidden) return;
    modal.hidden = true;
    $('video-frame').querySelector('iframe')?.remove();
    document.body.style.overflow = '';
    modalReturnFocus?.focus?.();
  }
  $('watch-video').addEventListener('click', openVideo);
  $('close-modal').addEventListener('click', closeVideo);
  modal.addEventListener('click', (event) => { if (event.target.closest('[data-close-modal]')) closeVideo(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeVideo();
    if (modal.hidden && (event.key === 'ArrowRight' || event.key === 'ArrowLeft') && !event.target.closest('button')) {
      selectGenre(selected < 0 ? (event.key === 'ArrowRight' ? 0 : genres.length - 1) : selected + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
