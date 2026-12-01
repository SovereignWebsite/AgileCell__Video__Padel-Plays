// Writes ../v0.5/manifest.json: the files that make this version's picture and sound (the full film and the six
// one-play cuts), as in lesson-tour's manifest. The digest is the SHA-256 of the lines '<sha256>  <path>\n' in this
// order. An approval names this digest.
//   node manifest.mjs <padel-site-dir> [render.mp4 ...]
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
const [site, ...renders] = process.argv.slice(2), here = new URL('.', import.meta.url).pathname;
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
const V = 'v0.5', film = JSON.parse(readFileSync(join(here, `../${V}/scenes.json`), 'utf8'));
const cuts = readdirSync(join(here, `../${V}/plays`)).filter((f) => f.endsWith('.json')).sort().map((f) => `${V}/plays/${f}`);
const from = [['padel: studio/assets/padel.js', join(site, 'studio/assets/padel.js')], ['padel: tactics/plays.js', join(site, 'tactics/plays.js')],
  ...film.scenes.filter((s) => s.audio).map((s) => [`padel: ${s.audio.slice(1)}`, join(site, s.audio.slice(1))]),
  ...['make/align.mjs', 'make/scenes.mjs', 'make/frame.js', 'make/render.mjs', 'cues.json', `${V}/scenes.json`, ...cuts, 'assets/sws-wordmark-navy.svg', ...film.scenes.flatMap((s) => s.items || []).map((i) => i.tile.replace('../', ''))].map((p) => [`film/${p}`, join(here, '..', p)])];
const files = from.map(([path, f]) => ({ path, sha256: sha(f) }));
const digest = createHash('sha256').update(files.map((f) => `${f.sha256}  ${f.path}\n`).join('')).digest('hex');
const out = { about: 'The files that make Padel plays v0.5\'s picture and sound: the full film and the six one-play cuts. "padel:" paths are SovereignWebsite/Site__Sport__Padel at commit 3cee13ed, read only; "film:" paths are this site\'s /film/. The digest is the SHA-256 of the lines \'<sha256>  <path>\\n\' in this order. An approval names this digest.',
  production: 'padel-plays', version: V, digest, files,
  renders: renders.map((f) => ({ name: basename(f), bytes: statSync(f).size, sha256: sha(f) })) };
writeFileSync(join(here, `../${V}/manifest.json`), JSON.stringify(out, null, 1) + '\n');
console.log(digest);
