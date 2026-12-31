# Genre Atlas

Open [Game Genre Explorer](explorer.html) for an immersive 3D sphere of all 27 genres, with YouTube gameplay thumbnails, drag and swipe rotation, per-genre design notes, and on-demand video playback.

An install-free field guide to the 27 genres in [the project’s genre list](../game-research/play-store-game-genres.md). Below the gameplay spotlight, the index and gameplay posts are on the same page. Its six groups compare what players mainly do, not how hard a game is to build or play. Genres can overlap; the group names are learning aids, not a formal taxonomy.

- Open `index.html` in a browser (no server or build step required).
- For a single shareable file, run `node genre-atlas/bundle.mjs ~/Downloads/genre-atlas.html --with-thumbnails` from the repository root. The notes, index, search and bundled preview images work offline. Videos open on YouTube in a new tab.
- Filter the index by category, search by genre or game name (press `/` to focus search), or use **Surprise me** to open a genre at random. The spotlight switches between four featured games and links to their notes. The feed starts folded; select a genre in the index or the feed to open its gameplay post. Use the arrows, dots, or a horizontal swipe on the preview to switch examples. Each example covers controls, the core loop, what makes the game interesting, and how difficulty is added. Browser printing includes all entries and the video URLs.

## Five presentation concepts

Open [concepts.html](concepts.html) to start in **Genre Explorer**. The top navigation switches between all five layouts without changing the original guide:

1. **Pinboard** — Pinterest-style masonry with gameplay thumbnails that lift on hover or keyboard focus.
2. **Screening Room** — a cinema spotlight and horizontally browsable video collections.
3. **Design Edit** — a magazine-style lead story and a genre index with written summaries.
4. **Arcade Shelf** — a retro cabinet and an asymmetric grid of game cartridges.
5. **Genre Explorer** — a searchable genre index with live category counts. Compare two examples side by side by core loop, controls, design hook, or difficulty. Use **Surprise me** to jump to a different genre. Picking a genre adds it to the URL so you can share it.

Search and category filters carry over as you switch concepts. Select a thumbnail to read that genre's notes and switch between both examples. Videos open on YouTube rather than autoplaying. The source site loads existing YouTube thumbnails online.

To share all five as one file with preview images, run this from the repository root:

```sh
node genre-atlas/bundle.mjs ~/Downloads/genre-atlas-concepts.html --concepts --with-thumbnails
```

`genres.js` holds the written guide, `videos.js` holds the matching video metadata, and `groups.js` defines the six browsing categories. The original and all five concepts use the same source files. Notes describe typical mobile controls and game modes; versions and settings may differ.
