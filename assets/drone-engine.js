/* ==========================================================================
   BAHAA JAHA — PHOTOREAL JEDDAH WATERFRONT + WEBGL2 HEX DRONE-LIGHT SKY (2026)
   - Scroll-driven 3D camera push-in over Jeddah Corniche & live Red Sea ripples
   - 18,000-point WebGL2 hexagonal drone constellation that flies toward camera
     on Hero exit (3D Z-tunnel starlight rush) and assembles cleanly into crisp
     formation inside the Jeddah Sky Window Finale!
   ========================================================================== */
(function (global) {
  'use strict';

  var IS_MOB = (window.innerWidth || 1024) < 768;
  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var COUNT = REDUCE ? 4500 : (IS_MOB ? 9500 : 18000);

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ------------------------------------------------------------------------
     1. PHOTOREAL JEDDAH CORNICHE MIDNIGHT SKYLINE + LIVE RED SEA WATER RIPPLES
     ------------------------------------------------------------------------ */
  function createJeddahBackdrop(droneCanvas, imgSrc) {
    var bg = document.createElement('canvas');
    bg.id = 'st-jeddah-canvas';
    bg.className = 'st-jeddah-canvas';
    bg.setAttribute('aria-hidden', 'true');
    if (droneCanvas && droneCanvas.parentNode) {
      droneCanvas.parentNode.insertBefore(bg, droneCanvas);
    }

    var ctx = bg.getContext('2d');
    if (!ctx) return { render: function () {}, setState: function () {} };

    var photo = new Image();
    photo.decoding = 'async';
    var loaded = false;

    var staticBuf = document.createElement('canvas');
    var staticCtx = staticBuf.getContext('2d');
    var W = 1440, H = 900, DPR = 1, waterY = 660;
    var alpha = 1, targetAlpha = 1;
    var zoom = 1, targetZoom = 1;
    var shiftY = 0, targetShiftY = 0;

    function rebuild() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(320, window.innerWidth || 1440);
      H = Math.max(420, window.innerHeight || 900);
      bg.width = Math.round(W * DPR);
      bg.height = Math.round(H * DPR);
      staticBuf.width = Math.round(W * DPR);
      staticBuf.height = Math.round(H * DPR);
      waterY = Math.round(H * (W < 768 ? 0.74 : 0.755));

      staticCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
      staticCtx.fillStyle = '#000000';
      staticCtx.fillRect(0, 0, W, H);

      if (loaded && photo.naturalWidth > 0) {
        var scale = Math.max(W / photo.naturalWidth, H / photo.naturalHeight);
        if (W < 768) scale = Math.max(scale, (H * 0.88) / photo.naturalHeight);
        var dw = photo.naturalWidth * scale;
        var dh = photo.naturalHeight * scale;
        var dx = (W - dw) * (W < 768 ? 0.42 : 0.50);
        var dy = H - dh + (W < 768 ? H * 0.03 : H * 0.02);
        staticCtx.drawImage(photo, dx, dy, dw, dh);

        // Seamless pitch-black top fade so headline + drone constellation read crisply
        var topFade = staticCtx.createLinearGradient(0, 0, 0, H * 0.44);
        topFade.addColorStop(0.0, '#000000');
        topFade.addColorStop(0.58, 'rgba(0, 0, 0, 0.78)');
        topFade.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        staticCtx.fillStyle = topFade;
        staticCtx.fillRect(0, 0, W, H * 0.45);

        // Gentle obsidian bottom vignette so white CTA pill pops cleanly over Red Sea
        var botFade = staticCtx.createLinearGradient(0, H * 0.78, 0, H);
        botFade.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
        botFade.addColorStop(0.75, 'rgba(0, 0, 0, 0.52)');
        botFade.addColorStop(1.0, 'rgba(0, 0, 0, 0.88)');
        staticCtx.fillStyle = botFade;
        staticCtx.fillRect(0, H * 0.78, W, H * 0.22);
      }
    }

    photo.onload = function () {
      loaded = true;
      rebuild();
    };
    photo.src = imgSrc;
    rebuild();
    window.addEventListener('resize', rebuild, { passive: true });

    function render(elapsed) {
      alpha += (targetAlpha - alpha) * 0.14;
      zoom += (targetZoom - zoom) * 0.12;
      shiftY += (targetShiftY - shiftY) * 0.12;

      if (alpha <= 0.008) {
        if (bg.style.opacity !== '0') bg.style.opacity = '0';
        return;
      }
      bg.style.opacity = alpha.toFixed(3);
      if (!REDUCE) {
        bg.style.transform = 'translate3d(0,' + shiftY.toFixed(1) + 'px,0) scale(' + zoom.toFixed(4) + ')';
      }

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(staticBuf, 0, 0, W, H);

      // Subtle living liquid Red Sea water shimmer over the real photographic water band
      if (loaded && !REDUCE) {
        var waterH = Math.max(1, H - waterY);
        var stripH = W < 768 ? 4 : 3;
        for (var wy = 0; wy < waterH; wy += stripH) {
          var prog = wy / waterH;
          var wave = Math.sin(wy * 0.14 - elapsed * 1.9) * (0.8 + prog * 3.8);
          ctx.drawImage(
            staticBuf,
            0, (waterY + wy) * DPR, W * DPR, Math.max(1, stripH * DPR),
            wave, waterY + wy, W, stripH + 0.5
          );
        }
      }
    }

    return {
      render: render,
      setState: function (a, z, y) {
        if (a !== undefined) targetAlpha = Math.max(0, Math.min(1, a));
        if (z !== undefined) targetZoom = z;
        if (y !== undefined) targetShiftY = y;
      }
    };
  }

  /* ------------------------------------------------------------------------
     2. BOLD HEXAGONAL-LATTICE GLOWING DRONE WORD ABOVE JEDDAH'S SKYLINE
     ------------------------------------------------------------------------ */
  function genHeroWord(word) {
    var pos = new Float32Array(COUNT * 3);
    var col = new Float32Array(COUNT * 3);
    var size = new Float32Array(COUNT);
    var rng = mulberry32(101);
    var txt = (word || 'ONE MIND').toUpperCase();
    var hexPts = [];

    try {
      var oc = document.createElement('canvas');
      oc.width = 1024;
      oc.height = 300;
      var octx = oc.getContext('2d');
      if (octx) {
        octx.clearRect(0, 0, oc.width, oc.height);
        var fSize = txt.length <= 5 ? 210 : (txt.length <= 7 ? 176 : 152);
        octx.font = '800 ' + fSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.fillStyle = '#ffffff';
        octx.fillText(txt, oc.width * 0.5, oc.height * 0.52);

        var img = octx.getImageData(0, 0, oc.width, oc.height).data;
        var dx = IS_MOB ? 10.2 : 8.6;
        var dy = dx * 0.866;
        var minX = oc.width, maxX = 0, minY = oc.height, maxY = 0;

        for (var row = 0, py = 12; py < oc.height - 12; row++, py += dy) {
          var xOff = (row & 1) ? dx * 0.5 : 0;
          for (var px = 12 + xOff; px < oc.width - 12; px += dx) {
            var a = img[(Math.round(py) * oc.width + Math.round(px)) * 4 + 3];
            if (a > 120) {
              hexPts.push([px, py]);
              if (px < minX) minX = px;
              if (px > maxX) maxX = px;
              if (py < minY) minY = py;
              if (py > maxY) maxY = py;
            }
          }
        }

        if (hexPts.length > 0) {
          var cx = (minX + maxX) * 0.5;
          var cy = (minY + maxY) * 0.5;
          var spanX = Math.max(1, maxX - minX);
          var spanY = Math.max(1, maxY - minY);
          var targetW = IS_MOB ? 1.56 : 2.32;
          var maxH = IS_MOB ? 0.38 : 0.54;
          var sc = Math.min(targetW / spanX, maxH / spanY);
          var wordY = IS_MOB ? 0.16 : 0.18;
          for (var p = 0; p < hexPts.length; p++) {
            hexPts[p] = [(hexPts[p][0] - cx) * sc, wordY - (hexPts[p][1] - cy) * sc];
          }
        }
      }
    } catch (e) {}

    var nWord = Math.floor(COUNT * 0.92);
    for (var i = 0; i < COUNT; i++) {
      var i3 = i * 3;
      if (i < nWord && hexPts.length) {
        var gp = hexPts[i % hexPts.length];
        var isCore = i < hexPts.length * 4;
        var j = isCore ? 0.0026 : 0.0085;
        pos[i3] = gp[0] + (rng() - 0.5) * j;
        pos[i3 + 1] = gp[1] + (rng() - 0.5) * j;
        pos[i3 + 2] = (rng() - 0.5) * 0.04;
        if (isCore) {
          col[i3] = 0.96; col[i3 + 1] = 0.98; col[i3 + 2] = 1.0;
          size[i] = 1.7 + rng() * 0.65;
        } else {
          col[i3] = 0.56; col[i3 + 1] = 0.68; col[i3 + 2] = 0.88;
          size[i] = 1.05 + rng() * 0.6;
        }
      } else {
        // Distant stars in Jeddah's night sky
        pos[i3] = (rng() - 0.5) * 5.0;
        pos[i3 + 1] = 0.05 + rng() * 1.55;
        pos[i3 + 2] = -0.8 + rng() * 0.6;
        col[i3] = 0.62; col[i3 + 1] = 0.70; col[i3 + 2] = 0.86;
        size[i] = 0.45 + rng() * 0.55;
      }
    }
    return { pos: pos, col: col, size: size };
  }

  var VERT_SRC = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 aPos;',
    'in vec3 aCol;',
    'in float aSize;',
    'in float aSeed;',
    'uniform float uDisperse;',
    'uniform float uRush;',
    'uniform float uTime;',
    'uniform float uAspect;',
    'uniform float uDpr;',
    'uniform vec2 uMouse;',
    'uniform float uScale;',
    'uniform float uFade;',
    'out vec3 vCol;',
    'out float vAlpha;',
    'void main() {',
    '  vec3 pos = aPos;',
    '  // 3D Z-tunnel starlight rush on Hero exit OR graceful swarm assembly on Finale',
    '  float d = uDisperse;',
    '  if (d > 0.001) {',
    '    float ang = d * (1.4 + aSeed * 2.4) * (aSeed > 0.5 ? 1.0 : -1.0);',
    '    float cs = cos(ang), sn = sin(ang);',
    '    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;',
    '    pos.xy *= (1.0 + d * (0.35 + aSeed * 0.85));',
    '    pos.y += (aSeed - 0.42) * d * 0.85;',
    '    pos.z += uRush * d * (1.15 + aSeed * 1.95) + (1.0 - abs(uRush)) * (aSeed - 0.5) * d * 1.6;',
    '  }',
    '  pos.y += sin(uTime * 1.35 + aSeed * 28.0) * 0.006;',
    '  float ry = uMouse.x * 0.08;',
    '  float rx = uMouse.y * 0.04;',
    '  float cy = cos(ry), sy = sin(ry);',
    '  pos.xz = mat2(cy, -sy, sy, cy) * pos.xz;',
    '  float cx = cos(rx), sx = sin(rx);',
    '  pos.yz = mat2(cx, -sx, sx, cx) * pos.yz;',
    '  pos *= uScale;',
    '  float camZ = 3.12;',
    '  float z = camZ - pos.z;',
    '  vec2 proj = (pos.xy * 1.68) / max(0.32, z);',
    '  proj.x /= max(0.5, uAspect);',
    '  gl_Position = vec4(proj, clamp((z - 0.5) / 8.0, -1.0, 1.0), 1.0);',
    '  float depthScale = clamp(2.85 / max(0.55, z), 0.6, 2.8);',
    '  gl_PointSize = clamp(aSize * depthScale * uDpr * 1.62, 1.3, 18.0);',
    '  vCol = aCol;',
    '  float twinkle = 0.85 + 0.15 * sin(uTime * 2.2 + aSeed * 90.0);',
    '  float nearFade = smoothstep(0.28, 0.72, z);',
    '  vAlpha = clamp(twinkle * uFade * nearFade * (1.0 - d * 0.65), 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAG_SRC = [
    '#version 300 es',
    'precision mediump float;',
    'in vec3 vCol;',
    'in float vAlpha;',
    'out vec4 fragColor;',
    'void main() {',
    '  vec2 uv = gl_PointCoord - 0.5;',
    '  float d = length(uv);',
    '  if (d > 0.5) discard;',
    '  float core = smoothstep(0.5, 0.05, d);',
    '  float hot = smoothstep(0.24, 0.0, d) * 0.52;',
    '  fragColor = vec4((vCol + vec3(hot)) * core * vAlpha, core * vAlpha);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  function createDroneEngine(canvas, config) {
    var cfg = config || {};
    var rootPrefix = (document.documentElement.getAttribute('data-asset-prefix') || '..').replace(/\/$/, '');
    var jeddahSrc = cfg.jeddahImg || (rootPrefix + '/assets/jeddah-skyline-hero.jpg');
    var jeddahBg = createJeddahBackdrop(canvas, jeddahSrc);
    var shape = genHeroWord(cfg.heroWord || 'ONE MIND');

    var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    var state = {
      fade: 1, targetFade: 1,
      disperse: 0, targetDisperse: 0,
      rush: 1, targetRush: 1,
      scale: 1, targetScale: 1,
      mouseX: 0, mouseY: 0, tMouseX: 0, tMouseY: 0
    };

    window.addEventListener('pointermove', function (ev) {
      state.tMouseX = (ev.clientX / (window.innerWidth || 1440) - 0.5) * 2;
      state.tMouseY = (ev.clientY / (window.innerHeight || 900) - 0.5) * 2;
    }, { passive: true });

    if (!gl) {
      function tickFallback(now) {
        jeddahBg.render(REDUCE ? 0 : now * 0.001);
        requestAnimationFrame(tickFallback);
      }
      requestAnimationFrame(tickFallback);
      return {
        setHeroState: function (opts) {
          if (opts) jeddahBg.setState(opts.heroBg, opts.bgZoom, opts.bgShiftY);
        }
      };
    }

    var vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
    var fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    var seeds = new Float32Array(COUNT);
    var srng = mulberry32(999);
    for (var si = 0; si < COUNT; si++) seeds[si] = srng();

    function makeVbo(data) {
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buf;
    }

    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    var loc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aCol: gl.getAttribLocation(prog, 'aCol'),
      aSize: gl.getAttribLocation(prog, 'aSize'),
      aSeed: gl.getAttribLocation(prog, 'aSeed'),
      uDisperse: gl.getUniformLocation(prog, 'uDisperse'),
      uRush: gl.getUniformLocation(prog, 'uRush'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uAspect: gl.getUniformLocation(prog, 'uAspect'),
      uDpr: gl.getUniformLocation(prog, 'uDpr'),
      uMouse: gl.getUniformLocation(prog, 'uMouse'),
      uScale: gl.getUniformLocation(prog, 'uScale'),
      uFade: gl.getUniformLocation(prog, 'uFade')
    };

    gl.bindBuffer(gl.ARRAY_BUFFER, makeVbo(shape.pos)); gl.enableVertexAttribArray(loc.aPos); gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, makeVbo(shape.col)); gl.enableVertexAttribArray(loc.aCol); gl.vertexAttribPointer(loc.aCol, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, makeVbo(shape.size)); gl.enableVertexAttribArray(loc.aSize); gl.vertexAttribPointer(loc.aSize, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, makeVbo(seeds)); gl.enableVertexAttribArray(loc.aSeed); gl.vertexAttribPointer(loc.aSeed, 1, gl.FLOAT, false, 0, 0);

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(Math.max(320, window.innerWidth || 1440) * dpr);
      canvas.height = Math.round(Math.max(320, window.innerHeight || 900) * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);

    var t0 = performance.now();
    function frame(now) {
      var elapsed = (now - t0) * 0.001;
      jeddahBg.render(REDUCE ? 0 : elapsed);
      state.mouseX += (state.tMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.tMouseY - state.mouseY) * 0.06;
      state.fade += (state.targetFade - state.fade) * 0.12;
      state.disperse += (state.targetDisperse - state.disperse) * 0.12;
      state.rush += (state.targetRush - state.rush) * 0.12;
      state.scale += (state.targetScale - state.scale) * 0.12;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (state.fade > 0.01) {
        gl.useProgram(prog);
        gl.bindVertexArray(vao);
        gl.uniform1f(loc.uDisperse, state.disperse);
        gl.uniform1f(loc.uRush, state.rush);
        gl.uniform1f(loc.uTime, REDUCE ? 0 : elapsed);
        gl.uniform1f(loc.uAspect, canvas.width / Math.max(1, canvas.height));
        gl.uniform1f(loc.uDpr, dpr);
        gl.uniform2f(loc.uMouse, state.mouseX, state.mouseY);
        gl.uniform1f(loc.uScale, state.scale);
        gl.uniform1f(loc.uFade, state.fade);
        gl.drawArrays(gl.POINTS, 0, COUNT);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    return {
      setHeroState: function (opts) {
        if (!opts) return;
        if (opts.fade !== undefined) state.targetFade = opts.fade;
        if (opts.disperse !== undefined) state.targetDisperse = opts.disperse;
        if (opts.rush !== undefined) state.targetRush = opts.rush;
        if (opts.scale !== undefined) state.targetScale = opts.scale;
        jeddahBg.setState(opts.heroBg, opts.bgZoom, opts.bgShiftY);
      }
    };
  }

  global.BJDroneEngine = { mount: createDroneEngine };
})(window);
