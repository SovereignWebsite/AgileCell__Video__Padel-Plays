/* Padel plays film: one frame at time t, drawn into a canvas, the same way in the browser and in the render.
   Builds on the Padel Studio's film2.js (edition 2): the plays are drawn by the studio's own Renderer (padel.js),
   loop for the length of their talk with views alternating, at the same speed and lead. Differences: a frame is a
   pure function of t (so the render is frame exact), the court has its own area so subtitles never cover a player,
   subtitles come from timed cues, and there are two formats. Studio frame from creative direction v0.2: navy ground,
   mint, one amber accent, the SWS mark bottom right. */
(function () {
  'use strict';
  const NAVY = '#0f1e3d', MINT = '#86c9a6', AMBER = '#ffc857', WHITE = '#ffffff', DIM = 'rgba(255,255,255,.78)';
  const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
  function make(canvas, film, assets) {
    const W = canvas.width, H = canvas.height, P = H > W, c = canvas.getContext('2d');
    // the court's area: landscape, the frame above the subtitle strip; portrait, a square-ish band in the middle
    const area = P ? { x: 0, y: 360, w: W, h: 1030 } : { x: 0, y: 150, w: W, h: H - 150 - 190 };
    const off = document.createElement('canvas'); off.width = area.w; off.height = area.h;
    const R = new Padel.Renderer(off, { overlay: false });
    let t0 = 0; const scenes = film.scenes.map((s) => { const o = { ...s, start: t0 }; t0 += s.seconds; return o; });
    const total = t0, plays = scenes.map((s) => s.kind === 'play' ? Padel.LIBRARY.find((p) => p.id === s.play) : null);
    const font = (w, px) => `${w} ${px}px ${FONT}`;
    const wrap = (txt, max, f) => { c.font = f; const out = []; let line = ''; for (const w of String(txt).split(' ')) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
    const rrect = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    function mark() { const m = assets.mark, h = P ? 44 : 40, w = h * m.width / m.height; c.drawImage(m, W - w - (P ? 48 : 44), H - h - (P ? 70 : 28), w, h); }
    function key(x, y) {
      const px = P ? 28 : 26; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = font(600, px);
      const parts = [['#e8603c', 'Orange: you (A1, A2)'], ['#2f6fd6', 'Blue: the other pair (B1, B2)']];
      const w = parts.reduce((a, [, t]) => a + c.measureText(t).width + 52, 12); c.fillStyle = 'rgba(15,30,61,.85)'; rrect(x, y - px, w, px * 2, px); c.fill();
      let cx = x + 20; for (const [col, t] of parts) { c.fillStyle = col; c.beginPath(); c.arc(cx + 8, y, 9, 0, Math.PI * 2); c.fill(); c.strokeStyle = WHITE; c.lineWidth = 2; c.stroke(); c.fillStyle = WHITE; c.fillText(t, cx + 26, y); cx += c.measureText(t).width + 52; }
      c.textBaseline = 'alphabetic';
    }
    // a headline with one accent word
    function headline(text, accent, cx, y, px, max) {
      const f = font(800, px), lines = wrap(text, max, f); c.font = f; c.textBaseline = 'alphabetic';
      // two lines are balanced, never one word alone (creative director): the break that makes the longer line shortest
      if (lines.length === 2) {
        const words = text.split(' '); let best = null;
        for (let k = 2; k <= words.length - 2; k++) { const a = words.slice(0, k).join(' '), b = words.slice(k).join(' '), m = Math.max(c.measureText(a).width, c.measureText(b).width); if (m <= max && (!best || m < best.m)) best = { a, b, m }; }
        if (best) { lines[0] = best.a; lines[1] = best.b; }
      }
      lines.forEach((l, i) => { let x = cx - c.measureText(l).width / 2; for (const [k, w] of l.split(' ').entries()) { const s = (k ? ' ' : '') + w; c.fillStyle = w === accent ? AMBER : WHITE; c.textAlign = 'left'; c.fillText(s, x, y + i * px * 1.12); x += c.measureText(s).width; } });
      return lines.length * px * 1.12;
    }
    function centred(lines, y, px, colour, w = 500, lh = 1.3) { c.font = font(w, px); c.fillStyle = colour; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; lines.forEach((l, i) => c.fillText(l, W / 2, y + i * px * lh)); return lines.length * px * lh; }
    // one play at one moment, drawn by the studio's renderer into a box: the signature picture of a cover
    const pics = {};
    function moment(id, at, view, x, y, w, h) {
      const k = `${id}|${at}|${view}|${w}x${h}`;
      // drawn 10% larger than the box and cropped to it, so the court fills more of a phone screen
      const Z = 1.1, zw = Math.round(w * Z), zh = Math.round(h * Z);
      if (!pics[k]) { const cv = document.createElement('canvas'); cv.width = zw; cv.height = zh; const r = new Padel.Renderer(cv, { overlay: false }); r.theme = 'studio'; r.view = view; r.setPlay(Padel.LIBRARY.find((p) => p.id === id)); r.draw(at); pics[k] = cv; }
      c.save(); rrect(x, y, w, h, 16); c.clip(); c.drawImage(pics[k], x - (zw - w) / 2, y - (zh - h) * 0.25); c.restore();
      key(x + 24, y + 40);
    }
    function hero(s) {
      // frame 0 of the full film: the headline and one picture, the most striking moment of the six
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      const hp = P ? 92 : 80, hy = P ? 520 : 130, hh = headline(s.headline, s.accent, W / 2, hy, hp, P ? W - 100 : W - 200);
      const y = hy + hh - hp * 0.4 + (P ? 10 : 6), h = P ? 1500 - y : H - y - 90, w = P ? W : Math.min(W - 120, h * 1.9);
      moment(s.play, s.at, s.view, (W - w) / 2, y, w, h);
      mark();
    }
    function cover(s, tl) {
      // all six, as screenshots of their pages on the hub (Dinis: "a little screenshot of each one"), with readable names
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      const sy = P ? 470 : 96; centred([s.sub], sy, P ? 34 : 34, MINT, 700);
      const cols = P ? 2 : 3, gap = P ? 22 : 28, tw = P ? 430 : 540, th = tw * 560 / 992, lab = P ? 28 : 30;
      const gx = (W - (cols * tw + (cols - 1) * gap)) / 2, gy = sy + (P ? 40 : 44);
      s.items.forEach((it, k) => {
        const x = gx + (k % cols) * (tw + gap), y = gy + Math.floor(k / cols) * (th + gap + lab + 16);
        c.save(); rrect(x, y, tw, th, 12); c.clip(); c.drawImage(assets.tiles[it.play], x, y, tw, th); c.restore();
        const on = tl > 0.5 && Math.floor((tl - 0.5) / 0.7) === k; // a walk across the six, one at a time
        c.lineWidth = on ? 5 : 1.5; c.strokeStyle = on ? AMBER : 'rgba(134,201,166,.55)'; rrect(x, y, tw, th, 12); c.stroke();
        let lp = lab; const lt = `${k + 1}. ${it.title}`; for (c.font = font(700, lp); c.measureText(lt).width > tw && lp > 18; lp--) c.font = font(700, lp);
        c.fillStyle = WHITE; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(lt, x + 2, y + th + 10);
      });
      mark();
    }
    function cueAt(s, tl) {
      const at = tl - (s.lead || 0); let cur = null;
      s.cues.forEach((q, k) => { const next = s.cues[k + 1]; const end = next && next.start - q.end < 0.9 ? next.start : q.end + 0.4; if (at >= q.start - 0.05 && at < end) cur = q; });
      return cur;
    }
    function play(s, i, tl) {
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      const p = plays[i]; R.theme = s.theme || 'studio'; if (R.play !== p) R.setPlay(p);
      const d = Padel.duration(p), lapLen = d + 1.2, raw = tl * (s.speed || 1), lap = Math.floor(raw / lapLen), pt = Math.min(raw - lap * lapLen, d);
      R.view = s.views[lap % s.views.length]; R.draw(pt); c.drawImage(off, area.x, area.y);
      // the title: landscape, a panel over the court's top left; portrait, above the court
      if (P) {
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.font = font(700, 32); c.fillStyle = MINT; c.fillText(s.kicker, 56, 250);
        const ls = wrap(s.on_screen, W - 112, font(800, 66)); c.font = font(800, 66); c.fillStyle = WHITE; ls.forEach((l, k) => c.fillText(l, 56, 326 + k * 72 - (ls.length - 1) * 72));
      } else {
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.font = font(700, 28); c.fillStyle = MINT; c.fillText(s.kicker, 64, 58);
        c.font = font(800, 58); c.fillStyle = WHITE; c.fillText(s.on_screen, 64, 124);
      }
      // the key, in the library's own words ("The near team (A, orange) is you; the far team (B, blue) is the other pair")
      key(area.x + (P ? 28 : 40), area.y + (P ? 40 : 40));
      // the cover's line, carried over the play's first seconds (the panel: a reason to watch in the first 3 s)
      if (s.hook && tl < 3.6) {
        const a = Math.min(1, (3.6 - tl) / 0.4); c.globalAlpha = a; const hp = P ? 64 : 60, bh = hp * 1.6, by = area.y + (P ? 80 : 74); // over the back wall, clear of the players
        c.fillStyle = 'rgba(15,30,61,.88)'; c.fillRect(0, by, W, bh); headline(s.hook, s.hook_accent, W / 2, by + bh / 2 + hp * 0.36, hp, W - 80); c.globalAlpha = 1;
      }
      // the coaching points, listed as the talk reaches each one (the talk's own words)
      const at = tl - (s.lead || 0), shown = (s.points || []).filter((pt) => at >= pt.at - 0.1);
      if (shown.length) {
        const px = P ? 34 : 30, pw = P ? W - 80 : 700, px0 = P ? 40 : W - pw - 40, lines = shown.map((pt) => wrap(pt.text, pw - 80, font(600, px)));
        const ph = 70 + lines.reduce((a2, l) => a2 + l.length * px * 1.3 + 14, 0), py = area.y + (P ? 90 : 80);
        c.fillStyle = 'rgba(15,30,61,.9)'; rrect(px0, py, pw, ph, 16); c.fill();
        c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = font(700, px * 0.9); c.fillStyle = MINT; c.fillText('Coaching points', px0 + 32, py + 48);
        let y = py + 60 + px; lines.forEach((ls, k) => { const last = k === lines.length - 1; c.fillStyle = last ? AMBER : WHITE; c.beginPath(); c.arc(px0 + 40, y - px * 0.33, 6, 0, Math.PI * 2); c.fill();
          c.font = font(600, px); c.fillStyle = last ? WHITE : DIM; ls.forEach((l, j) => c.fillText(l, px0 + 62, y + j * px * 1.3)); y += ls.length * px * 1.3 + 14; });
      }
      // subtitles: the talk's own words, the cue being spoken, at most two lines
      const q = cueAt(s, tl);
      if (q) {
        const px = P ? 46 : 46, max = P ? W - 100 : 1500, lines = wrap(q.text, max, font(600, px)), lh = px * 1.28;
        const top = P ? area.y + area.h + 14 : area.y + area.h + (190 - lines.length * lh) / 2 - 8;
        centred(lines, top + px, px, WHITE, 600, 1.28);
      }
      mark();
    }
    function playcover(s) {
      // frame 0 of a one-play cut: the viewer's payoff as the headline, the play's name as a small kicker, and the
      // play's signature moment drawn from its own frame, so the six covers differ by shape, not colour
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      const top = P ? 470 : 84;
      c.font = font(700, P ? 34 : 30); c.fillStyle = MINT; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(s.kicker, W / 2, top);
      const hp = P ? 92 : 80, hy = top + (P ? 100 : 86), hh = headline(s.headline, s.accent, W / 2, hy, hp, P ? W - 100 : W - 200);
      const y = hy + hh - hp * 0.4 + (P ? 10 : 6), h = P ? 1500 - y : H - y - 90, w = P ? W : Math.min(W - 120, h * 1.9);
      moment(s.play, s.at, s.view, (W - w) / 2, y, w, h);
      mark();
    }
    function end(s) {
      c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
      let y = P ? 480 : 230;
      y += headline(s.on_screen, s.accent || 'Six', W / 2, y, P ? 80 : 72, P ? W - 120 : W - 200) + (P ? 40 : 24);
      y += centred([s.address], y + 8, P ? 44 : 40, WHITE, 700) + (P ? 40 : 28);
      for (const l of s.lines) y += centred(wrap(l, P ? W - 140 : W - 300, font(500, P ? 34 : 32)), y, P ? 34 : 32, WHITE, 500, 1.35) + (P ? 14 : 8);
      if (s.note) y += centred(wrap(s.note, P ? W - 160 : 1300, font(500, P ? 30 : 28)), y + (P ? 16 : 10), P ? 30 : 28, DIM, 500, 1.35) + (P ? 16 : 10);
      y += P ? 30 : 20; centred(wrap(s.made, P ? W - 140 : W - 300, font(500, P ? 30 : 28)), y, P ? 30 : 28, MINT, 600);
      mark();
    }
    function draw(t) {
      t = Math.max(0, Math.min(total - 1e-6, t));
      const i = scenes.findIndex((s) => t >= s.start && t < s.start + s.seconds), s = scenes[i], tl = t - s.start;
      if (s.kind === 'hero') hero(s); else if (s.kind === 'index') cover(s, tl); else if (s.kind === 'playcover') playcover(s); else if (s.kind === 'play') play(s, i, tl); else end(s, tl);
      // a short dip to navy between scenes; frame 0 is the cover, complete, and the last 3 s are held still
      const inA = i === 0 ? 1 : Math.min(1, tl / 0.3), outA = i === scenes.length - 1 ? 1 : Math.min(1, (s.seconds - tl) / 0.3), a = Math.min(inA, outA);
      if (a < 1) { c.globalAlpha = 1 - a; c.fillStyle = NAVY; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      return i;
    }
    return { draw, total, scenes };
  }
  window.PadelPlaysFilm = { make };
})();
