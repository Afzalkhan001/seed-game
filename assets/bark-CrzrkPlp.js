import{o as e}from"./look-CB5YCeau.js";function t(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey?.()??``;return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e.customProgramCacheKey=()=>i+t,e}var n={value:.6};function r(e,t,r){let i=e.on?t?.3:1.2:.6;n.value+=(i-n.value)*(1-Math.exp(-r*16))}var i=e=>t(e,`clear lens`,e=>{e.uniforms.uLens=n,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLens;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
    if (distance(vMistWorld, cameraPosition) < uLens * (0.85 + 0.45 * fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453))) discard;`)}),a=`
  varying vec3 vBark, vBarkUp; uniform float uRadial; float barkHigh, barkClose, barkMoss;
  float b3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(b3(i), b3(i + vec3(1, 0, 0)), f.x), mix(b3(i + vec3(0, 1, 0)), b3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(b3(i + vec3(0, 0, 1)), b3(i + vec3(1, 0, 1)), f.x), mix(b3(i + vec3(0, 1, 1)), b3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  // The same place, but short along the grain of the wood: a noise in it turns into long fibres.
  vec3 fibre(vec3 p) {
    vec3 up = vec3(p.x, p.y * 0.17, p.z); float r = length(p.xz);
    vec3 root = vec3(p.x / max(r, 0.05), r * 0.17, p.z / max(r, 0.05)) * vec3(0.95, 1.0, 0.95) + vec3(0.0, p.y * 0.6, 0.0);
    vec3 c = p - vec3(0.0, 1.9, 0.0); float far_ = length(c); vec3 bough = c / max(far_, 0.05) * 1.5 + vec3(far_ * 0.16);
    vec3 q = mix(up, root, uRadial * smoothstep(0.55, 0.95, r) * (1.0 - smoothstep(0.5, 1.0, p.y)));
    return mix(q, bough, uRadial * smoothstep(2.5, 3.2, p.y));
  }
  float furrow(vec3 q) { return abs(n3(q) * 2.0 - 1.0); }
  vec3 bark(vec3 p, vec3 up) {
    barkClose = 1.0 - smoothstep(0.004, 0.030, length(fwidth(p)));
    vec3 bend = vec3(n3(p * 2.1), n3(p * 2.1 + 7.0), n3(p * 2.1 + 15.0)) - 0.5, q = fibre(p + bend * 0.22);
    float deep = smoothstep(0.03, 0.42, furrow(q * 7.5)), thin = smoothstep(0.02, 0.36, furrow(q * 17.0 + 4.0)), split = smoothstep(0.0, 0.16, furrow(vec3(p.x, p.y * 1.6, p.z) * 4.6 + bend * 3.0));
    float grain = n3(q * vec3(62.0, 46.0, 62.0)), blot = n3(p * 1.35 + 3.0), age = n3(p * 5.5 + bend * 2.0);
    barkHigh = deep * 0.62 + thin * 0.24 * (0.4 + 0.6 * deep) + split * 0.10 + grain * 0.10 * barkClose;
    vec3 plate = mix(vec3(0.150, 0.098, 0.066), vec3(0.285, 0.212, 0.152), 0.65 * age + 0.35 * grain);
    plate = mix(plate, vec3(0.205, 0.185, 0.178), smoothstep(0.52, 0.78, blot) * 0.65);                        // grey where it is oldest
    vec3 c = mix(vec3(0.030, 0.019, 0.015), plate, clamp(deep * (0.42 + 0.58 * thin) * (0.72 + 0.28 * split), 0.0, 1.0));
    barkMoss = smoothstep(0.50, 0.68, n3(p * 2.6 + 21.0) * 0.62 + n3(p * 11.0) * 0.20 + clamp(up.y, -0.3, 1.0) * 0.26 + 0.10 * (1.0 - smoothstep(0.0, 1.3, p.y)) * uRadial);
    barkMoss *= 0.92 - 0.35 * (1.0 - deep); vec3 green = mix(vec3(0.050, 0.070, 0.016), vec3(0.150, 0.170, 0.042), n3(p * 38.0) * 0.7 + 0.3 * age);
    barkHigh = mix(barkHigh, 0.75 + 0.30 * n3(p * 38.0) * barkClose, barkMoss * 0.75);
    return mix(c, green, barkMoss);
  }`;function o({radial:n=!1}={}){let r=e(`root`,1.15,{rim:.9});return r.name=`tile_root`,t(r,`bark`,e=>{e.uniforms.uRadial={value:+!!n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBark, vBarkUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBark = position; vBarkUp = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${a}`).replace(`#include <map_fragment>`,`diffuseColor.rgb *= bark(vBark, normalize(vBarkUp));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * mix(0.93, 0.99, barkMoss);`).replace(`#include <normal_fragment_maps>`,`{
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), a = cross(sy, normal), b = cross(normal, sx); float d = dot(sx, a) * faceDirection;
        vec2 h = clamp(vec2(dFdx(barkHigh), dFdy(barkHigh)), -0.35, 0.35) * 0.034 * barkClose;
        // Where the wood turns away from the eye the relief fades, and nothing may face away from it: with a low sun behind, such pixels would glare white.
        vec3 eye = normalize(vViewPosition), flat_ = normal; normal = normalize(abs(d) * normal - sign(d) * (h.x * a + h.y * b));
        normal = normalize(mix(flat_, normal, smoothstep(0.05, 0.50, dot(flat_, eye)))); normal = normalize(normal + eye * max(0.0, 0.10 - dot(normal, eye)));
      }`)})}export{n as a,i,t as n,r,o as t};