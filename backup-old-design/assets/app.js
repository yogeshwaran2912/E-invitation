/* ---------- Details you may want to change ---------- */
const CONFIG = {
  whatsapp: '919087730125',               // RSVP replies go to this WhatsApp number
  start: '2027-02-18T07:45:00+05:30',
  end:   '2027-02-18T08:30:00+05:30',
  address: '21-ஏ, மகால் 6வது தெரு, மதுரை - 625001'
};
const COUPLES = [
  ['கிருஷ்ணமூர்த்தி', 'மீனா'],
  ['பாஸ்கர்', 'சாந்தி'],
  ['ரமேஷ்', 'ஜோதி'],
  ['ஆனந்தன்', 'ரூபாவதி'],
  ['லோகநாதன்', 'துர்க்காதேவி'],
  ['ஹரிஹரன்', 'சாலனி'],
  ['ஜெகதீஷ்', 'மஞ்சு'],
  ['பாலாஜி', 'சங்கீதா'],
  ['ரெங்கா', 'மீனா'],
  ['நாகராஜன்', 'விஜயலட்சுமி'],
  ['குமார்', 'நாகராணி'],
  ['ஸ்ரீதர்', 'நாகராணி'],
  ['பாலாஜி', 'பிரியதர்ஷினி']
];
const SINGLES = [
  'கணேஷ்', 'கார்த்திக்', 'சுவேதா', 'யோகேஸ்வரன்',
  'சாரு ஹர்ஷினி', 'கமலேஷ்', 'ஜெய்ஷ்னவி', 'அமோகா',
  'சந்தோஷ்', 'விஷ்வா', 'லோக பிரசன்னா', 'சந்தோஷ்',
  'தர்ஷினி', 'கவின்', 'சச்சின்', 'தஸ்வின்', 'ஹஸ்ரிதன்'
];
/* ----------------------------------------------------- */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = () => root.classList.contains('calm');
const qs = new URLSearchParams(location.search);
const guest = (qs.get('to') || '').trim().slice(0, 60);

function litText() { $('#litmsg').textContent = 'விளக்கேற்றியதற்கு நன்றி. உங்கள் வாழ்வும் ஒளிரட்டும்!'; }
if (guest) { $('#guest').textContent = 'அன்புள்ள ' + guest; $('#guest').hidden = false; $('#nm').value = guest; }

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

{ // hanging lamps
  const one = (pos, len, d) => `<svg style="${pos};animation-delay:${d}s" viewBox="0 0 100 ${len + 70}">${defs}<path d="M50 0V${len - 40}" stroke="#b98a35" stroke-width="3.5" stroke-dasharray="7 3"/><path d="M50 ${len - 42}L12 ${len}M50 ${len - 42}L88 ${len}" stroke="#b98a35" stroke-width="2"/><circle cx="50" cy="${len - 42}" r="5" fill="url(#bg)"/>${flame(20, len, .62)}${flame(80, len, .62)}<path d="M6 ${len}H94C90 ${len + 26} 68 ${len + 32} 58 ${len + 34}L50 ${len + 50}L42 ${len + 34}C32 ${len + 32} 10 ${len + 26} 6 ${len}Z" fill="url(#bg)"/></svg>`;
  $('.hang').innerHTML = one('left:3.5%', 250, 0) + one('left:10%', 150, -2) + one('right:3.5%', 250, -1) + one('right:10%', 150, -3);
}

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
$('#singles').innerHTML = SINGLES.map((n, i) => `<li class="glass pearl"><svg viewBox="-14 -14 28 28" aria-hidden="true">${marigold(0, 0, 12, i % 2 ? OR : YE)}</svg>${n}</li>`).join('');

/* ---------- petals ---------- */
const petals = (() => {
  const c = $('#petals'), x = c.getContext('2d'); let W, H, list = [], run = false, last = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const COL = ['#f4a01c', '#f7c52e', '#e0602a', '#d63a55', '#f2a0ac'];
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
    if (calm()) return;
    for (let i = 0; i < n; i++) list.push({ x: Math.random() * W, y: -20 - Math.random() * H * 1.1, r: 5 + Math.random() * 6, a: Math.random() * 6, va: .015 + Math.random() * .03, vy: 1.3 + Math.random() * 1.7, vx: -.3 + Math.random() * .6, c: COL[i % 5] });
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); }
  };
})();

/* ---------- music: tanpura and veena in raga Hamsadhwani, synthesised here (no audio file) ---------- */
const music = (() => {
  let ac, out, timer, next = 0, step = 0, on = false;
  const SA = 146.83, N = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, N: 15 / 8, s: 2, r: 9 / 4, g: 5 / 2, n: 15 / 16 };
  const TUNE = 'G-R-S---S-R-G-P-G---P-N-s---N-P-G-R-G---P-s-N-P-G---G-P-N-s-r---s-N-P---g-r-s---r-s-N-P-G---P-G-R-S-n---R-G-R-S-----';
  function pluck(f, t, v, len, bright) {
    const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2;
    lp.frequency.setValueAtTime(f * bright, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    for (const [ty, d] of [['sawtooth', 0], ['triangle', 4]]) { const o = ac.createOscillator(); o.type = ty; o.detune.setValueAtTime(d - 45, t); o.detune.linearRampToValueAtTime(d, t + .07); o.frequency.value = f; o.connect(lp); o.start(t); o.stop(t + len); }
    lp.connect(g).connect(out);
  }
  function tick() {
    while (next < ac.currentTime + .6) {
      const n = TUNE[step % TUNE.length];
      if (N[n]) pluck(SA * 2 * N[n], next, .12, 2.2, 7);
      if (step % 4 === 0) pluck(SA * [.75, 1, 1, .5][step / 4 % 4], next, .09, 4.5, 10);
      next += .27; step++;
    }
  }
  function init() {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .55;
    const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = .29; fb.gain.value = .38; wet.gain.value = .3;
    out.connect(ac.destination); out.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(ac.destination);
  }
  const play = () => { clearInterval(timer); ac.resume(); next = Math.max(next, ac.currentTime + .15); timer = setInterval(tick, 150); };
  const rest = () => { clearInterval(timer); ac.suspend(); };
  const api = {
    set(v) {
      try { if (!ac) init(); on = v; v ? play() : rest(); } catch (e) { on = false; }
      $('#music').setAttribute('aria-pressed', on);
    },
    bell() {
      if (!on) return; const t = ac.currentTime;
      [1, 2.01, 2.76, 4.07, 5.4].forEach((m, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 520 * m; g.gain.setValueAtTime(.16 / (i + 1), t); g.gain.exponentialRampToValueAtTime(.0001, t + 3.5 / (1 + i * .4)); o.connect(g).connect(out); o.start(t); o.stop(t + 3.6); });
    }
  };
  document.addEventListener('visibilitychange', () => { if (ac && on) document.hidden ? rest() : play(); });
  $('#music').onclick = () => api.set(!on);
  return api;
})();

/* ---------- opening the doors ---------- */
$('#motion').onclick = () => { root.classList.remove('calm'); $('#open').click(); };
$('#open').onclick = () => {
  const d = $('#doors'); if (d.classList.contains('opened')) return;
  scrollTo(0, 0); document.body.classList.remove('shut'); document.body.classList.add('entering'); d.classList.add('opened');
  window.wakeScene?.(); music.set(true); music.bell(); petals(innerWidth < 700 ? 30 : 70);
  setTimeout(() => { d.style.display = 'none'; document.body.classList.remove('entering'); }, 2800);
};

/* ---------- reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add(e.target.id === 'court' ? 'drawn' : 'in'); io.unobserve(e.target);
  if (e.target.matches('figure')) petals(30);
}), { threshold: .1 });
$$('.rv').forEach(e => io.observe(e));
const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.parentElement.classList.add('drawn', 'in'); io2.unobserve(e.target); } }), { threshold: .5 });
$$('.count,.cal').forEach(e => io2.observe(e));
{ const art = $('.hero-art img'); addEventListener('scroll', () => { if (!calm() && scrollY < innerHeight) art.style.transform = `translateY(${scrollY * .07}px)`; }, { passive: true }); }

/* ---------- lamp ---------- */
$('#lamp').onclick = () => {
  const c = $('#court'); if (c.classList.contains('lit')) return;
  c.classList.add('lit', 'drawn'); $('#lamp').setAttribute('aria-pressed', 'true'); music.bell(); litText(); window.wakeScene?.(260);
  $$('.lamp .fl').forEach((f, i) => setTimeout(() => f.classList.add('on'), i * 260));
  setTimeout(() => petals(60), 900);
};

/* ---------- countdown ---------- */
const T0 = +new Date(CONFIG.start);
function count() {
  const s = Math.floor((T0 - Date.now()) / 1000);
  if (s <= 0) { $('#nums').style.display = $('.count h2').style.display = 'none'; $('#arrived').hidden = false; return false; }
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  $$('#nums b').forEach(b => b.textContent = v[b.dataset.u]);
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
$$('#step button').forEach(b => b.onclick = () => { guests = Math.min(50, Math.max(1, guests + +b.dataset.d)); $('#cnt').textContent = guests; });
$$('[name=att]').forEach(r => r.onchange = () => $('#step').style.display = r.value === 'no' ? 'none' : '');
$('#nm').oninvalid = e => e.target.setCustomValidity('உங்கள் பெயரை எழுதுங்கள்');
$('#nm').oninput = e => e.target.setCustomValidity('');
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = e.target, yes = f.att.value === 'yes', n = f.nm.value.trim(), m = f.msg.value.trim();
  const t = ['*புதுமனை புகுவிழா - 18.02.2027*', 'பெயர்: ' + n, yes ? `வருகை: கண்டிப்பாக வருவோம் (${guests} பேர்)` : 'வருகை: வர இயலவில்லை', m && 'வாழ்த்து: ' + m];
  open(`https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(t.filter(Boolean).join('\n')), '_blank', 'noopener');
};

/* ---------- share ---------- */
function invite() {
  const n = $('#to').value.trim(), base = /^http/.test(location.protocol) ? location.origin + location.pathname : '';
  const link = base && base + (n ? '?to=' + encodeURIComponent(n) : '');
  return ([n && `அன்புள்ள ${n},`, '*புதுமனை புகுவிழா அழைப்பிதழ்*', 'டி.வி. லோகநாதன் - துர்க்காதேவி இல்லம்', 'நாள்: 18.02.2027 வியாழக்கிழமை', 'நேரம்: காலை 7:45 - 8:30', 'இடம்: 21-ஏ, மகால் 6வது தெரு, மதுரை - 625001', link]).filter(Boolean).join('\n');
}
$('#wa').onclick = () => open('https://wa.me/?text=' + encodeURIComponent(invite()), '_blank', 'noopener');
$('#copy').onclick = async () => {
  const t = invite(); let ok = true;
  try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); }
  $('#note').textContent = ok ? 'நகலெடுக்கப்பட்டது' : 'நகலெடுக்க முடியவில்லை';
};

/* ---------- glass light, aurora, tilt ---------- */
for (const [s, ...c] of [['#top', '#d98a2b', '#a02560', '#157f83'], ['#letter', '#ffc56e', '#f3a6b4', '#8fd6c8'], ['#court', '#12908f', '#4a2f9c', '#c07a1e'], ['#day', '#f7b9a5', '#a5dccf', '#ffd98a'], ['#cards', '#ffe1a0', '#f2a7b8', '#f4c069'], ['#venue', '#d9572f', '#6b2fa0', '#c2395e'], ['#rsvp', '#1aa39f', '#8a2f86', '#b98430'], ['#family', '#ffcf7d', '#f2a0ac', '#8fd0c0'], ['#photo', '#c98325', '#7a2f9a', '#b5243f']])
  $(s).insertAdjacentHTML('afterbegin', `<div class="aurora" aria-hidden="true">${c.map(x => `<i style="--c:${x}"></i>`).join('')}</div>`);
if (matchMedia('(pointer:fine)').matches) {
  $$('.glass').forEach(g => g.addEventListener('pointermove', e => { const b = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - b.left + 'px'); g.style.setProperty('--my', e.clientY - b.top + 'px'); }));
  $$('.fan button').forEach(b => {
    b.addEventListener('pointermove', e => { if (calm()) return; const r = b.getBoundingClientRect(); b.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); b.style.setProperty('--tx', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0deg'); b.style.setProperty('--ty', '0deg'); });
  });
  $$('main .btn').forEach(b => { // magnetic buttons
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
