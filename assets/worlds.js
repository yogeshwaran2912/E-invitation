/* Live worlds: each one is a scene drawn in real time by the graphics chip, and the whole site is dressed to match.
   Loads after app.js. Colours for the page itself are in worlds.css. */
const WORLDS = {
  vaigai:  { n: 'வைகை விடியல்',     c: '#4a1740', raga: [16 / 15, 6 / 5, 3 / 2, 8 / 5], petals: ['#ffd9a0', '#ff9e7a', '#ffe9c9', '#f2647c'], lotus: ['#ff8a5c', '#ffd2a0', '#f2647c'] },
  kulam:   { n: 'தாமரைக் குளம்',    c: '#9fdccb', raga: [9 / 8, 5 / 4, 3 / 2, 5 / 3],   petals: ['#ff9fc4', '#ffd3e3', '#f2649a', '#ffffff'], lotus: ['#f2649a', '#ffc4da', '#ff8fb8'] },
  pattu:   { n: 'காஞ்சிப் பட்டு',     c: '#6d0a26', raga: [9 / 8, 4 / 3, 3 / 2, 5 / 3],   petals: ['#ffd66b', '#e8a020', '#d81e4a', '#fff0c0'], lotus: ['#e01e4e', '#ffc860', '#ff7a30'] },
  deepam:  { n: 'தீபத் திருவிழா',     c: '#120a1c', raga: [9 / 8, 5 / 4, 3 / 2, 15 / 8],  petals: ['#ffb03a', '#ffd98a', '#ff7a1e', '#ffe9b8'], lotus: ['#ff8a1e', '#ffd27a', '#e0501e'] },
  vinmeen: { n: 'புனர்பூச வானம்',     c: '#060b1f', raga: [9 / 8, 6 / 5, 3 / 2, 5 / 3],   petals: ['#dfe9ff', '#a9c0ff', '#ffffff', '#ffe6b0'], lotus: ['#7f9cff', '#dfe8ff', '#b9a0ff'] },
  mayil:   { n: 'மயில் தோகை',       c: '#03282c', raga: [9 / 8, 4 / 3, 3 / 2, 9 / 5],   petals: ['#27c7a5', '#ffd66b', '#1b7fd0', '#bff5c8'], lotus: ['#12b59a', '#e2d060', '#1f74d8'] },
  royal:   { n: 'அரண்மனை',         c: '#4c1389', raga: [9 / 8, 5 / 4, 3 / 2, 15 / 8],  petals: null, lotus: ['#ec4899', '#a78bfa', '#22d3ee'] }
};

const GLSL = `#version 300 es
precision highp float;
out vec4 O; uniform vec2 R; uniform float T,S; uniform vec2 M; uniform vec3 P[6];
#define TAU 6.2831853
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
/* rings of water or light that spread from each touch: xy = push, z = height */
vec3 taps(vec2 p,float sp){vec3 o=vec3(0);for(int i=0;i<6;i++){float a=P[i].z;if(a<0.||a>4.)continue;vec2 d=p-P[i].xy;float l=length(d)+1e-4,w=l-a*sp;float k=sin(w*70.)*exp(-w*w*260.)*exp(-a*1.1);o+=vec3(d/l*k,k);}return o;}
/* a Madurai temple tower standing on y=0: x = silhouette, y = lit windows */
vec2 gopuram(vec2 p,float w,float H){float y=p.y/H;if(y<0.||y>1.22)return vec2(0);float n=9.,k=floor(y*n)/n,f=fract(y*n),ax=abs(p.x);
  float hw=w*(1.-.6*k)*(1.-.09*f)+w*.05*step(f,.2);hw-=w*.035*step(.5,fract(ax/w*9.))*step(.6,f);
  if(y>1.){float b=(y-1.)/.1;hw=b<1.?w*.43*sqrt(1.-b*b*.8):0.;float sx=abs(fract(p.x/(w*.17)+.5)-.5)*w*.17;if(ax<w*.36)hw=max(hw,sx<w*.022*(1.22-y)/.12?ax+.001:0.);}
  float s=smoothstep(0.,.003,hw-ax)*step(0.,p.y);
  float dr=step(ax,w*.075*(1.-.5*k))*step(.22,f)*step(f,.72)*step(y,1.);
  float sd=step(abs(abs(p.x)-hw*.55),w*.03)*step(.3,f)*step(f,.6)*step(y,.95);return vec2(s,max(dr,sd*.55)*s);}
`;

const FRAG = {
/* ---- dawn on the Vaigai ---- */
vaigai: `
const float H=-.13;
vec3 sky(vec2 p,float a){float y=clamp((p.y-H)/.66,0.,1.);
  vec3 c=mix(vec3(1.,.70,.36),vec3(.95,.38,.36),smoothstep(0.,.3,y));c=mix(c,vec3(.50,.16,.42),smoothstep(.2,.62,y));c=mix(c,vec3(.17,.08,.30),smoothstep(.5,1.,y));
  vec2 s=p-vec2(.17*a,H+.12+S*.3+.012*sin(T*.1));float d=length(s);
  float cl=fbm(vec2(p.x*1.5-T*.012,p.y*7.+fbm(p*2.+T*.01)));float band=smoothstep(.48,.78,cl)*smoothstep(0.,.25,y);
  c=mix(c,mix(vec3(1.,.62,.40),vec3(.62,.22,.45),y),band*.6);c+=vec3(1.,.55,.22)*band*exp(-d*4.)*.7;
  c+=vec3(1.,.56,.24)*exp(-d*3.4)*.75;c=mix(c,vec3(1.,.93,.72),smoothstep(.092,.087,d));c+=vec3(1.,.8,.5)*exp(-d*13.)*.6;
  float ry=atan(s.y,s.x);c+=vec3(1.,.6,.3)*pow(.5+.5*sin(ry*14.+sin(T*.15)*2.),3.)*exp(-d*3.6)*.16;
  for(int i=0;i<7;i++){float f=float(i);vec2 b=p-vec2(mod(h1(f)*2.+T*.013,2.2)-1.1,.17+h1(f+9.)*.2+.01*sin(T*.5+f));float w=.016*(.7+h1(f+4.)*.6);float x=abs(b.x)/w;float wing=.45*sin(T*4.+f*2.);float ln=abs(b.y/w-x*wing+x*x*.35);c=mix(c,vec3(.2,.06,.2),smoothstep(.2,.05,ln)*step(x,1.));}
  return c;}
vec3 scene(vec2 p,float a){vec3 c=sky(p,a);vec2 g=vec2(p.x,p.y-H);
  float far=H+.035+.03*ns(vec2(p.x*5.,2.))+.012*ns(vec2(p.x*40.,5.));c=mix(c,vec3(.62,.24,.36),smoothstep(.004,-.004,p.y-far)*.8);
  float k=clamp(a*.9,.62,1.);vec2 t=gopuram(g/k-vec2(-.34*a/k,0.),.085,.30),u=gopuram(g/k-vec2(.36*a/k,0.),.066,.225),v=gopuram(g/k-vec2(-.07*a/k,0.),.045,.15);
  c=mix(c,vec3(.50,.17,.33),v.x*.92);c+=vec3(1.,.7,.3)*v.y*.5;c=mix(c,vec3(.33,.09,.27),u.x);c+=vec3(1.,.66,.25)*u.y*.75;c=mix(c,vec3(.24,.06,.23),t.x);c+=vec3(1.,.66,.25)*t.y*.85;
  float tr=H+.018+.028*ns(vec2(p.x*16.,9.))+.014*ns(vec2(p.x*60.,3.));c=mix(c,vec3(.19,.05,.19),smoothstep(.003,-.003,p.y-tr));return c;}
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;p+=M*vec2(.008,.004);vec3 c;
  if(p.y>H)c=scene(p,a);else{float d=H-p.y;vec3 tp=taps(p*vec2(1.,1.6),.32);
    float w=ns(vec2(p.x*9./(d*3.+.12),log(d+.02)*16.+T*1.1))-.5,w2=ns(vec2(p.x*26./(d*4.+.2)+T*.2,log(d+.02)*34.+T*1.7))-.5;
    vec2 q=vec2(p.x+(w*.06+w2*.03)*(.15+d*1.6)+tp.x*.05,H+d*1.05+(w*.05+w2*.02)*d*2.+tp.y*.05);q.y=max(q.y,H+.001);
    c=scene(q,a)*mix(vec3(.94,.80,.82),vec3(.40,.28,.48),smoothstep(0.,.4,d));
    c+=vec3(1.,.75,.45)*smoothstep(.22,.5,w+w2*.7)*.28*exp(-abs(p.x-.17*a)*2.6);c+=tp.z*vec3(1.,.75,.5)*.35;
    for(int i=0;i<16;i++){float f=float(i),z=h1(f+2.);float sc=mix(.35,1.25,z*z);vec2 b=vec2((fract(f*.618+.31+T*.004*(.4+z))-.5)*(a+.2),H-.03-.33*z*z+.003*sin(T*1.2+f));vec2 e=(p-b)/sc;
      float fl=.85+.15*sin(T*7.+f*3.);float g=length(e*vec2(1.,.9)-vec2(0.,.013));c+=vec3(1.,.55,.16)*exp(-g*42.)*.75*fl;
      vec2 l=e-vec2(0.,-.001);float bowl=smoothstep(.001,-.001,length(l*vec2(1.,2.1))-.017)*step(l.y,0.);c=mix(c,vec3(.36,.11,.10)+vec3(.4,.18,.04)*smoothstep(-.008,0.,l.y),bowl);
      vec2 k=e-vec2(sin(T*5.+f)*.0012,.010);float fm=length(k*vec2(1.+max(k.y,0.)*70.,.52))-.0052;c=mix(c,vec3(1.,.9,.55),smoothstep(.0015,-.0015,fm));
      c+=vec3(1.,.5,.15)*exp(-abs(e.x+w*.03)*90.)*smoothstep(-.12,0.,e.y)*step(e.y,-.006)*.45*fl;}}
  c*=1.-.30*dot(p,p)/(a*.6+.2);O=vec4(pow(c,vec3(1.06)),1);}`,

/* ---- lotus pond with koi, in morning light ---- */
kulam: `
float caus(vec2 p){p=mod(p*TAU*.55,TAU)-250.;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float t=T*.35*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
vec4 koi(vec2 p,float s){p.y+=sin(p.x*2.6+T*4.2+s*9.)*.13*smoothstep(.9,-1.5,p.x);float x=p.x;
  float w=.27*pow(max(0.,1.-x*x),.55)*mix(.3,1.,smoothstep(-1.,.35,x));float b=smoothstep(.03,-.03,abs(p.y)-w)*step(abs(x),.985);
  float tw=(-.82-x)*.62;float tail=step(x,-.82)*smoothstep(-1.75,-1.45,x)*smoothstep(.05,-.02,abs(p.y)-tw)*step(.01,tw)*(.45+.4*sin(p.y*50.)*.3)*smoothstep(.02,.1,abs(p.y)+(-.95-x<0.?.1:0.)+.06);
  vec2 f=vec2(x-.22,abs(p.y)-.34);f*=rot(-.7);float fin=smoothstep(.04,-.02,length(f*vec2(1.,2.3))-.19)*.6;
  float pt=smoothstep(.46,.56,ns(vec2(x*2.3+s*17.,p.y*2.6+s*5.)));vec3 A=h1(s+3.)>.4?vec3(1.,.36,.08):vec3(1.,.66,.14);vec3 c=mix(vec3(1.,.98,.94),A,h1(s+8.)>.7?1.:pt);
  c*=.80+.28*(1.-abs(p.y)/max(w,.02));c=mix(c,vec3(.1),smoothstep(.035,.02,length(vec2(x-.74,abs(p.y)-.12))));
  float al=max(b,max(tail,fin)*.8);return vec4(mix(mix(vec3(1.,.95,.9),A,.6),c,b),al);}
vec4 pad(vec2 p,float r,float s){float l=length(p),an=atan(p.y,p.x);float nt=smoothstep(.0,.05,abs(an)-.20*(.3+l/r*.7));float m=smoothstep(.004,-.004,l-r*(1.+.02*sin(an*9.+s)))*nt;
  float v=pow(abs(cos(an*9.+.15*sin(l*40.))),40.)*smoothstep(0.,.3,l/r);vec3 c=mix(vec3(.20,.52,.30),vec3(.42,.70,.36),l/r*.8+.2*ns(p*30.+s));c=mix(c,vec3(.66,.84,.50),v*.6);c=mix(c,vec3(.60,.78,.40),smoothstep(.93,1.,l/r));c*=.86+.22*dot(normalize(p+1e-4),vec2(-.5,.8));return vec4(c,m);}
vec4 lotus(vec2 p,float r,float s){vec4 o=vec4(0);float l=length(p),an=atan(p.y,p.x);
  for(int k=0;k<5;k++){float f=float(k),n=k<3?9.:7.,L=r*(1.-.17*f)*(1.+.02*sin(T*.8+s+f));float st=TAU/n,q=an+f*st*.5+s;float al=mod(q+st*.5,st)-st*.5;float y=l/L;if(y>1.)continue;
    float w=.35*L*pow(sin(3.14159*pow(y,.62)),.9);float x=al*l*(1.+.2*y);float m=smoothstep(.003,-.004,abs(x)-w);
    vec3 c=mix(vec3(1.,.93,.90),vec3(.95,.34,.56),smoothstep(.2,1.,y));c=mix(c,vec3(1.,.97,.98),smoothstep(.8,1.,abs(x)/w)*.5);c-=.05*pow(abs(sin(x/L*55.)),6.);c*=.70+.36*smoothstep(0.,.75,y)+.05*f;
    o=mix(o,vec4(c,1.),m);}
  float g=smoothstep(.16,.145,l/r);vec3 y=vec3(.95,.78,.22)*(.8+.3*step(.5,ns(p/r*40.)));o=mix(o,vec4(1.,.75,.2,1.),smoothstep(.27,.20,l/r)*step(.4,fract(an*6.))*.9);o=mix(o,vec4(y,1.),g);return o;}
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec3 tp=taps(p,.26);float z0=clamp(.78/a,1.,1.65);p*=z0;a*=z0;vec2 q=p+tp.xy*.03+.004*vec2(sin(p.y*22.+T),cos(p.x*19.+T*.8));q.y-=S*.25;
  vec3 c=mix(vec3(.46,.80,.74),vec3(.76,.94,.84),smoothstep(-.6,.6,q.y+.25*fbm(q*2.)));c=mix(c,c*vec3(.88,.97,.95),fbm(q*5.+3.));float k=caus(q*1.1);c+=vec3(1.,1.,.88)*k*.24;
  for(int i=0;i<8;i++){float f=float(i),t=T*(.10+.05*h1(f))+f*7.3;float ax=a*.5+.05;vec2 b=vec2(ax*sin(t*.9+f),.44*z0*sin(t*.63+f*2.1)),v=vec2(ax*.9*cos(t*.9+f),.44*.63*cos(t*.63+f*2.1));
    vec2 n=normalize(v);float s=.062+.022*h1(f+5.);vec2 d=q-b;if(dot(d,d)>.05)continue;vec2 e=vec2(dot(d,n),dot(d,vec2(-n.y,n.x)))/s;vec2 ds=d+vec2(-.018,.03);vec2 es=vec2(dot(ds,n),dot(ds,vec2(-n.y,n.x)))/s;
    c*=1.-.22*koi(es,f).a;vec4 z=koi(e,f);c=mix(c,z.rgb*(.93+.2*k),z.a*.93);}
  vec2 g=p;g.y-=S*.5;
  for(int i=0;i<13;i++){float f=float(i);float sd=mod(f,2.)*2.-1.;vec2 b=vec2(sd*(a*.5-.17*pow(h1(f+1.),1.5)+.03),(-.52+1.02*fract(f*.618+.1))*z0);b+=.006*vec2(sin(T*.5+f),cos(T*.4+f*2.));float r=.055+.06*h1(f+21.);vec2 d=(g-b);if(dot(d,d)>.04)continue;
    d*=rot(f*2.4+.05*sin(T*.3+f));c*=1.-.28*pad(d+vec2(.010,.016),r*1.02,f).a;vec4 z=pad(d,r,f);c=mix(c,z.rgb,z.a);}
  for(int i=0;i<7;i++){float f=float(i);float sd=mod(f,2.)*2.-1.;vec2 b=vec2(sd*(a*.5-.05-.07*h1(f+3.)),(-.42+.88*fract(f*.618+.33))*z0);b+=.006*vec2(sin(T*.5+f),cos(T*.4+f));float r=.075+.04*h1(f+12.);vec2 d=g-b;if(dot(d,d)>.04)continue;
    c*=1.-.25*smoothstep(r*1.15,r*.5,length(d+vec2(.01,.02)));vec4 z=lotus(d,r,f);c=mix(c,z.rgb,z.a);}
  c+=tp.z*.28;O=vec4(c,1);}`,

/* ---- Kanchipuram silk moving in the wind ---- */
pattu: `
float ht(vec2 p){float t=T*.22;vec2 q=p*rot(.42);q.x+=.16*sin(q.y*1.9+t)+.07*sin(q.y*4.3-t*1.3);float h=.5*sin(q.x*7.+t*1.4+.6*sin(q.y*1.7-t))+.26*sin(q.x*13.-t*1.1+1.3*sin(q.y*2.3+t*.7))+.10*sin(q.x*25.+q.y*5.+t*1.7);
  vec2 d=p-M*vec2(.5*R.x/R.y,.5);h-=.55*exp(-dot(d,d)*16.);return h;}
float butta(vec2 u,float id){float l=length(u),an=atan(u.y,u.x);float pe=.30+.11*cos(an*8.);float m=smoothstep(.02,-.02,l-pe);m-=smoothstep(.03,0.,abs(l-.21-.05*cos(an*8.)))*.9;m+=smoothstep(.02,-.02,l-.085);m+=smoothstep(.025,0.,length(vec2(mod(an+.3927,.7854)-.3927,l-.46)*vec2(.46,1.))-.018);return clamp(m,0.,1.);}
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec3 tp=taps(p,.4);float z0=clamp(.78/a,1.,1.65);p*=z0;a*=z0;float e=.004,h=ht(p)+tp.z*.12;vec2 g=vec2(ht(p+vec2(e,0))-ht(p-vec2(e,0)),ht(p+vec2(0,e))-ht(p-vec2(0,e)))/(2.*e)*.085+tp.xy*.5;
  vec3 N=normalize(vec3(-g,1.));vec2 c0=p+N.xy*.035+vec2(0.,-S*.6);vec3 L=normalize(vec3(-.45,.55,.75));float df=max(dot(N,L),0.);vec3 Hh=normalize(L+vec3(0,0,1));
  float sp=pow(max(dot(N,Hh),0.),26.),an=pow(max(0.,1.-abs(dot(normalize(vec3(1.,-.4,g.x)),Hh))),5.);
  vec3 A=vec3(.62,.02,.14),B=vec3(.95,.22,.08),D=vec3(.45,.02,.32);vec3 b=mix(A,B,smoothstep(.1,.75,N.x*.9+.35*N.y+.15));b=mix(b,D,smoothstep(.1,.7,-N.x-.1));
  vec3 col=b*(.20+.95*df)+mix(b,vec3(1.,.55,.45),.5)*(sp*.75+an*.10);
  vec2 q=c0*rot(.42)/.155;float row=floor(q.y);q.x+=.5*mod(row,2.);vec2 id=floor(q),u=fract(q)-.5;float m=butta(u,h2(id));
  float bw=(.5*a-abs(c0.x))/clamp(a*.75,.34,1.);float bd=step(bw,.15);float yy=c0.y/.06;float tri=step(abs(fract(yy)-.5)*2.,clamp((.15-bw)/.0+0.,0.,1.));
  float te=step(.15,bw)*step(bw,.15+.06*(1.-abs(fract(yy)-.5)*2.));float st=0.;if(bd>0.){float z=bw/.15;st=step(.80,z)*step(.25,fract(z*22.));st+=step(z,.80)*step(.70,z)*step(.5,fract(yy*2.));
    vec2 v=vec2(fract(c0.y/.1)-.5,(z-.36)*1.5);st+=step(z,.68)*butta(v,0.);st+=step(.02,z)*step(z,.09);m=0.;}
  m=clamp(max(m*step(.21,bw),max(te,st)),0.,1.);
  float th=.86+.14*sin((c0.x*.8+c0.y)*900.);float gl=.30+.75*df+1.5*pow(max(dot(N,Hh),0.),9.)*.8;gl*=.85+.3*ns(c0*170.+T*.6);vec3 go=mix(vec3(.55,.30,.06),vec3(1.,.80,.36),clamp(gl,0.,1.))+vec3(1.,.9,.6)*pow(max(gl-.9,0.),1.5);
  col=mix(col*(.94+.06*th),go*th,m*.92);col*=.72+.32*smoothstep(-.9,.7,h);col*=1.-.35*dot(p,p)/(a*.5+.3);O=vec4(col,1);}`,

/* ---- the festival of lamps ---- */
deepam: `
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec3 tp=taps(p,.5);p+=tp.xy*.008;
  vec3 c=mix(vec3(.22,.07,.08),vec3(.05,.035,.11),smoothstep(-.5,.15,p.y));c=mix(c,vec3(.015,.015,.05),smoothstep(0.,.6,p.y));
  vec2 sg=p*46.;vec2 si=floor(sg);float sh=h2(si);c+=vec3(.8,.85,1.)*step(.955,sh)*smoothstep(.13,.0,length(fract(sg)-.5-.3*(vec2(h2(si+3.),h2(si+7.))-.5)))*(.4+.6*sin(T*1.5+sh*90.))*smoothstep(-.1,.2,p.y);
  float sm=fbm(vec2(p.x*2.+T*.02,p.y*3.-T*.03));c+=vec3(.5,.18,.07)*sm*sm*smoothstep(.3,-.5,p.y)*.8;
  for(int k=0;k<6;k++){float f=float(k),sc=mix(9.,1.9,f/5.);vec2 q=p+M*vec2(-.03,-.02)*(f*.4);q.x+=.02*sin(T*.2+f);q.y-=T*(.008+.0065*f)+S*.12*(f+1.)*.4;q=q*sc+vec2(f*3.7,f*1.3);vec2 id=floor(q),u=fract(q)-.5;float r=h2(id+f*17.);if(r<.50)continue;
    u-=.26*(vec2(h2(id+5.),h2(id+9.))-.5);u.x+=.03*sin(T*.7+r*40.);u*=rot(.10*sin(T*.5+r*30.));float s=.8+.4*h2(id+2.);u/=s;
    float w=.095*(1.-.30*smoothstep(.13,-.13,u.y))*smoothstep(.165,.10,u.y)+.0;w=max(w,.0);float bd=smoothstep(.012,-.006,abs(u.x)-w)*smoothstep(-.135,-.125,u.y)*smoothstep(.156,.148,u.y);
    float fl=.86+.14*sin(T*(4.+r*3.)+r*60.);float far=.35+.65*f/5.;float edge=smoothstep(.5,.2,length(u*s));
    c+=vec3(1.,.42,.12)*exp(-length(u*vec2(1.,.8))*9.)*.38*fl*far*edge;vec3 pa=mix(vec3(1.,.83,.42),vec3(.88,.26,.06),smoothstep(-.13,.14,u.y))*fl;pa*=.82+.18*cos(u.x/max(w,.01)*1.5);pa*=1.-.14*smoothstep(.75,1.,abs(sin(u.x*70.)));pa+=vec3(.5,.35,.1)*exp(-length(u+vec2(0.,.10))*16.);
    c=mix(c,pa*far+vec3(.05,.02,.04)*(1.-far),bd*(.55+.45*far));}
  for(int k=0;k<4;k++){float f=float(k),sc=mix(.62,1.5,f/3.),y0=-.315-.062*f-.006*f*f+S*.05*f;float step0=smoothstep(.002,-.002,p.y-(y0-.004));vec3 stn=mix(vec3(.17,.065,.05),vec3(.10,.035,.035),f/3.);float gx=.085*sc;float px=p.x+gx*.5*mod(f,2.)+M.x*-.01*f;float id=floor(px/gx);vec2 u=vec2((fract(px/gx)-.5)*gx,p.y-y0)/sc;
    float lit=.85+.15*sin(T*(6.+h1(id+f*50.)*4.)+id*5.);stn+=vec3(.95,.40,.09)*exp(-abs(u.x)*30.)*exp(-abs(u.y+.004)*38.)*.75*lit;c=mix(c,stn,step0);
    c+=vec3(1.,.45,.12)*exp(-length(u-vec2(0.,.022))*38.)*.62*lit;
    float bowl=smoothstep(.0012,-.0012,length(u*vec2(1.,1.9)-vec2(0.,.010))-.021)*step(u.y,.006);c=mix(c,mix(vec3(.34,.11,.05),vec3(.95,.45,.14),smoothstep(-.006,.006,u.y)),bowl);
    vec2 e=u-vec2(.0018*sin(T*5.+id*3.+f),.014);e.x*=1.+max(e.y,0.)*55.;float fm=length(e*vec2(1.,.45))-.0062;c=mix(c,mix(vec3(1.,.62,.14),vec3(1.,.96,.74),smoothstep(0.,-.004,fm)),smoothstep(.0012,-.0012,fm));}
  for(int i=0;i<26;i++){float f=float(i),t=fract(h1(f)+T*(.05+.05*h1(f+3.)));vec2 b=vec2((h1(f+7.)-.5)*a+.03*sin(T+f*4.),-.45+t*.8);c+=vec3(1.,.55,.15)*smoothstep(.0035,0.,length(p-b))*(1.-t);}
  c+=vec3(1.,.6,.2)*max(tp.z,0.)*.3;O=vec4(c*1.05,1);}`,

/* ---- the real stars of Punarvasu (Gemini) above Madurai ---- */
vinmeen: `
const vec2 G[15]=vec2[15](vec2(-.62,.82),vec2(-.83,.50),vec2(.43,-.45),vec2(-.35,.01),vec2(.33,.26),vec2(-.05,-.10),vec2(.92,.05),vec2(.73,.05),vec2(.31,-.74),vec2(-.31,-.44),vec2(-.18,.68),vec2(.17,.98),vec2(-.45,.49),vec2(-.64,.41),vec2(-.81,.21));
const ivec2 E[14]=ivec2[14](ivec2(0,10),ivec2(10,11),ivec2(10,12),ivec2(10,4),ivec2(4,7),ivec2(7,6),ivec2(1,13),ivec2(13,12),ivec2(13,14),ivec2(13,3),ivec2(3,5),ivec2(5,2),ivec2(3,9),ivec2(9,8));
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;p+=taps(p,.5).xy*.01;vec2 o=p+M*vec2(-.02,-.012)+vec2(0.,-S*.25);
  vec3 c=mix(vec3(.05,.09,.22),vec3(.012,.02,.07),smoothstep(-.5,.45,p.y));c+=vec3(.16,.13,.20)*smoothstep(-.1,-.5,p.y)*.8;
  vec2 m=o*rot(.62);float w=fbm(m*vec2(2.2,3.4)+vec2(T*.006,3.)),w2=fbm(m*5.+w*2.-T*.004);float bn=exp(-pow((m.y+.05+.2*(w-.5))*3.4,2.));
  c+=bn*(vec3(.18,.24,.52)*w2*1.1+vec3(.42,.20,.42)*w*w*.7+vec3(.55,.42,.30)*pow(w2,3.)*1.6);c*=1.-bn*smoothstep(.50,.72,fbm(m*vec2(3.,7.)+9.))*.65;
  for(int k=0;k<4;k++){float f=float(k),sc=18.+f*22.;vec2 q=(o-vec2(0.,-.9))*rot(T*.0022)*sc+f*11.;vec2 id=floor(q),u=fract(q)-.5;float r=h2(id+f*31.);if(r<.80-.14*bn)continue;u-=.6*(vec2(h2(id+3.),h2(id+8.))-.5);float l=length(u);float b=pow(h2(id+6.),5.)*.9+.16;float tw=.72+.28*sin(T*(1.+r*3.)+r*70.);vec3 sc2=mix(vec3(.66,.78,1.),vec3(1.,.86,.66),h2(id+12.));c+=sc2*b*tw*(smoothstep(.10,0.,l)+.10*exp(-l*13.));}
  float gs=min(.34,.30*a);vec2 gc=vec2(a>1.?.02*a:0.,.10);vec2 g=((o-gc)*rot(.06*sin(T*.05)))/gs;float ln=0.,gr=fract(T*.06)*14.;
  for(int i=0;i<14;i++){vec2 A=G[E[i].x],B=G[E[i].y],d=B-A;vec2 n=normalize(d);vec2 A2=A+n*.05,B2=B-n*.05;d=B2-A2;float h=clamp(dot(g-A2,d)/dot(d,d),0.,1.);float l=length(g-A2-d*h);ln+=smoothstep(.0085,.002,l)*.55+exp(-l*38.)*.10;float tr=fract(T*.22-float(i)*.11);ln+=exp(-length(g-mix(A2,B2,tr))*46.)*.7;}
  c+=vec3(1.,.82,.48)*ln*.8;
  for(int i=0;i<15;i++){float b=i<2?1.6:i==2?1.2:.7;vec2 d=g-G[i];float l=length(d);float tw=.85+.15*sin(T*2.+float(i)*2.);vec3 sc=i==1?vec3(1.,.80,.52):i==0?vec3(.85,.92,1.):vec3(1.,.93,.80);c+=sc*tw*(smoothstep(.030*b,.012*b,l)+exp(-l*16./b)*.38+b*.35*exp(-abs(d.x)*110.)*exp(-abs(d.y)*12./b)+b*.35*exp(-abs(d.y)*110.)*exp(-abs(d.x)*12./b));}
  for(int i=0;i<3;i++){float f=float(i),t=T/(7.+f*3.)+f*.37,id=floor(t),q=fract(t)*(7.+f*3.);if(q>1.3)continue;vec2 s=vec2((h1(id+f*9.)-.3)*a,.25+.25*h1(id+f*5.+2.)),n=normalize(vec2(-1.,-.45));vec2 d=p-s-n*q*.7;float x=dot(d,-n),y=abs(dot(d,vec2(-n.y,n.x)));c+=vec3(.85,.92,1.)*step(0.,x)*exp(-x*9.)*smoothstep(.0035,0.,y)*(1.-q/1.3)*1.5;}
  for(int i=0;i<6;i++){float t=P[i].z;if(t<0.||t>1.6)continue;vec2 d=p-P[i].xy;float an=atan(d.y,d.x),l=length(d);c+=vec3(1.,.88,.6)*(exp(-l*26.)*(1.-t/1.6)+pow(.5+.5*cos(an*12.),24.)*exp(-pow((l-t*.16)*26.,2.))*(1.-t/1.6));}
  float gy=p.y+.5-.03+S*.05;vec2 t1=gopuram(vec2(p.x+.40*a,gy),.062,.21),t2=gopuram(vec2(p.x-.42*a,gy),.050,.165),t3=gopuram(vec2(p.x+.25*a,gy),.034,.11);float gd=step(gy,.012+.016*ns(vec2(p.x*22.,1.))+.01*ns(vec2(p.x*80.,4.)));
  c=mix(c,vec3(.02,.025,.06),max(gd,max(t1.x,max(t2.x,t3.x))));c+=vec3(1.,.62,.22)*(t1.y+t2.y+t3.y)*.75;O=vec4(c,1);}`,

/* ---- an open peacock train ---- */
mayil: `
void main(){float a=R.x/R.y;vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec3 tp=taps(p,.45);p+=tp.xy*.02;float z0=clamp(.7/a,1.,1.65);p*=z0;a*=z0;vec2 o=p-vec2(0.,-.74*z0-S*.12);float r=length(o),th=atan(o.x,o.y);
  vec3 c=mix(vec3(.01,.13,.14),vec3(.0,.035,.07),smoothstep(.3,1.5,r));c+=vec3(.0,.10,.07)*pow(abs(sin(th*70.+sin(r*9.)*1.2)),5.)*.6;
  for(int k=11;k>=0;k--){float f=float(k),rk=.26+.125*f+.0045*f*f,n=10.+f*2.2,dt=3.14159/n;float sw=.014*sin(T*.7+f*.55+th*2.)+M.x*.02*(f/9.);float q=(th+sw)/dt+.5*mod(f,2.),id=floor(q+.5);float u=(q-id)*dt*rk,v=r-rk-.008*sin(T*.9+id*1.7+f);float s=.062+.0052*f;
    vec2 e=vec2(u,v)/s;float body=smoothstep(1.12,.95,length(e*vec2(1.05,.80)-vec2(0.,-.10)));float st=smoothstep(.07,.02,abs(e.x))*step(e.y,-.4)*smoothstep(-6.,-.6,e.y);
    float an=atan(e.x,e.y+1.6);float bar=.55+.45*sin(an*62.+e.y*2.5);float ph=T*.35+id*.9+f*.7+M.x*3.+M.y*2.;vec3 ir=.5+.5*cos(ph+e.y*1.6+vec3(0.,1.9,3.6));
    vec3 fb=mix(vec3(.10,.34,.15),vec3(.52,.50,.12),bar)*(.45+.4*ir.g);fb=mix(fb,vec3(.02,.40,.36),.35+.25*ir.b);
    float l=length(e*vec2(1.12,.92));vec3 ey=fb;ey=mix(ey,mix(vec3(.80,.52,.14),vec3(1.,.80,.34),bar),smoothstep(.80,.74,l));ey=mix(ey,mix(vec3(.16,.60,.22),vec3(.45,.80,.25),ir.r),smoothstep(.69,.64,l));ey=mix(ey,mix(vec3(.58,.26,.07),vec3(.85,.48,.16),bar),smoothstep(.60,.56,l));
    float l2=length((e-vec2(0.,-.07))*vec2(1.05,1.));ey=mix(ey,mix(vec3(.0,.62,.72),vec3(.16,.90,.80),ir.b),smoothstep(.45,.40,l2));vec2 hz=e-vec2(0.,-.10);hz.y-=.13*exp(-hz.x*hz.x*45.)*smoothstep(.05,-.1,hz.y);float l3=length(hz*vec2(1.05,1.15));ey=mix(ey,mix(vec3(.05,.04,.34),vec3(.16,.16,.72),ir.r*.8),smoothstep(.31,.26,l3));
    ey+=vec3(.5,.7,.6)*pow(max(0.,1.-length(e-vec2(.16*sin(ph),.22))*1.6),3.)*.45;float sh=smoothstep(1.7,.8,length(e*vec2(1.,.8)-vec2(0.,-.25)));c*=1.-.55*sh;c=mix(c,vec3(.75,.68,.35)*.6,st*.55);float dep=.50+.5*smoothstep(0.,6.,9.-f+2.);c=mix(c,ey*dep,body);}
  c+=vec3(.5,.9,.7)*max(tp.z,0.)*.2;c*=1.-.30*smoothstep(.2,.8,length(p/vec2(a,1.)));c*=smoothstep(.02,.28,r)*.9+.1;O=vec4(pow(c,vec3(.94)),1);}`
};

/* ---------- engine ---------- */
const worlds = (() => {
  const cv = document.createElement('canvas'); cv.className = 'world'; $('.sky').append(cv);
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) { cv.remove(); return { show() {}, wake() {}, ready: async () => {}, warm() {} }; }
  const mobile = () => innerWidth < 821, progs = {}, taps = Array.from({ length: 6 }, () => [0, 0, -9]);
  let cur = null, run = false, clock = 20, last = 0, drawn = 0, slow = 0, quality = 1, mx = 0, my = 0, tx = 0, ty = 0, ti = 0, sc = 0;
  addEventListener('scroll', () => root.classList.toggle('past', scrollY > innerHeight * .5), { passive: true });
  const par = gl.getExtension('KHR_parallel_shader_compile'), begun = {};
  function begin(w) { // hands the scene to the graphics driver without waiting for it
    if (w in progs || begun[w] || !FRAG[w]) return;
    const p = gl.createProgram(), hs = [];
    for (const [t, s] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, GLSL + FRAG[w]]]) {
      const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); hs.push(h);
    }
    gl.linkProgram(p); begun[w] = { p, hs };
  }
  async function ready(w) { begin(w); const t = performance.now(); while (par && begun[w] && performance.now() - t < 8000 && !gl.isContextLost() && !gl.getProgramParameter(begun[w].p, par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 40)); }
  async function warm() { if (par) for (const w in FRAG) await ready(w); }
  function build(w) {
    if (w in progs) return progs[w];
    begin(w); const { p, hs } = begun[w]; delete begun[w];
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (!gl.isContextLost()) hs.forEach(h => console.error(w, gl.getShaderInfoLog(h))); return progs[w] = null; }   // the CSS colours of that world still show
    const u = {}; for (const n of ['R', 'T', 'S', 'M', 'P']) u[n] = gl.getUniformLocation(p, n);
    return progs[w] = { p, u };
  }
  function size() {
    const w = innerWidth, h = innerHeight, k = Math.min(mobile() ? 1.25 : 1, Math.sqrt((mobile() ? 480e3 : 1e6) / (w * h))) * quality;
    cv.width = Math.max(2, w * k | 0); cv.height = Math.max(2, h * k | 0); gl.viewport(0, 0, cv.width, cv.height);
  }
  function draw() {
    const g = cur && build(cur); cv.style.visibility = g ? 'visible' : 'hidden'; if (!g) return;
    gl.useProgram(g.p); gl.uniform2f(g.u.R, cv.width, cv.height); gl.uniform1f(g.u.T, clock); gl.uniform1f(g.u.S, sc); gl.uniform2f(g.u.M, mx, my);
    gl.uniform3fv(g.u.P, taps.flatMap(([x, y, t]) => [x, y, t < 0 ? -1 : clock - t])); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const live = () => cur && FRAG[cur] && !document.hidden && !calm();
  function frame(now) {
    if (!live()) { run = false; return; }
    requestAnimationFrame(frame);
    const gap = now - last; if (gap < (window.holoBusy ? 62 : 28)) return; last = now; // gives way to the glass names
    // a slower phone gets a smaller picture rather than a stuttering one
    if (gap < 400) { slow = !window.holoBusy && gap > 48 ? slow + 1 : Math.max(0, slow - .5); if (slow > 14 && quality > .4) { quality *= .8; slow = 0; size(); } }
    clock += Math.min(gap, 100) / 1000; mx += (tx - mx) * .06; my += (ty - my) * .06;
    sc += (scrollY / Math.max(1, root.scrollHeight - innerHeight) - sc) * .12; draw();
  }
  function wake() { if (live()) { if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame); } } else if (cur) draw(); }
  size(); addEventListener('resize', () => { size(); draw(); });
  document.addEventListener('visibilitychange', wake);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2; } }, { passive: true });
  addEventListener('pointerdown', e => { taps[ti++ % 6] = [(e.clientX - innerWidth / 2) / innerHeight, .5 - e.clientY / innerHeight, clock]; }, { passive: true });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); for (const k in progs) delete progs[k]; for (const k in begun) delete begun[k]; cur = null; cv.style.visibility = 'hidden'; });
  return { show(w) { cur = FRAG[w] ? w : null; draw(); wake(); }, wake, ready, warm };
})();

/* ---------- choosing a world ---------- */
const madurai = () => { // the world that belongs to this hour in Madurai
  const h = (new Date().getUTCHours() + 5.5 + new Date().getUTCMinutes() / 60) % 24;
  return h < 4.5 ? 'vinmeen' : h < 8 ? 'vaigai' : h < 15 ? 'kulam' : h < 18 ? 'pattu' : h < 21.5 ? 'deepam' : 'vinmeen';
};
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
window.worldPick = [qs.get('w'), store.get('world')].find(w => WORLDS[w]) || 'auto';
window.worldNow = null;

function dress(w) {
  const W = WORLDS[w]; window.worldNow = w;
  root.dataset.w = w; root.classList.toggle('W', w !== 'royal');
  $('meta[name=theme-color]').content = W.c;
  window.petalCols = W.petals; window.noOrbs = w !== 'royal';
  const m = window.sceneMats; if (m) ['a', 'b', 'c'].forEach((k, i) => m.c[k].uniforms.uT.value.set(W.lotus[i]));
  music.raga(W.raga); worlds.show(w); window.wakeScene?.(3);
  $$('[data-world]').forEach(b => b.setAttribute('aria-pressed', b.dataset.world === worldPick));
  $$('.world-name').forEach(e => e.textContent = W.n);
  $$('.world-dot').forEach(e => e.style.backgroundImage = `url(assets/worlds/${w}.webp)`);
}
let asked = 0;
async function choose(pick, from) {
  worldPick = pick; store.set('world', pick); const w = pick === 'auto' ? madurai() : pick;
  if (w === worldNow) return dress(w);
  const turn = ++asked; from?.classList.add('busy'); await worlds.ready(w); from?.classList.remove('busy');
  if (turn !== asked) return; // the guest has already tapped another one
  if (!document.startViewTransition || calm()) { $('#worlds').hidePopover(); dress(w); return; }
  const b = from?.getBoundingClientRect(), x = b ? b.left + b.width / 2 : innerWidth / 2, y = b ? b.top + b.height / 2 : innerHeight / 2;
  root.classList.add('turning');
  const t = document.startViewTransition(() => { $('#worlds').hidePopover(); dress(w); });
  t.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px at ${x}px ${y}px)`] }, { duration: 1100, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  t.finished.finally(() => root.classList.remove('turning'));
  if (!document.body.classList.contains('shut')) { petals(18); music.bell(); }
}
{
  const tile = ([k, v]) => `<button type="button" data-world="${k}" title="${v.n}"><img src="assets/worlds/${k}.webp" alt="" width="240" height="300" loading="lazy"><span>${v.n}</span></button>`;
  const all = Object.entries(WORLDS).map(tile).join('');
  $('#doorworlds').innerHTML = all;
  $('#worldlist').innerHTML = all;
  $$('[data-world]').forEach(b => b.onclick = () => choose(b.dataset.world, b));
  $('#worlds').addEventListener('toggle', e => e.newState === 'open' && worlds.warm());
  $('#open').addEventListener('click', () => setTimeout(worlds.warm, 6000)); // get the other scenes ready quietly
  const mv = $('#move'), mark = () => mv.setAttribute('aria-checked', !calm());
  mv.onclick = () => { root.classList.toggle('calm'); store.set('motion', calm() ? 'off' : 'on'); mark(); worlds.wake(); window.wakeScene?.(3); };
  $('#motion').addEventListener('click', () => { store.set('motion', 'on'); mark(); worlds.wake(); });
  mark(); dress(worldPick === 'auto' ? madurai() : worldPick);
  setInterval(() => { if (worldPick === 'auto' && madurai() !== worldNow) choose('auto'); }, 60000);
}
