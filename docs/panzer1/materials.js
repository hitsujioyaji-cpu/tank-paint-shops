// One material for the whole tank. Paint, wear and markings are worked out from the position on the tank (mm), so the CAD parts need no UV maps.
import * as THREE from 'three';
import { field, N, CELLS } from './noise.js';
const KIND = { plain: 0, patches: 1, bands: 2, splinter: 3 };
const HEAD = `
varying vec3 vP,vM;varying vec4 vW;uniform mat3 normalMatrix;
uniform highp sampler3D tN;uniform sampler2D tDrip,tMark;uniform int uKind,uCount,uPart;uniform vec3 uCol[4],uInk,uFlat,uMudC;uniform vec4 uShare,uShape;uniform vec3 uSeed;uniform float uLine,uUse,uOpen,uIn;uniform vec4 uOpt;uniform vec3 uMarkC,uLin,uLow;uniform vec2 uMR;
uniform vec4 w1,w2;uniform float w3;// uOpen 0..1 taken apart, uIn 1 = inside can be seen, uOpt chequered ring and white deck panel, uMarkC marking paint, uLin and uLow inside wall colours, w1 chips rust streaks grime, w2 dust mud polish soot, w3 fade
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
// sheet: top row cross, side sign, turret number, front sign; bottom row hull number, flag, roof cross, unit sign. q in mm.
vec4 cell(float i,vec2 u){return mark(vec4(mod(i,4.)*.25,i<4.?.5:0.,.25,.5),u);}
vec4 marks(vec3 q,vec3 n){vec4 m=vec4(0.);float s=sign(q.x);
  if(uPart==0){
    if(n.y<-.75&&q.y>1440.&&q.y<1600.&&q.x<110.){m=cell(3.,vec2((q.x+250.)/232.+.5,(q.z-1265.)/217.+.5));if(m.a<.01)m=cell(7.,vec2((q.x+490.)/120.+.5,(q.z-1205.)/112.+.5));}
    if(abs(n.x)>.8&&q.z>1010.&&q.y>1700.&&q.y<2420.)m=cell(1.,vec2(s*(q.y-2085.)/232.+.5,(q.z-1262.)/217.+.5));
    if(n.z>.85&&q.y<1465.)m=cell(4.,vec2((q.x+330.)/330.+.5,(q.y-1290.)/-308.+.5));
    if(n.y>.2&&q.y>2590.&&q.y<2760.&&abs(q.x)<420.)m=cell(4.,vec2(-q.x/220.+.5,(q.z-1328.)/130.+.5));
    if(n.y>.8&&q.y>3600.){m=cell(0.,vec2((-q.x+330.)/200.+.5,(q.z-880.)/200.+.5));if(m.a<.01)m=cell(7.,vec2((-q.x-330.)/130.+.5,(q.z-880.)/130.+.5));}
    if(uOpt.y>.5&&n.z>.8&&q.y>2760.&&max(abs(q.x)/250.,abs(q.y-3010.)/230.)<1.)m=vec4(uMarkC,1.);}
  else if(uPart==1){vec2 r=q.xy-vec2(-214.,1975.);
    if(n.z>.85&&q.z>1650.)m=cell(6.,vec2(r.x/560.+.5,(r.y-140.)/-560.+.5));
    else if(abs(n.z)<.5){float a=atan(r.y,abs(r.x)),t=sign(r.x);m=cell(2.,vec2(t*(a-.545)*560./250.+.5,(q.z-1563.)/240.+.5));if(m.a<.01&&r.y>0.)m=cell(5.,vec2(-r.x/200.+.5,(q.z-1563.)/200.+.5));
      if(uOpt.x>.5&&r.y>-430.&&q.z>1428.&&q.z<1532.){float k=atan(r.y,r.x)*560./52.,j=floor((q.z-1428.)/52.);if(mod(floor(k)+j,2.)<.5)m=vec4(uMarkC,1.);}}}
  return m;}
vec4 drip(vec3 q,vec3 n){ // stains below the real rivets, drawn once into a sheet
  if(uPart==1){float a=atan(q.x+214.,-(q.y-1975.))/6.2831853+.5;return texture(tDrip,vec2(a,1.-(1370.+(1900.-q.z)*.4)/2048.));}
  if(abs(n.x)>.62)return texture(tDrip,vec2((q.y+100.)*.35,2048.-(uPart==2?500.+(1050.-q.z)*.35:(1850.-q.z)*.35))/2048.);
  if(uPart==0&&abs(n.z)<.87)return texture(tDrip,vec2((q.x+1100.)*.35+(n.y>0.?1024.:0.),2048.-(860.+(1850.-q.z)*.35))/2048.);return vec4(0.);}
`;
const COLOR = `
  vec3 q=vec3(vP.x,-vP.z,vP.y)*1000.,gn=normalize(vM),n=vec3(gn.x,-gn.z,gn.y);
  bool inn=uPart>8||(vW.z>.3&&vW.z<.75);float ao=inn?mix(.03,1.,uIn)*mix(.16+.84*sqrt(vW.w),1.,uOpen*.5):mix(vW.w,max(vW.w,.8),uOpen*.7),eOut=vW.x*60.,eIn=vW.y*60.,riv=inn?0.:vW.z,px=length(fwidth(q));vec3 tilt=vec3(0.);float rough=.8,metal=0.,hill=clamp(n.z,0.,1.),wall=1.-abs(n.z);
  bool painted=uPart<5||inn;vec4 a1=nz(q,21.),a2=nz(q+90.,6.),a3=nz(q,150.),a4=nz(q,2.6);float fine=1.-smoothstep(1.2,5.,px),mid=1.-smoothstep(3.,14.,px);
  vec3 c=inn&&uPart<9?(uPart==1||(q.z>952.&&q.y<2712.)?uLin:uLow):uFlat;if(uUse>.5&&!inn)c=camo(q);
  bool tyre=false;if(uPart==4){vec2 p=q.yz;float r=min(min(distance(p,vec2(1025.,304.)),distance(p,vec2(1570.,304.))),min(distance(p,vec2(2220.,304.)),distance(p,vec2(2790.,304.))));tyre=(r>219.&&r<275.)||(distance(p,vec2(3505.,351.))>269.&&q.y>3180.)||min(min(distance(p,vec2(1267.,713.)),distance(p,vec2(1896.,713.))),distance(p,vec2(2529.,713.)))<87.&&min(min(distance(p,vec2(1267.,713.)),distance(p,vec2(1896.,713.))),distance(p,vec2(2529.,713.)))>70.;if(tyre){c=vec3(.022,.021,.02)*(1.+.12*nz(q,60.).x);painted=false;rough=.88;}}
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
    if(inn){metal=mix(uMR.x,metal,deep);rough=mix(uMR.y+a1.x*.03,rough,deep);c=mix(c,c*vec3(.45,.4,.33),clamp(w1.w*(.18+.22*a3.x+.2*a1.y),0.,.7));}
    float bare=inn?0.:smoothstep(.35-w1.y*1.6,1.1-w1.y*1.6,-1.15+a3.z*.6+a1.x*.4+(1.-ao)*.5)*smoothstep(.55,1.,w1.y);c=mix(c,rust*(1.1+.35*a2.x),bare*.9);rough=mix(rough,.92,bare);metal*=1.-bare;}
  else if(uPart==5||uPart==7){ // tracks and springs: bare steel
    rust=mix(rustA,rustB,clamp(.5+a3.z*.2+a1.z*.13+a2.y*.12+a4.x*.12,0.,1.));c=mix(c*(.9+.05*a1.x+.05*a2.x),rust*1.3,clamp(.12+w1.y*(.62+.12*a3.y+.08*a1.z+.08*a2.z),0.,1.));metal=.35*(1.-w1.y);rough=.78;
    if(uPart==5){float up=smoothstep(7.*w2.z+1.5,.5,e-a1.x*1.6)+.35*smoothstep(26.,4.,e)*clamp(a1.y+.4,0.,1.);up=clamp(up*w2.z*1.15,0.,1.);c=mix(c,vec3(.42,.405,.38),up);metal=mix(metal,.95,up);rough=mix(rough,.34,up);}}
  else if(uPart==6){metal=.8;rough=.4+a2.x*.04;c=mix(c,vec3(.33,.32,.31),smoothstep(4.*w1.x+.2,0.,e)*w1.x);c=mix(c,rust,clamp(w1.y*w1.y*(.6+.4*a1.x),0.,1.));metal*=1.-w1.y*w1.y;rough=mix(rough,.9,w1.y*w1.y);}
  else if(uPart==8){c=mix(c,rust*1.5,clamp(.1+w1.y*.75+a1.x*.15*w1.y,0.,1.));c=mix(c,vec3(.02),clamp(w2.w*(.35+.3*a3.x+.7*smoothstep(2900.,3900.,q.y)),0.,.93));rough=.92;}
  if(uPart==4&&distance(q.yz,vec2(455.,526.))>262.&&q.y<800.){float up=smoothstep(8.*w2.z+1.,.5,e-a1.x)*w2.z;c=mix(c,vec3(.4,.385,.36),up);metal=mix(metal,.95,up);rough=mix(rough,.35,up);}
  if((uPart==0||uPart==3)&&!inn){float s=exp(-length((q-vec3(sign(q.x)*890.,3860.,1100.))*vec3(1.,.5,.8))/170.);c=mix(c,vec3(.018),clamp(s*w2.w*1.5+s*a3.x*.2*w2.w,0.,.88));}
  // dust, then mud rising from the ground
  float du=w2.x*clamp(.2+.5*hill+.16*a3.y+.12*a1.x+corner*.3+.35*smoothstep(1500.,300.,q.z),0.,.9);if(uPart==5||uPart==4)du*=.75;if(inn)du*=.35*uIn;c=mix(c,uMudC*(1.05+.08*a3.x),du*.85);rough=mix(rough,.95,du);metal*=1.-du;
  float low=uPart==5||uPart==4?430.:uPart==2?230.:0.,line=mix(-330.,820.,w2.y)+low,h=q.z+a3.x*75.+nz(vec3(q.xy,q.z*.35),60.).y*55.,k=(line-h)/190.;
  float mud=inn?0.:smoothstep(-.12,.12+px*.01,k+a1.x*.16+a2.x*.13+a4.x*.05-.25)*step(.004,w2.y);
  float sp=smoothstep(1.75,1.95,a2.x+a2.w*.35+a1.y*.5-(h-line)/520.)*step(.004,w2.y)*step(q.z,line+750.);if(!inn)mud=max(mud,sp*.9);if(uPart==5)mud*=smoothstep(1.,7.,e)*.85+.1;
  if(mud>.002){float wet=clamp(k*.32,0.,1.);vec3 mc=uMudC*mix(1.05,.66,wet)*(1.+.045*a3.y+.035*a1.x+.035*a2.y+.03*a4.y);c=mix(c,mc,mud*mix(.8,.97,smoothstep(0.,1.2,k)));rough=mix(rough,.97,mud);metal*=1.-mud;tilt+=(a2.xyz*.07*mid+a1.yzw*.05+a4.xyz*.05*fine)*mud;}
  tilt=vec3(tilt.x,tilt.z,-tilt.y);diffuseColor.rgb=max(c,vec3(.004));`;
export function makeShared() { const v = field(), h = new Uint16Array(v.length); for (let i = 0; i < v.length; i++) h[i] = THREE.DataUtils.toHalfFloat(v[i]);
  const t = new THREE.Data3DTexture(h, N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true;
  return { tN: { value: t }, tDrip: { value: null }, tMark: { value: null }, uKind: { value: 0 }, uCount: { value: 1 }, uCol: { value: [0, 1, 2, 3].map(() => new THREE.Color()) }, uInk: { value: new THREE.Color() }, uMudC: { value: new THREE.Color() }, uShare: { value: new THREE.Vector4() }, uShape: { value: new THREE.Vector4(500, 1, 0, 0) }, uSeed: { value: new THREE.Vector3() }, uLine: { value: 0 }, w1: { value: new THREE.Vector4() }, w2: { value: new THREE.Vector4() }, w3: { value: 0 }, uOpen: { value: 0 }, uIn: { value: 0 }, uOpt: { value: new THREE.Vector4() }, uMarkC: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uLin: { value: new THREE.Color() } }; }
export const PART = { hull: 0, turret: 1, running: 2, fender: 3, cage: 3, trough: 3, wheels: 4, tracks: 5, gun: 6, tools: 7, silencer: 8, floor: 9, fit: 9, seats: 9, ammo: 9, radio: 9, cyl: 9, crank: 9, air: 9, pipes: 9, gear: 9, fans: 9, tanks: 9 };
const MR = { seats: [0, .55], ammo: [.5, .45], radio: [0, .5], cyl: [.45, .5], crank: [.45, .5], air: [.2, .5], pipes: [.3, .85], gear: [.4, .5], fans: [.3, .55], tanks: [0, .6] }; // metal, rough
export function makeMaterial(shared, part) { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .8 }), u = m.userData.u = { uFlat: { value: new THREE.Color('#b08d42') }, uUse: { value: 0 }, uPart: { value: PART[part] }, uMR: { value: new THREE.Vector2(...(MR[part] ?? [0, .7])) } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, shared, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _wear;varying vec3 vP,vM;varying vec4 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vM=normal;vW=_wear;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <color_fragment>', COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough,.06,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(metal,0.,1.);').replace('#include <normal_fragment_maps>', 'normal=normalize(normal+normalMatrix*tilt);')
      .replace('#include <aomap_fragment>', `float NV=saturate(dot(normal,normalize(vViewPosition))),oc=mix(.1,1.,smoothstep(0.,.85,ao));reflectedLight.indirectDiffuse*=oc*mix(vec3(1.),1.+c*.6,1.-ao);reflectedLight.indirectSpecular*=saturate(pow(NV+ao,exp2(-8.*roughnessFactor-1.))-1.+ao)*oc;`); };
  m.customProgramCacheKey = () => 'panzer1'; return m; }
export function setCamo(sh, c) { sh.uKind.value = KIND[c.kind]; sh.uCount.value = c.cols.length; c.cols.forEach((h, i) => sh.uCol.value[i].set(h)); const v = [0, 1, 2, 3].map((i) => ((c.share[i] ?? .5) - .5) * 2.6); sh.uShare.value.set(...v); sh.uShape.value.set(c.size, c.stretch, c.soft, 0); sh.uLine.value = c.line; sh.uInk.value.set(c.ink); const r = (k) => { const x = Math.sin(c.seed * 127.1 + k * 311.7) * 43758.5453; return (x - Math.floor(x)) * 9000; }; sh.uSeed.value.set(r(1), r(2), r(3)); }
export function setWear(sh, w, mud) { sh.w1.value.set(w.chips, w.rust, w.streaks, w.grime); sh.w2.value.set(w.dust, w.mud, w.polish, w.soot); sh.w3.value = w.fade; sh.uMudC.value.set(mud); }
export function dripTexture(rivets) { // red = rust runs, green = dirt runs. Scale .35 px per mm (turret .4); the four areas match drip() above.
  const c = document.createElement('canvas'); c.width = c.height = 2048; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 2048); g.globalCompositeOperation = 'lighter'; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const run = (x, y, max, lo, hi) => { if (y < lo || y > hi) return; const k = r(); for (const [col, on, len, w] of [['255,0,0', k < .55, 14 + r() * r() * 62, 3.2 + r() * 3], ['0,255,0', r() < .75, 18 + r() * 80, 4 + r() * 4]]) { if (!on) continue; const L = Math.min(len, hi - y), a = .35 + r() * .5, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(.25, `rgba(${col},${a * .6})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * .4, y + L * .6, x + (r() - .5) * 2, y + L); g.quadraticCurveTo(x + w * .4, y + L * .6, x + w / 2, y); g.fill();
      if (col[0] === '2') { const h = g.createRadialGradient(x, y, 1, x, y, 7.5); h.addColorStop(0, `rgba(${col},${a * .7})`); h.addColorStop(1, `rgba(${col},0)`); g.fillStyle = h; g.fillRect(x - 8, y - 8, 16, 16); } } };
  for (const [x, y, z, nx, ny, nz] of rivets.hull) { if (Math.abs(nx) > .62) { if (x > 0) run((y + 100) * .35, (1850 - z) * .35, 0, 0, 495); } else if (Math.abs(nz) < .87) run((x + 1100) * .35 + (ny > 0 ? 1024 : 0), 860 + (1850 - z) * .35, 0, 860, 1350); }
  for (const [x, y, z, nx] of rivets.running) if (x > 0 && nx > .62) run((y + 100) * .35, 500 + (1050 - z) * .35, 0, 500, 840);
  for (const [x, y, z] of rivets.turret) { const a = Math.atan2(x + 214, -(y - 1975)) / Math.PI / 2 + .5; run(a * 2048, 1370 + (1900 - z) * .4, 0, 1370, 1690); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; }
const FONT = '"Bahnschrift","DIN Alternate","DIN Condensed","Arial Narrow",sans-serif', OCHRE = '#c9a43a';
// one 512 px square of the sheet each, drawn around its middle
const plus = (g, a, w) => { g.beginPath(); for (const [x, y] of [[-w, -a], [w, -a], [w, -w], [a, -w], [a, w], [w, w], [w, a], [-w, a], [-w, w], [-a, w], [-a, -w], [-w, -w]]) g.lineTo(x, y); g.closePath(); };
const corners = (g, a, w, t) => { g.lineWidth = t; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(w + t / 2, -a); g.lineTo(w + t / 2, -w - t / 2); g.lineTo(a, -w - t / 2); g.stroke(); g.rotate(Math.PI / 2); } }; // open cross: four white angles, arm ends open
const cross = (g, kind) => { g.save(); if (kind === 'solid' || kind === 'yellow') { g.fillStyle = '#e9e6dc'; plus(g, 236, 66); g.fill(); if (kind === 'yellow') { g.fillStyle = OCHRE; plus(g, 214, 44); g.fill(); } } else if (kind === 'open' || kind === 'black') { if (kind === 'black') { g.fillStyle = '#151515'; plus(g, 236, 60); g.fill(); } g.strokeStyle = '#e9e6dc'; corners(g, 236, 60, 30); } g.restore(); };
const suit = (g, k) => { g.beginPath(); if (k === 'diamond') { g.moveTo(0, -200); g.lineTo(150, 0); g.lineTo(0, 200); g.lineTo(-150, 0); } else if (k === 'heart') { g.moveTo(0, 190); g.bezierCurveTo(-330, -60, -150, -290, 0, -100); g.bezierCurveTo(150, -290, 330, -60, 0, 190); } else if (k === 'spade') { g.moveTo(0, -200); g.bezierCurveTo(330, 50, 150, 220, 26, 90); g.lineTo(70, 200); g.lineTo(-70, 200); g.lineTo(-26, 90); g.bezierCurveTo(-150, 220, -330, 50, 0, -200); } else { for (const [x, y] of [[0, -105], [-105, 40], [105, 40]]) { g.moveTo(x + 92, y); g.arc(x, y, 92, 0, 7); } g.moveTo(26, 20); g.lineTo(70, 200); g.lineTo(-70, 200); g.lineTo(-26, 20); } g.closePath(); g.fill(); };
const roundel = (g) => { g.save(); g.beginPath(); g.arc(0, 0, 200, 0, 7); g.clip(); g.fillStyle = '#a5251f'; g.fillRect(-200, -200, 400, 400); g.fillStyle = '#d9ab2f'; g.fillRect(-200, -80, 400, 160); g.restore(); };
const sunSign = (g) => { g.fillStyle = '#1f3f7c'; g.beginPath(); g.arc(0, 0, 210, 0, 7); g.fill(); g.fillStyle = '#eceae2'; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-28, -112); g.lineTo(28, -112); g.lineTo(0, -188); g.fill(); } g.beginPath(); g.arc(0, 0, 98, 0, 7); g.fill(); };
export function markSheet() { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const g = c.getContext('2d');
  t.userData.draw = (m) => { g.clearRect(0, 0, 2048, 1024); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const at = (i, fn) => { g.save(); g.beginPath(); g.rect(i % 4 * 512 + 2, (i / 4 | 0) * 512 + 2, 508, 508); g.clip(); g.translate(i % 4 * 512 + 256, (i / 4 | 0) * 512 + 256); fn(); g.restore(); };
    const text = (s, h, w, style) => { if (!s) return; let f = h; const set = () => g.font = `600 ${f}px ${FONT}`; set(); while (g.measureText(s).width > w && f > 40) { f -= 6; set(); } const b = g.measureText(s), y = (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2; g.lineJoin = 'round'; if (style === 'outline') { g.strokeStyle = m.paint; g.lineWidth = f * .055; g.strokeText(s, 0, y); } else { if (style === 'red') { g.strokeStyle = '#e9e6dc'; g.lineWidth = f * .11; g.strokeText(s, 0, y); } g.fillStyle = style === 'red' ? '#a3201c' : m.paint; g.fillText(s, 0, y); } };
    at(0, () => cross(g, m.cross)); at(1, () => m.sign === 'sun' ? sunSign(g) : cross(g, m.cross)); at(3, () => m.sign === 'spain' ? roundel(g) : m.front ? cross(g, m.cross) : 0);
    at(2, () => { if (m.suit !== 'none') { g.fillStyle = m.paint; g.translate(0, m.number ? -110 : 0); if (m.number) g.scale(.5, .5); suit(g, m.suit); if (m.number) { g.scale(2, 2); g.translate(0, 235); text(m.number, 210, 460, m.style); } } else text(m.number, 420, 480, m.style); });
    at(4, () => text(m.hull, 300, 480)); at(5, () => { if (m.sign === 'spain') { g.fillStyle = '#a5251f'; g.fillRect(-240, -160, 480, 320); g.fillStyle = '#d9ab2f'; g.fillRect(-240, -80, 480, 160); } });
    at(6, () => { if (!m.roof) return; g.fillStyle = '#e9e6dc'; g.beginPath(); g.arc(0, 0, 236, 0, 7); g.fill(); g.strokeStyle = '#171717'; g.lineWidth = 60; g.beginPath(); for (const k of [-1, 1]) { g.moveTo(-160 * k, -160); g.lineTo(160 * k, 160); } g.stroke(); });
    at(7, () => { if (!m.unit) return; const p = () => { g.beginPath(); g.moveTo(-110, -120); g.lineTo(230, -120); g.lineTo(110, 120); g.lineTo(-230, 120); g.closePath(); }; g.fillStyle = m.unitc; p(); g.fill(); g.fillStyle = m.unitc === '#e9e6dc' || m.unitc === OCHRE ? '#171717' : '#e9e6dc'; g.font = `600 190px ${FONT}`; g.fillText(m.unit, 0, 68); }); t.needsUpdate = true; }; return t; }
