/* ==========================================================================
   BAHAA JAHA — REAL-TIME 3D SCULPTURE + LIQUID X-RAY + BLOOM + CRT ENGINE
   Faithful multi-pass Three.js r159 pipeline modeled after unbelievablycrap.com
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = !!(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  /* ------------------------------------------------------------------------
     1. SHARED HEADER, BILINGUAL TOGGLE & 3-PANEL MENU
     ------------------------------------------------------------------------ */
  var html = document.documentElement;
  var pl = document.querySelector('[data-hd="pl"]');
  var plDone = false;

  function dismissLoader() {
    if (plDone || !pl) return;
    plDone = true;
    pl.classList.add('is-done');
    pl.setAttribute('aria-hidden', 'true');
  }

  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang-toggle]'));
  function setLang(lang) {
    var next = lang === 'ar' ? 'ar' : 'en';
    html.setAttribute('data-lang', next);
    html.setAttribute('lang', next);
    html.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
    document.title =
      next === 'ar'
        ? 'بهاء جاها — مجسّم تفاعلي X-Ray'
        : 'Bahaa Jaha — 3D Interactive X-Ray Hero';
    try {
      localStorage.setItem('bj_tjn_lang', next);
    } catch (e) {}
  }

  try {
    var saved = localStorage.getItem('bj_tjn_lang');
    if (saved === 'ar' || saved === 'en') setLang(saved);
  } catch (e) {}

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cur = html.getAttribute('data-lang') || 'en';
      setLang(cur === 'en' ? 'ar' : 'en');
    });
  });

  var openBtn = document.querySelector('[data-hd="open"]');
  var closeBtn = document.querySelector('[data-hd="close"]');
  var menu = document.getElementById('bj-menu');
  var navLinks = menu ? Array.prototype.slice.call(menu.querySelectorAll('[data-nav]')) : [];
  var isOpen = false;

  function setMenuOpen(open) {
    if (!menu || !openBtn) return;
    isOpen = !!open;
    menu.classList.toggle('is-open', isOpen);
    menu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (openBtn) openBtn.addEventListener('click', function () { setMenuOpen(!isOpen); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenuOpen(false); });
  navLinks.forEach(function (l) { l.addEventListener('click', function () { setMenuOpen(false); }); });
  window.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && isOpen) setMenuOpen(false); });

  /* ------------------------------------------------------------------------
     2. BINARY BJ3D MESH DECODER (QUANTIZED INT16 POS + INT8 NORM + U16/U32 IDX)
     ------------------------------------------------------------------------ */
  function decodeBJ3D(buf) {
    var dv = new DataView(buf);
    var magic =
      String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== 'BJ3D') throw new Error('Invalid BJ3D binary header');

    var nVerts = dv.getUint32(4, true);
    var nIdx = dv.getUint32(8, true);
    var idxBytes = dv.getUint32(12, true);
    var minX = dv.getFloat32(16, true);
    var minY = dv.getFloat32(20, true);
    var minZ = dv.getFloat32(24, true);
    var spanX = dv.getFloat32(28, true);
    var spanY = dv.getFloat32(32, true);
    var spanZ = dv.getFloat32(36, true);

    var off = 40;
    var posQ = new Uint16Array(buf, off, nVerts * 3);
    off += nVerts * 3 * 2;
    var nrmQ = new Int8Array(buf, off, nVerts * 3);
    off += nVerts * 3;
    off = (off + 3) & ~3;

    var idx =
      idxBytes === 2
        ? new Uint16Array(buf, off, nIdx)
        : new Uint32Array(buf, off, nIdx);

    var pos = new Float32Array(nVerts * 3);
    var nrm = new Float32Array(nVerts * 3);
    var inv65535 = 1 / 65535;
    var inv127 = 1 / 127;
    var midX = minX + spanX * 0.5;
    var midY = minY + spanY * 0.5;
    var midZ = minZ + spanZ * 0.5;

    for (var i = 0; i < nVerts; i++) {
      var k = i * 3;
      pos[k] = (minX + posQ[k] * inv65535 * spanX) - midX;
      pos[k + 1] = (minY + posQ[k + 1] * inv65535 * spanY) - midY;
      pos[k + 2] = (minZ + posQ[k + 2] * inv65535 * spanZ) - midZ;
      nrm[k] = nrmQ[k] * inv127;
      nrm[k + 1] = nrmQ[k + 1] * inv127;
      nrm[k + 2] = nrmQ[k + 2] * inv127;
    }

    var geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geom.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    geom.setIndex(new THREE.BufferAttribute(idx, 1));
    geom.computeBoundingSphere();
    return geom;
  }

  /* ------------------------------------------------------------------------
     3. GLSL SHADERS (CLAY BODY + HOLOGRAPHIC X-RAY + FBM FLUID + BLOOM + CRT)
     ------------------------------------------------------------------------ */
  var FULL_VERT = [
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = uv;',
    '  gl_Position = vec4(position.xy, 0.0, 1.0);',
    '}'
  ].join('\n');

  var MESH_VERT = [
    'varying vec3 vNormal;',
    'varying vec3 vViewDir;',
    'varying vec3 vWorldPos;',
    'void main() {',
    '  vec4 worldPos = modelMatrix * vec4(position, 1.0);',
    '  vec4 mvPos = viewMatrix * worldPos;',
    '  vWorldPos = worldPos.xyz;',
    '  vNormal = normalize(normalMatrix * normal);',
    '  vViewDir = normalize(-mvPos.xyz);',
    '  gl_Position = projectionMatrix * mvPos;',
    '}'
  ].join('\n');

  // Scene A: Matte monochrome clay sculpture + studio key/rim + per-pixel RGB micro-dither
  var BODY_FRAG = [
    'precision highp float;',
    'uniform float uTime;',
    'varying vec3 vNormal;',
    'varying vec3 vViewDir;',
    'varying vec3 vWorldPos;',
    'float hash12(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * 0.1031);',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.x + p3.y) * p3.z);',
    '}',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(vViewDir);',
    '  vec3 L1 = normalize(vec3(-0.78, 0.62, 0.92));',
    '  vec3 L2 = normalize(vec3(0.85, -0.25, 0.45));',
    '  float diff1 = max(dot(N, L1), 0.0);',
    '  float diff2 = max(dot(N, L2), 0.0) * 0.22;',
    '  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4) * 0.24;',
    '  float lum = 0.085 + diff1 * 0.72 + diff2 + rim;',
    '  lum = pow(clamp(lum, 0.0, 1.0), 0.88) * 0.80;',
    '  vec2 gSeed = gl_FragCoord.xy + vec2(fract(uTime * 17.3) * 113.0, fract(uTime * 11.7) * 79.0);',
    '  vec3 dither = (vec3(hash12(gSeed), hash12(gSeed + 19.3), hash12(gSeed + 41.7)) - 0.5) * 0.095;',
    '  vec3 tint = vec3(0.985, 0.995, 0.975);',
    '  vec3 col = clamp(vec3(lum) * tint + dither, 0.0, 1.0);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  // Scene B: Electric-cyan Fresnel Holographic X-Ray (silky translucent scan like reference)
  var XRAY_FRAG = [
    'precision highp float;',
    'uniform float uTime;',
    'varying vec3 vNormal;',
    'varying vec3 vViewDir;',
    'varying vec3 vWorldPos;',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(vViewDir);',
    '  float ndotv = abs(dot(N, V));',
    '  float fres = pow(1.0 - clamp(ndotv, 0.0, 1.0), 1.65) * 1.55;',
    '  float scan = smoothstep(0.82, 1.0, sin(vWorldPos.y * 92.0 - uTime * 2.0) * 0.5 + 0.5) * 0.14;',
    '  float core = 0.07 + fres + scan;',
    '  vec3 cyanTint = mix(vec3(0.46, 0.76, 1.0), vec3(0.82, 0.93, 1.0), clamp(fres * 0.6, 0.0, 1.0));',
    '  gl_FragColor = vec4(cyanTint * core, 1.0);',
    '}'
  ].join('\n');

  // Ping-pong fluid FBM mask (liquid brush trail painted by cursor/touch)
  var FLUID_FRAG = [
    'precision highp float;',
    'uniform sampler2D uPrev;',
    'uniform vec2 uMouse;',
    'uniform vec2 uPrevMouse;',
    'uniform float uActive;',
    'uniform float uAspect;',
    'uniform float uTime;',
    'uniform float uDecay;',
    'uniform float uRadius;',
    'varying vec2 vUv;',
    'float hash(vec2 p) {',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),',
    '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);',
    '}',
    'float fbm(vec2 p) {',
    '  float v = 0.0; float a = 0.5;',
    '  for (int i = 0; i < 4; i++) {',
    '    v += a * noise(p);',
    '    p = p * 2.02 + vec2(17.1, 31.7);',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    'float segDist(vec2 p, vec2 a, vec2 b) {',
    '  vec2 pa = p - a, ba = b - a;',
    '  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);',
    '  return length(pa - ba * h);',
    '}',
    'void main() {',
    '  vec2 nUv = vUv * 9.5;',
    '  float t = uTime * 0.45;',
    '  vec2 flow = vec2(fbm(nUv + vec2(t, -t * 0.7)) - 0.5, fbm(nUv + vec2(-t * 0.6, t) + 5.2) - 0.5) * 0.011;',
    '  float prev = texture2D(uPrev, clamp(vUv + flow, 0.0, 1.0)).r * uDecay;',
    '  float splat = 0.0;',
    '  if (uActive > 0.001) {',
    '    vec2 p = vec2(vUv.x * uAspect, vUv.y);',
    '    vec2 a = vec2(uPrevMouse.x * uAspect, uPrevMouse.y);',
    '    vec2 b = vec2(uMouse.x * uAspect, uMouse.y);',
    '    float d = segDist(p, a, b);',
    '    splat = smoothstep(uRadius, uRadius * 0.12, d) * uActive * 0.42;',
    '  }',
    '  float val = clamp(prev + splat, 0.0, 1.0);',
    '  gl_FragColor = vec4(val, val, val, 1.0);',
    '}'
  ].join('\n');

  // Composite Body + X-Ray via fluid mask
  var COMPOSITE_FRAG = [
    'precision highp float;',
    'uniform sampler2D uBody;',
    'uniform sampler2D uXray;',
    'uniform sampler2D uFluid;',
    'varying vec2 vUv;',
    'void main() {',
    '  vec4 body = texture2D(uBody, vUv);',
    '  vec4 xray = texture2D(uXray, vUv);',
    '  float mask = smoothstep(0.08, 0.64, texture2D(uFluid, vUv).r);',
    '  float alpha = max(body.a, xray.a * mask);',
    '  vec3 col = mix(body.rgb, xray.rgb * 1.50 + body.rgb * 0.16, mask);',
    '  float edge = smoothstep(0.05, 0.24, mask) * (1.0 - smoothstep(0.28, 0.66, mask));',
    '  col += vec3(0.48, 0.78, 1.0) * edge * 0.32 * alpha;',
    '  gl_FragColor = vec4(col, alpha);',
    '}'
  ].join('\n');

  // Bloom bright-pass extract
  var BRIGHT_FRAG = [
    'precision highp float;',
    'uniform sampler2D uTex;',
    'varying vec2 vUv;',
    'void main() {',
    '  vec4 c = texture2D(uTex, vUv);',
    '  float b = max(c.r, max(c.g, c.b));',
    '  float soft = smoothstep(0.68, 1.15, b);',
    '  gl_FragColor = vec4(c.rgb * soft, 1.0);',
    '}'
  ].join('\n');

  // Separable 9-tap Gaussian blur
  var BLUR_FRAG = [
    'precision highp float;',
    'uniform sampler2D uTex;',
    'uniform vec2 uDir;',
    'varying vec2 vUv;',
    'void main() {',
    '  vec4 sum = texture2D(uTex, vUv) * 0.227027;',
    '  sum += texture2D(uTex, vUv + uDir * 1.384615) * 0.316216;',
    '  sum += texture2D(uTex, vUv - uDir * 1.384615) * 0.316216;',
    '  sum += texture2D(uTex, vUv + uDir * 3.230769) * 0.070270;',
    '  sum += texture2D(uTex, vUv - uDir * 3.230769) * 0.070270;',
    '  gl_FragColor = sum;',
    '}'
  ].join('\n');

  // Final CRT + Chromatic Aberration + Bloom Combine Pass
  var COMBINE_FRAG = [
    'precision highp float;',
    'uniform sampler2D uScene;',
    'uniform sampler2D uBloom;',
    'uniform float uTime;',
    'varying vec2 vUv;',
    'void main() {',
    '  vec2 off = (vUv - 0.5) * 0.0085;',
    '  vec2 uvR = clamp(vUv + off, 0.0, 1.0);',
    '  vec2 uvG = vUv;',
    '  vec2 uvB = clamp(vUv - off, 0.0, 1.0);',
    '  float r = texture2D(uScene, uvR).r;',
    '  vec4 gTap = texture2D(uScene, uvG);',
    '  float g = gTap.g;',
    '  float b = texture2D(uScene, uvB).b;',
    '  float a = max(max(texture2D(uScene, uvR).a, gTap.a), texture2D(uScene, uvB).a);',
    '  vec3 bloom = texture2D(uBloom, vUv).rgb * 0.88;',
    '  vec3 col = vec3(r, g, b) + bloom;',
    '  // Subtle CRT horizontal scanlines (460 lines)',
    '  float scan = 1.0 - 0.19 * (0.5 + 0.5 * sin(vUv.y * 460.0 * 3.14159265));',
    '  col *= scan;',
    '  // Slight contrast & saturation punch matching reference',
    '  float l = dot(col, vec3(0.299, 0.587, 0.114));',
    '  col = mix(vec3(l), col, 1.65);',
    '  col = (col - 0.5) * 1.04 + 0.5;',
    '  col = max(col, 0.0);',
    '  // Preserve crisp transparent alpha around the figure so page obsidian grid shows cleanly',
    '  float bloomA = clamp(max(bloom.r, max(bloom.g, bloom.b)) * 1.25, 0.0, 1.0);',
    '  float outA = clamp(max(a, bloomA), 0.0, 1.0);',
    '  gl_FragColor = vec4(col * outA, outA);',
    '}'
  ].join('\n');

  /* ------------------------------------------------------------------------
     4. INITIALIZE THREE.JS MULTI-PASS RENDERER & INTERACTION
     ------------------------------------------------------------------------ */
  var wrap = document.getElementById('bj3dFigureWrap');
  var canvas = document.getElementById('bj3dCanvas');
  var fallback = document.getElementById('bj3dFallback');
  var hudMx = document.querySelector('[data-hud="mx"]');
  var hudMy = document.querySelector('[data-hud="my"]');
  var hudRot = document.querySelector('[data-hud="rot"]');

  function showFallback() {
    if (fallback) fallback.hidden = false;
    if (canvas) canvas.style.display = 'none';
    dismissLoader();
  }

  if (!canvas || !wrap || typeof THREE === 'undefined') {
    showFallback();
    return;
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (e) {
    showFallback();
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = true;

  var isHalfFloatOk =
    renderer.capabilities.isWebGL2 ||
    !!renderer.extensions.get('OES_texture_half_float');
  var fluidType = isHalfFloatOk ? THREE.HalfFloatType : THREE.UnsignedByteType;

  var camera = new THREE.PerspectiveCamera(27, 1, 0.1, 30);
  camera.position.set(0, 0.04, 4.95);
  camera.lookAt(0, 0.0, 0);

  var sceneBody = new THREE.Scene();
  var sceneXray = new THREE.Scene();
  var orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var quadGeom = new THREE.PlaneGeometry(2, 2);

  var bodyMat = new THREE.ShaderMaterial({
    vertexShader: MESH_VERT,
    fragmentShader: BODY_FRAG,
    uniforms: { uTime: { value: 0 } }
  });

  var xrayMat = new THREE.ShaderMaterial({
    vertexShader: MESH_VERT,
    fragmentShader: XRAY_FRAG,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide
  });

  var fluidMat = new THREE.ShaderMaterial({
    vertexShader: FULL_VERT,
    fragmentShader: FLUID_FRAG,
    uniforms: {
      uPrev: { value: null },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uActive: { value: 0 },
      uAspect: { value: 0.6 },
      uTime: { value: 0 },
      uDecay: { value: 0.986 },
      uRadius: { value: 0.072 }
    }
  });

  var compMat = new THREE.ShaderMaterial({
    vertexShader: FULL_VERT,
    fragmentShader: COMPOSITE_FRAG,
    uniforms: {
      uBody: { value: null },
      uXray: { value: null },
      uFluid: { value: null }
    }
  });

  var brightMat = new THREE.ShaderMaterial({
    vertexShader: FULL_VERT,
    fragmentShader: BRIGHT_FRAG,
    uniforms: { uTex: { value: null } }
  });

  var blurMat = new THREE.ShaderMaterial({
    vertexShader: FULL_VERT,
    fragmentShader: BLUR_FRAG,
    uniforms: {
      uTex: { value: null },
      uDir: { value: new THREE.Vector2(1 / 256, 0) }
    }
  });

  var combineMat = new THREE.ShaderMaterial({
    vertexShader: FULL_VERT,
    fragmentShader: COMBINE_FRAG,
    uniforms: {
      uScene: { value: null },
      uBloom: { value: null },
      uTime: { value: 0 }
    },
    transparent: true
  });

  function makeQuadScene(mat) {
    var s = new THREE.Scene();
    s.add(new THREE.Mesh(quadGeom, mat));
    return s;
  }

  var scFluid = makeQuadScene(fluidMat);
  var scComp = makeQuadScene(compMat);
  var scBright = makeQuadScene(brightMat);
  var scBlur = makeQuadScene(blurMat);
  var scCombine = makeQuadScene(combineMat);

  var rtBody, rtXray, rtComp, rtFluidA, rtFluidB, rtBloomA, rtBloomB;
  var curW = 1, curH = 1;

  function createRT(w, h, type) {
    return new THREE.WebGLRenderTarget(Math.max(2, w), Math.max(2, h), {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: type || THREE.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false
    });
  }

  function resize() {
    var rect = wrap.getBoundingClientRect();
    var w = Math.max(160, Math.round(rect.width));
    var h = Math.max(240, Math.round(rect.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    curW = w;
    curH = h;

    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);

    camera.aspect = w / h;
    // Frame full body cleanly from sneakers to beanie on both desktop & mobile
    camera.position.z = w < 440 ? 5.6 : 4.75;
    camera.updateProjectionMatrix();

    var pw = Math.round(w * dpr);
    var ph = Math.round(h * dpr);
    var fw = Math.round(w * 0.55);
    var fh = Math.round(h * 0.55);
    var bw = Math.round(w * 0.35);
    var bh = Math.round(h * 0.35);

    [rtBody, rtXray, rtComp, rtFluidA, rtFluidB, rtBloomA, rtBloomB].forEach(function (rt) {
      if (rt) rt.dispose();
    });

    rtBody = createRT(pw, ph, THREE.UnsignedByteType);
    rtXray = createRT(pw, ph, THREE.UnsignedByteType);
    rtComp = createRT(pw, ph, THREE.UnsignedByteType);
    rtFluidA = createRT(fw, fh, fluidType);
    rtFluidB = createRT(fw, fh, fluidType);
    rtBloomA = createRT(bw, bh, THREE.UnsignedByteType);
    rtBloomB = createRT(bw, bh, THREE.UnsignedByteType);

    fluidMat.uniforms.uAspect.value = w / h;
  }

  // Rotation & Interaction State
  var groupBody = new THREE.Group();
  var groupXray = new THREE.Group();
  sceneBody.add(groupBody);
  sceneXray.add(groupXray);

  var rotY = 0;           // current Y rotation (radians)
  var targetRotVel = 0;   // scroll / drag impulse velocity
  var curRotVel = 0;
  var idleSpeed = reduceMotion ? 0 : (6.0 * Math.PI) / 180; // 6 deg/sec smooth continuous spin

  var mouseUv = new THREE.Vector2(0.5, 0.5);
  var prevMouseUv = new THREE.Vector2(0.5, 0.5);
  var pointerActive = 0;
  var isDragging = false;
  var dragLastX = 0;
  var introSweepDone = reduceMotion;
  var startTime = performance.now();
  var lastTime = startTime;
  var running = false;
  var contextLost = false;

  function updatePointer(clientX, clientY, activeVal) {
    var rect = wrap.getBoundingClientRect();
    var nx = (clientX - rect.left) / Math.max(rect.width, 1);
    var ny = 1.0 - (clientY - rect.top) / Math.max(rect.height, 1);
    if (hudMx) hudMx.textContent = String(Math.round(clientX)).padStart(3, '0');
    if (hudMy) hudMy.textContent = String(Math.round(clientY)).padStart(3, '0');
    if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
      prevMouseUv.copy(mouseUv);
      mouseUv.set(nx, ny);
      pointerActive = activeVal;
      introSweepDone = true;
    } else {
      pointerActive = 0;
    }
  }

  window.addEventListener('pointermove', function (ev) {
    if (isDragging) {
      var dx = ev.clientX - dragLastX;
      dragLastX = ev.clientX;
      targetRotVel += dx * 0.045;
    }
    updatePointer(ev.clientX, ev.clientY, 1.0);
  }, { passive: true });

  wrap.addEventListener('pointerdown', function (ev) {
    isDragging = true;
    dragLastX = ev.clientX;
    wrap.classList.add('is-dragging');
    updatePointer(ev.clientX, ev.clientY, 1.0);
  });

  window.addEventListener('pointerup', function () {
    isDragging = false;
    wrap.classList.remove('is-dragging');
  });

  // Wheel scrolling spins the 3D sculpture smoothly (exact unbelievablycrap.com behavior!)
  window.addEventListener('wheel', function (ev) {
    if (isOpen) return;
    targetRotVel += ev.deltaY * 0.0055;
  }, { passive: true });

  // WebGL context-loss & restore hygiene (webgl-craft §5)
  canvas.addEventListener('webglcontextlost', function (ev) {
    ev.preventDefault();
    contextLost = true;
    showFallback();
  });
  canvas.addEventListener('webglcontextrestored', function () {
    contextLost = false;
    if (fallback) fallback.hidden = true;
    canvas.style.display = 'block';
    resize();
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 100);
  });

  function render(now) {
    if (!running || contextLost) return;
    requestAnimationFrame(render);
    if (document.hidden) {
      lastTime = now;
      return;
    }

    var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    var elapsed = (now - startTime) / 1000;

    // Smooth rotational accumulator (idle spin + eased scroll/drag boost)
    curRotVel += (targetRotVel - curRotVel) * 0.09;
    targetRotVel *= 0.88;
    rotY += (idleSpeed + curRotVel) * dt;
    groupBody.rotation.y = rotY;
    groupXray.rotation.y = rotY;

    if (hudRot) {
      var deg = (((rotY * 180) / Math.PI) % 360 + 360) % 360;
      hudRot.textContent = String(Math.round(deg)).padStart(3, '0') + '°';
    }

    // Subtle opening holographic X-ray demo sweep (0.4s -> 2.1s) so visitor sees the effect immediately!
    if (!introSweepDone && elapsed > 0.35 && elapsed < 2.15) {
      var st = (elapsed - 0.35) / 1.80;
      var sy = 0.84 - st * 0.68;
      var sx = 0.50 + Math.sin(st * Math.PI * 2.0) * 0.06;
      prevMouseUv.copy(mouseUv);
      mouseUv.set(sx, sy);
      pointerActive = Math.sin(st * Math.PI) * 0.95;
    } else if (!introSweepDone && elapsed >= 2.15) {
      introSweepDone = true;
      pointerActive = 0;
    }

    bodyMat.uniforms.uTime.value = elapsed;
    xrayMat.uniforms.uTime.value = elapsed;
    combineMat.uniforms.uTime.value = elapsed;

    // 1) Update Ping-Pong Liquid Fluid Mask
    fluidMat.uniforms.uPrev.value = rtFluidA.texture;
    fluidMat.uniforms.uMouse.value.copy(mouseUv);
    fluidMat.uniforms.uPrevMouse.value.copy(prevMouseUv);
    fluidMat.uniforms.uActive.value = pointerActive;
    fluidMat.uniforms.uTime.value = elapsed;
    renderer.setRenderTarget(rtFluidB);
    renderer.render(scFluid, orthoCam);
    var tmp = rtFluidA;
    rtFluidA = rtFluidB;
    rtFluidB = tmp;
    pointerActive *= 0.62; // decays naturally when mouse pauses

    // 2) Render Scene A (Clay Body)
    renderer.setRenderTarget(rtBody);
    renderer.clear();
    renderer.render(sceneBody, camera);

    // 3) Render Scene B (Holographic Cyan X-Ray)
    renderer.setRenderTarget(rtXray);
    renderer.clear();
    renderer.render(sceneXray, camera);

    // 4) Composite A + B through Liquid Fluid Mask
    compMat.uniforms.uBody.value = rtBody.texture;
    compMat.uniforms.uXray.value = rtXray.texture;
    compMat.uniforms.uFluid.value = rtFluidA.texture;
    renderer.setRenderTarget(rtComp);
    renderer.clear();
    renderer.render(scComp, orthoCam);

    // 5) Bloom Extract + 2-Pass Separable Gaussian Blur
    brightMat.uniforms.uTex.value = rtComp.texture;
    renderer.setRenderTarget(rtBloomA);
    renderer.render(scBright, orthoCam);

    var bx = 1.6 / Math.max(rtBloomA.width, 1);
    var by = 1.6 / Math.max(rtBloomA.height, 1);
    for (var p = 0; p < 2; p++) {
      blurMat.uniforms.uTex.value = rtBloomA.texture;
      blurMat.uniforms.uDir.value.set(bx, 0);
      renderer.setRenderTarget(rtBloomB);
      renderer.render(scBlur, orthoCam);

      blurMat.uniforms.uTex.value = rtBloomB.texture;
      blurMat.uniforms.uDir.value.set(0, by);
      renderer.setRenderTarget(rtBloomA);
      renderer.render(scBlur, orthoCam);
    }

    // 6) Final Screen Pass: Bloom + CRT Scanlines + RGB Chromatic Aberration
    combineMat.uniforms.uScene.value = rtComp.texture;
    combineMat.uniforms.uBloom.value = rtBloomA.texture;
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(scCombine, orthoCam);
  }

  // Load single compact BJ3D binary mesh (shared by Clay Body & inset Holographic X-Ray)
  resize();
  fetch('./assets/3d/bahaa-body.bin?v=3d2')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(function (buf) {
      var bodyGeom = decodeBJ3D(buf);
      var bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
      var xrayMesh = new THREE.Mesh(bodyGeom, xrayMat);
      xrayMesh.scale.setScalar(0.992);

      groupBody.add(bodyMesh);
      groupXray.add(xrayMesh);

      running = true;
      startTime = performance.now();
      lastTime = startTime;
      dismissLoader();
      requestAnimationFrame(render);
    })
    .catch(function (err) {
      console.error('3D mesh load failed:', err);
      showFallback();
    });
})();
