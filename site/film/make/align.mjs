// Times the subtitles to the coach's talks. The talks have no published .vtt or .txt, so the words come from the
// narration text (plays.js, as the lesson-tour scenes speak it: the title, then the explanation, "Coaching points."),
// and the times come from the audio itself: ffmpeg finds the pauses, and each pause is matched to a break in the
// text (a full stop, colon, semicolon or comma) by least squares on the speaking rate. Deterministic, no network.
//   node align.mjs <padel-site-dir> <out.json>
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const [dir, out] = process.argv.slice(2);
const ctx = { window: {} }; vm.runInNewContext(readFileSync(`${dir}/tactics/plays.js`, 'utf8'), ctx);
const LIB = ctx.window.Padel.LIBRARY;
const spoken = (p) => `${p.title}. ${p.explanation.join(' ').replace(/Coaching points:/, 'Coaching points.')}`;

function speech(file) {
  const err = execFileSync('sh', ['-c', `ffmpeg -hide_banner -i "${file}" -af silencedetect=noise=-35dB:d=0.22 -f null - 2>&1`], { encoding: 'utf8' });
  const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const st = [...err.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]), en = [...err.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  // speech segments between silences
  const seg = []; let cur = 0;
  st.forEach((s, i) => { if (s > cur + 0.05) seg.push([cur, s]); cur = en[i] ?? dur; });
  if (cur < dur - 0.05) seg.push([cur, dur]);
  return { dur, seg };
}

// units are words; a pause should fall after a mark (. : ; ,), and costs PEN more where it does not
const PEN = 0.6;
const chunks = (txt) => txt.split(/\s+/).filter(Boolean);

function align(txt, seg) {
  const C = chunks(txt), n = C.length, N = seg.length, len = C.map((c) => c.length + 1);
  const pre = [0]; len.forEach((l, i) => pre.push(pre[i] + l));
  const brk = C.map((c) => /[.:;,!?]$/.test(c));
  const talk = seg.reduce((a, s) => a + s[1] - s[0], 0), rate = talk / pre[n];
  // dp[i][j]: first i speech runs cover the first j words
  const INF = 1e18, dp = Array.from({ length: N + 1 }, () => new Float64Array(n + 1).fill(INF)), from = Array.from({ length: N + 1 }, () => new Int32Array(n + 1));
  dp[0][0] = 0;
  for (let i = 1; i <= N; i++) { const d = seg[i - 1][1] - seg[i - 1][0];
    for (let j = 1; j <= n; j++) { const pen = j < n && !brk[j - 1] ? PEN : 0;
      for (let k = i - 1; k < j; k++) { if (dp[i - 1][k] >= INF) continue;
        const c = dp[i - 1][k] + (d - rate * (pre[j] - pre[k])) ** 2 + pen; if (c < dp[i][j]) { dp[i][j] = c; from[i][j] = k; } } } }
  const t = new Array(n); let j = n;
  for (let i = N; i >= 1; i--) { const k = from[i][j], [a, b] = seg[i - 1], L = pre[j] - pre[k];
    for (let q = k; q < j; q++) t[q] = { text: C[q], start: a + (b - a) * (pre[q] - pre[k]) / L, end: a + (b - a) * (pre[q + 1] - pre[k]) / L, pauseAfter: q === j - 1 };
    j = k; }
  // words back into clauses (ending at a mark), for the cue maker
  const cl = []; let cur = null;
  for (const w of t) { if (!cur) cur = { text: w.text, start: w.start, end: w.end, pauseAfter: w.pauseAfter }; else { cur.text += ' ' + w.text; cur.end = w.end; cur.pauseAfter = w.pauseAfter; }
    if (/[.:;,!?]$/.test(w.text)) { cl.push(cur); cur = null; } }
  if (cur) cl.push(cur);
  return { chunks: cl, rms: Math.sqrt(dp[N][n] / N), rate };
}

// cues: whole sentences when short; long ones split at chunk ends (pauses first), at most MAX letters a cue
const MAX = 84;
function cues(ch) {
  const out = []; let cur = [];
  const flush = () => { if (cur.length) out.push({ start: cur[0].start, end: cur[cur.length - 1].end, text: cur.map((c) => c.text).join(' ') }); cur = []; };
  ch.forEach((c, i) => {
    const len = cur.map((x) => x.text).join(' ').length;
    if (cur.length && len + 1 + c.text.length > MAX) flush();
    cur.push(c);
    const sentenceEnd = /[.!?]$/.test(c.text), next = ch[i + 1];
    if (sentenceEnd) flush();
    else if (next && c.pauseAfter && len + c.text.length > MAX * 0.55) flush();
  });
  flush();
  // on screen, the words as plays.js writes them (the voice reads its colon as a full stop)
  return out.map((c) => ({ start: +c.start.toFixed(2), end: +c.end.toFixed(2), text: c.text.replace('Coaching points.', 'Coaching points:') }));
}

const ORDER = ['lob-to-take-net', 'bandeja-and-recovery', 'chiquita', 'back-glass-defence', 'serve-and-move-in', 'through-the-middle'];
const res = { about: 'Subtitle cues for the six coach\'s talks, timed to the audio by make/align.mjs. Times in seconds from the start of each talk.', talks: {} };
for (const id of ORDER) {
  const p = LIB.find((x) => x.id === id), file = `${dir}/tactics/audio/${id}.mp3`, { dur, seg } = speech(file), a = align(spoken(p), seg);
  res.talks[id] = { title: p.title, audio_seconds: +dur.toFixed(3), narration: spoken(p), fit_rms_seconds: +a.rms.toFixed(3), cues: cues(a.chunks) };
  console.error(`${id}: ${seg.length} speech runs, ${a.chunks.length} clauses, fit rms ${a.rms.toFixed(2)} s, ${res.talks[id].cues.length} cues`);
}
writeFileSync(out, JSON.stringify(res, null, 1) + '\n');
