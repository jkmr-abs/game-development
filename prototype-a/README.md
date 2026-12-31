# Prototype A — Game Genre Explorer

A standalone, Pinterest-inspired visual discovery prototype for the existing 27-genre game-development guide. This is a separate static site; it does not replace or modify the existing project pages.

## Run it

Open `index.html` directly, or serve the project root with any static HTTP server and visit `/prototype-a/`. No build step or package install is required. Gameplay thumbnails and YouTube video embeds require an internet connection.

## Included

- All 27 existing genre names, example games, and six gameplay categories.
- Existing Level 1–6 ordering from the project guide, with responsive masonry-style cards.
- Search, level and category filters, plus clear filters.
- On-demand muted YouTube previews on hover or keyboard focus; previews are removed on leave/blur.
- A video detail dialog with controls, actions, challenges, trigger points, rewards, design interest, and development mechanics.
- Curated design notes for the first six genres. Remaining detailed notes are explicitly labelled as placeholders.
- Responsive layout, lazy-loaded thumbnails, reduced-motion support, and keyboard-accessible navigation.

`genres.js`, `videos.js`, and `groups.js` are local copies of the project's existing data files so this prototype can remain independent of the original pages.
