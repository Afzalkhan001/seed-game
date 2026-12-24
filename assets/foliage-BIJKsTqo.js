import{Dt as e,Er as t,I as n,Q as r,Qn as i,Tr as a,V as o,Yn as s,Z as c,c as l,d as u,jt as d,qt as f,s as p}from"./three.core-8Bqj4qjv.js";import{A as m,P as h,R as g,S as _,_ as v,h as y,k as b,y as x}from"./land-CwHh9wzd.js";var S={value:0},C={value:1},w={value:new a},T={value:new t(0,0,0,0)},E=`
uniform float uWind, uGale; uniform vec3 uHero; uniform vec4 uShock;
/** A gust is a long soft wall of wind rolling west: 0 between gusts, 1 at its heart. */
float gustFront(vec2 p) {
  float s = p.x * 0.050 - p.y * 0.017 + uWind * 0.60;
  float a = sin(s + 0.9 * sin(p.y * 0.029 + uWind * 0.05));
  return pow(max(a, 0.0), 3.0) * (0.62 + 0.38 * sin(s * 0.43 + 1.7));
}
vec2 gust(vec2 p) {
  float f = gustFront(p);
  float a = sin(p.x * 0.33 + p.y * 0.14 + uWind * 1.7) + 0.6 * sin(p.x * 0.61 - p.y * 0.42 + uWind * 2.6);
  float b = sin(p.x * 1.9 + p.y * 1.5 + uWind * 5.2) * (0.35 + f);
  return vec2(-0.30 - 1.15 * f - 0.16 * a - 0.16 * b, 0.10 + 0.22 * f + 0.10 * a + 0.13 * b) * uGale;
}
vec2 blast(vec2 p) {
  vec2 d = p - uShock.xy; float r = length(d) + 0.001;
  return d / r * uShock.w * exp(-pow((r - uShock.z) / 1.3, 2.0));
}`;function D(e,t){let n=e*.05-t*.017+S.value*.6,r=Math.sin(n+.9*Math.sin(t*.029+S.value*.05));return Math.max(r,0)**3*(.62+.38*Math.sin(n*.43+1.7))*C.value}var O={value:1},k=[];function A(e,t){O.value=e;for(let[e,n]of k)e.instanceCount=Math.round(n*t)}var j=e=>Object.assign(e.uniforms,{uSimple:O,uWind:S,uGale:C,uHero:w,uShock:T,uShade:{value:g}}),M=`varying float vFar;`,N=`
varying float vFar; uniform vec4 uFade; uniform float uSimple;
// Coming in and going out use opposite pixels, so the two versions fill each other's gaps. With few pixels that pattern of dots would show,
// so there a plant comes and goes in small clumps, each at its own distance. (Written as a macro: it needs the place, which is only known further down.)
float fadeDots(vec2 spot) { return fract(52.9829189 * fract(dot(spot, vec2(0.06711056, 0.00583715)))); }
#define fadeOut() { float away = vFar * uSimple, n = fadeDots(uSimple > 1.5 ? floor(vMistWorld.xz * 5.0) + floor(vMistWorld.y * 5.0) * vec2(17.0, 31.0) : floor(gl_FragCoord.xy)); if (1.0 - n > smoothstep(uFade.x, uFade.y, away) || n > 1.0 - smoothstep(uFade.z, uFade.w, away)) discard; }
`,P=`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.0;`,F=`reflectedLight.directDiffuse *= mix(0.12, 1.0, vLight.x); reflectedLight.indirectDiffuse *= mix(0.55, 1.0, vLight.y);`,I={value:new t(0,0,0,0)},L=`uniform vec4 uLook; vec2 ahead(float span) { return uLook.xy + uLook.zw * span * 0.42; }`;function R(n,{count:i,span:a,tall:s,wide:l,inner:u=0}){i=Math.round(i*.56),a*=.75;let f=m(i),p=[],g=[];for(let[e,t,n,r]of[[0,.3,1,.3],[-.55,-2.6,.8,.26],[.6,3.1,.66,.26]]){let i=p.length/3;if(u||r<.28)p.push(e-r,0,0,e+r,0,0,e+t,n,0),g.push(i,i+1,i+2);else{for(let i of[0,.5])p.push(e+t*i*i-r*(1-i*.25),i*n,0,e+t*i*i+r*(1-i*.25),i*n,0);p.push(e+t,n,0),g.push(i,i+1,i+2,i+2,i+1,i+3,i+2,i+3,i+4)}}let _=new r;_.setAttribute(`position`,new o(p,3)),_.setAttribute(`normal`,new o(p.map((e,t)=>+(t%3==1)),3)),_.setIndex(g);let v=new Float32Array(i*4);for(let e=0;e<v.length;e++)v[e]=f();_.setAttribute(`aSpot`,new c(v,4)),_.instanceCount=i,k.push([_,i]);let b=h(new d({side:2}),e=>{j(e),e.uniforms.uLook=I,e.uniforms.uHigh={value:n.high},e.uniforms.uColour={value:n.colour},e.uniforms.uShape={value:new t(a,s,l,u)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        ${E}
        attribute vec4 aSpot; uniform sampler2D uHigh, uColour; uniform vec4 uShape;
        varying vec3 vTint; varying float vTip; varying vec2 vLight;
        ${y}
        ${L}
        float hs(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <beginnormal_vertex>`,`
        float span = uShape.x;
        vec2 eye = ahead(span);
        vec2 at = eye + (fract(aSpot.xy - eye / span) - 0.5) * span;
        // fract() above keeps the patch in view; the blade itself never moves.
        // Blades gather into tufts, with bare moss between them.
        float knot = uShape.w > 0.0 ? 1.1 : 2.6;
        vec2 cell = floor(at * knot); vec2 heart = (cell + 0.2 + 0.6 * vec2(hs(cell), hs(cell + 7.0))) / knot;
        float tuft = hs(cell + 3.0);
        at = mix(at, heart, 0.52 * tuft);
        vec4 land = texture2D(uHigh, landUv(at));
        vec4 paint = texture2D(uColour, landUv(at));
        float away = distance(at, eye);
        float field = ns(at * 0.11 + 4.0);
        float keep = step(aSpot.z, paint.a * (0.55 + 0.75 * tuft) * (1.0 - smoothstep(span * 0.36, span * 0.5, away))) * step(uShape.w, distance(at, uHero.xz) + aSpot.w * 3.0);
        float size = keep * uShape.y * mix(0.35, 1.15, aSpot.w * aSpot.w) * mix(0.55, 1.35, smoothstep(0.35, 0.75, field)) * mix(0.55, 1.15, tuft) * mix(0.5, 1.0, paint.a);
        float turn = aSpot.z * 47.0 + aSpot.w * 91.0;
        float t = position.y;
        vec2 out_ = at - heart;
        vec2 lean = vec2(cos(turn * 1.7), sin(turn * 1.7)) * 0.34 + out_ * 1.6 + gust(at) * 0.46 + blast(at) * 1.5;
        vec2 from = at - uHero.xz; float near = length(from) + 0.001;
        lean += from / near * smoothstep(0.85, 0.15, near) * 1.7 * smoothstep(1.2, 0.0, abs(land.x - uHero.y));
        lean *= t * t;
        float drop = 1.0 / sqrt(1.0 + dot(lean, lean));
        vec3 gp = vec3(at.x, land.x - 0.03, at.y);
        gp.xz += vec2(cos(turn), sin(turn)) * position.x * uShape.z * mix(0.7, 1.3, aSpot.z) * keep;
        gp.xz += lean * size * drop;
        gp.y += t * size * drop;
        vTip = t;
        vLight = forestLight(vec3(at.x, 0.0, at.y), cameraPosition);
        float hue = fract(aSpot.w * 13.7);
        // Olive at the foot, straw at the tip, and here and there a blade gone to seed.
        vec3 straw = mix(paint.rgb * vec3(1.75, 1.55, 1.10), vec3(0.42, 0.30, 0.10), 0.35);
        vTint = mix(paint.rgb * vec3(0.42, 0.46, 0.40), mix(paint.rgb * vec3(1.15, 1.25, 0.95), straw, smoothstep(0.25, 0.8, hue + field * 0.35 - 0.2)), t) * mix(0.74, 1.22, fract(hue * 7.3));
        vTint = mix(vTint, vec3(0.62, 0.40, 0.11), step(0.90, hue) * t * 0.75);
        vTint *= mix(0.60, 1.0, vLight.y);
        vec3 objectNormal = normalize(vec3(land.y + lean.x * 0.30 + cos(turn) * 0.25, 1.0, land.z + lean.y * 0.30 + sin(turn) * 0.25));`).replace(`#include <begin_vertex>`,`vec3 transformed = gp;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint; varying float vTip; varying vec2 vLight;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vTint;`).replace(`#include <normal_fragment_begin>`,P).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${F}`).replace(`#include <emissivemap_fragment>`,`
        float through = pow(max(dot(normalize(vMistWorld - cameraPosition), SUN_DIR), 0.0), 3.0) * (1.0 - uAir.y * 0.9) * (1.0 - uAir.z * 0.9);
        totalEmissiveRadiance += vTint * vec3(1.35, 0.86, 0.34) * through * vTip * vTip * 0.70 * vLight.x;`)}),x=new e(_,b);return x.frustumCulled=!1,x.receiveShadow=!0,x.name=u?`grass far`:`grass near`,x}function z(t,{count:n,span:i}){let a=m(n+5),s=new r,l=[],u=[];for(let e=0;e<$.at.length;e+=3)l.push($.at[e],$.at[e+2]*1.3,$.at[e+1]),u.push(-$.at[e]*1.1,1,0);s.setAttribute(`position`,new o(l,3)),s.setAttribute(`normal`,new o(u,3)),s.setIndex($.faces);let f=new Float32Array(n*4);for(let e=0;e<f.length;e++)f[e]=a();s.setAttribute(`aSpot`,new c(f,4)),s.instanceCount=n,k.push([s,n]);let p=h(new d({side:2}),e=>{j(e),Object.assign(e.uniforms,{uLook:I,uHigh:{value:t.high},uKind:{value:t.kind},uSpan:{value:i}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${E}
${y}
${L}
attribute vec4 aSpot; uniform sampler2D uHigh, uKind; uniform float uSpan; varying vec3 vTint; varying vec2 vLight;`).replace(`#include <beginnormal_vertex>`,`
        vec2 eye = ahead(uSpan), at = eye + (fract(aSpot.xy - eye / uSpan) - 0.5) * uSpan;
        vec4 land = texture2D(uHigh, landUv(at)), kind = texture2D(uKind, landUv(at));
        float away = distance(at, eye);
        float keep = step(aSpot.z, (kind.r * 0.95 + 0.12) * (1.0 - kind.a)) * (1.0 - smoothstep(uSpan * 0.34, uSpan * 0.5, away));
        float a = aSpot.w * 91.0, size = keep * mix(0.034, 0.066, fract(aSpot.w * 17.0));
        vec3 q = position * size;
        float puff = length(blast(at)) + max(gustFront(at) * uGale - 0.55, 0.0) * step(0.6, fract(aSpot.w * 31.0)) * 0.55;
        float roll = (fract(aSpot.z * 23.0) - 0.5) * 0.9 + puff * sin(uWind * 11.0 + a) * 1.6;
        q.xy = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * q.xy;
        q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;
        vec3 objectNormal = normal;
        objectNormal.xy = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * objectNormal.xy;
        objectNormal.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * objectNormal.xz;
        objectNormal = normalize(objectNormal + vec3(land.y, 0.0, land.z));
        vec3 gp = vec3(at.x, land.x + 0.012, at.y) + q;
        gp.y += puff * (0.35 + 0.5 * fract(aSpot.z * 7.0)); gp.xz += blast(at) * 0.45 + gust(at) * puff * 0.3;
        gp.y -= (land.y * q.x + land.z * q.z);
        float hue = fract(aSpot.w * 13.7);
        vTint = hue < 0.42 ? vec3(0.40, 0.200, 0.040) : hue < 0.68 ? vec3(0.52, 0.32, 0.055) : hue < 0.88 ? vec3(0.27, 0.105, 0.030) : vec3(0.17, 0.090, 0.045);
        vTint *= 0.38 + 0.46 * fract(aSpot.w * 47.0);
        vLight = forestLight(vec3(at.x, 0.0, at.y), cameraPosition);`).replace(`#include <begin_vertex>`,`vec3 transformed = gp;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint; varying vec2 vLight;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vTint;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${F}`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += vTint * vec3(1.2, 0.7, 0.3) * pow(max(dot(normalize(vMistWorld - cameraPosition), SUN_DIR), 0.0), 3.0) * 0.35 * vLight.x * (1.0 - uAir.y) * (1.0 - uAir.z);`)}),g=new e(s,p);return g.frustumCulled=!1,g.receiveShadow=!0,g.name=`litter`,g}function B(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function V(e){let t=new u(e.canvas);return t.colorSpace=s,t.anisotropy=8,t}var H=(e,t=1)=>`rgb(${Math.min(255,e[0]*t)|0},${Math.min(255,e[1]*t)|0},${Math.min(255,e[2]*t)|0})`;function U(e,t,n,r,i=1){let a=n=>{e.beginPath(),e.moveTo(0,-t),e.bezierCurveTo(n*t*.24*i,-t*.55,n*t*.8*i,-t*.1,n*t*.62*i,t*.34),e.bezierCurveTo(n*t*.45*i,t*.74,n*t*.14*i,t*.84,0,t*.9),e.closePath()};a(1),e.fillStyle=H(n,r*.74),e.fill(),a(-1),e.fillStyle=H(n,r*1.02),e.fill(),e.save(),a(-1),e.clip(),e.fillStyle=H([255,232,150],.96),e.globalAlpha=.34,e.beginPath(),e.ellipse(-t*.4*i,-t*.12,t*.18,t*.52,.25,0,7),e.fill(),e.restore(),e.strokeStyle=H(n,r*.46),e.lineWidth=Math.max(1.2,t*.055),e.beginPath(),e.moveTo(0,-t*.9),e.quadraticCurveTo(t*.04,t*.2,0,t*1.3),e.stroke(),e.lineWidth*=.55,e.beginPath();for(let n=0;n<4;n++){let r=t*(.52-n*.3);e.moveTo(0,r),e.lineTo(t*.4*i,r-t*.22),e.moveTo(0,r),e.lineTo(-t*.4*i,r-t*.22)}e.stroke()}function W(e,{twigs:t,leaves:n,size:r,seed:i,wood:a=`#4d3a2c`}){let o=1024,s=B(o),c=m(i),l=[];s.lineCap=`round`,s.strokeStyle=a;for(let e=0;e<t;e++){let i=e/t*6.28+c()*.7,a=o*(.3+c()*.15),u=(c()-.5)*1.1,d=o/2+Math.cos(i)*a,f=o/2+Math.sin(i)*a,p=o/2+Math.cos(i+u)*a*.5,m=o/2+Math.sin(i+u)*a*.5;s.lineWidth=7-3*c(),s.beginPath(),s.moveTo(o/2,o/2),s.quadraticCurveTo(p,m,d,f),s.stroke();let h=Math.round(n/t);for(let e=0;e<h;e++){let t=.24+e/h*.8,n=1-t,a=n*n*o/2+2*n*t*p+t*t*d,g=n*n*o/2+2*n*t*m+t*t*f,_=e%2?1:-1,v=i+u*(.6-t)+_*(.7+c()*.6),y=r*(1.1+c());s.lineWidth=2.6,s.beginPath(),s.moveTo(a,g),s.lineTo(a+Math.cos(v)*y,g+Math.sin(v)*y),s.stroke(),l.push([a+Math.cos(v)*y*1.7,g+Math.sin(v)*y*1.7,v,c()])}}return l.sort((e,t)=>e[3]-t[3]),l.forEach(([t,n,i,a],o)=>{s.save(),s.translate(t,n),s.rotate(i+Math.PI/2+(c()-.5)*.7),U(s,r*(.72+c()*.55),e[Math.floor(c()*e.length)],.7+.42*(o/l.length)+c()*.16,.72+c()*.38),s.restore()}),V(s)}var G=[[222,156,48],[236,178,66],[204,132,38],[196,116,34],[244,196,92],[176,98,32],[214,168,62],[168,142,60]],K=[[186,100,40],[164,84,36],[204,126,50],[142,78,40],[128,110,52]],q=[[118,112,48],[146,122,50],[98,100,44],[168,122,48],[132,90,42]],J=e=>{let t;return()=>t??=e()},Y={gold:J(()=>W(G,{twigs:9,leaves:78,size:45,seed:3})),rust:J(()=>W(K,{twigs:9,leaves:84,size:42,seed:5})),hedge:J(()=>W(q,{twigs:11,leaves:104,size:38,seed:8})),frond:J(function(){let e=B(256,768),t=m(6);e.lineCap=`round`;for(let n=0;n<40;n++){let r=n/40,i=734-r*708,a=120.32*Math.sin(Math.PI*Math.min(1,.16+(1-r)*.72))**.8;for(let n of[-1,1]){let o=[[104,112,46],[96,106,42],[114,114,48],[112,100,44]][Math.floor(t()*4)],s=.88+t()*.18;e.save(),e.translate(128,i+t()*5),e.rotate(n*(1.18-r*.35)),e.translate(0,-a*.55),U(e,a*.56,o,s,.32),e.restore()}}return e.strokeStyle=`#5b4c26`,e.lineWidth=7,e.beginPath(),e.moveTo(128,768),e.lineTo(128,22),e.stroke(),V(e)}),herb:J(function(){let e=B(1280,512),t=m(14);e.lineCap=`round`;for(let n=0;n<9;n++){let r=-1.45+n/8*2.9+(t()-.5)*.2,i=150+t()*170*Math.cos(r*.6),a=128+Math.sin(r)*i*.42,o=505-Math.cos(r)*i;e.strokeStyle=`#6d6a34`,e.lineWidth=5,e.beginPath(),e.moveTo(128,510),e.quadraticCurveTo(128+Math.sin(r)*i*.12,505-i*.6,a,o+20),e.stroke(),e.save(),e.translate(a,o),e.rotate(r*.9),U(e,40+t()*22,[[132,142,54],[112,124,48],[168,146,58],[104,112,44]][n%4],.82+t()*.34,.86),e.restore()}for(let n=0;n<26;n++){let r=384+(t()-.5)*60,i=384+(t()-.5)*220,a=190+t()*290,o=.8+t()*.4;if(e.strokeStyle=H([[168,146,74],[138,130,62],[190,160,86]][n%3],o),e.lineWidth=3+t()*2.4,e.beginPath(),e.moveTo(r,512),e.quadraticCurveTo(r+(i-r)*.2,512-a*.6,i,512-a),e.stroke(),n%2)for(let n=0;n<10;n++)e.fillStyle=H([206,172,98],o*(.8+t()*.3)),e.beginPath(),e.ellipse(i+(r-i)*n*.028+(n%2?4:-4),512-a+n*8,3.4,7.5,n%2?.5:-.5,0,7),e.fill()}return[{petals:8,r:17,w:7.5,c:[[238,230,208],[222,208,182]],eye:[226,164,52],n:7},{petals:5,r:13,w:9.5,c:[[224,158,166],[206,132,148]],eye:[240,214,160],n:13},{petals:5,r:12,w:8,c:[[232,182,62],[214,156,44]],eye:[150,96,30],n:9}].forEach((n,r)=>{let i=640+r*256;for(let n=0;n<16;n++){let n=(t()-.5)*2.2,r=70+t()*120;e.save(),e.translate(i+Math.sin(n)*r*.55,512-Math.cos(n)*r*.7),e.rotate(n),U(e,20+t()*14,[108,118,48],.75+t()*.4,.55),e.restore()}for(let r=0;r<n.n;r++){let r=i+(t()-.5)*190,a=40+t()*230;e.strokeStyle=`#6c7236`,e.lineWidth=3.6,e.beginPath(),e.moveTo(i+(r-i)*.2,512),e.quadraticCurveTo(i+(r-i)*.4,512-(512-a)*.6,r,a),e.stroke();let o=.55+t()*.4,s=t()*6;for(let i=0;i<n.petals;i++){let c=i/n.petals*6.28+s;e.fillStyle=H(n.c[i%2],.86+t()*.18),e.beginPath(),e.ellipse(r+Math.cos(c)*n.r*.8,a+Math.sin(c)*n.r*.8*o,n.r*.72,n.w*.72,Math.atan2(Math.sin(c)*o,Math.cos(c)),0,7),e.fill()}e.fillStyle=H(n.eye),e.beginPath(),e.ellipse(r,a,n.r*.34,n.r*.3*o+1.5,0,0,7),e.fill()}}),V(e)})},X=`
vec3 treeTone(vec3 root) {
  float a = fract(sin(dot(floor(root.xz * 2.0), vec2(12.9898, 78.233))) * 43758.5453), b = fract(a * 7.7);
  // Most of the wood is gold, some of it still has a little green in it, and one tree in nine has already turned red.
  vec3 tone = mix(vec3(1.0), b < 0.5 ? vec3(1.04, 0.86, 0.66) : vec3(0.94, 0.97, 0.70), 0.75 * fract(a * 3.3));
  if (b > 0.89) tone = vec3(1.04, 0.52, 0.40);
  return tone * (0.84 + 0.30 * fract(a * 31.0));
}`;function Z(e,{sway:n=.12,glow:r=1,fade:i=[-2,-1,1e4,1e5],brush:a=0,cut:o=.42,vary:s=0,calm:c=null}={}){let l=h(new d({map:e?Y[e]():null,alphaTest:e?o:0,alphaToCoverage:!!e,side:2,vertexColors:!0}),e=>{j(e),Object.assign(e.uniforms,{uVary:{value:s},uSway:{value:n},uGlow:{value:r},uBrush:{value:a},uFade:{value:new t(...i)}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${E}
${y}
${M}
${X}
attribute float aBend; uniform float uSway, uBrush, uVary; varying vec2 vLight; varying vec3 vTone;`).replace(`#include <project_vertex>`,`
        #ifdef USE_INSTANCING
          vec4 place = instanceMatrix * vec4(transformed, 1.0); vec3 root = instanceMatrix[3].xyz;
        #else
          vec4 place = vec4(transformed, 1.0); vec3 root = place.xyz;
        #endif
        vFar = distance(root.xz, cameraPosition.xz);
        vTone = mix(vec3(1.0), treeTone(root), uVary);
        vLight = forestLight(root, cameraPosition);
        vec2 g = gust(place.xz + place.y * 0.6);
        place.xz += g * uSway * aBend + blast(place.xz) * exp(-max(place.y - uHero.y, 0.0) * 0.35) * aBend * 0.6;
        place.y += sin(uWind * 2.3 + place.x * 2.0 + place.z) * uSway * 0.22 * aBend * uGale - dot(g, g) * uSway * aBend * 0.10;
        // Plants lean out of his way.
        vec2 from = place.xz - uHero.xz; float near = length(from) + 0.001;
        float touch = uBrush * aBend * smoothstep(1.0, 0.1, near) * smoothstep(1.6, 0.4, abs(place.y - uHero.y - 0.3));
        place.xz += from / near * touch * 0.55; place.y -= touch * 0.22;
        vec4 mvPosition = modelViewMatrix * place;
        gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow; varying vec2 vLight; varying vec3 vTone;
${N}`).replace(`#include <map_fragment>`,`fadeOut();
#include <map_fragment>
${c?`// Further off the eye no longer counts leaves: it sees one brushed colour, light above and dark below.
{ float l = dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${c.map(e=>e.toFixed(3)).join(`, `)}) * (0.62 + l * 1.7), 0.35 + 0.50 * smoothstep(5.0, 26.0, vFar)); }`:``}
diffuseColor.rgb *= vTone;`).replace(`#include <normal_fragment_begin>`,P).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${F}`).replace(`#include <emissivemap_fragment>`,`
        float through = pow(max(dot(normalize(vMistWorld - cameraPosition), SUN_DIR), 0.0), 2.0) * (1.0 - uAir.y * 0.9) * (1.0 - uAir.z * 0.92);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.3, 0.80, 0.34) * (0.05 + through * 0.66 * vLight.x) * uGlow;`)});return l.customProgramCacheKey=()=>(e?`leafcard`:`leafshape`)+(c??``),l}var Q=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.b=[],this.i=[]}add(e,t,n,r,i,o,{bend:s=[1,1],strip:c=[0,1],foot:l=!1,curve:u=0,rows:d=1}={}){let f=this.p.length/3,p=new a;for(let a=0;a<=d;a++)for(let f=0;f<2;f++){let m=a/d;p.set((f-.5)*n,l?m*r:(m-.5)*r,u*m*m),u&&(p.y-=Math.abs(u)*m*m*.35),p.applyEuler(t).add(e),this.p.push(p.x,p.y,p.z),this.n.push(i.x,i.y,i.z),this.uv.push(c[0]+(c[1]-c[0])*f,m),this.b.push(s[0]+(s[1]-s[0])*m);let h=l?.55+.45*m:1;this.c.push(o[0]*h,o[1]*h,o[2]*h)}for(let e=0;e<d;e++){let t=f+e*2;this.i.push(t,t+1,t+2,t+2,t+1,t+3)}}geometry(){let e=new l;return e.setAttribute(`position`,new o(this.p,3)),e.setAttribute(`normal`,new o(this.n,3)),e.setAttribute(`uv`,new o(this.uv,2)),e.setAttribute(`color`,new o(this.c,3)),e.setAttribute(`aBend`,new o(this.b,1)),e.setIndex(this.i),e}};function ee(e,{each:t=4,size:r=1.75,seed:i=1,spread:o=.95}={}){let s=m(i),c=new Q,l=new a,u=new a,d=new a,f=new n;for(let t=0;t<e.length;t+=3)l.add(u.set(e[t],e[t+1],e[t+2]));l.divideScalar(e.length/3);for(let n=0;n<e.length;n+=3)for(let i=0;i<t;i++){u.set(e[n]+(s()-.5)*o*2,e[n+1]+(s()-.42)*o*1.6,e[n+2]+(s()-.5)*o*2),d.copy(u).sub(l),d.y*=.6;let t=Math.min(1,d.length()/2.6);d.normalize().multiplyScalar(.85),d.y+=.42,d.normalize();let i=(.5+.52*t)*(.88+s()*.26),a=Math.min(1,Math.max(0,(u.y-l.y)*.16+.75));c.add(u,f.set((s()-.5)*2.4,s()*6.3,s()*6.3),r*(.75+s()*.55),r*(.75+s()*.55),d,[i*a,i*a*(.84+.12*t+s()*.08),i*a*(.72+.2*t)])}return c.geometry()}var te={fern(e){let t=m(e),r=new Q,i=new n,o=new a,s=new a(0,-.03,0),c=9+Math.floor(t()*4);for(let e=0;e<c;e++){let n=e/c*6.28+t()*.4,a=.45+t()*.5,l=.62+t()*.42,u=.72+t()*.4;o.set(Math.sin(n)*.35,1,Math.cos(n)*.35).normalize(),i.set(a,n,0,`YXZ`),r.add(s,i,l*.34,l,o,[u,u*(.94+t()*.1),u*.9],{foot:!0,curve:l*.55,rows:4,bend:[0,1]})}return r.geometry()},herb(e,t,r=.6,i=.42,o=3){let s=m(e),c=new Q,l=new n,u=new a(0,1,0),d=new a;for(let e=0;e<o;e++){let n=e/o*3.14+s()*.5,a=.86+s()*.28;d.set((s()-.5)*.12,-.03,(s()-.5)*.12),c.add(d,l.set((s()-.5)*.35,n,0,`YXZ`),i,r*(.85+s()*.3),u,[a,a,a],{foot:!0,bend:[0,1],rows:2,curve:.06,strip:[t*.2+.004,t*.2+.196]})}return c.geometry()},shrub(e,t=1){let r=m(e),i=new Q,o=new n,s=new a,c=new a;for(let e=0;e<26;e++){let e=r()*6.28,n=r(),a=(.3+.62*Math.sin(Math.PI*(.18+.72*n)))*t*(.55+r()*.45);c.set(Math.cos(e)*a,(.14+n*.95)*t,Math.sin(e)*a),s.set(c.x,.55*t+(c.y-.4*t),c.z).normalize();let l=(.48+.55*n)*(.85+r()*.3);i.add(c,o.set((r()-.5)*1.7,e+r(),r()*6.3),(.66+r()*.4)*t,(.66+r()*.4)*t,s,[l,l*(.92+r()*.12),l*.9],{bend:[.3+n*.7,.3+n*.7]})}return i.geometry()}},$={at:[0,-1.25,.1,0,-.95,0,-.34,-.55,.12,.34,-.55,.12,0,-.35,-.02,-.5,.05,.2,.5,.05,.2,0,.25,.02,-.3,.58,.22,.3,.58,.22,0,1.05,.34],faces:[1,2,4,1,4,3,2,5,7,2,7,4,4,7,6,4,6,3,5,8,7,7,8,10,7,10,9,7,9,6]};function ne(t){let n=new r;n.setAttribute(`position`,new o($.at,3)),n.setIndex($.faces);let a=m(21),s=new Float32Array(t*4);for(let e=0;e<s.length;e++)s[e]=a();n.setAttribute(`aSpot`,new c(s,4)),n.instanceCount=t,k.push([n,t]);let l=new i({side:2,uniforms:{uWind:S,uGale:C,uHero:w,uShock:T,uMistTime:b,uAir:_},vertexShader:`${E} attribute vec4 aSpot; varying vec3 vC; varying vec3 vW; varying float vL;
      void main() {
        vec3 box = vec3(46.0, 15.0, 46.0);
        vec3 p = aSpot.xyz * box;
        float t = uWind * (0.7 + aSpot.w * 0.5);
        p += vec3(-t * 1.5 + sin(t * 1.3 + aSpot.w * 40.0) * 0.9, -t * 0.95, sin(t * 0.9 + aSpot.x * 30.0) * 0.8);
        vec3 mid = uHero + vec3(0.0, 4.6, -6.0);
        p = mid + (fract(p / box - mid / box + 0.5) - 0.5) * box;
        // A gust carries them off and lifts them. Between gusts most of them wait.
        float f = gustFront(p.xz) * uGale;
        p += vec3(-2.6, 0.7, 0.5) * f;
        float show = step(aSpot.w, (0.42 + 0.58 * smoothstep(0.02, 0.35, f)) * clamp(uGale * 1.3, 0.0, 1.0));
        p.xz += blast(p.xz) * exp(-max(p.y - uHero.y, 0.0) * 0.5);
        float a = t * (2.0 + aSpot.y * 3.0) + aSpot.x * 40.0, b = t * 1.6 + aSpot.z * 30.0;
        vec3 v = position * (0.036 + fract(aSpot.w * 7.0) * 0.042) * show;
        v.yz = mat2(cos(a), -sin(a), sin(a), cos(a)) * v.yz;
        v.xz = mat2(cos(b), -sin(b), sin(b), cos(b)) * v.xz;
        vW = p + v; vL = 0.55 + 0.45 * abs(sin(a));
        vC = mix(vec3(0.74, 0.40, 0.055), vec3(0.62, 0.21, 0.04), aSpot.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`varying vec3 vC; varying vec3 vW; varying float vL; ${v}
      void main() { vec3 d = normalize(vW - cameraPosition); float s = pow(max(dot(d, SUN_DIR), 0.0), 2.0) * (1.0 - uAir.y) * (1.0 - uAir.z);
        gl_FragColor = vec4(mix(vC * (0.42 + s * 0.85) * vL * (0.8 + 0.4 * smoothstep(-0.2, 0.2, dot(normalize(cross(dFdx(vW), dFdy(vW))), vec3(0.3, 0.7, -0.5)))), mistColour(d), mistAmount(vW, cameraPosition)), 1.0); }`}),u=new e(n,l);return u.frustumCulled=!1,u.name=`falling leaves`,u}function re(e){let t=new l,n=m(4),r=new Float32Array(e*3);for(let e=0;e<r.length;e++)r[e]=n();t.setAttribute(`position`,new p(r,3));let a=new i({transparent:!0,depthWrite:!1,blending:2,uniforms:{uWind:S,uHero:w,uHeight:{value:1e3},uAir:_},vertexShader:`uniform float uWind, uHeight; uniform vec3 uHero; uniform vec4 uAir; varying float vA; const vec3 S = vec3(${x.x.toFixed(3)}, ${x.y.toFixed(3)}, ${x.z.toFixed(3)});
      void main() {
        vec3 box = vec3(24.0, 7.0, 24.0), mid = uHero + vec3(0.0, 2.6, -2.0), q = position * box;
        q += vec3(-uWind * 0.35 + sin(uWind * 0.7 + position.y * 50.0) * 0.4, sin(uWind * 0.5 + position.x * 60.0) * 0.5, cos(uWind * 0.6 + position.z * 40.0) * 0.4);
        q = mid + (fract(q / box - mid / box + 0.5) - 0.5) * box;
        vec4 v = viewMatrix * vec4(q, 1.0);
        vA = (0.25 + 0.75 * pow(max(dot(normalize(q - cameraPosition), S), 0.0), 3.0)) * (0.5 + 0.5 * sin(uWind * 1.7 + position.x * 90.0)) * smoothstep(0.6, 2.0, -v.z);
        vA *= (1.0 - uAir.y) * (1.0 - uAir.z);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp(uHeight * (0.010 + 0.014 * position.y) / -v.z, 1.0, 9.0);
      }`,fragmentShader:`varying float vA; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.72, 0.34) * vA * smoothstep(0.5, 0.0, d) * 0.8, 1.0); }`}),o=new f(t,a);return o.frustumCulled=!1,o.name=`pollen`,o}export{A as _,E as a,W as b,C as c,Z as d,I as f,re as g,z as h,X as i,D as l,R as m,$ as n,j as o,ne as p,te as r,ee as s,N as t,w as u,T as v,S as x,O as y};