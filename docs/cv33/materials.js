// One material for the whole tank. Paint, wear and markings are worked out from the position on the tank (mm), so the CAD parts need no UV maps.
import * as THREE from 'three';
import { field, N, CELLS } from './noise.js';
const KIND = { plain: 0, patches: 1, bands: 2, splinter: 3 };
const HEAD = `
varying vec3 vP,vM;varying vec4 vW;uniform mat3 normalMatrix;
uniform highp sampler3D tN;uniform sampler2D tDrip,tMark;uniform int uKind,uCount,uPart;uniform vec3 uCol[4],uInk,uFlat,uMudC;uniform vec4 uShare,uShape;uniform vec3 uSeed;uniform float uLine,uUse,uOpen,uIn;uniform vec3 uLin,uLow;uniform float uFlagF,uFlagS;uniform vec2 uMR;
uniform vec4 w1,w2;uniform float w3;// uOpen 0..1 taken apart, uIn 1 = inside can be seen, uLin crew room walls, uLow engine room walls, w1 chips rust streaks grime, w2 dust mud polish soot, w3 fade
vec4 nz(vec3 q,float cell){return texture(tN,q/(cell*${CELLS}.));}
float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
const vec4 OFF=vec4(1e3);
vec4 lev(vec3 q){vec4 a=nz(q,uShape.x)+uShare;return mix(OFF*-1.,a,step(vec4(.5,1.5,2.5,3.5),vec4(float(uCount))));}
void top2(vec4 f,out int a,out int b){a=0;for(int i=1;i<4;i++)if(f[i]>f[a])a=i;b=a==0?1:0;for(int i=0;i<4;i++)if(i!=a&&f[i]>f[b])b=i;}
// colour of the pattern at q; d = mm to the border with the next colour
vec3 camo(vec3 q){
  if(uKind==0||uCount<2)return uCol[0];
  float px=length(fwidth(q))*.6+.2;vec3 p=vec3(q.xy,q.z/uShape.y)+uSeed;int a,b;float d;
  p+=nz(q+uSeed,26.).xyz*min(2.6,uShape.x*.01);
  if(uKind==1){p+=nz(p,uShape.x*.62).xyz*uShape.x*.1;vec4 f=lev(p);top2(f,a,b);float g=f[a]-f[b],e=uShape.x*.05;
    vec3 G=vec3(0.);for(int k=0;k<3;k++){vec3 o=vec3(0.);o[k]=e;vec4 r=lev(p+o);G[k]=r[a]-r[b]-g;}d=g*e/max(length(G),.075);}
  else if(uKind==2){float t=dot(p,vec3(.12,.86,.55))/uShape.x+nz(p,uShape.x*.9).x*.3+100.,i=floor(t),f=t-i;int n=uCount;a=int(mod(i,float(n)));b=int(mod(f<.5?i-1.:i+1.,float(n)));d=min(f,1.-f)*uShape.x*.8;}
  else{vec3 u=p/uShape.x,c=floor(u);float m=9.,s=9.;a=0;b=0;vec3 A,B;for(int k=0;k<27;k++){vec3 g=c+vec3(k%3,(k/3)%3,k/9)-1.;float D=length(h3(g+3.)+g-u);int ci=int(h1(g+11.)*float(uCount)*.9999);
      if(D<m){if(ci!=a){s=m;b=a;}m=D;a=ci;}else if(D<s&&ci!=a){s=D;b=ci;}}d=(s-m)*.5*uShape.x;if(s>8.)d=1e3;}
  vec3 c=mix(mix(uCol[a],uCol[b],.5),uCol[a],smoothstep(0.,max(uShape.z,px),d));
  if(uLine>0.)c=mix(uInk,c,smoothstep(uLine*.5-px,uLine*.5+px,d+nz(q,34.).w*uLine*.09));
  return c;}
vec4 mark(vec4 r,vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);return texture(tMark,r.xy+r.zw*u);} // r = place in the sheet, u = 0..1 from bottom left
// sheet cells, 4 x 2: 0 front number, 1 unit sign, 2 badge, 3 flag; 4 roof X, 5 small unit sign for the rear. q in mm.
vec4 cell(float i,vec2 u){return mark(vec4(mod(i,4.)*.25,i<4.?.5:0.,.25,.5),u);}
vec4 marks(vec3 q,vec3 n){vec4 m=vec4(0.);
  if(uPart==0){
    if(n.y<-.75&&q.y<300.)m=cell(0.,vec2((q.x-215.)/300.+.5,(q.z-430.)/300.+.5));
    if(n.y>.75&&q.y>2900.&&q.x<-255.)m=cell(5.,vec2((-q.x-340.)/215.+.5,(q.z-775.)/215.+.5));}
  else if(uPart==1){
    if(abs(n.x)>.7){float t=sign(q.x);if(q.z<985.){m=cell(1.,vec2(t*(q.y-1790.)/330.+.5,(q.z-843.)/330.+.5));if(m.a<.01&&uFlagS>.5)m=cell(3.,vec2(t*(q.y-1540.)/250.+.5,(q.z-838.)/250.+.5));}
      if(m.a<.01)m=cell(2.,vec2(t*(q.y-1570.)/215.+.5,(q.z-1082.)/215.+.5));}
    else if(n.z>.8&&q.z>1190.)m=cell(4.,vec2(q.x/620.+.5,(q.y-1778.)/-620.+.5));
    else if(n.z>.7&&n.y<-.2&&q.z<985.&&uFlagF>.5)m=cell(3.,vec2((q.x+250.)/300.+.5,(q.y-1190.)/300.+.5));}
  return m;}
vec4 drip(vec3 q,vec3 n){ // stains below the real rivets, drawn once into a sheet
  if(abs(n.x)>.62)return texture(tDrip,vec2((q.y+100.)*.35,2048.-(uPart==2?500.+(1050.-q.z)*.35:(1850.-q.z)*.35))/2048.);
  if(uPart<2&&abs(n.z)<.93)return texture(tDrip,vec2((q.x+1100.)*.35+(n.y>0.?1024.:0.),2048.-(860.+(1850.-q.z)*.35))/2048.);return vec4(0.);}
`;
const COLOR = `
  vec3 q=vec3(vP.x,-vP.z,vP.y)*1000.,gn=normalize(vM),n=vec3(gn.x,-gn.z,gn.y);
  bool inn=uPart>8||(vW.z>.3&&vW.z<.75);float ao=inn?mix(.03,1.,uIn)*mix(.16+.84*sqrt(vW.w),1.,uOpen*.5):mix(vW.w,max(vW.w,.8),uOpen*.7),eOut=vW.x*60.,eIn=vW.y*60.,riv=inn?0.:vW.z,px=length(fwidth(q));vec3 tilt=vec3(0.);float rough=.8,metal=0.,hill=clamp(n.z,0.,1.),wall=1.-abs(n.z);
  bool painted=uPart<5||inn;vec4 a1=nz(q,21.),a2=nz(q+90.,6.),a3=nz(q,150.),a4=nz(q,2.6);float fine=1.-smoothstep(1.2,5.,px),mid=1.-smoothstep(3.,14.,px);
  vec3 c=inn&&uPart<9?(uPart==1||q.y<2101.?uLin:uLow):uFlat;if(uUse>.5&&!inn)c=camo(q);
  bool tyre=false;if(uPart==4){float r=1e4;for(int i=0;i<7;i++){vec2 w=i==0?vec2(770.,155.):vec2(i==1?1045.:i==2?1280.:i==3?1810.:i==4?2035.:i==5?2310.:2555.,140.);r=min(r,distance(q.yz,w));}tyre=r>82.&&r<112.;if(tyre){c=vec3(.022,.021,.02)*(1.+.12*nz(q,60.).x);painted=false;rough=.88;}}
  // paint surface: rolled plate is nearly smooth
  tilt+=(a2.xyz*.02*mid+a4.xyz*.016*fine)*.8;rough+=a1.x*.03;c*=1.+a3.x*.025+a2.w*.012;
  if(painted&&!inn){c=mix(c,mix(vec3(dot(c,vec3(.3,.59,.11))),vec3(.62,.6,.54),.35),w3*clamp(.34+.16*a3.y+.22*hill,0.,.8));}
  vec4 m=inn?vec4(0.):marks(q,n);if(m.a>.002)c=mix(c,m.rgb,m.a*(1.-w3*.25*clamp(.5+a1.y,0.,1.)));
  vec4 dr=inn?vec4(0.):drip(q,n);
  // grime and rain
  float corner=exp(-eIn/7.);c*=1.-w1.w*clamp(corner*.55+(1.-ao)*.38+.1*a3.z*(1.-ao),0.,.85);
  float rain=inn?0.:clamp(nz(vec3(q.xy,q.z*.055)+40.,17.).x*.7+nz(vec3(q.xy,q.z*.09),6.5).y*.5-.25+a3.w*.35,0.,1.)*smoothstep(.25,.7,wall);c=mix(c,c*vec3(.5,.46,.4),clamp((rain*.75+dr.g*.8)*w1.z,0.,.8));
  // chips: outward edges and rivet heads first, then scattered flakes
  vec3 rustA=vec3(.19,.075,.03),rustB=vec3(.075,.036,.022),rust=mix(rustA,rustB,clamp(.5+a1.z*.5+a2.y*.25,0.,1.));
  float e=mix(eOut,min(eOut,3.5),step(.5,riv)),reach=w1.x*w1.x*13.+w1.x*4.,edge=reach*(.75+.55*a1.x+.45*a2.x+.3*a3.y)-e;
  float fl=(a1.w*.8+a2.z*.55+a3.x*.5)-mix(3.1,1.25,w1.x),chip=max(smoothstep(-.4-px*.4,.5+px*.4,edge),smoothstep(0.,.12+px*.02,fl))*step(.004,w1.x)*(inn?.5:1.),deep=max(smoothstep(.6,1.8+px,edge),smoothstep(.12,.3,fl))*chip;
  if(painted){vec3 steel=vec3(.17,.16,.15),prime=mix(c*.45,vec3(.24,.17,.11),.55);float oxid=clamp(w1.y*1.25+a1.z*.25,0.,1.);
    c=mix(c,prime,chip);c=mix(c,mix(steel,rust,oxid),deep);metal=mix(metal,.75*(1.-oxid),deep);rough=mix(rough,mix(.42,.9,oxid),deep);
    float stain=clamp(dr.r*1.1+corner*.5*clamp(.3+a1.y,0.,1.)*wall+exp(-max(-edge,0.)/6.)*.3*step(.05,w1.x),0.,1.)*w1.y;c=mix(c,rust*1.25,clamp(stain,0.,.82));
    if(inn){metal=mix(uMR.x,metal,deep);rough=mix(uMR.y+a1.x*.03,rough,deep);c=mix(c,c*vec3(.45,.4,.33),clamp(w1.w*(.16+.11*a3.x+.1*a1.y),0.,.5));}
    float bare=inn?0.:smoothstep(.35-w1.y*1.6,1.1-w1.y*1.6,-1.15+a3.z*.6+a1.x*.4+(1.-ao)*.5)*smoothstep(.55,1.,w1.y);c=mix(c,rust*(1.1+.35*a2.x),bare*.9);rough=mix(rough,.92,bare);metal*=1.-bare;}
  else if(uPart==5||uPart==7){ // tracks and springs: bare steel
    rust=mix(rustA,rustB,clamp(.5+a3.z*.2+a1.z*.13+a2.y*.12+a4.x*.12,0.,1.));c=mix(c*(.9+.05*a1.x+.05*a2.x),rust*1.3,clamp(.12+w1.y*(.62+.12*a3.y+.08*a1.z+.08*a2.z),0.,1.));metal=.35*(1.-w1.y);rough=.78;
    if(uPart==5){float up=smoothstep(7.*w2.z+1.5,.5,e-a1.x*1.6)+.35*smoothstep(26.,4.,e)*clamp(a1.y+.4,0.,1.);up=clamp(up*w2.z*1.15,0.,1.);c=mix(c,vec3(.42,.405,.38),up);metal=mix(metal,.95,up);rough=mix(rough,.34,up);}}
  else if(uPart==6){metal=.8;rough=.4+a2.x*.04;c=mix(c,vec3(.33,.32,.31),smoothstep(4.*w1.x+.2,0.,e)*w1.x);c=mix(c,rust,clamp(w1.y*w1.y*(.6+.4*a1.x),0.,1.));metal*=1.-w1.y*w1.y;rough=mix(rough,.9,w1.y*w1.y);}
  else if(uPart==8){c=mix(c,rust*1.5,clamp(.1+w1.y*.75+a1.x*.15*w1.y,0.,1.));c=mix(c,vec3(.02),clamp(w2.w*(.35+.3*a3.x+.7*smoothstep(2650.,3120.,q.y)),0.,.93));rough=.92;}
  if(uPart==4&&distance(q.yz,vec2(243.,452.))>188.&&q.y<500.){float up=smoothstep(8.*w2.z+1.,.5,e-a1.x)*w2.z;c=mix(c,vec3(.4,.385,.36),up);metal=mix(metal,.95,up);rough=mix(rough,.35,up);}
  if(uPart==0&&!inn){float s=exp(-length((vec3(abs(q.x),q.yz)-vec3(530.,3060.,790.))*vec3(1.,.6,.8))/120.);c=mix(c,vec3(.018),clamp(s*w2.w*1.5+s*a3.x*.2*w2.w,0.,.88));}
  // dust, then mud rising from the ground
  float du=w2.x*clamp(.2+.5*hill+.16*a3.y+.12*a1.x+corner*.3+.35*smoothstep(950.,200.,q.z),0.,.9);if(uPart==5||uPart==4)du*=.75;if(inn)du*=.35*uIn;c=mix(c,uMudC*(1.05+.08*a3.x),du*.85);rough=mix(rough,.95,du);metal*=1.-du;
  float low=uPart==5?300.:uPart==4?170.:uPart==2?150.:0.,line=mix(-260.,560.,w2.y)+low,h=q.z+a3.x*75.+nz(vec3(q.xy,q.z*.35),60.).y*55.,k=(line-h)/190.;
  float mud=inn?0.:smoothstep(-.12,.12+px*.01,k+a1.x*.16+a2.x*.13+a4.x*.05-.25)*step(.004,w2.y);
  float sp=smoothstep(1.75,1.95,a2.x+a2.w*.35+a1.y*.5-(h-line)/520.)*step(.004,w2.y)*step(q.z,line+750.);if(!inn)mud=max(mud,sp*.9);if(uPart==5)mud*=smoothstep(1.,7.,e)*.85+.1;
  if(mud>.002){float wet=clamp(k*.32,0.,1.);vec3 mc=uMudC*mix(1.05,.66,wet)*(1.+.045*a3.y+.035*a1.x+.035*a2.y+.03*a4.y);c=mix(c,mc,mud*mix(.8,.97,smoothstep(0.,1.2,k)));rough=mix(rough,.97,mud);metal*=1.-mud;tilt+=(a2.xyz*.07*mid+a1.yzw*.05+a4.xyz*.05*fine)*mud;}
  tilt=vec3(tilt.x,tilt.z,-tilt.y);diffuseColor.rgb=max(c,vec3(.004));`;
export function makeShared() { const v = field(), h = new Uint16Array(v.length); for (let i = 0; i < v.length; i++) h[i] = THREE.DataUtils.toHalfFloat(v[i]);
  const t = new THREE.Data3DTexture(h, N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true;
  return { tN: { value: t }, tDrip: { value: null }, tMark: { value: null }, uKind: { value: 0 }, uCount: { value: 1 }, uCol: { value: [0, 1, 2, 3].map(() => new THREE.Color()) }, uInk: { value: new THREE.Color() }, uMudC: { value: new THREE.Color() }, uShare: { value: new THREE.Vector4() }, uShape: { value: new THREE.Vector4(500, 1, 0, 0) }, uSeed: { value: new THREE.Vector3() }, uLine: { value: 0 }, w1: { value: new THREE.Vector4() }, w2: { value: new THREE.Vector4() }, w3: { value: 0 }, uOpen: { value: 0 }, uIn: { value: 0 }, uLow: { value: new THREE.Color() }, uFlagF: { value: 0 }, uFlagS: { value: 0 }, uLin: { value: new THREE.Color() } }; }
export const PART = { hull: 0, casemate: 1, running: 2, fender: 3, mount: 3, guns: 3, grille: 3, rail: 3, wheels: 4, tracks: 5, silencer: 8, floor: 9, fit: 9, seats: 9, tank: 9, mgs: 9, ammo: 9, racks: 9, block: 9, copper: 9, pipes: 9, hoses: 9, radiator: 9, electric: 9, gear: 9, brakes: 9 };
const MR = { seats: [0, .75], mgs: [.6, .42], ammo: [.2, .55], tank: [0, .6], block: [.5, .55], copper: [.7, .45], pipes: [.3, .85], hoses: [0, .85], radiator: [.35, .5], electric: [.2, .45], gear: [.4, .5], brakes: [.6, .5] }; // metal, rough
export function makeMaterial(shared, part) { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .8 }), u = m.userData.u = { uFlat: { value: new THREE.Color('#b08d42') }, uUse: { value: 0 }, uPart: { value: PART[part] }, uMR: { value: new THREE.Vector2(...(MR[part] ?? [0, .7])) } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, shared, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _wear;varying vec3 vP,vM;varying vec4 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vM=normal;vW=_wear;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <color_fragment>', COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough,.06,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(metal,0.,1.);').replace('#include <normal_fragment_maps>', 'normal=normalize(normal+normalMatrix*tilt);')
      .replace('#include <aomap_fragment>', `float NV=saturate(dot(normal,normalize(vViewPosition))),oc=mix(.1,1.,smoothstep(0.,.85,ao));reflectedLight.indirectDiffuse*=oc*mix(vec3(1.),1.+c*.6,1.-ao);reflectedLight.indirectSpecular*=saturate(pow(NV+ao,exp2(-8.*roughnessFactor-1.))-1.+ao)*oc;`); };
  m.customProgramCacheKey = () => 'cv33'; return m; }
export function setCamo(sh, c) { sh.uKind.value = KIND[c.kind]; sh.uCount.value = c.cols.length; c.cols.forEach((h, i) => sh.uCol.value[i].set(h)); const v = [0, 1, 2, 3].map((i) => ((c.share[i] ?? .5) - .5) * 2.6); sh.uShare.value.set(...v); sh.uShape.value.set(c.size, c.stretch, c.soft, 0); sh.uLine.value = c.line; sh.uInk.value.set(c.ink); const r = (k) => { const x = Math.sin(c.seed * 127.1 + k * 311.7) * 43758.5453; return (x - Math.floor(x)) * 9000; }; sh.uSeed.value.set(r(1), r(2), r(3)); }
export function setWear(sh, w, mud) { sh.w1.value.set(w.chips, w.rust, w.streaks, w.grime); sh.w2.value.set(w.dust, w.mud, w.polish, w.soot); sh.w3.value = w.fade; sh.uMudC.value.set(mud); }
export function dripTexture(rivets) { // red = rust runs, green = dirt runs. Scale .35 px per mm ; the areas match drip() above.
  const c = document.createElement('canvas'); c.width = c.height = 2048; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 2048); g.globalCompositeOperation = 'lighter'; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const run = (x, y, max, lo, hi) => { if (y < lo || y > hi) return; const k = r(); for (const [col, on, len, w] of [['255,0,0', k < .55, 14 + r() * r() * 62, 3.2 + r() * 3], ['0,255,0', r() < .75, 18 + r() * 80, 4 + r() * 4]]) { if (!on) continue; const L = Math.min(len, hi - y), a = .35 + r() * .5, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(.25, `rgba(${col},${a * .6})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * .4, y + L * .6, x + (r() - .5) * 2, y + L); g.quadraticCurveTo(x + w * .4, y + L * .6, x + w / 2, y); g.fill();
      if (col[0] === '2') { const h = g.createRadialGradient(x, y, 1, x, y, 7.5); h.addColorStop(0, `rgba(${col},${a * .7})`); h.addColorStop(1, `rgba(${col},0)`); g.fillStyle = h; g.fillRect(x - 8, y - 8, 16, 16); } } };
  for (const [x, y, z, nx, ny, nz] of [...rivets.hull, ...rivets.casemate]) { if (Math.abs(nx) > .62) { if (x > 0) run((y + 100) * .35, (1850 - z) * .35, 0, 0, 495); } else if (Math.abs(nz) < .93) run((x + 1100) * .35 + (ny > 0 ? 1024 : 0), 860 + (1850 - z) * .35, 0, 860, 1350); }
  for (const [x, y, z, nx] of rivets.running) if (x > 0 && nx > .62) run((y + 100) * .35, 500 + (1050 - z) * .35, 0, 500, 840);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; }
const FONT = '"Bahnschrift","DIN Alternate","DIN Condensed","Arial Narrow",sans-serif', STENCIL = '"Stencil","Bahnschrift","Arial Narrow",sans-serif';
// one 512 px square of the sheet each, drawn around its middle
const disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const shield = (g, k) => { g.beginPath(); g.moveTo(-200 * k, -190 * k); g.quadraticCurveTo(0, -245 * k, 200 * k, -190 * k); g.quadraticCurveTo(215 * k, 90 * k, 0, 235 * k); g.quadraticCurveTo(-215 * k, 90 * k, -200 * k, -190 * k); g.closePath(); };
const ram = (g) => { // simplified after the badge on the Australian tank: ram's head on red and blue
  g.fillStyle = '#c79b45'; shield(g, 1); g.fill(); g.save(); shield(g, .88); g.clip(); g.fillStyle = '#3f8fc4'; g.fillRect(-256, -256, 512, 512); g.fillStyle = '#c4201d'; g.beginPath(); g.moveTo(-256, -200); g.lineTo(256, 210); g.lineTo(256, 256); g.lineTo(-256, 256); g.fill(); g.restore();
  g.fillStyle = '#1b1a18'; g.beginPath(); g.moveTo(10, -90); g.lineTo(98, -92); g.lineTo(70, 40); g.lineTo(20, 60); g.fill();
  g.fillStyle = '#c79b45'; g.beginPath(); g.moveTo(-112, -98); g.quadraticCurveTo(-60, -140, 20, -112); g.quadraticCurveTo(60, -60, 28, 10); g.lineTo(14, 92); g.lineTo(-24, 100); g.lineTo(-84, 62); g.quadraticCurveTo(-100, -20, -112, -98); g.fill();
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(60, -78 + i * 33); g.quadraticCurveTo(130, -92 + i * 32, 172 - Math.abs(i - 2) * 9, -76 + i * 33); g.quadraticCurveTo(130, -58 + i * 32, 60, -50 + i * 33); g.fill(); }
  g.lineWidth = 26; g.lineCap = 'round'; g.strokeStyle = '#1b1a18'; g.beginPath(); g.arc(14, -34, 54, -2.5, 1.7); g.stroke(); g.lineWidth = 15; g.strokeStyle = '#c79b45'; g.beginPath(); g.arc(14, -34, 38, -2.3, 1.6); g.stroke(); g.fillStyle = '#1b1a18'; g.beginPath(); g.ellipse(-56, 6, 13, 6, .7, 0, 7); g.fill(); };
const club = (g) => { g.beginPath(); g.ellipse(0, 0, 108, 132, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; disc(g, 0, -46, 38); disc(g, -43, 18, 38); disc(g, 43, 18, 38); g.beginPath(); g.moveTo(-9, -20); g.lineTo(9, -20); g.quadraticCurveTo(8, 60, 30, 92); g.lineTo(-30, 92); g.quadraticCurveTo(-8, 60, -9, -20); g.fill(); g.globalCompositeOperation = 'source-over'; };
export function markSheet() { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const g = c.getContext('2d');
  t.userData.draw = (m) => { g.clearRect(0, 0, 2048, 1024); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const at = (i, fn) => { g.save(); g.beginPath(); g.rect(i % 4 * 512 + 2, (i / 4 | 0) * 512 + 2, 508, 508); g.clip(); g.translate(i % 4 * 512 + 256, (i / 4 | 0) * 512 + 256); fn(); g.restore(); };
    const text = (s, y0, h, w, col, font = FONT) => { if (!s) return; let f = h; const set = () => g.font = `700 ${f}px ${font}`; set(); while (g.measureText(s).width > w && f > 40) { f -= 6; set(); } const b = g.measureText(s), y = (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2; g.fillStyle = col; g.fillText(s, 0, y0 + y); };
    const unit = (tall) => { const nc = m.numc === 'block' ? m.block : m.paint;
      if (m.unit === 'block') { const W = 322, H = tall ? 240 : 202, y = tall ? 0 : -42, n = m.bars, w = 27; g.fillStyle = m.block; g.fillRect(-W / 2, y, W, H); g.fillStyle = '#e9e6dc'; for (let i = 1; i <= n; i++) g.fillRect(-W / 2 + (W - n * w) / (n + 1) * i + w * (i - 1), y, w, H); text(m.number, tall ? -88 : -124, 176, 420, nc); }
      if (m.unit === 'plain') text(m.number, 0, 330, 470, m.paint);
      if (m.unit === 'arch') { g.strokeStyle = m.paint; g.lineWidth = 17; g.lineCap = 'butt'; g.beginPath(); g.moveTo(-150, 92); g.bezierCurveTo(-150, -40, -105, -122, -34, -128); g.moveTo(34, -128); g.bezierCurveTo(105, -122, 150, -40, 150, 92); g.moveTo(-159, 96); g.lineTo(159, 96); g.stroke(); text(m.number, -14, 168, 190, m.paint); }
      if (m.unit === 'club') { g.fillStyle = m.paint; club(g); } };
    at(0, () => text(m.hull, 0, 210, 490, m.paint, STENCIL)); at(1, () => unit(false)); at(5, () => { if (m.rear) unit(true); });
    at(2, () => { if (m.badge === 'ram') ram(g); });
    at(4, () => { if (!m.roof) return; g.fillStyle = '#e9e6dc'; disc(g, 0, 0, 236); g.strokeStyle = '#171717'; g.lineWidth = 60; g.beginPath(); for (const k of [-1, 1]) { g.moveTo(-160 * k, -160); g.lineTo(160 * k, 160); } g.stroke(); });
    at(3, () => { if (m.flag === 'none') return; const R = '#a5251f', x = -225, w = 450, y = -150, h = 300; if (m.flag === 'italy') { ['#2f6b41', '#e9e6dc', R].forEach((c, i) => { g.fillStyle = c; g.fillRect(x + i * w / 3, y, w / 3 + 1, h); }); return; } let o = y; for (const [c, k] of m.flag === 'spain' ? [[R, .25], ['#e0b020', .5], [R, .25]] : [[R, 1 / 3], ['#e0b020', 1 / 3], ['#4d2f62', 1 / 3]]) { g.fillStyle = c; g.fillRect(x, o, w, k * h + 1); o += k * h; } }); t.needsUpdate = true; }; return t; }
