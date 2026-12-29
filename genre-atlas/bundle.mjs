// Generate one HTML file: node genre-atlas/bundle.mjs [output.html] [--with-thumbnails] [--concepts]
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const options = process.argv.slice(2);
const concepts = options.includes('--concepts');
const output = resolve(options.find((arg) => !arg.startsWith('--')) || (concepts ? 'genre-atlas-concepts.html' : 'genre-atlas.html'));
const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const [pageName, styleName, appName] = concepts ? ['concepts.html', 'concepts.css', 'concepts.js'] : ['index.html', 'styles.css', 'atlas.js'];
const [page, styles, data, videos, groups, app] = await Promise.all([pageName, styleName, 'genres.js', 'videos.js', 'groups.js', appName].map(read));
let html = page.replace(`<link rel="stylesheet" href="${styleName}">`, () => `<style>\n${styles}</style>`);
// These links point to the other page of the source project, not a bundled page.
html = html.replace(/<a\b[^>]*href="(?:concepts|index)\.html"[^>]*>.*?<\/a>/g, '');
let thumbnailScript = '';
if (options.includes('--with-thumbnails')) {
  const ids = [...new Set([...videos.matchAll(/"id":\s*"([A-Za-z0-9_-]{11})"/g)].map((match) => match[1]))];
  const thumbnails = {};
  for (let offset = 0; offset < ids.length; offset += 10) {
    await Promise.all(ids.slice(offset, offset + 10).map(async (id) => {
      try {
        const response = await fetch(`https://i.ytimg.com/vi/${id}/mqdefault.jpg`, { signal: AbortSignal.timeout(8000) });
        if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg')) throw new Error(`HTTP ${response.status}`);
        thumbnails[id] = `data:image/jpeg;base64,${Buffer.from(await response.arrayBuffer()).toString('base64')}`;
      } catch (error) { console.warn(`Thumbnail ${id}: ${error.message}; will use the online preview or fallback.`); }
    }));
  }
  console.log(`Bundled ${Object.keys(thumbnails).length}/${ids.length} YouTube preview images (no audio or video).`);
  thumbnailScript = `window.GenreAtlasThumbnails = ${JSON.stringify(thumbnails)};\n`;
}
for (const [name, script] of [['genres.js', data], ['videos.js', videos], ['groups.js', groups], [appName, thumbnailScript + app]]) {
  html = html.replace(`<script src="${name}" defer></script>`, '');
  html = html.replace('</body>', () => `<script>\n${script.replace(/<\/script/gi, '<\\/script')}</script>\n</body>`);
}
await writeFile(output, html);
console.log(`Wrote ${output}`);
