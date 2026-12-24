'use strict';
// Christmas decorations (20-31 December, see theme.js). Drawn once per page width; nothing here touches the cards themselves.
if (document.documentElement.dataset.season === 'xmas') (() => {
  Object.assign(TXT, { snowOn: ['눈 내리기 켜기', 'Turn snow on'], snowOff: ['눈 내리기 끄기', 'Turn snow off'] });
  const NS = 'http://www.w3.org/2000/svg', root = document.documentElement;
  const svg = (tag, cls, attrs, parent) => {
    const n = document.createElementNS(NS, tag); if (cls) n.setAttribute('class', cls);
    for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
    if (parent) parent.append(n); return n;
  };
  const rng = s => () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, (s >>> 0) / 4294967296); // same picture on every visit
  const f = n => n.toFixed(1);

  // ---------- garland ----------
  const top = document.querySelector('.top'), garland = svg('svg', 'xm-garland', { 'aria-hidden': 'true' });
  function drawGarland(w) {
    garland.replaceChildren(); garland.setAttribute('viewBox', `0 0 ${w} 46`);
    const n = Math.max(2, Math.round(w / 190)), step = w / n, sag = 19, r = rng(7);
    const at = (i, t) => [step * (i + t), 1 + sag * 4 * t * (1 - t)];
    let wire = '', needles = '';
    for (let i = 0; i < n; i++) {
      wire += `M${f(step * i)} 1Q${f(step * (i + .5))} ${1 + sag * 2} ${f(step * (i + 1))} 1`;
      const k = Math.round(step / 3.2);
      for (let j = 0; j <= k; j++) {
        const [x, y] = at(i, j / k), a = (j % 2 ? 1 : -1) * (.75 + r() * .6), l = 5 + r() * 4;
        needles += `M${f(x)} ${f(y)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
      }
    }
    svg('path', 'xm-needles', { d: needles }, garland); svg('path', 'xm-wire', { d: wire }, garland);
    let c = 0;
    for (let i = 0; i < n; i++) for (const t of [.17, .34, .5, .66, .83]) {
      const [x, y] = at(i, t), g = svg('g', 'xm-light xm-d' + (c * 3 % 4), { transform: `translate(${f(x)} ${f(y + 4)})` }, garland), col = 'xm-c' + c++ % 4;
      svg('circle', 'xm-halo ' + col, { cy: 7, r: 10 }, g);
      svg('path', col, { d: 'M0 14C-4.6 10.500-4.600 4.500-2.200 2H2.200C4.600 4.500 4.600 10.500 0 14Z' }, g);
      svg('rect', 'xm-cap', { x: -2.4, y: -1, width: 4.8, height: 3.6, rx: 1 }, g);
    }
    for (let i = 1; i < n; i++) {
      const g = svg('g', '', { transform: `translate(${f(step * i)} 6)` }, garland);
      svg('path', 'xm-bow2', { d: 'M-1 1L-8 17l5-2 2 4L2 2zM1 1L8 17l-5-2-2 4L-2 2z' }, g);
      svg('path', 'xm-bow', { d: 'M0 0C-5-7-14-7-13 0S-5 7 0 0zM0 0C5-7 14-7 13 0S5 7 0 0z' }, g);
      svg('circle', 'xm-bow2', { r: 3.2 }, g);
    }
  }
  if (top) top.append(garland);

  // ---------- wood above the process section (gallery page only) ----------
  const process = $('process'), scene = svg('svg', 'xm-scene', { 'aria-hidden': 'true' });
  const H = 150;
  function tree(x, base, h, cls, snow) {
    const g = svg('g', '', { transform: `translate(${f(x)} ${f(base)})` }, scene), w = h * .3;
    if (snow) svg('rect', 'xm-trunk', { x: f(-h * .035), y: f(-h * .14), width: f(h * .07), height: f(h * .16) }, g);
    for (const [y, s] of [[-.1, 1], [-.36, .78], [-.6, .55]]) {
      const b = h * y, a = b - h * .4, q = w * s;
      svg('path', cls, { d: `M0 ${f(a)}L${f(q)} ${f(b)}Q0 ${f(b + h * .05)} ${f(-q)} ${f(b)}Z` }, g);
      if (snow && s < .6) svg('path', 'xm-top', { d: `M0 ${f(a)}L${f(q * .42)} ${f(a + h * .168)}Q${f(q * .22)} ${f(a + h * .13)} ${f(q * .06)} ${f(a + h * .185)}Q${f(-q * .2)} ${f(a + h * .13)} ${f(-q * .42)} ${f(a + h * .168)}Z` }, g);
    }
    return g;
  }
  function drawScene(w) {
    scene.replaceChildren(); scene.setAttribute('viewBox', `0 0 ${w} ${H}`);
    const r = rng(21), hill = x => H - 26 - Math.sin(x / 210 + .6) * 9 - Math.sin(x / 83) * 3;
    for (let x = 10; x < w; x += 26 + r() * 34) tree(x, hill(x) + 6, 34 + r() * 26, 'xm-far', false);
    const star = w * (w < 700 ? .8 : .86), near = [];
    for (let x = 24; x < w; x += 62 + r() * 120) if (Math.abs(x - star) > 74) near.push([x, 56 + r() * 40]);
    for (const [x, h] of near) tree(x, hill(x) + 12, h, r() > .5 ? 'xm-p1' : 'xm-p2', true);
    // the one lit tree
    const h = 122, g = tree(star, hill(star) + 12, h, 'xm-p1', false);
    g.prepend(svg('rect', 'xm-trunk', { x: -5, y: -16, width: 10, height: 18 }));
    [[-20, -20], [2, -17], [22, -22], [-9, -33], [13, -36], [-15, -51], [3, -48], [16, -54], [-5, -66], [8, -72], [-7, -82], [2, -91]].forEach(([x, y], i) => {
      const l = svg('g', 'xm-light xm-d' + i * 3 % 4, { transform: `translate(${x} ${y})` }, g);
      svg('circle', 'xm-halo xm-c' + i % 4, { r: 7 }, l); svg('circle', 'xm-c' + i % 4, { r: 2.900 }, l);
    });
    const p = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? 4 : 9.5; return f(Math.cos(a) * q) + ' ' + f(Math.sin(a) * q); });
    svg('path', 'xm-star', { d: 'M' + p.join('L') + 'Z', transform: `translate(0 ${-h})` }, g);
    let d = `M0 ${H}`; for (let x = 0; x <= w + 12; x += 12) d += `L${x} ${f(hill(x) + 10)}`;
    svg('path', 'xm-ground', { d: d + `L${w + 12} ${H}Z` }, scene);
  }
  if (process) {
    process.prepend(scene);
    const now = new Date(), line = el('div', 'eyebrow xm-line', (now.getDate() <= 25 ? 'Merry Christmas · ' : 'Happy Holidays · ') + now.getFullYear());
    document.querySelector('.works-head').before(line);
  }

  // ---------- snow behind the page; not on the chat and studio pages ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  let on = !still && !/(room|studio)\.html$/.test(location.pathname) && !!ctx, flakes = [], W = 0, V = 0, raf = 0, last = 0, sprite = null, drift = 0;
  const SNOW = 'e7pc-snow', allowed = on;
  try { if (localStorage.getItem(SNOW) === 'off') on = false; } catch { /* storage blocked */ }
  function makeSprite() { // one six-armed flake, tinted for the current theme (white would vanish on the light page)
    const dark = root.dataset.theme === 'dark', s = document.createElement('canvas'), c = s.getContext('2d'); s.width = s.height = 48;
    c.translate(24, 24); c.strokeStyle = c.fillStyle = dark ? '#eceaf6' : '#9db4cb'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.moveTo(0, 0); c.lineTo(0, -20); c.moveTo(-6, -17); c.lineTo(0, -11); c.lineTo(6, -17); }
    c.stroke(); sprite = { flake: s, color: c.fillStyle };
  }
  const flake = y => { const z = Math.random(); return { x: Math.random() * W, y: y ?? Math.random() * V, r: 1.3 + z * z * 5.2, v: 16 + z * 34, p: Math.random() * 6.3, s: .3 + Math.random() * .7, a: .35 + z * .4 }; };
  function size() {
    const q = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; V = innerHeight;
    canvas.width = Math.round(W * q); canvas.height = Math.round(V * q); ctx.setTransform(q, 0, 0, q, 0, 0);
    const n = Math.round(Math.min(90, 22 + W * V / 16000)); while (flakes.length < n) flakes.push(flake()); flakes.length = n;
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.06, (now - last) / 1000); last = now; drift += dt;
    ctx.clearRect(0, 0, W, V); ctx.fillStyle = sprite.color;
    for (let i = 0; i < flakes.length; i++) {
      const k = flakes[i]; k.y += k.v * dt; k.x += Math.sin(drift * k.s + k.p) * 12 * dt;
      if (k.y > V + 10) { flakes[i] = flake(-10); continue; }
      ctx.globalAlpha = k.a;
      if (k.r > 3.4) { ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(drift * k.s * .5 + k.p); ctx.drawImage(sprite.flake, -k.r * 1.5, -k.r * 1.5, k.r * 3, k.r * 3); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, 6.3); ctx.fill(); }
    }
  }
  function run() {
    cancelAnimationFrame(raf); canvas.hidden = !on; if (!on) return;
    size(); last = performance.now(); raf = requestAnimationFrame(frame);
  }
  if (allowed) {
    canvas.className = 'xm-snow'; canvas.setAttribute('aria-hidden', 'true'); makeSprite();
    new MutationObserver(makeSprite).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    const b = el('button', 'icon-btn xm-toggle'); b.type = 'button';
    const i = svg('svg', '', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'aria-hidden': 'true' }, b);
    svg('path', '', { d: 'M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4L12 6.500 14.500 4M9.500 20l2.500-2.500 2.500 2.500M3.600 10.600L7 9.700 6.100 6.300M20.400 13.400l-3.400.9.900 3.400M20.400 10.600L17 9.700l.9-3.400M3.600 13.400l3.400.9-.9 3.400' }, i);
    const row = el('button', 'xm-row'); row.type = 'button';
    // the label names what a press does; applyText() refreshes both on a language change
    const label = () => { for (const x of [b, row]) x.dataset[x === b ? 'aria' : 't'] = on ? 'snowOff' : 'snowOn'; b.setAttribute('aria-label', t(b.dataset.aria)); b.setAttribute('aria-pressed', String(on)); row.textContent = t(row.dataset.t); };
    b.onclick = row.onclick = () => { on = !on; try { localStorage.setItem(SNOW, on ? 'on' : 'off'); } catch { /* storage blocked */ } label(); run(); };
    label(); document.body.append(canvas); $('theme').before(b); document.querySelector('.menu-panel').append(row); run();
  }

  // ---------- size changes ----------
  let drawn = 0;
  const fit = () => { const w = document.documentElement.clientWidth; if (w && w !== drawn) { drawn = w; drawGarland(w); if (process) drawScene(w); } };
  fit(); let timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { fit(); if (on) size(); }, 120); });
})();
