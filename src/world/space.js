// Uzay arka planı: Dünya (gündüz/gece/bulut), atmosfer ışıması, Güneş ve yıldızlar.
// Ayrı bir sahnede, kilometre ölçeğinde çizilir (istasyon sahnesi metre ölçeğindedir).
import * as THREE from 'three';
import { rng, DEG } from '../core/util.js';

export const RE = 6371;          // Dünya yarıçapı (km)
export const ALT = 420;          // ISS yörünge yüksekliği (km)
export const ORBIT_PERIOD = 5580; // yörünge süresi (s) ≈ 93 dakika
export const BETA = 24 * DEG;    // Güneş'in yörünge düzlemine açısı (beta) — sahne ışığı için

const NOISE = /* glsl */ `
float hash31(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash31(i), hash31(i+vec3(1,0,0)), f.x), mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)), f.x), mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for(int i=0;i<5;i++){ s += a*vnoise(p); p = p*2.03 + vec3(17.1, 3.7, 9.2); a *= 0.5; } return s; }
float fbm3(vec3 p){ float a = 0.5, s = 0.0; for(int i=0;i<3;i++){ s += a*vnoise(p); p = p*2.03 + vec3(17.1, 3.7, 9.2); a *= 0.5; } return s / 0.875; }
`;

export function assetUrl(name) {
  const inl = globalThis.__ISS_ASSETS;
  return (inl && inl[name]) || `assets/${name}`;
}

function loadTexture(name, srgb = true) {
  return new Promise((resolve) => {
    new THREE.TextureLoader().load(assetUrl(name), (t) => {
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping;
      resolve(t);
    }, undefined, () => { console.warn('Doku yüklenemedi:', name); resolve(null); });
  });
}

export async function createSpace() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 10, 2e6);
  const [dayMap, nightMap, cloudMap] = await Promise.all([loadTexture('earth_day.jpg'), loadTexture('earth_night.jpg'), loadTexture('earth_clouds.jpg', false)]);
  const center = new THREE.Vector3(0, -(RE + ALT), 0);
  const uniforms = {
    dayMap: { value: dayMap }, nightMap: { value: nightMap }, cloudMap: { value: cloudMap },
    sunDir: { value: new THREE.Vector3(0, 1, 0) }, time: { value: 0 }, hasTex: { value: dayMap ? 1 : 0 },
  };
  const earthMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vP; varying vec2 vUv; varying vec3 vO;
      void main(){ vUv = uv; vO = normalize(position); vN = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0); vP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D dayMap, nightMap, cloudMap; uniform vec3 sunDir; uniform float time; uniform float hasTex;
      varying vec3 vN; varying vec3 vP; varying vec2 vUv; varying vec3 vO;
      ${NOISE}
      void main(){
        vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vP);
        float ndl = dot(N, sunDir);
        float day = smoothstep(-0.10, 0.20, ndl);
        vec3 albedo = hasTex > 0.5 ? texture2D(dayMap, vUv).rgb : vec3(0.05, 0.16, 0.34);
        float ocean = smoothstep(0.015, 0.09, albedo.b - max(albedo.r, albedo.g) * 0.92);
        // ayrıntı gürültüsü: düşük çözünürlüklü dokuyu yakından bakınca canlandırır
        float d1 = fbm(vO * 90.0), d2 = fbm(vO * 420.0 + 11.0);
        // çok ince ayrıntı yalnızca yakından (piksel başına düşen alan küçükken) eklenir; uzaktan titreşim yapmasın
        float k3 = 1.0 - smoothstep(0.12, 0.5, length(fwidth(vO * 1100.0)));
        float d3 = mix(0.5, fbm3(vO * 1100.0 + 3.0), k3);
        float land = 1.0 - ocean;
        albedo *= mix(0.86, 1.14, d1) * mix(0.92, 1.08, d2) * (1.0 + (d3 - 0.5) * (0.10 + 0.46 * land));
        albedo = mix(albedo, albedo * vec3(1.10, 1.0, 0.84), land * clamp((d2 - 0.5) * 1.2 + (d3 - 0.5) * 0.8, -0.5, 0.5));
        albedo = mix(albedo, albedo * vec3(0.55, 0.78, 1.0), ocean * 0.25);
        // bulutlar: gerçek uydu bulut haritası + ince işlemsel ayrıntı
        vec2 cuv = vUv + vec2(time * 0.000012, 0.0);
        float c0 = hasTex > 0.5 ? texture2D(cloudMap, cuv).r : fbm(vO * 6.0);
        float cd = fbm(vO * 160.0 + vec3(time * 0.004, 0.0, 0.0));
        float cd2 = fbm(vO * 640.0 + 5.0);
        float c = smoothstep(0.18, 0.78, c0 * (0.62 + 0.75 * cd) + (cd - 0.5) * 0.22 + (cd2 - 0.5) * 0.10);
        // küçük kümülüs kümeleri (birkaç km): alçaktan bakarken görüntüye keskinlik katar
        float kc = 1.0 - smoothstep(0.1, 0.45, length(fwidth(vO * 520.0)));
        float cu = fbm3(vO * 520.0 + 31.0);
        float cuZone = smoothstep(0.5, 0.68, fbm3(vO * 60.0 + 7.0)) * (0.25 + 0.75 * smoothstep(0.03, 0.35, c0));
        c = max(c, smoothstep(0.55, 0.8, cu) * cuZone * 0.8 * kc);
        float diff = max(ndl, 0.0);
        vec3 col = albedo * (diff * 1.25 + 0.012);
        vec3 Hh = normalize(sunDir + V);
        float spec = pow(max(dot(N, Hh), 0.0), 70.0) * ocean * (1.0 - c);
        col += vec3(1.0, 0.93, 0.78) * spec * 0.85 * day;
        vec3 cloudCol = vec3(1.0, 0.99, 0.97) * (diff * 1.18 + 0.02);
        // gün batımı/doğumu kuşağında bulutlar turunculaşır
        float term = smoothstep(-0.12, 0.02, ndl) * (1.0 - smoothstep(0.02, 0.34, ndl));
        cloudCol = mix(cloudCol, vec3(1.0, 0.55, 0.28) * 0.55, term * 0.75);
        col = mix(col, cloudCol, c * 0.93);
        // gece: şehir ışıkları
        vec3 night = hasTex > 0.5 ? texture2D(nightMap, vUv).rgb : vec3(0.0);
        night = pow(night, vec3(1.25)) * 1.9 * (1.0 - day) * (1.0 - c * 0.85);
        col += night * vec3(1.0, 0.80, 0.52);
        // atmosfer pusu: ufka doğru mavileşme
        float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        vec3 haze = mix(vec3(0.02, 0.04, 0.10), vec3(0.30, 0.56, 1.0), day);
        haze = mix(haze, vec3(0.95, 0.45, 0.18), term * 0.5);
        col = mix(col, haze, fres * (0.18 + 0.52 * day));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(RE, 256, 128), earthMat);
  const earthGroup = new THREE.Group();
  earthGroup.position.copy(center);
  earthGroup.add(earth);
  scene.add(earthGroup);

  // Atmosfer: ufuk çizgisindeki ince mavi ışıma (teğet yüksekliğine göre üstel azalır)
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(RE + 220, 192, 96), new THREE.ShaderMaterial({
    uniforms: { sunDir: uniforms.sunDir, center: { value: center }, RE: { value: RE } },
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `varying vec3 vP; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 sunDir; uniform vec3 center; uniform float RE; varying vec3 vP;
      void main(){
        vec3 ro = cameraPosition - center; vec3 rd = normalize(vP - cameraPosition);
        float t = max(-dot(ro, rd), 0.0); vec3 cp = ro + rd * t;
        float alt = length(cp) - RE;
        float glow = exp(-max(alt, 0.0) / 26.0);
        float sun = dot(normalize(cp), sunDir);
        float day = smoothstep(-0.22, 0.12, sun);
        float term = smoothstep(-0.25, -0.02, sun) * (1.0 - smoothstep(-0.02, 0.22, sun));
        vec3 col = mix(vec3(0.20, 0.48, 1.0), vec3(0.62, 0.82, 1.0), glow);
        col = mix(col, vec3(1.0, 0.42, 0.12), term * 0.85);
        float a = glow * (0.04 + 0.96 * day) * 1.15;
        gl_FragColor = vec4(col * a, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  atmo.position.copy(center);
  scene.add(atmo);

  // Yıldızlar: işlemsel gökyüzü + Samanyolu kuşağı
  const R = 9e5, r = rng(20261219);
  const N = 7000, pos = new Float32Array(N * 3), colr = new Float32Array(N * 3), size = new Float32Array(N);
  const band = new THREE.Vector3(0.35, 0.82, 0.45).normalize();
  const tmp = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    do { tmp.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); } while (tmp.lengthSq() > 1 || tmp.lengthSq() < 0.01);
    tmp.normalize();
    if (i > N * 0.45) { // Samanyolu: kuşağa doğru sıkıştır
      const d = tmp.dot(band); tmp.addScaledVector(band, -d * (0.72 + 0.25 * r())).normalize();
    }
    pos[i * 3] = tmp.x * R; pos[i * 3 + 1] = tmp.y * R; pos[i * 3 + 2] = tmp.z * R;
    const mag = Math.pow(r(), 5.0);
    const temp = r();
    c.setRGB(1, 1, 1).lerp(new THREE.Color(temp < 0.3 ? 0xffd9b0 : temp < 0.75 ? 0xffffff : 0xb9d2ff), 0.6);
    const b = (i > N * 0.45 ? 0.22 : 0.3) + mag * 0.9;
    colr[i * 3] = c.r * b; colr[i * 3 + 1] = c.g * b; colr[i * 3 + 2] = c.b * b;
    size[i] = 1.0 + mag * 2.8;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  sg.setAttribute('color', new THREE.BufferAttribute(colr, 3));
  sg.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const starMat = new THREE.ShaderMaterial({
    uniforms: { scale: { value: 1 }, dim: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `attribute float size; attribute vec3 color; varying vec3 vC; uniform float scale;
      void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * scale; }`,
    fragmentShader: /* glsl */ `varying vec3 vC; uniform float dim; void main(){ vec2 p = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.05, length(p)); gl_FragColor = vec4(vC * a * dim, a); }`,
  });
  const stars = new THREE.Points(sg, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  // Güneş
  const sunTex = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.06, 'rgba(255,252,240,1)'); grd.addColorStop(0.12, 'rgba(255,236,190,0.55)');
    grd.addColorStop(0.35, 'rgba(255,200,120,0.12)'); grd.addColorStop(1, 'rgba(255,180,90,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(cv);
  })();
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
  sun.scale.setScalar(1.6e5);
  scene.add(sun);

  // Başlangıç coğrafyası: istasyon Türkiye'nin üzerinde (39°K, 35°D), kuzeydoğuya gidiyor.
  const lat = 39 * DEG, lon = 35 * DEG, az = 53 * DEG;
  const d = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon));
  const north = new THREE.Vector3(-Math.sin(lat) * Math.cos(lon), Math.cos(lat), Math.sin(lat) * Math.sin(lon));
  const east = new THREE.Vector3().crossVectors(north, d).normalize();
  const vel = north.clone().multiplyScalar(Math.cos(az)).addScaledVector(east, Math.sin(az)).normalize();
  const src = new THREE.Matrix4().makeBasis(vel, d, new THREE.Vector3().crossVectors(vel, d));
  const Q0 = new THREE.Quaternion().setFromRotationMatrix(src).invert();
  const PHI0 = -38 * DEG; // Türkiye üzerindeyken Güneş'in konumu (sabah, Güneş önde ve yukarıda)

  const state = { phi: PHI0, sunDir: new THREE.Vector3(), sunVisible: 1, sunElev: 0 };
  const qz = new THREE.Quaternion(), ZAX = new THREE.Vector3(0, 0, 1);
  const dip = Math.cos(Math.asin(RE / (RE + ALT))); // Dünya'nın kenarının nadirden açısının kosinüsü

  function setPhase(phi) {
    state.phi = phi;
    qz.setFromAxisAngle(ZAX, phi - PHI0);
    earthGroup.quaternion.copy(qz).multiply(Q0);
    state.sunDir.set(0, Math.cos(BETA), Math.sin(BETA)).applyAxisAngle(ZAX, phi).normalize();
    uniforms.sunDir.value.copy(state.sunDir);
    sun.position.copy(state.sunDir).multiplyScalar(1.4e6 * 0.5);
    // Güneş Dünya'nın arkasında mı? (-Y nadir). Kenara yaklaşırken yumuşak geçiş.
    const cosToNadir = -state.sunDir.y;
    state.sunVisible = 1 - THREE.MathUtils.smoothstep(cosToNadir, dip - 0.035, dip + 0.02);
    state.sunElev = Math.asin(THREE.MathUtils.clamp(state.sunDir.y, -1, 1));
    starMat.uniforms.dim.value = 0.55 + 0.45 * (1 - state.sunVisible);
  }
  setPhase(PHI0);

  /** Ana kameranın yönünü ve görüş açısını arka plan kamerasına aktarır. */
  function sync(mainCamera, pixelRatio) {
    camera.quaternion.copy(mainCamera.quaternion);
    camera.position.copy(mainCamera.position).multiplyScalar(0.001);
    camera.fov = mainCamera.fov; camera.aspect = mainCamera.aspect;
    const v = mainCamera.view;   // görüş merkezi kaydırılmışsa arka plan da aynı kaymayı izler
    if (v && v.enabled) camera.setViewOffset(v.fullWidth, v.fullHeight, v.offsetX, v.offsetY, v.width, v.height);
    else if (camera.view && camera.view.enabled) camera.clearViewOffset();
    else camera.updateProjectionMatrix();
    starMat.uniforms.scale.value = pixelRatio * (50 / mainCamera.fov) * 1.15;
  }
  function tick(dt, rate) {
    uniforms.time.value += dt;
    if (rate) setPhase(state.phi + (dt * rate * Math.PI * 2) / ORBIT_PERIOD);
  }
  /** Yörüngedeki konum: 0..1 (0 = öğle, 0.5 = gece yarısı). */
  const orbitFraction = () => { const f = (state.phi / (Math.PI * 2)) % 1; return f < 0 ? f + 1 : f; };
  return { scene, camera, state, setPhase, sync, tick, orbitFraction, PHI0, earthGroup };
}
