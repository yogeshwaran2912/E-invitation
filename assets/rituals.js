/* Two things a guest can do: boil the milk over, and draw a kolam at the doorstep. Loads after worlds.js. */

/* ---------- boiling the milk ---------- */
{
  const btn = $('#pot'), cv = $('canvas', btn), x = cv.getContext('2d'), TAU = Math.PI * 2;
  let heat = 0, hold = false, done = false, seen = false, run = false, last = 0, t = 0, spill = 0, foam = [], steam = [], fire = [];
  const RIM = 222, CX = 240;
  const half = y => y < 250 ? 88 : y < 268 ? 80 : 80 + 62 * Math.sin(Math.min(1, (y - 268) / 85) * Math.PI / 2) - (y > 353 ? (1 - Math.sqrt(Math.max(0, 1 - ((y - 353) / 92) ** 2))) * 142 : 0); // outline of the pot
  const ell = (cx, cy, rx, ry, f) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, TAU); x.fillStyle = f; x.fill(); };
  const lin = (x0, y0, x1, y1, s) => { const g = x.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
  const rad = (cx, cy, r, s) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); s.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
  const blob = (px, py, r) => { x.globalAlpha = 1; ell(px, py, r, r, rad(px - r * .3, py - r * .4, r * 1.5, [[0, '#ffffff'], [.6, '#fff8e8'], [1, '#e6d3b0']])); };

  function draw() {
    x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, 480, 520);
    const on = .35 + heat * .65;
    ell(CX, 430, 235, 90, rad(CX, 430, 230, [[0, `rgba(255,140,40,${.5 * on})`], [1, 'rgba(255,120,30,0)']]));
    // logs, then flames
    for (const [a, b, w] of [[60, 474, 1], [420, 474, -1], [120, 492, 1]]) { x.save(); x.translate(a, b); x.rotate(-.14 * w); x.beginPath(); x.roundRect(w > 0 ? 0 : -150, -11, 150, 22, 11); x.fillStyle = lin(0, -11, 0, 11, [[0, '#8a5530'], [.5, '#5c3218'], [1, '#2e170a']]); x.fill(); ell(w > 0 ? 148 : -148, 0, 8, 11, `rgba(255,${120 + 60 * Math.sin(t * 6)},40,.95)`); x.restore(); }
    x.globalCompositeOperation = 'lighter';
    for (const p of fire) { const k = p.l / p.m, r = p.r * (1 - k) + 2; ell(p.x, p.y, r, r * 1.5, rad(p.x, p.y, r * 1.5, [[0, `rgba(255,${200 - 120 * k | 0},${90 - 80 * k | 0},${.5 * (1 - k)})`], [1, 'rgba(255,70,10,0)']])); }
    x.globalCompositeOperation = 'source-over';
    for (const bx of [44, 366]) { x.beginPath(); x.roundRect(bx, 408, 70, 88, 6); x.fillStyle = lin(bx, 408, bx + 70, 408, bx < 200 ? [[0, '#6b2413'], [.7, '#b04a26'], [1, '#f09048']] : [[0, '#f09048'], [.3, '#b04a26'], [1, '#6b2413']]); x.fill(); x.fillStyle = '#3d120966'; x.fillRect(bx, 450, 70, 3); x.fillRect(bx + 34, 408, 3, 42); x.fillRect(bx + 18, 453, 3, 43); }
    // pot body
    x.beginPath(); x.moveTo(CX - 88, RIM);
    for (let y = RIM; y <= 444; y += 3) x.lineTo(CX - half(y), y); for (let y = 444; y >= RIM; y -= 3) x.lineTo(CX + half(y), y); x.closePath();
    x.save(); x.clip(); x.fillStyle = lin(98, 0, 382, 0, [[0, '#5d3508'], [.16, '#c88a2a'], [.33, '#fff0b8'], [.45, '#e7b64e'], [.7, '#b87a20'], [.9, '#7a470d'], [1, '#c98a35']]); x.fillRect(80, 200, 320, 260);
    x.fillStyle = lin(0, 350, 0, 446, [[0, 'rgba(50,20,0,0)'], [1, `rgba(${60 + 150 * heat | 0},${20 + 40 * heat | 0},0,.75)`]]); x.fillRect(80, 350, 320, 100);
    x.strokeStyle = '#6b3d0a88'; x.lineWidth = 2; for (const y of [262, 270, 392]) { x.beginPath(); x.ellipse(CX, y, half(y), 9, 0, 0, Math.PI); x.stroke(); }
    // white kolam band painted on the pot
    x.strokeStyle = '#fffdf2'; x.lineWidth = 2.6; x.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160 - .5) * Math.PI, px = CX + Math.sin(a) * 139, py = 338 + Math.cos(a) * 10 + Math.sin(i / 160 * TAU * 7) * 11; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
    x.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160 - .5) * Math.PI, px = CX + Math.sin(a) * 139, py = 338 + Math.cos(a) * 10 - Math.sin(i / 160 * TAU * 7) * 11; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
    for (let i = 0; i < 14; i++) { const a = ((i + .5) / 14 - .5) * Math.PI; ell(CX + Math.sin(a) * 139, 338 + Math.cos(a) * 10, 2.6 * Math.cos(a) + .6, 2.6, '#d8202f'); }
    x.restore();
    // turmeric leaves tied at the neck
    for (const [a, l] of [[-2.5, 62], [-2.9, 50], [-.64, 62], [-.24, 50]]) { x.save(); x.translate(CX + Math.cos(a) * 84, 250); x.rotate(a + Math.PI / 2 + .03 * Math.sin(t * 2 + l)); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(15, -l * .5, 0, -l); x.quadraticCurveTo(-15, -l * .5, 0, 0); x.fillStyle = lin(-12, 0, 12, 0, [[0, '#1d6b2c'], [.5, '#8fc94a'], [.52, '#2f8a37'], [1, '#17562a']]); x.fill(); x.restore(); }
    x.strokeStyle = '#f2b417'; x.lineWidth = 6; x.beginPath(); x.ellipse(CX, 252, 82, 11, 0, 0, Math.PI); x.stroke();
    // mouth, milk
    ell(CX, RIM, 100, 23, lin(140, 0, 340, 0, [[0, '#8a5512'], [.3, '#fff1ba'], [.6, '#d79c38'], [1, '#7a470d']])); ell(CX, RIM, 88, 17, '#3a1c05');
    const lv = Math.min(1, heat * 1.15), rise = Math.max(0, heat - .45) / .55;
    x.save(); x.beginPath(); x.rect(0, 0, 480, RIM); x.ellipse(CX, RIM, 88, 17, 0, 0, TAU); x.clip();
    ell(CX, RIM + 11 * (1 - lv), 74 + 14 * lv, 12 + 5 * lv, rad(CX - 20, RIM, 95, [[0, '#ffffff'], [.8, '#fdf3dc'], [1, '#e2cda4']]));
    x.restore();
    if (rise > 0) { // froth swelling into a dome
      const n = 46; for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n), bx = CX + Math.cos(a) * r * 82, k = Math.sqrt(1 - r * r * .96); blob(bx, RIM + Math.sin(a) * r * 13 - k * rise * 46 + 2 * Math.sin(t * 5 + i), 8 + 9 * rise * (.6 + .4 * Math.sin(i * 7 + t * 3)) * (.5 + k * .6)); }
    } else if (heat > .12) for (let i = 0; i < 12; i++) { const k = (t * (.6 + heat) + i * .37) % 1, a = i * 2.4; x.globalAlpha = (1 - k) * .9; x.strokeStyle = '#d9c08f'; x.lineWidth = 1.3; x.beginPath(); x.ellipse(CX + Math.cos(a) * 60 * (i / 12), RIM + 8 * (1 - lv) + Math.sin(a) * 8 * (i / 12), 7 * k + 1, 4 * k + .6, 0, 0, TAU); x.stroke(); } x.globalAlpha = 1;
    foam.forEach(p => blob(p.x, p.y, p.r));
    for (const p of steam) { const k = p.l / p.m; ell(p.x, p.y, p.r * (.6 + k), p.r * (.6 + k), rad(p.x, p.y, p.r * (.6 + k), [[0, `rgba(255,255,255,${.20 * Math.sin(k * Math.PI)})`], [1, 'rgba(255,255,255,0)']])); }
  }
  function step(dt) {
    t += dt;
    heat = done ? Math.max(spill > 0 ? 1 : .5, heat - dt * .12) : Math.max(0, Math.min(1, heat + dt * (hold ? .27 : -.05)));
    $('#heat').style.transform = `scaleX(${heat})`;
    if (heat >= 1 && !done) boiled();
    if (spill > 0) { spill -= dt; for (let i = 0; i < 2; i++) { const a = Math.random() * Math.PI; foam.push({ x: CX + Math.cos(a) * 92, y: RIM + Math.sin(a) * 20, s: Math.cos(a), r: 7 + Math.random() * 8, l: 0 }); } }
    for (const p of foam) { p.l += dt; p.y += (34 + p.l * 46) * dt; const w = half(Math.min(p.y, 440)); p.x = CX + p.s * (w + 3); p.r -= dt * 1.5; }
    foam = foam.filter(p => p.y < 436 && p.r > 1.5);
    const n = (1.1 + heat * 2.6) * dt * 46; for (let i = 0; i < n || Math.random() < n - i; i++) { if (i > 9) break; fire.push({ x: CX + (Math.random() + Math.random() - 1) * 125, y: 488 - Math.random() * 12, r: 17 + 19 * Math.random() * (.6 + heat), l: 0, m: .6 + Math.random() * .6 }); }
    for (const p of fire) { p.l += dt; p.y -= (70 + 80 * heat) * dt; p.x += (CX - p.x) * dt * .5 + Math.sin(t * 8 + p.r) * .5; } fire = fire.filter(p => p.l < p.m);
    if (Math.random() < dt * (2 + heat * 12)) steam.push({ x: CX + (Math.random() - .5) * 110, y: RIM - 14 - heat * 24, r: 26 + Math.random() * 22, l: 0, m: 2.2 }); for (const p of steam) { p.l += dt; p.y -= 52 * dt; p.x += Math.sin(t * 1.6 + p.r) * .5; } steam = steam.filter(p => p.l < p.m);
  }
  function boiled() {
    done = true; hold = false; heat = 1; spill = calm() ? 0 : 5;
    $('#pongal').textContent = 'பால் பொங்கியது! உங்கள் இல்லத்திலும் மகிழ்ச்சி என்றும் பொங்கட்டும்.'; $('#pothint').style.visibility = 'hidden';
    music.bell(); petals(44); fireworks(6, 200); navigator.vibrate?.([40, 60, 120]);
    window.dispatchEvent(new CustomEvent('paal:done'));
  }
  function frame(now) { const dt = Math.min((now - last) / 1000, .05); last = now; step(dt); draw(); if (seen && !document.hidden && (!calm() || hold)) requestAnimationFrame(frame); else run = false; }
  const wake = () => { if (!run && seen && !document.hidden) { run = true; last = performance.now(); requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(btn);
  document.addEventListener('visibilitychange', wake);
  const start = () => { if (!done) { hold = true; wake(); } }, stop = () => hold = false;
  btn.addEventListener('pointerdown', start); for (const e of ['pointerup', 'pointercancel', 'pointerleave', 'blur']) btn.addEventListener(e, stop);
  btn.addEventListener('contextmenu', e => e.preventDefault());
  btn.addEventListener('click', e => { if (e.detail === 0 && !done) { heat = Math.min(1, heat + .25); if (heat >= 1) boiled(); wake(); if (calm()) draw(); } }); // keyboard and screen readers press instead of holding
  draw();
}

/* ---------- the guest's kolam ---------- */
{
  const ink = $('#ink'), x = ink.getContext('2d'), g = $('#ground').getContext('2d'), N = 8, C = 500;
  const COL = [['வெள்ளை', '#fffdf5'], ['மஞ்சள்', '#ffc928'], ['குங்குமம்', '#e8203a'], ['இளஞ்சிவப்பு', '#ff6fa8'], ['பச்சை', '#3fd07a'], ['நீலம்', '#4aa8ff']];
  let strokes = [], cur = null, col = COL[0][1], demo = true;
  { // swept earth, sprinkled with water, and the dots
    const b = g.createRadialGradient(C, C, 0, C, C, 520); b.addColorStop(0, '#7d3420'); b.addColorStop(.75, '#5f2416'); b.addColorStop(1, '#3d140c'); g.fillStyle = b; g.fillRect(0, 0, 1000, 1000);
    for (let i = 0; i < 5200; i++) { g.fillStyle = i % 2 ? '#ffffff0d' : '#00000020'; const r = Math.random() * 3; g.fillRect(Math.random() * 1000, Math.random() * 1000, r, r); }
    g.fillStyle = '#ffffff66'; for (const [R, n] of [[0, 1], [95, 8], [190, 16], [285, 16], [380, 32], [455, 32]]) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.beginPath(); g.arc(C + R * Math.cos(a), C + R * Math.sin(a), 4, 0, 7); g.fill(); }
  }
  function seg(s, i) { // one small piece, turned and mirrored into all sixteen places
    const p = s.p, a = p[Math.max(0, i - 2)], b = p[Math.max(0, i - 1)], c = p[i], m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2], A = i < 2 ? b : m(a, b), B = m(b, c);
    x.strokeStyle = s.c; x.lineWidth = s.w || 7; x.lineCap = x.lineJoin = 'round'; x.shadowColor = '#0006'; x.shadowBlur = 5; x.shadowOffsetY = 2;
    for (let k = 0; k < N * 2; k++) { x.setTransform(1, 0, 0, 1, C, C); x.rotate((k >> 1) * Math.PI * 2 / N); if (k & 1) x.scale(1, -1); x.beginPath(); x.moveTo(...A); x.quadraticCurveTo(...b, ...B); x.stroke(); }
    x.setTransform(1, 0, 0, 1, 0, 0);
  }
  const wipe = () => x.clearRect(0, 0, 1000, 1000), all = () => { wipe(); strokes.forEach(s => s.p.forEach((_, i) => seg(s, i))); };
  const at = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1000 - C, (e.clientY - r.top) / r.height * 1000 - C]; };

  // a sample kolam draws itself until the guest begins
  const line = (c, w, f, n = 70) => ({ c, w, p: Array.from({ length: n + 1 }, (_, i) => { const [r, a] = f(i / n); return [r * Math.cos(a), r * Math.sin(a)]; }) }), Q = Math.PI / 8;
  const SAMPLE = [line('#fffdf5', 7, t => [40 + 150 * Math.sin(t * Math.PI / 2), Q * Math.sin(t * Math.PI) * .95]), line('#ffc928', 7, t => [150 + 150 * t, Q * (1 - t) * 1.0]), line('#ff6fa8', 8, t => [200 + 185 * Math.sin(t * Math.PI / 2), Q * Math.sin(t * Math.PI) * .8]), line('#fffdf5', 7, t => [300 + 80 * Math.cos(t * Math.PI), Q * t]), line('#3fd07a', 7, t => [395 + 45 * Math.sin(t * Math.PI), Q * t]), line('#fffdf5', 6, t => [462, Q * t])];
  function show() {
    const list = SAMPLE.flatMap(s => s.p.map((_, i) => [s, i])); if (calm()) return list.forEach(a => seg(...a));
    let i = 0; (function f() { for (let k = 0; k < 3 && demo && i < list.length; k++) seg(...list[i++]); if (demo && i < list.length) requestAnimationFrame(f); })();
  }
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (demo) show(); } }, { threshold: .4 }).observe(ink);
  const begin = () => { if (demo) { demo = false; wipe(); } };

  ink.addEventListener('pointerdown', e => { begin(); ink.setPointerCapture(e.pointerId); cur = { c: col, p: [at(e)] }; strokes.push(cur); seg(cur, 0); $('#knote').textContent = ''; });
  ink.addEventListener('pointermove', e => { if (!cur) return; for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const q = at(v), l = cur.p.at(-1); if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 5) { cur.p.push(q); seg(cur, cur.p.length - 1); } } });
  for (const e of ['pointerup', 'pointercancel']) ink.addEventListener(e, () => cur = null);
  $('#powders').innerHTML = COL.map(([n, c], i) => `<button type="button" style="--c:${c}" data-c="${c}" aria-label="${n}" aria-pressed="${!i}"></button>`).join('');
  $$('#powders button').forEach(b => b.onclick = () => { col = b.dataset.c; $$('#powders button').forEach(o => o.setAttribute('aria-pressed', o === b)); });
  $('#kundo').onclick = () => { if (!demo) { strokes.pop(); all(); } };
  $('#kclear').onclick = () => { begin(); strokes = []; wipe(); };
  $('#kname').value = guest;

  async function card() { // 1080 x 1350 picture: the kolam, the blessing, the day
    await Promise.all([document.fonts.load('800 60px SerifT', 'புதுமனை'), document.fonts.load('600 40px Anek', 'புதுமனை'), document.fonts.load('600 40px Anek', '18')]);
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const k = c.getContext('2d'), f = k.createLinearGradient(0, 0, 0, 1350); f.addColorStop(0, '#5a0f2e'); f.addColorStop(1, '#22061a'); k.fillStyle = f; k.fillRect(0, 0, 1080, 1350);
    k.strokeStyle = '#e9c568'; k.lineWidth = 4; k.strokeRect(28, 28, 1024, 1294); k.lineWidth = 1.5; k.strokeRect(40, 40, 1000, 1270);
    k.save(); k.beginPath(); k.arc(540, 590, 400, 0, 7); k.clip(); k.drawImage($('#ground'), 140, 190, 800, 800); k.drawImage(ink, 140, 190, 800, 800); k.restore(); k.lineWidth = 8; k.beginPath(); k.arc(540, 590, 404, 0, 7); k.stroke();
    k.textAlign = 'center'; const put = (s, y, font, fill) => { k.font = font; k.fillStyle = fill; k.fillText(s, 540, y, 960); }, n = $('#kname').value.trim();
    put('டி.வி.எஸ். இல்லம்', 128, '800 62px SerifT,"Nirmala UI"', '#ffe29a');
    put('புதுமனை புகுவிழா வாழ்த்துகள்!', 1096, '800 56px SerifT,"Nirmala UI"', '#ffe29a');
    put(n ? 'அன்புடன், ' + n : 'அன்புடன்', 1182, '600 46px Anek,"Nirmala UI"', '#fff6e4'); put('18.02.2027  |  மதுரை', 1262, '600 36px Anek,"Nirmala UI"', '#ffc9a0');
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  $('#kshare').onclick = async () => {
    const file = new File([await card()], 'TVS-Illam-Kolam.png', { type: 'image/png' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    $('#knote').textContent = 'உங்கள் கோலம் படமாகச் சேமிக்கப்பட்டது. வாட்ஸ்அப்பில் எங்களுக்கு அனுப்புங்கள்!';
  };
}
