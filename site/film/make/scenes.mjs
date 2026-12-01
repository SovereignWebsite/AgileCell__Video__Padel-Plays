// Writes ../v0.2/scenes.json (the full film) and ../v0.2/plays/<id>.json (one cut per play): the film as data, in the shape of the Padel Studio's lesson-tour v0.1 scenes.json
// (format, voice, scenes with seconds, on_screen, narration, audio), plus the subtitle cues from ../cues.json.
//   node scenes.mjs <padel-site-dir>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
const dir = process.argv[2];
const ctx = { window: {} }; vm.runInNewContext(readFileSync(`${dir}/tactics/plays.js`, 'utf8'), ctx);
const LIB = ctx.window.Padel.LIBRARY, cues = JSON.parse(readFileSync(new URL('../cues.json', import.meta.url))).talks;
const ORDER = LIB.map((p) => p.id); // the library's own order, as /tactics/ shows it
const LEAD = 0.6, TAIL = 1.0;
const film = {
  id: 'padel-plays', version: 'v0.2', status: 'draft',
  title: 'Six plays every new padel player meets',
  builds_on: 'The Padel Studio\'s lesson-tour v0.1 (/studio/films/lesson-tour/v0.1/scenes.json): the same player edition (film2.js: plays loop for the length of the talk, views alternate behind and top, speed 0.9, lead 0.6 s), the same talks and the same notation. Added here: all six plays, an opening of the six, subtitles timed to the audio (../cues.json), and landscape and portrait.',
  source: { repository: 'SovereignWebsite/Site__Sport__Padel', commit: '3cee13ed531888fd566a6e36cd8ac43185f0d6f9', site: 'https://padel.sport.sovereignweb.site', site_version_read: 'v0.1.51 (3aceaee), 1 Dec 2026', note: 'Read only. tactics/plays.js, studio/assets/padel.js and the six talks are byte for byte the files lesson-tour v0.1 names in its manifest.' },
  formats: { landscape: { w: 1920, h: 1080 }, portrait: { w: 1080, h: 1920 } },
  fps: 30,
  voice: { made_by_ai: true, provider: 'ElevenLabs', model: 'eleven_multilingual_v2', voice: 'Alice - Clear, Engaging Educator (a premade voice)', note: 'The talks made for the tactics library by b.padel.studio, reused: no new voice calls. Said in the end credits only (Dinis\'s rule from the estate debrief).' },
  library_note: 'General coaching knowledge, drawn as teaching diagrams. Positions and timings are illustrative, not measured, and no play is a claim about a real player or match.',
  scenes: []
};
film.scenes.push({ id: 'cover', kind: 'index', seconds: 6, headline: 'Six plays every new padel player meets', accent: 'Six', sub: 'The Padel UK hub\'s tactics library, 1 December 2026',
  items: ORDER.map((id) => ({ play: id, title: LIB.find((p) => p.id === id).title, level: LIB.find((p) => p.id === id).level, tile: `../v0.1/tiles/${id}.png` })),
  tiles_from: 'Screenshots of each play\'s page, https://padel.sport.sovereignweb.site/studio/play/?id=<id>, the player at 0.0 s, taken 1 Dec 2026 (site v0.1.51).' });
ORDER.forEach((id, i) => { const p = LIB.find((x) => x.id === id), t = cues[id];
  film.scenes.push({ id, kind: 'play', play: id, theme: 'studio', loop: true, views: ['behind', 'top'], speed: 0.9, lead: LEAD,
    seconds: +(LEAD + t.audio_seconds + TAIL).toFixed(3), on_screen: p.title, kicker: `${i + 1} of 6 · ${p.level}`,
    narration: t.narration, audio: `/tactics/audio/${id}.mp3`, audio_seconds: t.audio_seconds, cues: t.cues }); });
const END = { id: 'end', kind: 'end', seconds: 6, on_screen: 'Six plays every new padel player meets',
  lines: ['Plays, animation and talks: the Padel Studio of the Padel UK hub, a Sovereign Website site', 'Voice made by AI (ElevenLabs, a premade voice)', 'Made by AI agents, approved by people', 'General coaching knowledge, not a claim about any real player or match'],
  address: 'padel.sport.sovereignweb.site/tactics', made: 'Film made as code: padel-plays.video.cells.sovereignweb.site' };
film.scenes.push(END);
film.total_seconds = +film.scenes.reduce((a, s) => a + s.seconds, 0).toFixed(3);
mkdirSync(new URL('../v0.2/plays/', import.meta.url), { recursive: true });
writeFileSync(new URL('../v0.2/scenes.json', import.meta.url), JSON.stringify(film, null, 1) + '\n');
console.log(`full film: ${film.total_seconds} s`);
// one cut per play: its own cover (frame 0: the play's title, one accent word, its tile), the play, the end card
const ACCENT = { 'lob-to-take-net': 'lob', 'bandeja-and-recovery': 'bandeja', chiquita: 'chiquita', 'back-glass-defence': 'glass', 'serve-and-move-in': 'Serve', 'through-the-middle': 'middle' };
ORDER.forEach((id, i) => {
  const p = LIB.find((x) => x.id === id), play = film.scenes.find((s) => s.id === id);
  const cut = { ...film, id: `padel-plays-${id}`, title: p.title, cut_of: 'padel-plays v0.2', scenes: [
    { id: 'cover', kind: 'playcover', seconds: 2.5, headline: p.title, accent: ACCENT[id], kicker: `Classic padel plays · ${i + 1} of 6 · ${p.level}`, tile: `../../v0.1/tiles/${id}.png`, play: id },
    play, { ...END, seconds: 5, on_screen: p.title, accent: ACCENT[id] }] };
  cut.total_seconds = +cut.scenes.reduce((a, s) => a + s.seconds, 0).toFixed(3);
  writeFileSync(new URL(`../v0.2/plays/${id}.json`, import.meta.url), JSON.stringify(cut, null, 1) + '\n');
  console.log(`${id}: ${cut.total_seconds} s`);
});
