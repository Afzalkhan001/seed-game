import{Tr as e}from"./three.core-8Bqj4qjv.js";var t={value:new e},n={value:0},r=new Set;function i(e,i=[]){let a=new Set,o=new Set;for(let e of i)e?.traverse(e=>{a.add(e);for(let t of[e.material??[]].flat())o.add(t)});e.traverse(e=>{if(e.isMesh&&!a.has(e))for(let i of[e.material].flat()){if(!(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)||r.has(i)||o.has(i))continue;r.add(i);let e=i.onBeforeCompile,a=i.customProgramCacheKey(),[s,c]=i.userData.near??[2,4.6];i.onBeforeCompile=(r,a)=>{e.call(i,r,a),r.uniforms.uHim=t,r.uniforms.uSee=n,(r.fragmentShader.includes(`vMistWorld`)||r.fragmentShader.includes(`fog_pars_fragment`))&&(r.fragmentShader=r.fragmentShader.replace(`void main() {`,`uniform vec3 uHim; uniform float uSee;
          void main() {
            if (uSee > 0.01) {
              vec3 toHim = uHim - cameraPosition, here = vMistWorld - cameraPosition; float far = length(toHim); vec3 way = toHim / far;
              float along = dot(here, way), off = length(here - way * along);
              float hole = (1.0 - smoothstep(0.55, 1.0, off / (0.5 + 1.5 * clamp(along / far, 0.0, 1.0)))) * step(0.0, along) * (1.0 - smoothstep(far - 1.3, far - 0.5, along));
              float lens = 1.0 - smoothstep(${s.toFixed(2)}, ${c.toFixed(2)}, length(here));
              vec3 q = vMistWorld * 9.0; q += 1.5 * sin(q.yzx * 1.37 + vec3(0.0, 2.1, 4.3)); // flakes about as wide as a hand, a little rough at the edge
              float flake = 0.5 + 0.62 * (sin(q.x) * sin(q.y + 1.3) + sin(q.z) * sin(q.x + 2.6)) * 0.75;
              float grain = clamp(flake * 0.985 + 0.015 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))), 0.0, 1.0);
              // What lies lower than the camera and lower than his feet can't hide him: a floor stays solid.
              bool under = vMistWorld.y < uHim.y - 0.64 && vMistWorld.y < cameraPosition.y - 0.4;
              if (!under && max(hole, lens) * uSee > 0.02 + grain * 0.97) discard;
            }`))},i.customProgramCacheKey=()=>a+`see`+(i.userData.near?s+`-`+c:``),i.needsUpdate=!0}})}export{n,i as r,t};