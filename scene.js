
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
{
const canvas = document.querySelector('#webgl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentScroll = 0, mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;
let cursorX = innerWidth/2, cursorY = innerHeight/2, outerX = cursorX, outerY = cursorY;
const sizes = { width: innerWidth, height: innerHeight };
const clock = new THREE.Clock();
const shaderUniforms = { uTime:{value:0}, uResolution:{value:new THREE.Vector2(innerWidth,innerHeight)}, uMouse:{value:new THREE.Vector2()}, uScroll:{value:0} };

const scene = new THREE.Scene();
scene.background = new THREE.Color('#000000');
scene.fog = new THREE.FogExp2('#000000', 0.01);
const camera = new THREE.PerspectiveCamera(50, sizes.width/sizes.height, 0.1, 100);
camera.position.set(0, 0.35, 4.2); scene.add(camera);

// خلفية البرونز السائل
const frag = `varying vec2 vUv;uniform float uTime;uniform vec2 uResolution;uniform vec2 uMouse;uniform float uScroll;
void main(){vec2 uv=(gl_FragCoord.xy-0.5*uResolution.xy)/uResolution.y;float aspect=uResolution.x/uResolution.y;
float time=uTime*0.08;float scroll=uScroll;float angle1=0.6,angle2=-0.7,angle3=1.2;float freq1=2.4,freq2=3.2,freq3=4.0;
vec2 w=uv;float sd=scroll*5.0;
w.x+=sin(uv.y*2.5+time*0.2+sd)*0.35;w.y+=cos(uv.x*2.5-time*0.15-sd*0.8)*0.35;
w.x+=sin(uv.y*1.2-time*0.1-sd*1.5)*0.25;w.y+=cos(uv.x*1.2+time*0.18+sd*1.2)*0.25;
w+=vec2(scroll*0.04,-scroll*0.02)+vec2(uMouse.x*aspect*0.05,uMouse.y*0.05);
vec2 d1=vec2(cos(angle1),sin(angle1)),d2=vec2(cos(angle2),sin(angle2)),d3=vec2(cos(angle3),sin(angle3));
float w1=sin(dot(w,d1)*freq1+time);float w2=cos(dot(w,d2)*freq2-time*1.4+w1*0.4);float w3=sin(dot(w,d3)*freq3+time*1.8+w2*0.5);
float f=w1*0.5+w2*0.35+w3*0.15;
float crest=pow(max(0.0,1.0-abs(f-0.1)),2.5)*0.5+pow(max(0.0,1.0-abs(f-0.15)),8.0)*0.9;
float t=smoothstep(0.0,1.0,scroll);
vec3 cS=mix(vec3(0.0010,0.0006,0.0004),vec3(0.0004,0.0006,0.0012),t);
vec3 cW1=mix(vec3(0.085,0.040,0.015),vec3(0.015,0.035,0.065),t);
vec3 cW2=mix(vec3(0.050,0.022,0.008),vec3(0.008,0.020,0.045),t);
vec3 cC=mix(vec3(0.45,0.30,0.18),vec3(0.18,0.35,0.55),t);
vec3 c=cS;c=mix(c,cW2,smoothstep(-0.6,0.2,f));c=mix(c,cW1,smoothstep(0.0,0.8,f));c+=cC*crest*1.4;
c*=1.0-dot(uv,uv)*0.12;gl_FragColor=vec4(c,1.0);}`;
const bg = new THREE.Mesh(new THREE.PlaneGeometry(30,30), new THREE.ShaderMaterial({
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:frag, uniforms:shaderUniforms, depthWrite:false, depthTest:false }));
bg.position.set(0,0,-8); bg.renderOrder=-10; camera.add(bg);

const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:false, powerPreference:'high-performance' });
renderer.setSize(sizes.width, sizes.height); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.9;
// انعكاسات تعطي البرونز لمعته
const pmrem = new THREE.PMREMGenerator(renderer);
const envMap = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

// إضاءة كياروسكورو
scene.add(new THREE.AmbientLight('#ffffff', 0.1));
const key = new THREE.SpotLight('#ffffff', 18.0); key.position.set(4,6,3); key.angle=Math.PI/4; key.penumbra=0.9;
key.castShadow=true; key.shadow.mapSize.set(2048,2048); key.shadow.camera.near=1; key.shadow.camera.far=15; key.shadow.bias=-0.001; scene.add(key);
const rim = new THREE.DirectionalLight('#e3f2ff', 10.0); rim.position.set(-5,3,-4); scene.add(rim);
const fill = new THREE.DirectionalLight('#fff3e6', 0.8); fill.position.set(-2,-4,2); scene.add(fill);

// اليد: نصف بشرية ونصف آلية، وعلى طرف إصبعها فراشة مضيئة
const pivot = new THREE.Group(); scene.add(pivot);
const handFx = {};
{
  const H = 2.7, W = H * 576 / 1024;
  const tex = new THREE.TextureLoader().load('hand.png'); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const hand = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }));
  hand.renderOrder = 2;
  const holder = new THREE.Group(); holder.add(hand); pivot.add(holder);
  // موضع الفراشة في الصورة (بكسل) → إحداثيات المشهد
  const bx = (370 / 576 - 0.5) * W, by = (0.5 - 215 / 1024) * H;
  const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gx = gc.getContext('2d');
  const gg = gx.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(140,220,255,.55)'); gg.addColorStop(.35, 'rgba(80,180,255,.22)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
  gx.fillStyle = gg; gx.fillRect(0, 0, 128, 128);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
  glow.scale.set(1.6, 1.6, 1); glow.position.set(bx, by, 0.02); glow.renderOrder = 4; holder.add(glow);
  // غبار أزرق يتطاير من الفراشة
  const n = 90, dp = new Float32Array(n * 3), dd = [];
  for (let i = 0; i < n; i++) { dd.push({ a: Math.random() * Math.PI * 2, r: 0.05 + Math.random() * 0.6, s: 0.1 + Math.random() * 0.35, y: Math.random(), z: (Math.random() - 0.5) * 0.6 }); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.035, map: new THREE.CanvasTexture(gc), color: '#cfeeff', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  dust.renderOrder = 3; holder.add(dust);
  Object.assign(handFx, { holder, glow, dg, dp, dd, bx, by });
}

// شرارات
const sparkCount = 450, sparkData = [];
const sg = new THREE.BufferGeometry(); const pos = new Float32Array(sparkCount*3), col = new Float32Array(sparkCount*3);
for (let i=0;i<sparkCount;i++){
  pos[i*3]=(Math.random()-0.5)*6.5; pos[i*3+1]=(Math.random()-0.5)*5-0.5; pos[i*3+2]=(Math.random()-0.5)*6.5;
  if (Math.random()<0.4){ col[i*3]=1; col[i*3+1]=0.4+Math.random()*0.15; col[i*3+2]=0.05+Math.random()*0.1; }
  else { col[i*3]=0.55+Math.random()*0.15; col[i*3+1]=0.82+Math.random()*0.12; col[i*3+2]=1; }
  sparkData.push({ sx:(Math.random()-0.5)*0.4, sy:0.15+Math.random()*0.3, sz:(Math.random()-0.5)*0.4, sw:0.5+Math.random()*1.5, sr:0.05+Math.random()*0.15, ph:Math.random()*Math.PI*2 });
}
sg.setAttribute('position', new THREE.BufferAttribute(pos,3)); sg.setAttribute('color', new THREE.BufferAttribute(col,3));
const tc = document.createElement('canvas'); tc.width=tc.height=16; const cx=tc.getContext('2d');
const gr=cx.createRadialGradient(8,8,0,8,8,8); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(255,255,255,.85)'); gr.addColorStop(.6,'rgba(255,255,255,.3)'); gr.addColorStop(1,'rgba(0,0,0,0)');
cx.fillStyle=gr; cx.fillRect(0,0,16,16);
const sparks = new THREE.Points(sg, new THREE.PointsMaterial({ size:0.025, vertexColors:true, transparent:true, opacity:0.85, blending:THREE.AdditiveBlending, depthWrite:false, map:new THREE.CanvasTexture(tc) }));
scene.add(sparks);

// تقسيم العناوين إلى حروف (عربي: نقسّم إلى كلمات حتى لا ينكسر اتصال الحروف)
document.querySelectorAll('.slide-title').forEach(t => {
  let k = 0;
  t.innerHTML = t.innerHTML.split(/(<br\s*\/?>)/i).map(part => part.toLowerCase().startsWith('<br') ? part
    : part.split(' ').map(w => w ? `<span class="char" style="transition-delay:${(k++)*0.12}s">${w}</span>` : '').join(' ')).join('');
});

addEventListener('mousemove', e => {
  cursorX=e.clientX; cursorY=e.clientY;
  
  targetMouseX=e.clientX/innerWidth*2-1; targetMouseY=e.clientY/innerHeight*2-1;
});
addEventListener('resize', () => {
  sizes.width=innerWidth; sizes.height=innerHeight; camera.aspect=sizes.width/sizes.height; camera.updateProjectionMatrix();
  renderer.setSize(sizes.width,sizes.height); shaderUniforms.uResolution.value.set(sizes.width,sizes.height);
});

const dots = [...document.querySelectorAll('.grid-dot')];
const slides = [1,2,3,4].map(i => document.getElementById('slide-'+i));
const fills = [1,2,3,4].map(i => document.getElementById('dash-fill-'+i));
const ranges = [[-0.10,0.12],[0.28,0.40],[0.56,0.68],[0.84,1.05]];

let idleTurn = 0;

function animate(){
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.getElapsedTime();
  const home = document.body.classList.contains('home');
  const max = document.documentElement.scrollHeight - innerHeight;
  const target = home && max > 0 ? scrollY / max : currentScroll;
  currentScroll += (target - currentScroll) * (reduce ? 1 : 0.025);
  mouseX += (targetMouseX-mouseX)*0.05; mouseY += (targetMouseY-mouseY)*0.05;
  
  pivot.rotation.y = mouseX*0.25; pivot.rotation.x = mouseY*0.15;

  const vel = Math.abs(target-currentScroll), mult = 1+vel*9, turb = vel*0.8;
  for (let i=0;i<sparkCount;i++){ const d=sparkData[i], j=i*3;
    pos[j]+=d.sx*dt*mult; pos[j+1]+=d.sy*dt*mult; pos[j+2]+=d.sz*dt*mult;
    const sw=d.sr*(1+turb*4); pos[j]+=Math.sin(t*d.sw+d.ph)*sw*dt; pos[j+2]+=Math.cos(t*d.sw+d.ph)*sw*dt;
    if (pos[j+1]>3 || Math.abs(pos[j])>3.5 || Math.abs(pos[j+2])>3.5){ pos[j+1]=-2.5; pos[j]=(Math.random()-0.5)*3; pos[j+2]=(Math.random()-0.5)*3; } }
  sg.attributes.position.needsUpdate = true;

  // الكاميرا تدور حول الاسم مع التمرير، وتدور ببطء في بقية الصفحات
  if (!home && !reduce) idleTurn += dt * 0.06;
  const phi = currentScroll*Math.PI*2 + idleTurn;
  const s = Math.sin(currentScroll*Math.PI);
  const r = 4.2 - s*0.6, y = 0.35 + s*0.8;
  const ease = (Math.cos(Math.min(1,currentScroll/0.28)*Math.PI)+1)*0.5;
  camera.position.lerp(new THREE.Vector3(r*Math.sin(phi), y, r*Math.cos(phi)), reduce ? 1 : 0.025);
  const off = home ? 1.0 + 0.8*ease : 0;   // إزاحة في اتجاه يمين الكاميرا لتبقى اليد يسار النص
  camera.lookAt(Math.cos(phi)*off, 0.05, -Math.sin(phi)*off);   // RTL: النص يمين، فالاسم يميل يسارًا

  { const { holder, glow, dg, dp, dd, bx, by } = handFx;
    holder.quaternion.copy(camera.quaternion);            // اليد تواجه الكاميرا دائمًا
    holder.position.y = Math.sin(t * 0.8) * 0.05;          // طفو خفيف
    const pulse = 0.85 + Math.sin(t * 2.2) * 0.15; glow.scale.set(1.6 * pulse, 1.6 * pulse, 1); glow.material.opacity = 0.75 + Math.sin(t * 2.2) * 0.2;
    dd.forEach((q, k) => { q.y += dt * q.s * 0.35; if (q.y > 1) { q.y = 0; q.a = Math.random() * Math.PI * 2; }
      const rr = q.r * (0.3 + q.y); dp[k*3] = bx + Math.cos(q.a + t * 0.3) * rr; dp[k*3+1] = by + q.y * 0.9 - 0.1; dp[k*3+2] = q.z + Math.sin(q.a + t * 0.3) * rr * 0.4; });
    dg.attributes.position.needsUpdate = true; }
  shaderUniforms.uTime.value = t; shaderUniforms.uMouse.value.set(mouseX,-mouseY); shaderUniforms.uScroll.value = currentScroll;

  if (home) {
    fills.forEach((f,i)=>{ const p=Math.max(0,Math.min(1,(currentScroll-i*0.25)/0.25)); f.style.height=p*100+'%'; });
    slides.forEach((sl,i)=> sl.classList.toggle('active', currentScroll>=ranges[i][0] && currentScroll<=ranges[i][1]));
  }
  dots.forEach((dot,i)=>{ const st=(i*17)%80+10; let sp=90+(i*55)%180; if(i%2===0) sp=-sp; dot.style.top=((((st+currentScroll*sp)%100)+100)%100)+'%'; });
  renderer.render(scene, camera);
}
animate();
}
