/* ---------- Details you may want to change ---------- */
const CONFIG = {
  whatsapp: '+91 9087730125',               // RSVP replies go to this WhatsApp number
  start: '2027-02-18T07:45:00+05:30',
  end:   '2027-02-18T08:30:00+05:30',
  address: '21-A, மகால் 6வது தெரு, மதுரை - 625001'
};
const COUPLES = [
  ['வாசுதேவன்', 'சரோஜா'],
  ['சுரேந்திரன்', 'வசந்தி'],
  ['கிருஷ்ணமூர்த்தி', 'மீரா'],
  ['பாஸ்கர்', 'சாந்தி'],
  ['ரமேஷ்', 'ஜோதி'],
  ['ஆனந்தன்', 'ரூபாவதி'],
  ['லோகநாதன்', 'துர்க்காதேவி'],
  ['ஹரிஹரன்', 'ஷாலினி'],
  ['ஜெகதீஷ்', 'மஞ்சு'],
  ['பாலாஜி', 'சங்கீதா'],
  ['ரெங்கா', 'மீனா'],
  ['நாகராஜன்', 'விஜயலட்சுமி'],
  ['குமார்', 'நாகராணி'],
  ['ஸ்ரீதர்', 'நாகராணி'],
  ['பாலாஜி', 'பிரியதர்ஷினி']
];
const SINGLES = [
  'கணேஷ்', 'கார்த்திக்', 'சுவேதா', 'யோகேஸ் வரன்',
  'சாரு ஹர்ஷினி', 'கமலேஷ்', 'ஜெய்ஷ்னவி', 'அமோகா',
  'சந்தோஷ்', 'விஷ்வா', 'லோக பிரசன்னா',
  { title: 'குட்டீஸ்' },
  'சந்தோஷ்', 'தர்ஷினி', 'கவின்', 'சச்சின்', 'தஸ்வின்', 'அஸ்ரிதன்'
];
/* ----------------------------------------------------- */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = () => root.classList.contains('calm');
const qs = new URLSearchParams(location.search);
const guest = (qs.get('to') || '').trim().slice(0, 60);

function litText() { $('#litmsg').textContent = 'விளக்கேற்றியதற்கு நன்றி. உங்கள் வாழ்வும் ஒளிரட்டும்!'; }
if (guest) { $('#guest').textContent = 'அன்புள்ள ' + guest; $('#guest').hidden = false; if ($('#nm')) $('#nm').value = guest; }

/* ---------- drawn ornament ---------- */
const marigold = (x, y, r, c) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c[0]}"/><circle r="${r * .84}" fill="none" stroke="${c[1]}" stroke-width="${r * .3}" stroke-dasharray="${r * .3} ${r * .14}"/><circle r="${r * .5}" fill="none" stroke="${c[2]}" stroke-width="${r * .3}" stroke-dasharray="${r * .24} ${r * .12}"/><circle r="${r * .22}" fill="${c[1]}"/></g>`;
const OR = ['#c94f06', '#f07c12', '#ffa62b'], YE = ['#d08a00', '#f8b912', '#ffdb57'];

{ // mango-leaf and marigold toranam
  const W = 260; let s = '';
  const leaf = (x, y, h, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C${h * .2} ${h * .25} ${h * .17} ${h * .7} 0 ${h}C${-h * .17} ${h * .7} ${-h * .2} ${h * .25} 0 0Z" fill="#2f7a2e"/><path d="M0 0C${h * .2} ${h * .25} ${h * .17} ${h * .7} 0 ${h}Z" fill="#1d5a24"/><path d="M0 2V${h * .92}" stroke="#a5c95c" stroke-width="1.2"/></g>`;
  for (let i = 0; i < 8; i++) s += leaf(16 + i * 32.5, 8, i % 2 ? 54 : 66, i % 2 ? 4 : -4);
  for (let i = 0; i <= 12; i++) { const t = i / 12; s += marigold((t * W).toFixed(1), (14 + 248 * t * (1 - t)).toFixed(1), 12, i % 2 ? YE : OR); }
  for (let k = 0; k < 5; k++) for (const x of [0, W]) s += marigold(x, 34 + k * 21, 11, k % 2 ? OR : YE);
  const u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="150"><rect width="${W}" height="9" fill="#d9a63f"/>${s}</svg>`)}")`;
  $$('.toranam').forEach(t => t.style.backgroundImage = u);
}

{ // carved lotus door panels
  const petals = (n, r, w, o) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${i * 360 / n})" d="M0 0C${w} ${-r * .4} ${w} ${-r * .75} 0 ${-r}C${-w} ${-r * .75} ${-w} ${-r * .4} 0 0Z" fill="#c89239" fill-opacity="${o}" stroke="#e7bd5c" stroke-width="1.2"/>`).join('');
  const studs = [-82, 82].flatMap(x => [-82, 82].map(y => `<circle cx="${x}" cy="${y}" r="7" fill="url(#g)"/>`)).join('');
  const panel = `<div class="panel"><svg viewBox="-100 -100 200 200"><defs><radialGradient id="g" cx=".35" cy=".3"><stop stop-color="#fff0b0"/><stop offset=".6" stop-color="#c58f33"/><stop offset="1" stop-color="#6d430c"/></radialGradient></defs><circle r="76" fill="none" stroke="#d9a63f" stroke-width="2"/><circle r="70" fill="none" stroke="#d9a63f" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/>${petals(16, 62, 15, .18)}${petals(8, 42, 15, .5)}<circle r="11" fill="url(#g)"/>${studs}</svg></div>`;
  $$('.leaf').forEach(l => l.innerHTML = panel.repeat(3) + '<i class="ring"></i>');
}

const flame = (x, y, s = 1, c = '') => `<g class="${c}"><g transform="translate(${x} ${y}) scale(${s})"><circle cy="-13" r="30" fill="url(#fg)"/><path class="flame" d="M0-36C10-21 11-12 8-5 5 2-5 2-8-5-11-12-8-19 0-36Z" fill="#ff9d1e"/><path class="flame" d="M0-23C5-14 5-9 4-4 2 0-2 0-4-4-5-9-4-14 0-23Z" fill="#fff3b0"/></g></g>`;
const defs = `<defs><radialGradient id="fg"><stop stop-color="#ffd257" stop-opacity=".75"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient><linearGradient id="bg"><stop stop-color="#7a4c10"/><stop offset=".25" stop-color="#e0b04a"/><stop offset=".42" stop-color="#fff1ba"/><stop offset=".65" stop-color="#c88f31"/><stop offset="1" stop-color="#6b400b"/></linearGradient></defs>`;

{ // royal ornament: foil gradient, palace arcade, quarter-lotus corners, lotus divider, mandala
  const G = '<defs><linearGradient id="f" x2="0" y2="1"><stop stop-color="#fff3c0"/><stop offset=".35" stop-color="#eec05a"/><stop offset=".62" stop-color="#c4872b"/><stop offset="1" stop-color="#ffe59a"/></linearGradient></defs>';
  const url = (w, h, s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${G}${s}</svg>`)}")`;
  const leaf = (x, y, a, l, w, o = 1) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${w} ${-l * .3} ${w} ${-l * .7} 0 ${-l}C${-w} ${-l * .7} ${-w} ${-l * .3} 0 0Z" fill="url(#f)" fill-opacity="${o}" stroke="#8a5a17" stroke-width=".7"/>`;
  const cusp = 'V42C74 42 72 36 72 32C66 33 62 28 62 24C56 25 52 20 51 16C46 16 42 12 40 7C38 12 34 16 29 16C28 20 24 25 18 24C18 28 14 33 8 32C8 36 6 42 0 42';
  const set = (k, v) => root.style.setProperty(k, v);
  set('--arch', url(80, 58, `<path d="M0 0H80${cusp}Z" fill="url(#f)"/><path d="M80 42${cusp.slice(4)}" fill="none" stroke="#7d5012" stroke-width="1.2"/><path d="M0 3.500H80" stroke="#7d5012" stroke-opacity=".6"/>${[0, 80].map(x => `<circle cx="${x}" cy="22" r="4" fill="#a3125c" stroke="#7d5012"/><circle cx="${x}" cy="47" r="4.500" fill="#fffaf0" stroke="#c4872b"/><circle cx="${x}" cy="54" r="2.500" fill="url(#f)"/>`).join('')}<circle cx="40" cy="13" r="2.600" fill="#fffaf0" stroke="#c4872b" stroke-width=".7"/>`));
  set('--corner', url(80, 80, `<path d="M6 78V30C6 16 16 6 30 6H78" fill="none" stroke="url(#f)" stroke-width="2"/><g>${[96, 115, 135, 155, 174].map((t, i) => leaf(13, 13, t, [40, 46, 52, 46, 40][i], 8, .9)).join('')}${[112, 135, 158].map(t => leaf(13, 13, t, 28, 6)).join('')}</g><circle cx="14" cy="14" r="5" fill="#a3125c" stroke="#ffe59a" stroke-width="1.500"/><circle cx="72" cy="13" r="2.500" fill="#f0c25e"/><circle cx="13" cy="72" r="2.500" fill="#f0c25e"/>`));
  set('--lotus', url(300, 40, `<path d="M6 30H112M188 30H294" stroke="url(#f)" stroke-width="2"/><path d="M40 35H108M192 35H260" stroke="#f0c25e" stroke-opacity=".6"/><circle cx="6" cy="30" r="3.500" fill="#f0c25e"/><circle cx="294" cy="30" r="3.500" fill="#f0c25e"/>${[-78, 78, -54, 54, -28, 28, 0].map(t => leaf(150, 37, t, t ? 34 : 35, 8)).join('')}<circle cx="122" cy="31" r="2.500" fill="#fff"/><circle cx="178" cy="31" r="2.500" fill="#fff"/>`));
  const ring = (n, r0, l, w, o) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${i * 360 / n}) translate(0 ${-r0})" d="M0 0C${w} ${-l * .3} ${w} ${-l * .7} 0 ${-l}C${-w} ${-l * .7} ${-w} ${-l * .3} 0 0Z" fill="#f3d27c" fill-opacity="${o}" stroke="#f7dc92" stroke-width="1.300"/>`).join('');
  const dots = (n, R, r) => Array.from({ length: n }, (_, i) => `<circle cx="${(R * Math.cos(i / n * 6.2832)).toFixed(1)}" cy="${(R * Math.sin(i / n * 6.2832)).toFixed(1)}" r="${r}" fill="#f7dc92"/>`).join('');
  $('.mandala').innerHTML = `<svg viewBox="-500 -500 1000 1000">${ring(12, 60, 110, 34, .1)}${ring(24, 170, 100, 24, .06)}${ring(24, 285, 80, 30, .1)}${ring(48, 380, 60, 16, .06)}${[175, 280, 375, 450].map(r => `<circle r="${r}" fill="none" stroke="#f7dc92" stroke-width="1.500"/>`).join('')}${dots(48, 270, 3)}${dots(72, 460, 4)}${ring(72, 466, 26, 9, .1)}</svg>`;
  const corner = k => `<i class="cn ${k}" aria-hidden="true"></i>`;
  $$('.hostcard,.facts,.plate,.place,#form').forEach(e => e.insertAdjacentHTML('beforeend', (e.matches('.place') ? ['c', 'd'] : e.matches('.plate') ? ['b', 'd'] : ['a', 'b', 'c', 'd']).map(corner).join('')));
  $$('.stagebox,.scroll').forEach(e => e.insertAdjacentHTML('beforeend', '<i class="arcade" aria-hidden="true"></i>' + (e.matches('.scroll') ? ['c', 'd'] : []).map(corner).join('')));
  const lamp = (pos, len, d) => `<svg style="${pos};animation-delay:${d}s" viewBox="0 0 100 ${len + 70}">${defs}<path d="M50 0V${len - 40}" stroke="#e3b552" stroke-width="3.500" stroke-dasharray="7 3"/><path d="M50 ${len - 42}L12 ${len}M50 ${len - 42}L88 ${len}" stroke="#e3b552" stroke-width="2"/><circle cx="50" cy="${len - 42}" r="5" fill="url(#bg)"/>${flame(20, len, .62)}${flame(80, len, .62)}<path d="M6 ${len}H94C90 ${len + 26} 68 ${len + 32} 58 ${len + 34}L50 ${len + 50}L42 ${len + 34}C32 ${len + 32} 10 ${len + 26} 6 ${len}Z" fill="url(#bg)"/></svg>`;
  $('.hang').innerHTML = lamp('left:5%', 330, 0) + lamp('left:13%', 200, -2) + lamp('right:5%', 330, -1) + lamp('right:13%', 200, -3);
}

/* ---------- golden fireworks ---------- */
const fireworks = (() => {
  const c = $('#sparks'), x = c.getContext('2d'), COL = ['#ffe9a3', '#ffcf5c', '#fff8dc', '#ff8fc7', '#9be8ff']; let P = [], run = false, last = 0;
  const size = () => { c.width = innerWidth; c.height = innerHeight; };
  size(); addEventListener('resize', size);
  function frame(t) {
    const dt = Math.min((t - last) / 16.7, 3); last = t; x.clearRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    P = P.filter(p => p.l > 0);
    for (const p of P) {
      p.l -= p.f * dt; p.vx *= .975 ** dt; p.vy = p.vy * .975 ** dt + .045 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      x.globalAlpha = Math.max(0, p.l) * (p.l < .4 ? .5 + Math.random() * .5 : 1); x.strokeStyle = p.c; x.lineWidth = p.w; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2); x.stroke();
    }
    if (P.length) requestAnimationFrame(frame); else { x.clearRect(0, 0, c.width, c.height); run = false; }
  }
  const burst = (X, Y) => {
    if (P.length > 220) return;
    const n = innerWidth < 700 ? 46 : 80, k = COL[Math.random() * COL.length | 0], s = innerWidth < 700 ? 4.2 : 6.5;
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832, v = s * (i % 3 ? 1 : .55) * (.85 + Math.random() * .3); P.push({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, f: .009 + Math.random() * .008, w: i % 3 ? 2 : 1.4, c: i % 3 ? k : '#ffe9a3' }); }
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); }
  };
  return (n, delay = 0) => { if (!calm()) for (let i = 0; i < n; i++) setTimeout(() => burst(innerWidth * (.12 + Math.random() * .76), innerHeight * (.12 + Math.random() * .4)), delay + i * 420); };
})();

{ // kuthuvilakku, turned like a lathe: one profile mirrored on both sides
  const P = [[0, 20], [4, 34], [2, 44], [11, 58], [4, 70], [8, 78], [15, 92], [7, 106], [9, 150], [17, 160], [7, 172], [6, 225], [15, 238], [6, 251], [6, 305], [19, 320], [9, 334], [14, 345], [46, 366], [70, 380], [74, 396], [66, 402], [0, 402]];
  const side = s => 'M100 20' + P.slice(1).map(([w, y], i, q) => { const n = q[i + 1]; return n ? `Q${100 + s * w} ${y} ${100 + s * (w + n[0]) / 2} ${(y + n[1]) / 2}` : `L100 ${y}`; }).join('') + 'Z';
  const xs = [[30, 108], [170, 108], [62, 116], [138, 116], [100, 120]];
  $('.lamp-svg').innerHTML = `<svg viewBox="-10 0 220 410">${defs}<g fill="url(#bg)"><path d="${side(1)}${side(-1)}"/></g><ellipse cx="100" cy="112" rx="84" ry="13" fill="#b07a25"/><ellipse cx="100" cy="112" rx="77" ry="9" fill="#4d2c06"/><path d="M16 112C22 138 66 146 84 152H116C134 146 178 138 184 112C170 130 30 130 16 112Z" fill="url(#bg)"/><path d="M93 64h14v52h-14z" fill="url(#bg)"/>${xs.map(([x, y]) => flame(x, y, 1, 'fl')).join('')}</svg>`;
}

{ // kolam drawn in single unbroken lines
  const TAU = Math.PI * 2;
  const curve = f => { let d = ''; for (let i = 0; i < 720; i++) { const [x, y] = f(i / 720 * TAU); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return `<path pathLength="1" d="${d}Z"/>`; };
  const rose = (R, k, n, o) => t => { const r = R * (1 - k + k * Math.cos(n * (t + o))); return [r * Math.cos(t), r * Math.sin(t)]; };
  const loop = (R, a, n) => t => [R * Math.cos(t) + a * Math.cos((n + 1) * t), R * Math.sin(t) + a * Math.sin((n + 1) * t)];
  let dots = '';
  for (const [R, n] of [[60, 8], [150, 16], [245, 16], [388, 32]]) for (let i = 0; i < n; i++) { const t = (i + .5) / n * TAU; dots += `<circle cx="${(R * Math.cos(t)).toFixed(1)}" cy="${(R * Math.sin(t)).toFixed(1)}" r="3.5" fill="#fff"/>`; }
  $('.kolam').innerHTML = `<svg viewBox="-420 -420 840 840">${[loop(95, 55, 8), loop(95, 55, -8), rose(240, .22, 8, 0), rose(240, .22, 8, Math.PI / 8), loop(320, 52, 16), loop(320, 52, -16), t => [408 * Math.cos(t), 408 * Math.sin(t)]].map(curve).join('')}${dots}</svg>`;
}

/* family names */
$('#couples').innerHTML = COUPLES.map(([a, b]) => `<li${a === 'லோகநாதன்' ? ' class="host"' : ''}><div><span>${a}</span><span>${b}</span></div></li>`).join('');
{
  const el = $('#singles'), groups = [[]], li = n => `<li><canvas></canvas><b>${n}</b></li>`;
  for (const item of SINGLES) typeof item === 'string' ? groups[groups.length - 1].push(item) : groups.push(item.title, []);
  el.innerHTML = groups[0].map(li).join('');
  let after = el;
  for (let i = 1; i < groups.length; i += 2) {
    after.insertAdjacentHTML('afterend', `<h3 class="kutties">${groups[i]}</h3><ul class="young">${groups[i + 1].map(li).join('')}</ul>`);
    after = after.nextElementSibling.nextElementSibling;
  }
}

/* ---------- petals ---------- */
const petals = (() => {
  const c = $('#petals'), x = c.getContext('2d'); let W, H, list = [], run = false, last = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const COL = ['#ffd66b', '#f9a8d4', '#fff3c9', '#e0418f', '#f5a623'];
  function frame(t) {
    const dt = Math.min((t - last) / 16.7, 3); last = t; x.clearRect(0, 0, W, H);
    list = list.filter(p => p.y < H + 30);
    for (const p of list) {
      p.a += p.va * dt; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.a * 1.3)) * dt;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, .35 + .65 * Math.abs(Math.cos(p.a * .9)));
      x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -p.r); x.bezierCurveTo(p.r, -p.r * .6, p.r * .8, p.r * .8, 0, p.r); x.bezierCurveTo(-p.r * .8, p.r * .8, -p.r, -p.r * .6, 0, -p.r); x.fill(); x.restore();
    }
    if (list.length) requestAnimationFrame(frame); else run = false;
  }
  return n => {
    if (calm() || list.length > 110) return;
    for (let i = 0; i < n; i++) list.push({ x: Math.random() * W, y: -20 - Math.random() * H * 1.1, r: 5 + Math.random() * 6, a: Math.random() * 6, va: .015 + Math.random() * .03, vy: 1.3 + Math.random() * 1.7, vx: -.3 + Math.random() * .6, c: (window.petalCols || COL)[i % (window.petalCols || COL).length] });
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); }
  };
})();

/* ---------- background music (seamless trimmed crossfade loop) ---------- */
const music = (() => {
  const URL = 'music.mpeg', XF = 2.2;
  let raw = null;
  const fetchRaw = () => raw || (raw = fetch(URL).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
  addEventListener('load', () => {
    const run = () => fetchRaw();
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 2000 });
    else setTimeout(run, 800);
  }, { once: true });
  let ac, master, buf, t0 = 0, t1 = 0, timer = 0, nextAt = 0, first = true, on = false, mode = 'none', loading = null;
  const srcs = new Set();
  const fadeIn = Float32Array.from({ length: 16 }, (_, i) => Math.sin(i / 15 * Math.PI / 2));
  const fadeOut = Float32Array.from({ length: 16 }, (_, i) => Math.cos(i / 15 * Math.PI / 2));
  const decks = [new Audio(URL), new Audio(URL)];
  decks.forEach(d => { d.preload = 'metadata'; });
  let di = 0, fbTimer = 0;

  const sync = () => $('#music').setAttribute('aria-pressed', on);

  function trimBounds(b) {
    const sr = b.sampleRate, len = b.length, th = .004;
    let s = 0, e = len - 1;
    const peak = i => { let m = 0; for (let c = 0; c < b.numberOfChannels; c++) m = Math.max(m, Math.abs(b.getChannelData(c)[i])); return m; };
    while (s < len && peak(s) < th) s++;
    while (e > s && peak(e) < th) e--;
    const a = Math.max(0, s / sr - .02), z = Math.min(b.duration, (e + 1) / sr + .02);
    return z - a > 6 ? [a, z] : [0, b.duration];
  }

  function tickWA() {
    if (!on || !buf || mode !== 'wa') return;
    while (nextAt < ac.currentTime + .8) {
      const startOff = first ? t0 : t0, playDur = t1 - startOff, xf = Math.min(XF, playDur * .2);
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = buf;
      if (first) g.gain.setValueAtTime(1, nextAt);
      else if (playDur > xf * 2.2) { g.gain.setValueAtTime(0, nextAt); g.gain.setValueCurveAtTime(fadeIn, nextAt, xf); }
      if (playDur > xf) g.gain.setValueCurveAtTime(fadeOut, nextAt + playDur - xf, xf);
      s.connect(g).connect(master);
      s.start(nextAt, startOff, playDur);
      srcs.add(s); s.onended = () => srcs.delete(s);
      nextAt += Math.max(.5, playDur - xf);
      first = false;
    }
  }

  function startWA(offset = t0, soft = false) {
    mode = 'wa'; clearInterval(fbTimer);
    decks.forEach(d => d.pause());
    if (!srcs.size) {
      const dur = t1 - offset, xf = Math.min(XF, dur * .2);
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = buf; nextAt = ac.currentTime + .03;
      if (soft) { g.gain.setValueAtTime(0, nextAt); g.gain.linearRampToValueAtTime(1, nextAt + .25); }
      else g.gain.setValueAtTime(1, nextAt);
      if (dur > xf * 1.4) g.gain.setValueCurveAtTime(fadeOut, nextAt + dur - xf, xf);
      s.connect(g).connect(master); s.start(nextAt, offset, dur);
      srcs.add(s); s.onended = () => srcs.delete(s);
      nextAt += Math.max(.5, dur - xf);
      first = false;
    }
    ac.resume();
    clearInterval(timer); timer = setInterval(tickWA, 200); tickWA();
  }

  function startFallback() {
    if (mode === 'wa') return;
    mode = 'fb';
    const d = decks[di];
    try { d.volume = 1; } catch {}
    d.play().catch(() => { if (mode === 'fb') { on = false; sync(); } });
    clearInterval(fbTimer);
    fbTimer = setInterval(() => {
      if (!on || mode !== 'fb') return;
      const cur = decks[di], nxt = decks[1 - di];
      if (!cur.duration) return;
      const rem = cur.duration - cur.currentTime;
      if (rem <= 1.6) {
        if (nxt.paused) { nxt.currentTime = 0; try { nxt.volume = 0; } catch {} nxt.play().catch(() => {}); }
        const k = Math.max(0, Math.min(1, rem / 1.6));
        try { cur.volume = k; nxt.volume = 1 - k; } catch {}
        if (rem <= .1) { cur.pause(); cur.currentTime = 0; di = 1 - di; try { decks[di].volume = 1; } catch {} }
      }
    }, 80);
  }

  function unlockAC() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) { ac = new AC(); master = ac.createGain(); master.connect(ac.destination); }
    }
    ac?.resume?.();
  }

  async function ensureWA() {
    if (buf) return true;
    if (loading) return loading;
    loading = (async () => {
      try {
        if (!ac) return false;
        const ab = await fetchRaw(); if (!ab) return false;
        buf = await ac.decodeAudioData(ab.slice(0));
        [t0, t1] = trimBounds(buf);
        return true;
      } catch { return false; }
    })();
    return loading;
  }

  function play() {
    on = true; sync(); unlockAC();
    if (buf) return startWA();
    startFallback();
    ensureWA().then(ok => {
      if (!ok || !on) return;
      const cur = decks[di], off = Math.min(Math.max(cur.currentTime || t0, t0), Math.max(t0, t1 - 3));
      startWA(off, true);
    });
  }

  function rest() {
    clearInterval(timer); clearInterval(fbTimer);
    if (mode === 'wa' && ac) ac.suspend();
    decks.forEach(d => d.pause());
  }

  decks.forEach((d, idx) => d.addEventListener('ended', () => {
    if (on && mode === 'fb' && idx === di) { di = 1 - di; decks[di].currentTime = 0; decks[di].play().catch(() => {}); }
  }));

  const api = {
    raga() {},
    bell() {},
    set(v) { if (v) play(); else { on = false; sync(); rest(); } }
  };
  document.addEventListener('visibilitychange', () => { if (on) document.hidden ? rest() : play(); });
  $('#music').onclick = () => api.set(!on);
  return api;
})();

/* ---------- opening the doors ---------- */
$('#motion').onclick = () => { root.classList.remove('calm'); $('#open').click(); };
$('#open').onclick = () => {
  const d = $('#doors'); if (d.classList.contains('opened')) return;
  scrollTo(0, 0); document.body.classList.remove('shut'); document.body.classList.add('entering'); d.classList.add('opened');
  window.wakeScene?.(); music.set(true); music.bell(); petals(innerWidth < 700 ? 26 : 50); fireworks(7, 900);
  setTimeout(() => { d.style.display = 'none'; document.body.classList.remove('entering'); }, 2800);
};

/* ---------- reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add(e.target.id === 'court' ? 'drawn' : 'in'); io.unobserve(e.target);
  if (e.target.matches('figure')) { petals(24); fireworks(3, 300); }
}), { threshold: .1 });
$$('.plates li').forEach((e, i) => e.style.setProperty('--i', i));
$$('.rv,.plates').forEach(e => io.observe(e));
const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.parentElement.classList.add('drawn', 'in'); io2.unobserve(e.target); } }), { threshold: .5 });
$$('.count,.cal').forEach(e => io2.observe(e));
{ const art = $('.hero-art img'); addEventListener('scroll', () => { if (!calm() && scrollY < innerHeight) art.style.transform = `translateY(${scrollY * .07}px)`; }, { passive: true }); }

/* ---------- lamp ---------- */
$('#lamp').onclick = () => {
  const c = $('#court'); if (c.classList.contains('lit')) return;
  c.classList.add('lit', 'drawn'); $('#lamp').setAttribute('aria-pressed', 'true'); music.bell(); litText(); window.wakeScene?.(260);
  $$('.lamp .fl').forEach((f, i) => setTimeout(() => f.classList.add('on'), i * 260));
  setTimeout(() => petals(40), 900); fireworks(4, 1300);
};

/* ---------- auto-typing hints ---------- */
{
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null;
  const graphemes = s => seg ? [...seg.segment(s)].map(x => x.segment) : [...s];
  $$('[data-type]').forEach(el => {
    const text = el.dataset.type, chars = graphemes(text), box = $('span', el) || el;
    let timer = 0, i = 0, on = false;
    const hidden = () => el.style.visibility === 'hidden' || Boolean(el.closest('.court.lit'));
    const stop = () => { clearTimeout(timer); el.classList.remove('typing'); };
    const step = () => {
      if (hidden() || !on) return stop();
      if (i <= chars.length) {
        box.textContent = chars.slice(0, i++).join('');
        timer = setTimeout(step, 95);
      } else {
        el.classList.remove('typing');
        timer = setTimeout(() => { if (on && !hidden()) start(); }, 3400);
      }
    };
    const start = () => {
      stop();
      if (hidden()) return;
      i = 0; box.textContent = ''; el.classList.add('typing');
      timer = setTimeout(step, 180);
    };
    el._typeStart = () => { on = true; start(); };
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) start(); else stop();
    }, { threshold: .1 }).observe(el);
  });
}

/* ---------- smooth slow scroll (prevents fast skipping; pauses 3s at lamp & boiling milk) ---------- */
{
  const topOf = sel => { const el = $(sel); return el ? Math.max(0, Math.round(scrollY + el.getBoundingClientRect().top)) : Infinity; };
  const maxDoc = () => Math.max(0, root.scrollHeight - innerHeight);
  const goTo = y => {
    try { window.scrollTo({ top: y, behavior: 'instant' }); } catch { window.scrollTo(0, y); }
  };

  let curY = 0, targetY = 0, vel = 0, lastT = 0, raf = 0;
  let dragging = false, skip = false, axis = null, startX = 0, startY = 0, lastY = 0, samples = [];
  let lampState = 0, paalState = 0, holdUntil = 0, holdY = 0;

  function checkStops(prevY, nextY) {
    if (nextY <= prevY) return nextY;
    const now = performance.now();
    if (lampState === 1 || paalState === 1) {
      if (now < holdUntil) return Math.min(nextY, holdY);
      if (lampState === 1) lampState = 2;
      if (paalState === 1) paalState = 2;
    }
    const ly = topOf('#court');
    if (lampState === 0 && !$('#court')?.classList.contains('lit') && prevY < ly && nextY >= ly) {
      lampState = 1; holdY = ly; holdUntil = now + 3000; vel = 0; targetY = ly;
      $('#lamphint')?._typeStart?.();
      return ly;
    }
    const py = topOf('#paal');
    if (paalState === 0 && $('#pothint')?.style.visibility !== 'hidden' && prevY < py && nextY >= py) {
      paalState = 1; holdY = py; holdUntil = now + 3000; vel = 0; targetY = py;
      $('#pothint')?._typeStart?.();
      return py;
    }
    return nextY;
  }

  function wake() { if (!raf) { lastT = 0; raf = requestAnimationFrame(loop); } }

  function loop(now) {
    const dt = lastT ? Math.min((now - lastT) / 1000, .05) : .016;
    lastT = now;

    if (lampState === 1 && now >= holdUntil) lampState = 2;
    if (paalState === 1 && now >= holdUntil) paalState = 2;

    if (!dragging && Math.abs(vel) > 8) {
      const prev = curY;
      const next = Math.max(0, Math.min(maxDoc(), curY + vel * dt));
      const clamped = checkStops(prev, next);
      curY = targetY = clamped;
      goTo(curY);
      vel *= Math.pow(.05, dt);
      if (clamped !== next) vel = 0;
    } else if (!dragging && Math.abs(targetY - curY) > .5) {
      const diff = targetY - curY;
      const maxStep = (diff > 0 ? 520 : 950) * dt;
      const step = Math.abs(diff) <= maxStep ? diff * Math.min(1, dt * 11) : Math.sign(diff) * maxStep;
      const prev = curY;
      const next = Math.max(0, Math.min(maxDoc(), curY + step));
      curY = checkStops(prev, next);
      if (curY !== next) targetY = curY;
      goTo(curY);
    } else {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
  }

  const locked = () => document.body.classList.contains('shut') || Boolean($('#box')?.open) || Boolean($('#worlds:popover-open'));

  addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || locked()) return;
    skip = Boolean(e.target.closest('#ink,#worlds,#box,input,textarea,select'));
    if (skip) return;
    curY = targetY = scrollY; vel = 0; axis = null; dragging = true;
    startX = e.touches[0].clientX; startY = lastY = e.touches[0].clientY;
    samples = [[lastY, performance.now()]];
  }, { passive: true });

  addEventListener('touchmove', e => {
    if (skip || !dragging || e.touches.length !== 1 || locked()) return;
    const cx = e.touches[0].clientX, cy = e.touches[0].clientY;
    if (!axis) {
      const adx = Math.abs(cx - startX), ady = Math.abs(cy - startY);
      if (adx < 6 && ady < 6) return;
      if (e.target.closest('.fan,.kalasam') && adx > ady) { axis = 'x'; dragging = false; return; }
      axis = 'y';
    }
    if (e.cancelable) e.preventDefault();
    const dy = lastY - cy;
    lastY = cy;
    const now = performance.now();
    samples.push([cy, now]);
    while (samples.length > 2 && now - samples[0][1] > 95) samples.shift();
    const scaled = dy > 0 ? dy * .72 : dy;
    const prev = curY;
    const next = Math.max(0, Math.min(maxDoc(), curY + scaled));
    curY = targetY = checkStops(prev, next);
    goTo(curY);
  }, { passive: false });

  for (const ev of ['touchend', 'touchcancel']) addEventListener(ev, () => {
    if (!dragging) return;
    dragging = false;
    if (axis === 'y' && samples.length >= 2) {
      const [y0, t0] = samples[0], [y1, t1] = samples[samples.length - 1];
      const dt = Math.max(.016, (t1 - t0) / 1000);
      let v = (y0 - y1) / dt * (y0 > y1 ? .72 : 1);
      v = Math.max(-850, Math.min(460, v));
      if (Math.abs(v) > 35) { vel = v; wake(); }
    }
  }, { passive: true });

  addEventListener('wheel', e => {
    if (e.ctrlKey || locked() || e.target.closest('#worlds,#box')) return;
    if (e.cancelable) e.preventDefault();
    if (!raf) curY = targetY = scrollY;
    vel = 0;
    const d = Math.max(-160, Math.min(160, e.deltaY)) * (e.deltaY > 0 ? .5 : .8);
    targetY = Math.max(0, Math.min(maxDoc(), targetY + d));
    wake();
  }, { passive: false });

  addEventListener('scroll', () => {
    if (!dragging && !raf) curY = targetY = scrollY;
  }, { passive: true });

  $('#lamp')?.addEventListener('click', () => { if (lampState === 1) lampState = 2; });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const target = $(a.getAttribute('href')); if (!target) return;
    e.preventDefault();
    vel = 0;
    const y = Math.min(maxDoc(), topOf(a.getAttribute('href')));
    if (y > topOf('#court')) lampState = 2;
    if (y > topOf('#paal')) paalState = 2;
    curY = targetY = scrollY;
    // gentle scroll to target without getting trapped
    targetY = y; wake();
  }));
}

/* ---------- countdown ---------- */
const T0 = +new Date(CONFIG.start);
function count() {
  const s = Math.floor((T0 - Date.now()) / 1000);
  if (s <= 0) { $('#nums').style.display = $('.count h2').style.display = 'none'; $('#arrived').hidden = false; $('#remain').hidden = true; return false; }
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  $$('[data-u]').forEach(b => b.textContent = v[b.dataset.u]);
  return true;
}
if (count()) { const cd = setInterval(() => count() || clearInterval(cd), 1000); }

/* ---------- calendar ---------- */
const stamp = d => new Date(d).toISOString().replace(/[-:]|\.\d+/g, '');
const EV = { t: 'புதுமனை புகுவிழா - டி.வி.எஸ். இல்லம்', d: 'டி.வி. லோகநாதன் - துர்க்காதேவி இல்ல புதுமனை புகுவிழா' };
$('#gcal').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: EV.t, dates: stamp(CONFIG.start) + '/' + stamp(CONFIG.end), details: EV.d, location: CONFIG.address });
$('#ics').onclick = () => {
  const esc = s => s.replace(/,/g, '\\,');
  const b = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TVS Illam//Invitation//TA', 'BEGIN:VEVENT', 'UID:tvs-illam-20270218', 'DTSTAMP:' + stamp(Date.now()), 'DTSTART:' + stamp(CONFIG.start), 'DTEND:' + stamp(CONFIG.end), 'SUMMARY:' + esc(EV.t), 'LOCATION:' + esc(CONFIG.address), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(EV.t), 'TRIGGER:-P1D', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')], { type: 'text/calendar' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'TVS-Illam-18-02-2027.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};

/* ---------- RSVP ---------- */
let guests = 2;
$$('#step button').forEach(b => b.onclick = () => { guests = Math.min(50, Math.max(1, guests + +b.dataset.d)); if ($('#cnt')) $('#cnt').textContent = guests; });
$$('[name=att]').forEach(r => r.onchange = () => { if ($('#step')) $('#step').style.display = r.value === 'no' ? 'none' : ''; });
if ($('#nm')) {
  $('#nm').oninvalid = e => e.target.setCustomValidity('உங்கள் பெயரை எழுதுங்கள்');
  $('#nm').oninput = e => e.target.setCustomValidity('');
}
if ($('#form')) $('#form').onsubmit = e => {
  e.preventDefault();
  const f = e.target, yes = f.att.value === 'yes', n = f.nm.value.trim(), m = f.msg.value.trim();
  const t = ['*புதுமனை புகுவிழா - 18.02.2027*', 'பெயர்: ' + n, yes ? `வருகை: கண்டிப்பாக வருவோம் (${guests} பேர்)` : 'வருகை: வர இயலவில்லை', m && 'வாழ்த்து: ' + m];
  open(`https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(t.filter(Boolean).join('\n')), '_blank', 'noopener');
};

/* ---------- share ---------- */
function invite() {
  const n = $('#to')?.value.trim() || '', base = /^http/.test(location.protocol) ? location.origin + location.pathname : '';
  const q = [n && 'to=' + encodeURIComponent(n), window.worldPick !== 'auto' && 'w=' + window.worldPick].filter(Boolean).join('&'); // the guest opens the world you chose
  const link = base && base + (q ? '?' + q : '');
  return ([n && `அன்புள்ள ${n},`, '*புதுமனை புகுவிழா அழைப்பிதழ்*', 'டி.வி. லோகநாதன் - துர்க்காதேவி இல்லம்', 'நாள்: 18.02.2027 வியாழக்கிழமை', 'நேரம்: காலை 7:45 - 8:30', 'இடம்: 21-ஏ, மகால் 6வது தெரு, மதுரை - 625001', link]).filter(Boolean).join('\n');
}
if ($('#wa')) $('#wa').onclick = () => open('https://wa.me/?text=' + encodeURIComponent(invite()), '_blank', 'noopener');
if ($('#copy')) $('#copy').onclick = async () => {
  const t = invite(); let ok = true;
  try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); }
  if ($('#note')) $('#note').textContent = ok ? 'நகலெடுக்கப்பட்டது' : 'நகலெடுக்க முடியவில்லை';
};

/* ---------- glass light, aurora, tilt ---------- */
{ // the sky turns with the scroll, and the navigation marks the section in view
  const sky = $('.sky div'), links = $$('.top a:not(.brand,.btn)');
  addEventListener('scroll', () => { if (!calm()) sky.style.setProperty('--sp', (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4)); }, { passive: true });
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));
}
if (matchMedia('(pointer:fine)').matches) {
  $$('.glass').forEach(g => g.addEventListener('pointermove', e => { const b = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - b.left + 'px'); g.style.setProperty('--my', e.clientY - b.top + 'px'); }));
  $$('.fan button').forEach(b => {
    b.addEventListener('pointermove', e => { if (calm()) return; const r = b.getBoundingClientRect(); b.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); b.style.setProperty('--tx', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0deg'); b.style.setProperty('--ty', '0deg'); });
  });
  $$('main .btn, .top .btn').forEach(b => { // magnetic buttons
    b.addEventListener('pointermove', e => { if (calm()) return; const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .12}px ${(e.clientY - r.top - r.height / 2) * .2}px`; });
    b.addEventListener('pointerleave', () => b.style.translate = '');
  });
}

/* ---------- photo viewer ---------- */
const box = $('#box'), cards = $$('.fan button'); let cur = 0;
function view(b) {
  const im = $('.stage img'); im.src = b.dataset.full; im.alt = $('img', b).alt; $('.dl').href = b.dataset.full;
  const w = 'wide' in b.dataset; box.classList.toggle('wide', w); cur = cards.indexOf(b); if (!box.open) box.showModal();
  if (w) { const st = $('.stage'); requestAnimationFrame(() => st.scrollLeft = (st.scrollWidth - st.clientWidth) / 2); }
}
$$('[data-full]').forEach(b => b.onclick = () => view(b));
const go = d => cur >= 0 && view(cards[(cur + d + cards.length) % cards.length]);
$('.pv').onclick = () => go(-1); $('.nx').onclick = () => go(1); $('.x').onclick = () => box.close();
box.onclick = e => { if (e.target.matches('.stage')) box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); };

/* ---------- clear any old service worker caches so fresh deploys always load ---------- */
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});
  if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k))).catch(() => {});
}
