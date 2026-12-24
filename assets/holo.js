/* Holographic glass for the family names. Every single name has its own 3D glass object; every couple has two linked rings.
   One small hidden canvas traces the glass, and each visible card receives its own picture from it. Loads last. */
(() => {
  const SRC = `#version 300 es
precision highp float;
out vec4 O; uniform float T,H,SZ; uniform vec2 M; uniform int K;
#define TAU 6.2831853
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float glass(vec3 p){
  if(K==0)return length(p)-.72;
  if(K==1){p=abs(p)*1.22;return (p.x*1.15+p.y*.80+p.z*1.15-1.)*.55-.02;}
  if(K==2)return tor(p.xzy,.62,.27);
  if(K==3){vec3 q=abs(p)-.50;float b=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.09;return max(b,.60-length(p));}
  if(K==4){float a=atan(p.z,p.x),r=length(p.xz)-.56;vec2 q=vec2(r,p.y);q*=rot(a*1.5);q.y=abs(q.y)-.23;return (length(q)-.135)*.62;}
  if(K==5){vec3 q=abs(p);float h=max(q.x*.866+q.z*.5,q.z);float c=max(h-.42,q.y-.62);return max(c,(h+q.y*.78-.80)*.74)-.03;}
  if(K==6){p*=.80;p.y+=.22;float d=length(p*vec3(1.,1.3,1.)-vec3(0,-.1,0))-.20;for(int k=0;k<2;k++){vec3 q=p;float n=k==0?8.:6.,s=TAU/n,a=atan(q.z,q.x)+float(k)*.4;a=mod(a+s*.5,s)-s*.5;float l=length(q.xz);q.x=l*cos(a);q.z=l*sin(a);q-=k==0?vec3(.46,.0,0.):vec3(.25,.22,0.);q.xy*=rot(k==0?-.55:-1.02);d=smin(d,(length(q/vec3(.40,.085,.19))-1.)*.085,.05);}return d*1.05;}
  if(K==7){float a=atan(p.y,p.x),s=TAU/5.;a=mod(a+s*.5+.314,s)-s*.5;float l=length(p.xy);vec2 q=vec2(cos(a),abs(sin(a)))*l;float st=dot(q-vec2(.80,0.),normalize(vec2(.62,.86)));return (max(st,-1.)+abs(p.z)*.95)*.62-.05;}
  if(K==8){vec3 q=p*1.12;q.y+=.08;q.y-=abs(q.x)*.52*(1.-abs(q.x)*.28);return (length(q*vec3(1.,1.,1.65))-.66)*.50;}
  vec3 q=p-vec3(-.36,0,0);float a=tor(q.xzy,.46,.125);q=p-vec3(.36,0,0);return min(a,tor(q,.46,.125));}
float metal(vec3 p){if(K==9)return 9.;vec3 q=p;q.yz*=rot(.5+.12*sin(T*.5));q.xy*=rot(.35);float r=tor(q,1.02,.022);float a=atan(q.z,q.x)+T*.7;r=min(r,length(q-vec3(1.02*cos(T*-.7),0.,1.02*sin(T*-.7)))-.065);
  if(K==2||K==3)r=min(r,length(p)-.20);return r;}
vec3 pal(float t){return .5+.5*cos(TAU*(t+vec3(0.,.33,.67)));}
vec3 env(vec3 d){float y=d.y*.5+.5;vec3 c=mix(vec3(.10,.06,.24),vec3(.72,.74,1.02),y*y);c+=pal(d.y*.75+d.x*.55+H)*.62*(.5+.5*y);
  float b=smoothstep(.16,.10,abs(d.x+.45))*smoothstep(-.1,.2,d.y)*step(0.,d.z+.5);b+=smoothstep(.07,.03,abs(d.x-.62))*smoothstep(-.6,-.2,d.y)*.7;b+=smoothstep(.75,.92,d.y)*1.2;return c+b*vec3(1.35,1.3,1.4);}
vec3 nG(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*glass(p+e.xyy)+e.yyx*glass(p+e.yyx)+e.yxy*glass(p+e.yxy)+e.xxx*glass(p+e.xxx));}
vec3 nM(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*metal(p+e.xyy)+e.yyx*metal(p+e.yyx)+e.yxy*metal(p+e.yxy)+e.xxx*metal(p+e.xxx));}
vec4 gold(vec3 p,vec3 d){vec3 n=nM(p),r=reflect(d,n);vec3 e=env(r);float l=dot(e,vec3(.35));return vec4(mix(vec3(.42,.22,.05),vec3(1.,.82,.46),smoothstep(.1,.9,l))+pow(l,3.)*.25,1.);}
void main(){vec2 u=(gl_FragCoord.xy/SZ)*2.-1.;vec3 ro=vec3(0,0,4.4),rd=normalize(vec3(u*(K==9?.98:K==6?1.26:1.34),-4.4));
  mat2 A=rot(M.x*.7+T*.45+H*4.),B=rot(-.38+M.y*.5+.12*sin(T*.6+H*9.));if(K==8||K==7){A=rot(M.x*.6+.75*sin(T*.7+H*5.));B=rot(-.08+M.y*.4);}if(K==2){A=rot(M.x*.6+.6*sin(T*.6)+.4);}
  ro.yz*=B;rd.yz*=B;ro.xz*=A;rd.xz*=A;
  float t=3.0,mn=9.;vec4 c=vec4(0);int hit=0;
  for(int i=0;i<60;i++){vec3 p=ro+rd*t;float a=glass(p),b=metal(p),d=min(a,b);mn=min(mn,d);if(d<.0025){hit=a<b?1:2;break;}t+=d*.92;if(t>5.9)break;}
  if(hit==2)c=gold(ro+rd*t,rd);
  if(hit==1){vec3 p=ro+rd*t,n=nG(p),v=-rd;float nv=clamp(dot(n,v),0.,1.),F=.05+.95*pow(1.-nv,3.2);vec3 r=reflect(rd,n),q=refract(rd,n,.70);
    float s=.03;for(int i=0;i<22;i++){float d=-glass(p+q*s);if(d<.002&&s>.06)break;s+=max(d,.015);}vec3 p2=p+q*s,n2=-nG(p2);
    vec3 bk=vec3(0);float bs=0.;if(K==2||K==3){float m=.02;for(int i=0;i<16;i++){float d=metal(p+q*m);if(d<.004){bs=1.;bk=gold(p+q*m,q).rgb;break;}m+=d;if(m>2.2)break;}}
    vec3 o=refract(q,n2,1.42);if(dot(o,o)<.01)o=reflect(q,n2);
    vec3 th=vec3(env(normalize(o+n2*.07)).r,env(o).g,env(normalize(o-n2*.07)).b);vec3 film=pal(nv*1.15+n.y*.30+n2.x*.35+H+T*.04);
    vec3 g=th*mix(vec3(.85,.9,1.),film*1.35,.62);if(bs>0.)g=mix(g,bk,.8);
    g+=env(r)*F*1.05+film*pow(1.-nv,2.)*.75;g+=vec3(1.)*pow(max(dot(r,normalize(vec3(-.4,.7,.6))),0.),60.)*1.4;
    c=vec4(g,clamp(.52+F+dot(g,vec3(.22)),0.,1.));
    float m=t+.02;vec3 pb;for(int i=0;i<14;i++){pb=ro+rd*m;float d=metal(pb);if(d<.004){c.rgb=mix(c.rgb,gold(pb,rd).rgb,.22);break;}m+=max(d,.02);if(m>5.8)break;}}
  if(hit==0){float e=smoothstep(.022,0.,mn);c=vec4(pal(H+u.x*.4)*.6+.5,e*.75);c+=vec4(pal(H+atan(u.y,u.x)/TAU)*.30,.22)*exp(-mn*5.)*(1.-e)*smoothstep(1.,.65,length(u));}
  c.rgb=c.rgb/(1.+c.rgb*.18);O=vec4(clamp(c.rgb,0.,1.)*c.a,c.a);}`;

  // which object each person receives, in the order of SINGLES
  const KIND = [0, 1, 6, 4, 7, 5, 8, 2, 3, 1, 6, 5, 8, 4, 0, 3, 7];
  // the same for the couples, name by name: the two on a card always differ
  const PAIR = [6, 1, 0, 8, 4, 7, 5, 6, 3, 2, 7, 0, 8, 5, 1, 4, 2, 6, 5, 3];
  const fam = $('#family'), tiles = [];
  $$('#couples li').forEach((li, i) => { const c = document.createElement('canvas'); $('div', li).prepend(c); tiles.push({ el: li, c, k: 9, h: i * .137 + .1 }); });
  $$('.young li').forEach((li, i) => tiles.push({ el: li, c: $('canvas', li), k: KIND[i % KIND.length], h: (i * .381966) % 1 }));
  const lowSpec = (navigator.deviceMemory && navigator.deviceMemory <= 3) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const S = lowSpec ? 144 : innerWidth < 821 ? 200 : 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return;
  let person = 0;
  const ready = (t, s) => { t.s = t.c.width = t.c.height = s; t.x = t.c.getContext('2d'); t.c.setAttribute('aria-hidden', 'true'); };
  tiles.forEach(t => {
    ready(t, S); if (t.k !== 9) return;
    t.n = 0; t.own = $$('span', t.el).map(name => { const c = document.createElement('canvas'), o = { c, k: PAIR[person % PAIR.length], h: (person++ * .381966 + .2) % 1 }; c.className = 'own'; name.before(c); ready(o, S * .6 | 0); return o; });
  });
  let u = null, run = false, clock = 3, last = 0, turn = 0, tx = 0, ty = 0, hx = 0, hy = 0, tilt = false, per = lowSpec ? 1 : 2, slow = 0;
  const ext = gl.getExtension('KHR_parallel_shader_compile');
  function build(done) { // compiled in the background: asking for the result too early would freeze the page
    if (gl.isContextLost()) return;
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}'], [gl.FRAGMENT_SHADER, SRC]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
    gl.linkProgram(p);
    (function wait() {
      if (gl.isContextLost()) return;
      if (ext && !gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR)) return setTimeout(wait, 60);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return console.error('holo', gl.getProgramInfoLog(p));
      start(p); done();
    })();
  }
  function start(p) {
    gl.useProgram(p); u = {}; for (const n of ['T', 'H', 'SZ', 'M', 'K']) u[n] = gl.getUniformLocation(p, n);
  }
  function paint(t, all) {
    if (!u || gl.isContextLost() || !t.x) return;
    trace(t); if (t.own) all ? t.own.forEach(trace) : trace(t.own[t.n++ % t.own.length]); // in motion the two people take turns, to spare the phone
  }
  function trace(t) {
    const s = t.s; gl.viewport(0, 0, s, s); gl.uniform1f(u.SZ, s);
    gl.uniform1f(u.T, clock); gl.uniform1f(u.H, t.h); gl.uniform1i(u.K, t.k); gl.uniform2f(u.M, hx, hy);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); t.x.clearRect(0, 0, s, s); t.x.drawImage(cv, 0, S - s, s, s, 0, 0, s, s);
  }
  let moved = -1e3; addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  const shown = () => tiles.filter(t => t.on);
  function frame(now) {
    const list = shown(); if (!list.length || document.hidden || calm() || gl.isContextLost()) { run = false; window.holoBusy = false; return; }
    requestAnimationFrame(frame); const gap = now - last; if (gap < 28) return; last = now;
    if (gap < 400) { slow = gap > 46 ? slow + 1 : Math.max(0, slow - .5); if (slow > 12 && per > 1) { per--; slow = 0; } } // slower phones refresh fewer cards at a time
    clock += Math.min(gap, 100) / 1000; if (!tilt) { const s = scrollY * .004; hx += (tx + Math.sin(clock * .6 + s) * .5 - hx) * .08; hy += (ty + Math.cos(clock * .5 + s) * .35 - hy) * .08; } else { hx += (tx - hx) * .12; hy += (ty - hy) * .12; }
    fam.style.setProperty('--hx', hx.toFixed(3)); fam.style.setProperty('--hy', hy.toFixed(3));
    const n = now - moved < 160 ? 1 : per; // while the page is being scrolled, scrolling comes first
    for (let i = 0; i < Math.min(n, list.length); i++) paint(list[turn++ % list.length]);
  }
  function wake() { if (!u || !shown().length || document.hidden || gl.isContextLost()) return; if (calm()) return shown().forEach(t => paint(t, true)); if (!run) { run = window.holoBusy = true; last = performance.now(); requestAnimationFrame(frame); } }
  const io = new IntersectionObserver(es => { es.forEach(e => { const t = tiles.find(t => t.el === e.target); if (!t) return; t.on = e.isIntersecting; t.el.classList.toggle('live', t.on); if (t.on && u && !t.seen) { t.seen = true; paint(t, true); } }); wake(); }, { rootMargin: '60px' });
  // built and drawn once while the doors are still closed, so nothing freezes during scrolling
  const begin = () => setTimeout(() => build(() => { paint(tiles[0]); tiles.forEach(t => io.observe(t.el)); }), 150);
  document.readyState === 'complete' ? begin() : addEventListener('load', begin);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); u = null; run = false; window.holoBusy = false; tiles.forEach(t => t.on = false); });
  cv.addEventListener('webglcontextrestored', () => build(() => tiles.forEach(t => { t.seen = false; io.unobserve(t.el); io.observe(t.el); })));
  addEventListener('deviceorientation', e => { if (e.gamma === null) return; tilt = true; tx = Math.max(-1, Math.min(1, e.gamma / 28)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 28)); }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  document.addEventListener('visibilitychange', wake); $('#move').addEventListener('click', wake);
})();
