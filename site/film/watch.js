/* Padel plays: the film, played live in the browser from its own code. The same frame.js as the renders draws each
   frame on the studio's renderer (vendor/padel.js, vendor/plays.js); the talks come from the Padel UK hub and are
   checked against the manifest's SHA-256 before they play. No cookies, no tracking, no network calls but these files. */
(function () {
  'use strict';
  const HUB = 'https://padel.sport.sovereignweb.site';
  const $ = (id) => document.getElementById(id);
  const cutSel = $('cut'), fmtSel = $('fmt'), btn = $('play'), time = $('time'), status = $('status'), stage = $('stage');
  let ac = null, F = null, film = null, buffers = [], srcs = [], playing = false, startAt = 0, offset = 0, token = 0, manifest = null;
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`could not load ${src}`)); i.src = src; });
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  async function load() {
    stop(); const my = ++token; status.textContent = 'Loading the film and its talks...'; btn.disabled = true;
    const url = new URL(cutSel.value, location.href);
    film = await (await fetch(url)).json();
    if (!manifest || manifest.version !== film.version) manifest = await (await fetch(new URL(`${film.version}/manifest.json`, location.href))).json();
    const f = film.formats[fmtSel.value], canvas = document.createElement('canvas'); canvas.width = f.w; canvas.height = f.h;
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `${film.title}: the film, drawn live. The subtitles are drawn in the picture.`);
    canvas.className = fmtSel.value; stage.replaceChildren(canvas);
    const tiles = {};
    for (const it of film.scenes.flatMap((s) => s.items || [])) tiles[it.play] = await img(new URL(it.tile, url).href);
    const assets = { mark: await img(new URL('assets/sws-wordmark-navy.svg', location.href).href), tiles };
    if (document.fonts) await document.fonts.ready;
    if (my !== token) return;
    F = PadelPlaysFilm.make(canvas, film, assets); F.draw(0); offset = 0;
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    buffers = await Promise.all(film.scenes.map(async (s) => {
      if (!s.audio) return null;
      const bytes = await (await fetch(HUB + s.audio)).arrayBuffer();
      const want = (manifest.files.find((x) => x.path === `padel: ${s.audio.slice(1)}`) || {}).sha256;
      const got = hex(await crypto.subtle.digest('SHA-256', bytes));
      if (want && got !== want) throw new Error(`${s.audio} on the hub has changed since this version was made`);
      return ac.decodeAudioData(bytes);
    }));
    if (my !== token) return;
    time.textContent = `0:00 / ${fmt(F.total)}`; status.textContent = 'Ready. Each talk checked against the manifest.'; btn.disabled = false;
  }
  const now = () => playing ? ac.currentTime - startAt : offset;
  function schedule(from) {
    srcs.forEach((x) => { try { x.stop(); } catch (e) { /* done */ } }); srcs = [];
    let t0 = 0;
    film.scenes.forEach((s, i) => { const b = buffers[i], at = t0 + (s.lead || 0); t0 += s.seconds; if (!b || at + b.duration < from) return;
      const src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(ac.currentTime + Math.max(0, at - from), Math.max(0, from - at)); srcs.push(src); });
  }
  function tick() { if (!playing) return; const t = now(); if (t >= F.total) { stop(); offset = 0; F.draw(F.total - 0.01); return; } F.draw(t); time.textContent = `${fmt(t)} / ${fmt(F.total)}`; requestAnimationFrame(tick); }
  async function play() { await ac.resume(); startAt = ac.currentTime - offset; playing = true; schedule(offset); btn.textContent = 'Pause'; tick(); }
  function stop() { if (ac && playing) offset = Math.min(F.total, now()); playing = false; srcs.forEach((x) => { try { x.stop(); } catch (e) { /* done */ } }); srcs = []; btn.textContent = 'Play'; }
  btn.addEventListener('click', () => (playing ? stop() : play()));
  cutSel.addEventListener('change', () => load().catch(fail));
  fmtSel.addEventListener('change', () => load().catch(fail));
  function fail(e) { status.textContent = `Could not load: ${e.message}`; }
  load().catch(fail);
})();
