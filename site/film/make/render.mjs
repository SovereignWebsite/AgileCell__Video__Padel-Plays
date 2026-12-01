// Renders the film frame by frame in headless Chromium (frame.js on the studio's own padel.js and plays.js), pipes
// the frames to ffmpeg, lays the six talks at their scene times, and writes an MP4. Frame exact: frame n is t = n/fps.
//   node render.mjs <padel-site-dir> <landscape|portrait> <out.mp4> [--scenes ../v0.6/scenes.json] [--workers 4]
//   node render.mjs <padel-site-dir> <landscape|portrait> <prefix> --stills 0,10.5,...   (PNG stills only)
// Tile paths in a scenes file are relative to that file.
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url)), arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const scenesFile = join(here, arg('--scenes', '../v0.6/scenes.json')), film = JSON.parse(readFileSync(scenesFile, 'utf8'));
const [site, fmtName, out] = process.argv.slice(2);
const fmt = film.formats[fmtName], fps = film.fps, frames = Math.round(film.total_seconds * fps), workers = +arg('--workers', 4), stills = arg('--stills', null);
const data = (f, type) => `data:${type};base64,${readFileSync(f).toString('base64')}`;
const tiles = Object.fromEntries(film.scenes.flatMap((s) => s.items || []).map((it) => [it.play, data(join(dirname(scenesFile), it.tile), 'image/png')]));
const html = `<!doctype html><html><body style="margin:0;background:#0f1e3d"><canvas id="c" width="${fmt.w}" height="${fmt.h}"></canvas>
<script>${readFileSync(join(site, 'tactics/plays.js'), 'utf8')}</script><script>${readFileSync(join(site, 'studio/assets/padel.js'), 'utf8')}</script>
<script>${readFileSync(join(here, 'frame.js'), 'utf8')}</script></body></html>`;

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: fmt.w, height: fmt.h } }); await p.setContent(html);
  await p.evaluate(async ({ film, tiles, mark }) => {
    const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
    for (const w of [500, 600, 700, 800]) await document.fonts.load(`${w} 40px Inter`);
    const assets = { mark: await img(mark), tiles: {} }; for (const [k, v] of Object.entries(tiles)) assets.tiles[k] = await img(v);
    window.F = PadelPlaysFilm.make(document.getElementById('c'), film, assets);
  }, { film, tiles, mark: data(join(here, '../assets/sws-wordmark-navy.svg'), 'image/svg+xml') });
  return p;
}
const grab = (p, t) => p.evaluate((t) => { F.draw(t); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, t).then((b) => Buffer.from(b, 'base64'));

const browser = await chromium.launch();
if (stills) {
  const p = await page(browser);
  for (const t of stills.split(',').map(Number)) { const f = `${out}-${fmtName}-${t.toFixed(1)}.png`; writeFileSync(f, await grab(p, t)); console.log(f); }
  await browser.close(); process.exit(0);
}
const tmp = `${out}.parts`; rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
const per = Math.ceil(frames / workers);
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const a = w * per, b = Math.min(frames, a + per); if (a >= b) return; const p = await page(browser);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), `${tmp}/part${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let n = a; n < b; n++) { const buf = await grab(p, n / fps); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (w === 0 && n % 300 === 0) console.log(`${fmtName}: frame ${n} of ${b} (worker 0)`); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
}));
await browser.close();
writeFileSync(`${tmp}/list.txt`, Array.from({ length: workers }, (_, w) => `file 'part${w}.mp4'`).join('\n') + '\n');
// the sound: each talk at its scene's start plus its lead, nothing else
let t0 = 0; const inputs = [], filt = [];
film.scenes.forEach((s) => { if (s.audio) { const k = filt.length; inputs.push('-i', join(site, s.audio.replace(/^\//, ''))); const ms = Math.round((t0 + s.lead) * 1000); filt.push(`[${k + 1}:a]aresample=48000,adelay=${ms}|${ms}[a${k}]`); } t0 += s.seconds; });
const n = filt.length, mix = `${filt.join(';')};${Array.from({ length: n }, (_, k) => `[a${k}]`).join('')}amix=inputs=${n}:normalize=0,apad,atrim=0:${film.total_seconds}[aout]`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${tmp}/list.txt`, ...inputs, '-filter_complex', mix, '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], { stdio: 'inherit' });
rmSync(tmp, { recursive: true, force: true });
console.log(`written ${out}`);
