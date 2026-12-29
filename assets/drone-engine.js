/* ==========================================================================
   BAHAA JAHA — WEBGL2 3D DRONE-LIGHT PARTICLE MORPH ENGINE (2026)
   - Zero dependencies · Raw WebGL2 (#version 300 es) + 2D Canvas fallback
   - Single persistent cloud of 28,000 glowing light points (12,000 mobile)
   - Scroll-driven 3D vortex morphing across procedural architectural,
     brand-packaging, pixel-mascot & AI-portal point clouds
   - Live dot-matrix hero skyline + rippling night-water reflection
   ========================================================================== */
(function (global) {
  'use strict';

  var IS_MOB = (window.innerWidth || 1024) < 768;
  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var COUNT = REDUCE ? 6000 : (IS_MOB ? 12000 : 28000);

  /* ------------------------------------------------------------------------
     5x7 DOT-MATRIX FONT FOR DRONE-LIGHT HERO WORDS (ONE MIND / SPACE / BRAND / SYSTEMS)
     ------------------------------------------------------------------------ */
  var FONT_5X7 = {
    'A': ['01110','10001','10001','11111','10001','10001','10001'],
    'B': ['11110','10001','10001','11110','10001','10001','11110'],
    'C': ['01110','10001','10000','10000','10000','10001','01110'],
    'D': ['11110','10001','10001','10001','10001','10001','11110'],
    'E': ['11111','10000','10000','11110','10000','10000','11111'],
    'F': ['11111','10000','10000','11110','10000','10000','10000'],
    'H': ['10001','10001','10001','11111','10001','10001','10001'],
    'I': ['11111','00100','00100','00100','00100','00100','11111'],
    'J': ['00111','00010','00010','00010','10010','10010','01100'],
    'M': ['10001','11011','10101','10101','10001','10001','10001'],
    'N': ['10001','11001','10101','10011','10001','10001','10001'],
    'O': ['01110','10001','10001','10001','10001','10001','01110'],
    'P': ['11110','10001','10001','11110','10000','10000','10000'],
    'R': ['11110','10001','10001','11110','10100','10010','10001'],
    'S': ['01111','10000','10000','01110','00001','00001','11110'],
    'T': ['11111','00100','00100','00100','00100','00100','00100'],
    'Y': ['10001','10001','01010','00100','00100','00100','00100'],
    ' ': ['000','000','000','000','000','000','000']
  };

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Helper: allocate packed buffers per shape: pos(3), col(3), size(1) */
  function makeBuf(n) {
    return {
      pos: new Float32Array(n * 3),
      col: new Float32Array(n * 3),
      size: new Float32Array(n)
    };
  }

  function setPt(b, i, x, y, z, r, g, bl, sz) {
    var i3 = i * 3;
    b.pos[i3] = x; b.pos[i3 + 1] = y; b.pos[i3 + 2] = z;
    b.col[i3] = r; b.col[i3 + 1] = g; b.col[i3 + 2] = bl;
    b.size[i] = sz;
  }

  function sampleEdge(rng, x0, y0, z0, x1, y1, z1, jitter) {
    var t = rng();
    var j = jitter || 0.008;
    return [
      x0 + (x1 - x0) * t + (rng() - 0.5) * j,
      y0 + (y1 - y0) * t + (rng() - 0.5) * j,
      z0 + (z1 - z0) * t + (rng() - 0.5) * j
    ];
  }

  function sampleBoxEdges(rng, cx, cy, cz, w, h, d, jitter) {
    var hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
    var e = Math.floor(rng() * 12);
    var t = rng() - 0.5;
    var j = jitter || 0.012;
    var x = cx, y = cy, z = cz;
    if (e < 4) {
      x = cx + t * w;
      y = cy + ((e & 1) ? hh : -hh);
      z = cz + ((e & 2) ? hd : -hd);
    } else if (e < 8) {
      x = cx + ((e & 1) ? hw : -hw);
      y = cy + t * h;
      z = cz + ((e & 2) ? hd : -hd);
    } else {
      x = cx + ((e & 1) ? hw : -hw);
      y = cy + ((e & 2) ? hh : -hh);
      z = cz + t * d;
    }
    return [x + (rng() - 0.5) * j, y + (rng() - 0.5) * j, z + (rng() - 0.5) * j];
  }

  function sampleBoxSurface(rng, cx, cy, cz, w, h, d) {
    var hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
    var face = Math.floor(rng() * 6);
    var u = (rng() - 0.5), v = (rng() - 0.5);
    if (face === 0) return [cx + u * w, cy + v * h, cz + hd];
    if (face === 1) return [cx + u * w, cy + v * h, cz - hd];
    if (face === 2) return [cx + hw, cy + v * h, cz + u * d];
    if (face === 3) return [cx - hw, cy + v * h, cz + u * d];
    if (face === 4) return [cx + u * w, cy + hh, cz + v * d];
    return [cx + u * w, cy - hh, cz + v * d];
  }

  /* ------------------------------------------------------------------------
     SHAPE 0: BOLD HEX-PACKED DRONE-LIGHT HERO WORD OVER JEDDAH CORNICHE SKYLINE
     (High-density hexagonal drone formation matching Apple-keynote craft!)
     ------------------------------------------------------------------------ */
  function genHeroSkyline(word, accentRgb) {
    var b = makeBuf(COUNT);
    var rng = mulberry32(101);
    var txt = (word || 'ONE MIND').toUpperCase();
    var hexPts = [];

    // Sample bold geometric display font onto a crisp hexagonal drone grid!
    try {
      var oc = document.createElement('canvas');
      oc.width = 1024;
      oc.height = 300;
      var octx = oc.getContext('2d');
      if (octx) {
        octx.clearRect(0, 0, oc.width, oc.height);
        var fSize = txt.length <= 5 ? 210 : (txt.length <= 7 ? 176 : 156);
        octx.font = '800 ' + fSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.fillStyle = '#ffffff';
        octx.fillText(txt, oc.width * 0.5, oc.height * 0.52);

        var img = octx.getImageData(0, 0, oc.width, oc.height).data;
        var dx = IS_MOB ? 10.5 : 8.8;
        var dy = dx * 0.866; // True hexagonal lattice ratio (sqrt(3)/2)
        var minX = oc.width, maxX = 0, minY = oc.height, maxY = 0;

        for (var row = 0, py = 12; py < oc.height - 12; row++, py += dy) {
          var xOff = (row & 1) ? dx * 0.5 : 0;
          for (var px = 12 + xOff; px < oc.width - 12; px += dx) {
            var ix = Math.round(px);
            var iy = Math.round(py);
            var a = img[(iy * oc.width + ix) * 4 + 3];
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
          // Scale cleanly to span majestically above Jeddah's Corniche skyline
          var targetW = IS_MOB ? 1.56 : 2.38;
          var maxH = IS_MOB ? 0.42 : 0.62;
          var sc = Math.min(targetW / spanX, maxH / spanY);
          var wordY = IS_MOB ? 0.08 : 0.09;
          for (var p = 0; p < hexPts.length; p++) {
            hexPts[p] = [
              (hexPts[p][0] - cx) * sc,
              wordY - (hexPts[p][1] - cy) * sc
            ];
          }
        }
      }
    } catch (e) {}

    // Fallback to 5x7 matrix if canvas text sampling is unavailable
    if (!hexPts.length) {
      var colCursor = 0;
      for (var c = 0; c < txt.length; c++) {
        var ch = FONT_5X7[txt[c]] || FONT_5X7[' '];
        var cw = ch[0].length;
        for (var r = 0; r < ch.length; r++) {
          for (var k = 0; k < cw; k++) {
            if (ch[r][k] === '1') hexPts.push([colCursor + k, 6 - r]);
          }
        }
        colCursor += cw + 1;
      }
      var totalW = Math.max(1, colCursor - 1);
      var scF = (IS_MOB ? 1.5 : 2.1) / totalW;
      for (var q = 0; q < hexPts.length; q++) {
        hexPts[q] = [(hexPts[q][0] - totalW * 0.5) * scF, 0.10 + (hexPts[q][1] - 3) * scF * 1.15];
      }
    }

    // 90% packed into razor-clean glowing hex drone orbs, 10% faint night-sky bokeh stars
    var nWord = Math.floor(COUNT * 0.90);
    for (var i = 0; i < COUNT; i++) {
      if (i < nWord && hexPts.length) {
        var gp = hexPts[i % hexPts.length];
        // Tight cluster per drone node so each hex dot reads as a crisp bright LED orb with soft halo!
        var isCore = (i < hexPts.length * 4);
        var j = isCore ? 0.0028 : 0.0095;
        var lx = gp[0] + (rng() - 0.5) * j;
        var ly = gp[1] + (rng() - 0.5) * j;
        var lz = (rng() - 0.5) * 0.045;
        if (isCore) {
          setPt(b, i, lx, ly, lz, 0.96, 0.98, 1.0, 1.65 + rng() * 0.65);
        } else {
          // Subtle luminous atmospheric halo around each drone orb
          setPt(b, i, lx, ly, lz, 0.55, 0.66, 0.84, 1.05 + rng() * 0.65);
        }
      } else {
        // Subtle distant stars high in Jeddah's night sky
        setPt(b, i, (rng() - 0.5) * 5.0, -0.05 + rng() * 1.65, -0.8 + rng() * 0.6, 0.58, 0.66, 0.82, 0.45 + rng() * 0.55);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     JEDDAH CORNICHE WATERFRONT NIGHT SKYLINE + KING FAHD FOUNTAIN + RED SEA RIPPLES
     Renders razor-sharp Jeddah landmarks & live liquid water reflection behind Hero!
     ------------------------------------------------------------------------ */
  function createJeddahBackdrop(droneCanvas, heroWord, heroAccent) {
    var bg = document.createElement('canvas');
    bg.id = 'st-jeddah-canvas';
    bg.className = 'st-jeddah-canvas';
    bg.setAttribute('aria-hidden', 'true');
    if (droneCanvas && droneCanvas.parentNode) {
      droneCanvas.parentNode.insertBefore(bg, droneCanvas);
    }

    var ctx = bg.getContext('2d');
    if (!ctx) return { render: function () {}, setAlpha: function () {} };

    var skyBuf = document.createElement('canvas');
    var skyCtx = skyBuf.getContext('2d');
    var reflBuf = document.createElement('canvas');
    var reflCtx = reflBuf.getContext('2d');

    var W = 1440, H = 900, DPR = 1, horizonY = 648;
    var beacons = [];
    var fountainX = 0;
    var fountainH = 0;
    var alpha = 1;
    var targetAlpha = 1;

    function buildJeddahSkyline() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(320, window.innerWidth || 1440);
      H = Math.max(420, window.innerHeight || 900);
      bg.width = Math.round(W * DPR);
      bg.height = Math.round(H * DPR);
      horizonY = Math.round(H * (W < 768 ? 0.71 : 0.725));

      skyBuf.width = Math.round(W * DPR);
      skyBuf.height = Math.round(horizonY * DPR);
      reflBuf.width = Math.round(W * DPR);
      reflBuf.height = Math.round(horizonY * DPR);

      skyCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
      skyCtx.clearRect(0, 0, W, horizonY);

      // 1. Deep Jeddah Red Sea Night Sky Gradient (pure #000 top -> faint midnight coastal glow at horizon)
      var skyGrad = skyCtx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0.0, '#000000');
      skyGrad.addColorStop(0.42, '#020306');
      skyGrad.addColorStop(0.76, '#070a10');
      skyGrad.addColorStop(1.0, '#101520');
      skyCtx.fillStyle = skyGrad;
      skyCtx.fillRect(0, 0, W, horizonY);

      // Subtle atmospheric warmth along Jeddah Corniche waterfront horizon
      var hGlow = skyCtx.createRadialGradient(W * 0.5, horizonY, W * 0.04, W * 0.5, horizonY, W * 0.65);
      hGlow.addColorStop(0, 'rgba(255, 206, 138, 0.075)');
      hGlow.addColorStop(0.55, 'rgba(130, 160, 210, 0.04)');
      hGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      skyCtx.fillStyle = hGlow;
      skyCtx.fillRect(0, 0, W, horizonY);

      var rng = mulberry32(202607); // Deterministic Jeddah Corniche seed
      beacons = [];
      var scaleH = Math.min(H * 0.34, Math.max(145, W * 0.19));

      // Helper: draw crisp architectural tower with realistic clustered warm lit windows
      function drawTower(x, w, h, opts) {
        opts = opts || {};
        var topY = horizonY - h;
        var baseCol = opts.col || '#080b10';
        var edgeCol = opts.edge || 'rgba(195, 212, 238, 0.09)';

        skyCtx.save();
        if (opts.curve === 'lamarL') {
          // Lamar Left Curved Tower (sweeping organic curve)
          skyCtx.beginPath();
          skyCtx.moveTo(x, horizonY);
          skyCtx.quadraticCurveTo(x - w * 0.22, horizonY - h * 0.52, x + w * 0.18, topY);
          skyCtx.lineTo(x + w * 0.88, topY + h * 0.06);
          skyCtx.quadraticCurveTo(x + w * 0.72, horizonY - h * 0.45, x + w, horizonY);
          skyCtx.closePath();
          skyCtx.fillStyle = baseCol;
          skyCtx.fill();
          skyCtx.strokeStyle = edgeCol;
          skyCtx.lineWidth = 0.8;
          skyCtx.stroke();
          skyCtx.clip();
        } else if (opts.curve === 'lamarR') {
          // Lamar Right Curved Twin Tower
          skyCtx.beginPath();
          skyCtx.moveTo(x, horizonY);
          skyCtx.quadraticCurveTo(x + w * 0.28, horizonY - h * 0.48, x + w * 0.10, topY + h * 0.05);
          skyCtx.lineTo(x + w * 0.80, topY);
          skyCtx.quadraticCurveTo(x + w * 1.18, horizonY - h * 0.52, x + w, horizonY);
          skyCtx.closePath();
          skyCtx.fillStyle = baseCol;
          skyCtx.fill();
          skyCtx.strokeStyle = edgeCol;
          skyCtx.lineWidth = 0.8;
          skyCtx.stroke();
          skyCtx.clip();
        } else if (opts.curve === 'hq') {
          // Headquarters Business Park (HQ Tower) — Iconic Jeddah Waterfront Curved Sail Blade!
          skyCtx.beginPath();
          skyCtx.moveTo(x, horizonY);
          skyCtx.quadraticCurveTo(x - w * 0.10, horizonY - h * 0.56, x + w * 0.24, topY);
          skyCtx.lineTo(x + w * 0.74, topY + h * 0.03);
          skyCtx.quadraticCurveTo(x + w * 1.12, horizonY - h * 0.50, x + w, horizonY);
          skyCtx.closePath();
          skyCtx.fillStyle = '#090d14';
          skyCtx.fill();
          skyCtx.strokeStyle = 'rgba(215, 230, 255, 0.16)';
          skyCtx.lineWidth = 1;
          skyCtx.stroke();
          skyCtx.clip();
        } else if (opts.curve === 'stepped') {
          // Stepped luxury Corniche tower (Shangri-La / Al Jawharah style)
          skyCtx.beginPath();
          skyCtx.moveTo(x, horizonY);
          skyCtx.lineTo(x, topY + h * 0.16);
          skyCtx.lineTo(x + w * 0.16, topY + h * 0.16);
          skyCtx.lineTo(x + w * 0.16, topY);
          skyCtx.lineTo(x + w * 0.84, topY);
          skyCtx.lineTo(x + w * 0.84, topY + h * 0.12);
          skyCtx.lineTo(x + w, topY + h * 0.12);
          skyCtx.lineTo(x + w, horizonY);
          skyCtx.closePath();
          skyCtx.fillStyle = baseCol;
          skyCtx.fill();
          skyCtx.strokeStyle = edgeCol;
          skyCtx.lineWidth = 0.7;
          skyCtx.stroke();
          skyCtx.clip();
        } else {
          skyCtx.fillStyle = baseCol;
          skyCtx.fillRect(x, topY, w, h);
          skyCtx.fillStyle = edgeCol;
          skyCtx.fillRect(x, topY, 0.8, h);
          skyCtx.beginPath();
          skyCtx.rect(x, topY, w, h);
          skyCtx.clip();
        }

        // Crisp Architectural Window Grid (clustered realistic occupancy)
        var stepX = opts.winStepX || 4.2;
        var stepY = opts.winStepY || 5.2;
        var winW = Math.max(1.3, stepX * 0.48);
        var winH = Math.max(1.5, stepY * 0.44);
        var cols = Math.max(1, Math.floor((w - 4) / stepX));
        var rows = Math.max(2, Math.floor((h - 6) / stepY));
        var density = opts.density || 0.34;

        for (var r = 0; r < rows; r++) {
          var wy = topY + 5 + r * stepY;
          // Some floors are mechanical dark bands, some are bright occupied office floors
          var floorRoll = rng();
          if (floorRoll < 0.12) continue;
          var floorBias = floorRoll > 0.84 ? 0.26 : 0;

          // Optional NCB sky-court glowing voids
          if (opts.skyCourts && (r === Math.floor(rows * 0.28) || r === Math.floor(rows * 0.56) || r === Math.floor(rows * 0.80))) {
            skyCtx.fillStyle = 'rgba(255, 214, 152, 0.42)';
            skyCtx.fillRect(x + w * 0.22, wy, w * 0.56, stepY * 1.3);
            continue;
          }

          for (var c = 0; c < cols; c++) {
            if (rng() > density + floorBias) continue;
            var wx = x + 3 + c * stepX;
            var tone = rng();
            var a = 0.32 + rng() * 0.56;
            if (tone < 0.54) {
              skyCtx.fillStyle = 'rgba(255, 224, 168, ' + a.toFixed(2) + ')'; // Warm gold
            } else if (tone < 0.80) {
              skyCtx.fillStyle = 'rgba(255, 245, 224, ' + a.toFixed(2) + ')'; // Warm ivory
            } else if (tone < 0.92) {
              skyCtx.fillStyle = 'rgba(255, 178, 96, ' + (a * 0.9).toFixed(2) + ')'; // Rich amber
            } else {
              skyCtx.fillStyle = 'rgba(205, 226, 255, ' + (a * 0.78).toFixed(2) + ')'; // Cool office white
            }
            skyCtx.fillRect(wx, wy, winW, winH);
          }
        }

        // Architectural Crown Light Band for landmark Jeddah towers
        if (opts.crown) {
          skyCtx.fillStyle = 'rgba(255, 232, 188, 0.42)';
          skyCtx.fillRect(x + 2, topY + 2, w - 4, 1.4);
          skyCtx.fillStyle = 'rgba(255, 232, 188, 0.18)';
          skyCtx.fillRect(x + 2, topY + 6, w - 4, 1.1);
        }
        skyCtx.restore();

        if (opts.beacon) {
          beacons.push({ x: x + w * 0.5, y: topY - 1.5, phase: rng() * 6.28 });
        }
      }

      // 2. Background Layer: Distant Jeddah City Depth Silhouettes (low contrast)
      for (var bgIdx = 0; bgIdx < 48; bgIdx++) {
        var bx = (bgIdx / 48) * W + (rng() - 0.5) * 26;
        var bw = 12 + rng() * 28;
        var bh = scaleH * (0.14 + rng() * 0.38);
        drawTower(bx, bw, bh, { col: '#05070b', edge: 'rgba(160,180,210,0.04)', density: 0.16, winStepX: 4.8, winStepY: 6.0 });
      }

      // 3. Foreground Layer: Iconic Jeddah Corniche Waterfront Skyline (West/North -> South)
      // Left Corniche residential towers + Al Jawharah Tower
      drawTower(W * 0.005, Math.max(18, W * 0.022), scaleH * 0.68, { density: 0.42, crown: true });
      drawTower(W * 0.032, Math.max(16, W * 0.020), scaleH * 0.48, { density: 0.36 });
      drawTower(W * 0.056, Math.max(20, W * 0.024), scaleH * 0.88, { curve: 'stepped', density: 0.44, crown: true, beacon: true }); // Al Jawharah Tower
      drawTower(W * 0.088, Math.max(18, W * 0.022), scaleH * 0.56, { density: 0.38 });
      drawTower(W * 0.118, Math.max(22, W * 0.025), scaleH * 0.72, { density: 0.40, crown: true });
      drawTower(W * 0.152, Math.max(16, W * 0.020), scaleH * 0.44, { density: 0.34 });
      drawTower(W * 0.180, Math.max(22, W * 0.026), scaleH * 0.82, { curve: 'stepped', density: 0.44, crown: true, beacon: true }); // Shangri-La / Burj Assila

      // Lamar Twin Curved Towers (Jeddah's unmistakable twin waterfront towers!)
      drawTower(W * 0.222, Math.max(22, W * 0.024), scaleH * 0.98, { curve: 'lamarL', density: 0.46, crown: true, beacon: true });
      drawTower(W * 0.252, Math.max(20, W * 0.022), scaleH * 0.86, { curve: 'lamarR', density: 0.44, crown: true, beacon: true });

      // Mid-Corniche low-to-mid waterfront clusters framing King Fahd's Fountain bay
      drawTower(W * 0.292, Math.max(20, W * 0.026), scaleH * 0.48, { density: 0.38 });
      drawTower(W * 0.326, Math.max(18, W * 0.022), scaleH * 0.34, { density: 0.34 });
      drawTower(W * 0.358, Math.max(22, W * 0.026), scaleH * 0.42, { density: 0.36 });

      // King Fahd's Fountain Position (open Red Sea bay gap at x ≈ 43.5%!)
      fountainX = W * 0.435;
      fountainH = scaleH * 1.12;

      // Central Corniche Waterfront Towers east of the Fountain
      drawTower(W * 0.505, Math.max(20, W * 0.024), scaleH * 0.46, { density: 0.38 });
      drawTower(W * 0.538, Math.max(18, W * 0.022), scaleH * 0.62, { density: 0.40, crown: true });
      drawTower(W * 0.570, Math.max(24, W * 0.028), scaleH * 0.52, { density: 0.38 });

      // Headquarters Business Park (HQ Tower) — Iconic Jeddah Curved Sail Monolith!
      drawTower(W * 0.614, Math.max(28, W * 0.032), scaleH * 1.04, { curve: 'hq', density: 0.46, crown: true, beacon: true });

      // Corniche mid-rises + NCB (Al-Ahli) Iconic Sky-Court Tower
      drawTower(W * 0.658, Math.max(20, W * 0.024), scaleH * 0.58, { density: 0.38 });
      drawTower(W * 0.692, Math.max(18, W * 0.022), scaleH * 0.44, { density: 0.36 });
      drawTower(W * 0.724, Math.max(24, W * 0.028), scaleH * 0.88, { density: 0.36, skyCourts: true, crown: true, beacon: true }); // NCB Tower

      // Jeddah Flagpole (tall slender spire silhouette!)
      var flagX = W * 0.785;
      var flagH = scaleH * 0.92;
      skyCtx.strokeStyle = 'rgba(220, 232, 250, 0.24)';
      skyCtx.lineWidth = 1.2;
      skyCtx.beginPath();
      skyCtx.moveTo(flagX, horizonY);
      skyCtx.lineTo(flagX, horizonY - flagH);
      skyCtx.stroke();
      beacons.push({ x: flagX, y: horizonY - flagH, phase: 1.9 });

      // South Corniche & Al-Balad Waterfront Horizon
      drawTower(W * 0.806, Math.max(22, W * 0.026), scaleH * 0.64, { curve: 'stepped', density: 0.42, crown: true });
      drawTower(W * 0.842, Math.max(18, W * 0.022), scaleH * 0.46, { density: 0.36 });
      drawTower(W * 0.874, Math.max(24, W * 0.028), scaleH * 0.76, { density: 0.42, crown: true, beacon: true });
      drawTower(W * 0.912, Math.max(20, W * 0.024), scaleH * 0.54, { density: 0.38 });
      drawTower(W * 0.946, Math.max(26, W * 0.032), scaleH * 0.84, { curve: 'stepped', density: 0.44, crown: true, beacon: true });
      drawTower(W * 0.982, Math.max(18, W * 0.022), scaleH * 0.48, { density: 0.36 });

      // 4. Continuous Warm Jeddah Corniche Seawall Promenade Lights along Horizon!
      for (var lx = 4; lx < W; lx += 7) {
        if (Math.abs(lx - fountainX) < W * 0.045) continue;
        var la = 0.28 + rng() * 0.45;
        skyCtx.fillStyle = 'rgba(255, 214, 146, ' + la.toFixed(2) + ')';
        skyCtx.fillRect(lx, horizonY - 2, 2.2, 1.8);
      }

      // 5. Build Reflection Source Buffer (Jeddah Skyline + Soft White Glow of the Drone Word!)
      reflCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
      reflCtx.clearRect(0, 0, W, horizonY);
      reflCtx.drawImage(skyBuf, 0, 0, W, horizonY);

      // Add soft diffused reflection glow of the bold drone word into the water reflection buffer
      reflCtx.save();
      var wordReflectY = horizonY * 0.62;
      var txtStr = (heroWord || 'ONE MIND').toUpperCase();
      var rfSize = W < 768 ? 58 : (txtStr.length <= 5 ? 112 : 90);
      reflCtx.font = '800 ' + rfSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
      reflCtx.textAlign = 'center';
      reflCtx.textBaseline = 'middle';
      reflCtx.shadowColor = 'rgba(220, 236, 255, 0.55)';
      reflCtx.shadowBlur = 24;
      reflCtx.fillStyle = 'rgba(230, 240, 255, 0.34)';
      reflCtx.fillText(txtStr, W * 0.5, wordReflectY);
      reflCtx.restore();
    }

    buildJeddahSkyline();
    window.addEventListener('resize', buildJeddahSkyline, { passive: true });

    function drawFountain(t, targetCtx, isRefl) {
      var fx = fountainX;
      var fh = fountainH;
      targetCtx.save();
      // Upward illuminated vertical plume of King Fahd's Fountain
      var sway = Math.sin(t * 0.85) * 2.2;
      var grad = targetCtx.createLinearGradient(fx, horizonY, fx + sway, horizonY - fh);
      grad.addColorStop(0.0, isRefl ? 'rgba(255, 224, 166, 0.45)' : 'rgba(255, 236, 198, 0.82)');
      grad.addColorStop(0.35, isRefl ? 'rgba(225, 238, 255, 0.28)' : 'rgba(235, 244, 255, 0.56)');
      grad.addColorStop(0.82, 'rgba(210, 230, 255, 0.16)');
      grad.addColorStop(1.0, 'rgba(210, 230, 255, 0)');

      targetCtx.beginPath();
      targetCtx.moveTo(fx - 4.5, horizonY);
      targetCtx.quadraticCurveTo(fx - 2.2, horizonY - fh * 0.52, fx + sway, horizonY - fh);
      targetCtx.quadraticCurveTo(fx + 2.8, horizonY - fh * 0.52, fx + 4.5, horizonY);
      targetCtx.closePath();
      targetCtx.fillStyle = grad;
      targetCtx.fill();

      // Soft atmospheric mist halo around the fountain jet
      var mist = targetCtx.createRadialGradient(fx, horizonY - fh * 0.14, 2, fx, horizonY - fh * 0.35, fh * 0.48);
      mist.addColorStop(0, 'rgba(255, 228, 178, 0.24)');
      mist.addColorStop(0.5, 'rgba(180, 210, 255, 0.07)');
      mist.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = mist;
      targetCtx.fillRect(fx - fh * 0.5, horizonY - fh * 1.1, fh, fh * 1.1);

      // Animated rising water sparkle droplets
      if (!isRefl) {
        for (var d = 0; d < 18; d++) {
          var p = ((t * 0.42 + d / 18) % 1);
          var dy = horizonY - p * fh * 0.95;
          var spread = (1 - p) * 2.5 + p * 7.0;
          var dx = fx + sway * p + Math.sin(d * 17.3 + t * 2.4) * spread * 0.45;
          var da = Math.sin(p * 3.14159) * 0.55;
          targetCtx.fillStyle = 'rgba(245, 250, 255, ' + da.toFixed(2) + ')';
          targetCtx.fillRect(dx, dy, 1.5, 2.2);
        }
      }
      targetCtx.restore();
    }

    function render(elapsed) {
      alpha += (targetAlpha - alpha) * 0.12;
      if (alpha <= 0.008) {
        if (bg.style.opacity !== '0') bg.style.opacity = '0';
        return;
      }
      bg.style.opacity = alpha.toFixed(3);

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 1. Composite crisp Jeddah Corniche Night Skyline above Horizon
      ctx.drawImage(skyBuf, 0, 0, W, horizonY);

      // 2. Live King Fahd's Fountain Plume
      drawFountain(elapsed, ctx, false);

      // 3. Pulsing Red Rooftop Aviation Beacons on Jeddah's Tallest Towers (soft photographic radial halo)
      for (var bi = 0; bi < beacons.length; bi++) {
        var b = beacons[bi];
        var pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + b.phase));
        var rg = ctx.createRadialGradient(b.x, b.y, 0.4, b.x, b.y, 7.5);
        rg.addColorStop(0, 'rgba(255, 72, 64, ' + (pulse * 0.92).toFixed(2) + ')');
        rg.addColorStop(0.32, 'rgba(255, 45, 40, ' + (pulse * 0.34).toFixed(2) + ')');
        rg.addColorStop(1, 'rgba(255, 30, 30, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 7.5, 0, 6.283);
        ctx.fill();
      }

      // 4. Real-Time Rippling Red Sea Water Reflection (y = horizonY -> H)
      var waterH = Math.max(1, H - horizonY);
      ctx.fillStyle = '#020306';
      ctx.fillRect(0, horizonY, W, waterH);

      var stripH = W < 768 ? 2.5 : 2;
      var srcScale = 1.45; // Subtle vertical perspective stretch in water
      for (var wy = 0; wy < waterH; wy += stripH) {
        var prog = wy / waterH; // 0 at waterline -> 1 at bottom of viewport
        var srcY = Math.max(0, horizonY - 2 - wy * srcScale);
        var amp = 1.4 + prog * 11.5;
        var wave = Math.sin(wy * 0.16 - elapsed * 2.1) * amp
                 + Math.cos(wy * 0.065 + elapsed * 1.35) * (amp * 0.45);

        ctx.globalAlpha = (1 - prog * 0.48) * 0.88;
        ctx.drawImage(
          reflBuf,
          0, srcY * DPR, W * DPR, Math.max(1, stripH * DPR),
          wave, horizonY + wy, W, stripH + 0.5
        );

        // Dark liquid specular wave trough lines (creates authentic glossy night-water sheen!)
        var trough = 0.5 + 0.5 * Math.sin(wy * 0.24 - elapsed * 1.9 + Math.cos(wy * 0.09) * 1.5);
        if (trough > 0.52) {
          ctx.globalAlpha = (trough - 0.52) * 0.72;
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, horizonY + wy, W, stripH);
        }
      }
      ctx.globalAlpha = 1;

      // Shimmering liquid reflection of King Fahd's Fountain in the Red Sea waves
      ctx.save();
      for (var fy = 0; fy < waterH * 0.78; fy += 2.5) {
        var fp = fy / Math.max(1, waterH * 0.78);
        var fw = 5 + fp * 34 + Math.sin(fy * 0.35 + elapsed * 3.1) * 4;
        var fShift = Math.sin(fy * 0.16 - elapsed * 2.3) * (1.8 + fp * 10);
        var fa = (1 - fp) * (0.20 + 0.16 * (0.5 + 0.5 * Math.sin(fy * 0.28 - elapsed * 2.6)));
        var lg = ctx.createLinearGradient(fountainX - fw * 0.5 + fShift, 0, fountainX + fw * 0.5 + fShift, 0);
        lg.addColorStop(0, 'rgba(255, 224, 175, 0)');
        lg.addColorStop(0.5, 'rgba(255, 232, 192, ' + fa.toFixed(3) + ')');
        lg.addColorStop(1, 'rgba(255, 224, 175, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(fountainX - fw * 0.5 + fShift, horizonY + fy, fw, 2.2);
      }
      ctx.restore();

      // Crisp horizon waterline sheen + gentle bottom vignette for CTA legibility
      var wEdge = ctx.createLinearGradient(0, horizonY - 2, 0, horizonY + 18);
      wEdge.addColorStop(0, 'rgba(255, 226, 178, 0.18)');
      wEdge.addColorStop(0.35, 'rgba(180, 205, 240, 0.08)');
      wEdge.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = wEdge;
      ctx.fillRect(0, horizonY - 2, W, 20);

      var botFade = ctx.createLinearGradient(0, H - Math.min(180, waterH * 0.85), 0, H);
      botFade.addColorStop(0, 'rgba(0, 0, 0, 0)');
      botFade.addColorStop(1, 'rgba(0, 0, 0, 0.62)');
      ctx.fillStyle = botFade;
      ctx.fillRect(0, horizonY, W, waterH);
    }

    return {
      render: render,
      setAlpha: function (a) { targetAlpha = Math.max(0, Math.min(1, a)); }
    };
  }

  /* ------------------------------------------------------------------------
     SHAPE 1: 3D ARCHITECTURAL COURTYARD VILLA (ATHAR / NASEEM)
     ------------------------------------------------------------------------ */
  function genVilla() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(202);
    var p;
    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.30) {
        // Main 2-storey limestone monolithic block (edges + crisp facade points)
        p = rng() < 0.65
          ? sampleBoxEdges(rng, 0.15, 0.08, 0.0, 1.35, 0.68, 0.85, 0.014)
          : sampleBoxSurface(rng, 0.15, 0.08, 0.0, 1.35, 0.68, 0.85);
        setPt(b, i, p[0], p[1], p[2], 0.95, 0.85, 0.68, rng() < 0.65 ? 1.55 : 0.95);
      } else if (u < 0.48) {
        // Upper cantilevered wing + thin floating roof canopy
        p = rng() < 0.7
          ? sampleBoxEdges(rng, -0.18, 0.38, 0.12, 1.05, 0.28, 0.72, 0.012)
          : sampleBoxSurface(rng, -0.18, 0.38, 0.12, 1.05, 0.28, 0.72);
        setPt(b, i, p[0], p[1], p[2], 1.0, 0.96, 0.90, 1.4);
      } else if (u < 0.62) {
        // Glowing bronze vertical louver slats & deep portal doorway
        var slat = Math.floor(rng() * 14);
        var sx = -0.35 + slat * 0.078;
        var sy = -0.22 + rng() * 0.58;
        var sz = 0.43 + (rng() - 0.5) * 0.02;
        setPt(b, i, sx, sy, sz, 0.98, 0.72, 0.32, 1.65);
      } else if (u < 0.78) {
        // Reflecting infinity pool + architectural ground plinth grid
        var gx = -0.95 + rng() * 1.9;
        var gz = -0.65 + rng() * 1.35;
        var isPool = (gx < 0.15 && gz > 0.28);
        if (isPool) {
          setPt(b, i, gx, -0.28 + (rng() - 0.5) * 0.01, gz, 0.32, 0.82, 0.96, 1.25);
        } else {
          // Crisp architectural floorplan lines
          var snap = rng() < 0.5 ? Math.round(gx * 6) / 6 : gx;
          var snapZ = rng() >= 0.5 ? Math.round(gz * 6) / 6 : gz;
          setPt(b, i, snap, -0.27, snapZ, 0.58, 0.54, 0.48, 0.85);
        }
      } else if (u < 0.90) {
        // Courtyard olive tree canopy (organic glowing cluster)
        var ang = rng() * Math.PI * 2;
        var rad = Math.pow(rng(), 0.5) * 0.26;
        var tx = -0.68 + Math.cos(ang) * rad;
        var ty = 0.05 + (rng() - 0.4) * 0.24;
        var tz = 0.08 + Math.sin(ang) * rad;
        if (rng() < 0.18) { tx = -0.68 + (rng() - 0.5) * 0.04; ty = -0.26 + rng() * 0.26; tz = 0.08; }
        setPt(b, i, tx, ty, tz, 0.88, 0.92, 0.74, 1.2);
      } else {
        // Atmospheric sun-dust bokeh around villa
        var a2 = rng() * Math.PI * 2;
        var r2 = 0.9 + rng() * 0.95;
        setPt(b, i, Math.cos(a2) * r2, (rng() - 0.5) * 1.2, Math.sin(a2) * r2, 0.95, 0.78, 0.50, 0.75 + rng() * 0.6);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     SHAPE 2: 3D BRAND PRESENTATION BOX + SIGNAL-ORANGE EDGE CARDS (FORMA / MAVNA)
     ------------------------------------------------------------------------ */
  function genBrandBox() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(303);
    var p;
    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.34) {
        // Monolith Brand Box (Matte Obsidian silhouette with crisp white edges)
        p = rng() < 0.72
          ? sampleBoxEdges(rng, -0.18, -0.04, 0.0, 0.95, 0.62, 0.74, 0.012)
          : sampleBoxSurface(rng, -0.18, -0.04, 0.0, 0.95, 0.62, 0.74);
        setPt(b, i, p[0], p[1], p[2], 0.94, 0.93, 0.91, rng() < 0.72 ? 1.6 : 0.85);
      } else if (u < 0.62) {
        // Fanned Stack of Die-Cut Business Cards with GLOWING SIGNAL ORANGE (#FF4F1A) EDGES!
        var cardIdx = Math.floor(rng() * 7);
        var yaw = -0.25 + cardIdx * 0.095;
        var cx = 0.42 + cardIdx * 0.035;
        var cy = -0.12 + cardIdx * 0.075;
        var cz = 0.25 - cardIdx * 0.045;
        var onEdge = rng() < 0.74;
        var lx = (rng() - 0.5) * 0.62;
        var lz = (rng() - 0.5) * 0.38;
        if (onEdge) {
          var side = Math.floor(rng() * 4);
          if (side === 0) lz = 0.19;
          else if (side === 1) lz = -0.19;
          else if (side === 2) lx = 0.31;
          else lx = -0.31;
        }
        var rx = cx + lx * Math.cos(yaw) - lz * Math.sin(yaw);
        var rz = cz + lx * Math.sin(yaw) + lz * Math.cos(yaw);
        if (onEdge) {
          setPt(b, i, rx, cy, rz, 1.0, 0.32, 0.10, 1.85);
        } else {
          setPt(b, i, rx, cy, rz, 0.85, 0.84, 0.82, 0.85);
        }
      } else if (u < 0.80) {
        // Floating FORMA extending 'O' sculptural ring frame
        var t = rng() * Math.PI * 2;
        var rx2 = Math.cos(t) * 0.58;
        var ry2 = Math.sin(t) * 0.34;
        var isInner = rng() < 0.45;
        if (isInner) { rx2 *= 0.68; ry2 *= 0.62; }
        setPt(b, i, rx2 + 0.08, ry2 + 0.38, -0.36 + (rng() - 0.5) * 0.08, 1.0, 0.36, 0.12, 1.7);
      } else if (u < 0.91) {
        // MAVNA Architectural Plan Tube cylinder beside box
        var ta = rng() * Math.PI * 2;
        var tr = 0.12;
        var ty = -0.36 + rng() * 0.86;
        setPt(b, i, -0.82 + Math.cos(ta) * tr, ty, 0.18 + Math.sin(ta) * tr, 0.92, 0.88, 0.82, 1.25);
      } else {
        // Ember sparks
        var a = rng() * Math.PI * 2;
        var r = 0.85 + rng() * 0.9;
        setPt(b, i, Math.cos(a) * r, (rng() - 0.5) * 1.3, Math.sin(a) * r, 1.0, 0.42, 0.18, 0.8 + rng() * 0.6);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     SHAPE 3: 3D PIXEL MASCOT "BIT" + SPINNING VINYL RINGS (PHVSE)
     ------------------------------------------------------------------------ */
  function genMascot() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(404);
    // 10x10 BIT pixel grid silhouette (headphones + glowing pixel eyes!)
    var GRID = [
      '0011111100',
      '0111111110',
      '1111111111',
      '1100110011',
      '1100110011',
      '1111111111',
      '0110000110',
      '0111111110',
      '0011001100',
      '0011001100'
    ];
    var cells = [];
    for (var r = 0; r < 10; r++) {
      for (var c = 0; c < 10; c++) {
        if (GRID[r][c] === '1') cells.push([c - 4.5, 4.5 - r, (r === 2 || r === 5) ? 1 : 0]);
      }
    }

    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.54) {
        // Extruded 3D Pixel BIT Body in Electric Lime (#B8F24A) & Cream
        var cell = cells[i % cells.length];
        var x = cell[0] * 0.125 + (rng() - 0.5) * 0.085;
        var y = cell[1] * 0.125 + 0.04 + (rng() - 0.5) * 0.085;
        var z = (rng() - 0.5) * 0.36;
        var isEyeBand = (cell[1] >= 0.4 && cell[1] <= 1.6 && Math.abs(cell[0]) < 2.6);
        if (isEyeBand) {
          setPt(b, i, x, y, z, 0.98, 0.96, 0.90, 1.5);
        } else {
          setPt(b, i, x, y, z, 0.72, 0.96, 0.29, 1.65);
        }
      } else if (u < 0.66) {
        // Neon Pink Headphones on left & right of BIT
        var side = rng() < 0.5 ? -1 : 1;
        var hx = side * 0.68 + (rng() - 0.5) * 0.12;
        var hy = 0.08 + (rng() - 0.5) * 0.36;
        var hz = (rng() - 0.5) * 0.28;
        setPt(b, i, hx, hy, hz, 1.0, 0.31, 0.51, 1.8);
      } else if (u < 0.90) {
        // Spinning Tilted Vinyl Grooves & Soundwave Halo
        var ang = rng() * Math.PI * 2;
        var rad = 0.72 + Math.floor(rng() * 8) * 0.085 + (rng() - 0.5) * 0.015;
        var vx = Math.cos(ang) * rad;
        var vz = Math.sin(ang) * rad;
        var vy = -0.32 + Math.sin(ang * 4) * 0.03;
        var pink = rng() < 0.3;
        setPt(b, i, vx, vy, vz, pink ? 1.0 : 0.94, pink ? 0.31 : 0.92, pink ? 0.51 : 0.88, 1.25);
      } else {
        // Floating equalizer bars in background
        var bar = Math.floor(rng() * 16);
        var bx = -1.1 + bar * 0.145;
        var bh = 0.15 + (Math.sin(bar * 1.1) * 0.5 + 0.5) * 0.45;
        var by = -0.5 + rng() * bh;
        setPt(b, i, bx, by, -0.58, 0.72, 0.96, 0.29, 1.1);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     SHAPE 4: 3D AI PORTAL + RELAY OVERLAPPING BARS + AGENT ORBIT (MAKE+ODD / RELAY)
     ------------------------------------------------------------------------ */
  function genAiPortal() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(505);
    var p;
    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.38) {
        // Glowing Rounded-Square 3D Portal Frame (MAKE+ODD signature portal!)
        var t = rng() * Math.PI * 2;
        var c = Math.cos(t), s = Math.sin(t);
        // Superellipse n=4 for crisp rounded square
        var sx = Math.sign(c) * Math.pow(Math.abs(c), 0.46) * 0.78;
        var sy = Math.sign(s) * Math.pow(Math.abs(s), 0.46) * 0.78;
        var depth = (rng() - 0.5) * 0.26;
        var rim = 0.86 + rng() * 0.14;
        setPt(b, i, sx * rim, sy * rim, depth, 0.0, 0.88, 0.70, 1.75);
      } else if (u < 0.62) {
        // RELAY Two Overlapping Ascending Bars cutting a decision window
        var bar2 = rng() < 0.5;
        p = bar2
          ? sampleBoxEdges(rng, 0.18, 0.14, 0.18, 0.64, 0.18, 0.14, 0.012)
          : sampleBoxEdges(rng, -0.18, -0.12, -0.14, 0.64, 0.18, 0.14, 0.012);
        if (bar2) {
          setPt(b, i, p[0], p[1], p[2], 0.0, 0.95, 0.76, 1.9);
        } else {
          setPt(b, i, p[0], p[1], p[2], 0.92, 0.95, 0.98, 1.45);
        }
      } else if (u < 0.86) {
        // 3D Orbiting AI Agent Constellation Rings (3 inclined rings)
        var ring = Math.floor(rng() * 3);
        var a = rng() * Math.PI * 2;
        var R = 1.02 + ring * 0.18;
        var x = Math.cos(a) * R;
        var z = Math.sin(a) * R;
        var y = Math.sin(a + ring * 2.1) * 0.34;
        var isNode = (Math.abs((a % 1.047) - 0.5) < 0.05);
        setPt(b, i, x, y, z, isNode ? 1.0 : 0.28, isNode ? 1.0 : 0.82, isNode ? 1.0 : 0.96, isNode ? 2.4 : 1.05);
      } else {
        // Data stream dots flying horizontally
        setPt(b, i, (rng() - 0.5) * 3.4, (rng() - 0.5) * 1.4, -0.5 + rng() * 0.9, 0.0, 0.85, 0.72, 0.8 + rng() * 0.6);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     SHAPE 5: HIJAZI ROSHAN FACADE (RIWAQ — FOR /developers/ MORPH!)
     ------------------------------------------------------------------------ */
  function genRoshan() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(606);
    var p;
    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.36) {
        p = sampleBoxEdges(rng, 0.0, 0.05, 0.0, 1.25, 1.05, 0.55, 0.012);
        setPt(b, i, p[0], p[1], p[2], 0.92, 0.88, 0.80, 1.55);
      } else if (u < 0.78) {
        // Folding wooden roshan lattice bays (3 floors x 3 bays)
        var fl = Math.floor(rng() * 3);
        var bay = Math.floor(rng() * 3);
        var cx = -0.36 + bay * 0.36;
        var cy = -0.28 + fl * 0.33;
        var isLattice = rng() < 0.55;
        var lx = cx + (rng() - 0.5) * 0.24;
        var ly = cy + (rng() - 0.5) * 0.24;
        if (isLattice) {
          lx = cx + (Math.round((rng() - 0.5) * 6) / 6) * 0.24;
        }
        setPt(b, i, lx, ly, 0.29 + (rng() - 0.5) * 0.04, 0.78, 0.50, 0.26, 1.5);
      } else {
        var ang = rng() * Math.PI * 2;
        var r = 0.85 + rng() * 0.85;
        setPt(b, i, Math.cos(ang) * r, (rng() - 0.5) * 1.25, Math.sin(ang) * r, 0.96, 0.82, 0.58, 0.85);
      }
    }
    return b;
  }

  /* ------------------------------------------------------------------------
     SHAPE 6: TWILIGHT COLONNADE LANTERN HQ (MADAR — FOR /developers/ MORPH!)
     ------------------------------------------------------------------------ */
  function genLantern() {
    var b = makeBuf(COUNT);
    var rng = mulberry32(707);
    var p;
    for (var i = 0; i < COUNT; i++) {
      var u = rng();
      if (u < 0.45) {
        // 11 Full-Height Illuminated Stone Colonnade Fins
        var fin = Math.floor(rng() * 11);
        var fx = -0.82 + fin * 0.164;
        p = sampleBoxEdges(rng, fx, 0.08, 0.22, 0.045, 0.84, 0.14, 0.008);
        setPt(b, i, p[0], p[1], p[2], 0.98, 0.78, 0.44, 1.75);
      } else if (u < 0.70) {
        // Main Corporate Cube Frame
        p = sampleBoxEdges(rng, 0.0, 0.08, -0.04, 1.68, 0.86, 0.68, 0.012);
        setPt(b, i, p[0], p[1], p[2], 0.86, 0.82, 0.74, 1.35);
      } else {
        // Mirror Water Reflection Below
        var rx = -0.95 + rng() * 1.9;
        var ry = -0.36 - rng() * 0.52;
        var rz = -0.2 + rng() * 0.7;
        setPt(b, i, rx, ry, rz, 0.42 + rng() * 0.48, 0.52 + rng() * 0.26, 0.78, 1.05);
      }
    }
    return b;
  }

  var VERT_SRC = [
    '#version 300 es',
    'precision highp float;',
    'in vec3 aPosA;',
    'in vec3 aColA;',
    'in float aSizeA;',
    'in vec3 aPosB;',
    'in vec3 aColB;',
    'in float aSizeB;',
    'in float aSeed;',
    'uniform float uMorph;',
    'uniform float uTime;',
    'uniform float uAspect;',
    'uniform float uDpr;',
    'uniform vec2 uMouse;',
    'uniform float uShiftX;',
    'uniform float uRotY;',
    'uniform float uScale;',
    'uniform float uFade;',
    'uniform float uHeroMix;',
    'uniform float uExplode;',
    'out vec3 vCol;',
    'out float vAlpha;',
    'void main() {',
    '  // Per-particle staggered morph timing for organic liquid transition!',
    '  float delay = aSeed * 0.24;',
    '  float t = clamp((uMorph - delay) / (1.0 - 0.24), 0.0, 1.0);',
    '  float ease = t * t * (3.0 - 2.0 * t);',
    '  vec3 pos = mix(aPosA, aPosB, ease);',
    '  // REAL 3D ARCHITECTURAL / PRODUCT EXPLODED-VIEW SEPARATION (Camera -> Perfume -> Box flex!)',
    '  float ex = uExplode * (1.0 - uHeroMix);',
    '  if (ex > 0.001) {',
    '    float topLift = smoothstep(0.14, 0.42, pos.y) * 0.46;',
    '    float botDrop = smoothstep(-0.12, -0.34, pos.y) * 0.28;',
    '    float frontOut = smoothstep(0.14, 0.44, pos.z) * 0.52;',
    '    float sideOut = smoothstep(0.32, 0.85, abs(pos.x)) * sign(pos.x) * 0.34;',
    '    pos.y += (topLift - botDrop) * ex;',
    '    pos.z += frontOut * ex;',
    '    pos.x += sideOut * ex;',
    '  }',
    '  // 3D Helical Vortex Burst mid-transition (28,000 drones swirling into next sculpture!)',
    '  float burst = sin(ease * 3.14159265);',
    '  float swirl = burst * (2.9 + aSeed * 2.4);',
    '  float cs = cos(swirl);',
    '  float sn = sin(swirl);',
    '  pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;',
    '  pos.xy += vec2(cos(aSeed * 62.83 + uTime * 1.6), sin(aSeed * 41.2 - uTime * 1.4)) * burst * 0.34;',
    '  pos.z += (aSeed - 0.5) * burst * 1.05;',
    '  // Gentle living drone-hover breathing',
    '  pos.y += sin(uTime * 1.35 + aSeed * 28.0) * (0.005 + 0.006 * (1.0 - uHeroMix));',
    '  // Keep Hero Drone Word crisp & level over Jeddah skyline, full 3D orbit for giant sculptures!',
    '  float ry = mix(uRotY + uMouse.x * 0.28, uMouse.x * 0.06, uHeroMix);',
    '  float rx = mix(0.14 + uMouse.y * 0.16, uMouse.y * 0.03, uHeroMix);',
    '  float cy = cos(ry), sy = sin(ry);',
    '  pos.xz = mat2(cy, -sy, sy, cy) * pos.xz;',
    '  float cx = cos(rx), sx = sin(rx);',
    '  pos.yz = mat2(cx, -sx, sx, cx) * pos.yz;',
    '  pos *= uScale;',
    '  pos.x += uShiftX;',
    '  // Monumental Camera Presence for 3D Sculptures (fills 65-75% of screen!), crisp distance for Jeddah Hero!',
    '  float camZ = mix(2.48, 3.14, uHeroMix);',
    '  float z = camZ - pos.z;',
    '  float fov = mix(1.94, 1.68, uHeroMix);',
    '  vec2 proj = (pos.xy * fov) / max(0.45, z);',
    '  proj.x /= max(0.5, uAspect);',
    '  gl_Position = vec4(proj, clamp((z - 0.5) / 8.0, -1.0, 1.0), 1.0);',
    '  float sz = mix(aSizeA, aSizeB, ease);',
    '  float depthScale = clamp(2.8 / max(0.75, z), 0.6, 2.35);',
    '  float sizeBoost = mix(1.92, 1.58, uHeroMix);',
    '  gl_PointSize = clamp((sz * depthScale * (1.0 + burst * 0.55 + ex * 0.18)) * uDpr * sizeBoost, 1.4, 20.0);',
    '  vCol = mix(aColA, aColB, ease) * (1.0 + ex * 0.18);',
    '  float twinkle = 0.86 + 0.14 * sin(uTime * 2.4 + aSeed * 90.0);',
    '  vAlpha = clamp(twinkle * uFade * clamp(1.42 - z * 0.16, 0.35, 1.0), 0.0, 1.0);',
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
    '  // Razor-sharp glowing drone-light LED core + luminous bokeh halo',
    '  float core = smoothstep(0.5, 0.05, d);',
    '  float hot = smoothstep(0.26, 0.0, d) * 0.62;',
    '  vec3 col = vCol + vec3(hot);',
    '  fragColor = vec4(col * core * vAlpha, core * vAlpha);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('Drone shader:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  /* ------------------------------------------------------------------------
     PUBLIC ENGINE API: DroneEngine.mount(canvas, config)
     ------------------------------------------------------------------------ */
  function createDroneEngine(canvas, config) {
    var cfg = config || {};
    var heroWord = cfg.heroWord || 'ONE MIND';
    var heroAccent = cfg.heroAccent || [0.96, 0.82, 0.58];
    var shapeKeys = cfg.shapes || ['hero', 'villa', 'brandbox', 'mascot', 'aiportal'];

    // Mount Jeddah Corniche Night Skyline + King Fahd Fountain + Rippling Red Sea Water!
    var jeddahBg = createJeddahBackdrop(canvas, heroWord, heroAccent);

    // Pre-generate all shapes cleanly once (~25ms total!)
    var shapeMap = {};
    shapeKeys.forEach(function (k) {
      if (k === 'hero') shapeMap[k] = genHeroSkyline(heroWord, heroAccent);
      else if (k === 'villa') shapeMap[k] = genVilla();
      else if (k === 'brandbox') shapeMap[k] = genBrandBox();
      else if (k === 'mascot') shapeMap[k] = genMascot();
      else if (k === 'aiportal') shapeMap[k] = genAiPortal();
      else if (k === 'roshan') shapeMap[k] = genRoshan();
      else if (k === 'lantern') shapeMap[k] = genLantern();
      else shapeMap[k] = genAiPortal();
    });

    var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    var state = {
      idxA: 0,
      idxB: 0,
      morph: 0,
      shiftX: 0,
      rotY: 0,
      scale: 1,
      fade: 1,
      explode: 0,
      targetShiftX: 0,
      targetRotY: 0,
      targetScale: 1,
      targetFade: 1,
      targetExplode: 0,
      mouseX: 0,
      mouseY: 0,
      tMouseX: 0,
      tMouseY: 0
    };

    window.addEventListener('pointermove', function (ev) {
      var w = window.innerWidth || 1440;
      var h = window.innerHeight || 900;
      state.tMouseX = (ev.clientX / w - 0.5) * 2;
      state.tMouseY = (ev.clientY / h - 0.5) * 2;
    }, { passive: true });

    if (!gl) {
      // Lightweight 2D Canvas Fallback
      var ctx2 = canvas.getContext('2d');
      var api2 = {
        setTransition: function (a, b, m, opts) {
          state.idxA = a; state.idxB = b; state.morph = m;
          if (opts) {
            if (opts.shiftX !== undefined) state.targetShiftX = opts.shiftX;
            if (opts.fade !== undefined) state.targetFade = opts.fade;
          }
        }
      };
      if (!ctx2) return api2;
      function draw2d() {
        var w = canvas.width = window.innerWidth;
        var h = canvas.height = window.innerHeight;
        ctx2.clearRect(0, 0, w, h);
        var sA = shapeMap[shapeKeys[state.idxA]] || shapeMap[shapeKeys[0]];
        var sB = shapeMap[shapeKeys[state.idxB]] || sA;
        var m = state.morph;
        ctx2.globalAlpha = state.targetFade * 0.8;
        for (var i = 0; i < COUNT; i += 6) {
          var i3 = i * 3;
          var x = (sA.pos[i3] * (1 - m) + sB.pos[i3] * m + state.targetShiftX) * h * 0.42 + w * 0.5;
          var y = -(sA.pos[i3 + 1] * (1 - m) + sB.pos[i3 + 1] * m) * h * 0.42 + h * 0.5;
          ctx2.fillStyle = 'rgb(' + Math.round(sB.col[i3] * 255) + ',' + Math.round(sB.col[i3 + 1] * 255) + ',' + Math.round(sB.col[i3 + 2] * 255) + ')';
          ctx2.fillRect(x, y, 2, 2);
        }
        requestAnimationFrame(draw2d);
      }
      requestAnimationFrame(draw2d);
      return api2;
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

    var glShapes = shapeKeys.map(function (k) {
      var s = shapeMap[k];
      return {
        pos: makeVbo(s.pos),
        col: makeVbo(s.col),
        size: makeVbo(s.size)
      };
    });
    var seedBuf = makeVbo(seeds);

    var loc = {
      aPosA: gl.getAttribLocation(prog, 'aPosA'),
      aColA: gl.getAttribLocation(prog, 'aColA'),
      aSizeA: gl.getAttribLocation(prog, 'aSizeA'),
      aPosB: gl.getAttribLocation(prog, 'aPosB'),
      aColB: gl.getAttribLocation(prog, 'aColB'),
      aSizeB: gl.getAttribLocation(prog, 'aSizeB'),
      aSeed: gl.getAttribLocation(prog, 'aSeed'),
      uMorph: gl.getUniformLocation(prog, 'uMorph'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uAspect: gl.getUniformLocation(prog, 'uAspect'),
      uDpr: gl.getUniformLocation(prog, 'uDpr'),
      uMouse: gl.getUniformLocation(prog, 'uMouse'),
      uShiftX: gl.getUniformLocation(prog, 'uShiftX'),
      uRotY: gl.getUniformLocation(prog, 'uRotY'),
      uScale: gl.getUniformLocation(prog, 'uScale'),
      uFade: gl.getUniformLocation(prog, 'uFade'),
      uHeroMix: gl.getUniformLocation(prog, 'uHeroMix'),
      uExplode: gl.getUniformLocation(prog, 'uExplode')
    };

    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.enableVertexAttribArray(loc.aSeed);
    gl.vertexAttribPointer(loc.aSeed, 1, gl.FLOAT, false, 0, 0);

    var boundA = -1, boundB = -1;
    function bindPair(a, b) {
      a = Math.max(0, Math.min(glShapes.length - 1, a));
      b = Math.max(0, Math.min(glShapes.length - 1, b));
      if (a === boundA && b === boundB) return;
      boundA = a; boundB = b;
      var sA = glShapes[a], sB = glShapes[b];
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, sA.pos); gl.enableVertexAttribArray(loc.aPosA); gl.vertexAttribPointer(loc.aPosA, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sA.col); gl.enableVertexAttribArray(loc.aColA); gl.vertexAttribPointer(loc.aColA, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sA.size); gl.enableVertexAttribArray(loc.aSizeA); gl.vertexAttribPointer(loc.aSizeA, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sB.pos); gl.enableVertexAttribArray(loc.aPosB); gl.vertexAttribPointer(loc.aPosB, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sB.col); gl.enableVertexAttribArray(loc.aColB); gl.vertexAttribPointer(loc.aColB, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sB.size); gl.enableVertexAttribArray(loc.aSizeB); gl.vertexAttribPointer(loc.aSizeB, 1, gl.FLOAT, false, 0, 0);
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(320, window.innerWidth || 1440);
      var h = Math.max(320, window.innerHeight || 900);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE); // Additive drone-light luminescence!
    gl.disable(gl.DEPTH_TEST);

    bindPair(0, 0);
    var t0 = performance.now();

    function frame(now) {
      var elapsed = (now - t0) * 0.001;
      jeddahBg.render(REDUCE ? 0 : elapsed);
      state.mouseX += (state.tMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.tMouseY - state.mouseY) * 0.06;
      state.shiftX += (state.targetShiftX - state.shiftX) * 0.09;
      state.rotY += (state.targetRotY - state.rotY) * 0.09;
      state.scale += (state.targetScale - state.scale) * 0.09;
      state.fade += (state.targetFade - state.fade) * 0.1;
      state.explode += (state.targetExplode - state.explode) * 0.1;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (state.fade > 0.01) {
        bindPair(state.idxA, state.idxB);
        gl.useProgram(prog);
        gl.bindVertexArray(vao);
        gl.uniform1f(loc.uMorph, state.morph);
        gl.uniform1f(loc.uTime, REDUCE ? 0 : elapsed);
        gl.uniform1f(loc.uAspect, canvas.width / Math.max(1, canvas.height));
        gl.uniform1f(loc.uDpr, dpr);
        gl.uniform2f(loc.uMouse, state.mouseX, state.mouseY);
        gl.uniform1f(loc.uShiftX, state.shiftX);
        // Continuous sculptural showcase spin when viewing 3D Drone objects!
        var autoSpin = (!REDUCE && (state.idxA > 0 || state.idxB > 0)) ? Math.sin(elapsed * 0.48) * 0.42 : 0;
        var heroMix = (state.idxA === 0 && state.idxB === 0) ? 1.0 : (state.idxA === 0 ? Math.max(0, 1.0 - state.morph * 2.2) : 0.0);
        gl.uniform1f(loc.uRotY, state.rotY + autoSpin);
        gl.uniform1f(loc.uScale, state.scale);
        gl.uniform1f(loc.uFade, state.fade);
        gl.uniform1f(loc.uHeroMix, heroMix);
        gl.uniform1f(loc.uExplode, state.explode);
        gl.drawArrays(gl.POINTS, 0, COUNT);
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    return {
      setTransition: function (a, b, m, opts) {
        state.idxA = a;
        state.idxB = b;
        state.morph = Math.max(0, Math.min(1, m));
        if (opts) {
          if (opts.shiftX !== undefined) state.targetShiftX = opts.shiftX;
          if (opts.rotY !== undefined) state.targetRotY = opts.rotY;
          if (opts.scale !== undefined) state.targetScale = opts.scale;
          if (opts.fade !== undefined) state.targetFade = opts.fade;
          if (opts.explode !== undefined) state.targetExplode = opts.explode;
          if (opts.heroBg !== undefined) jeddahBg.setAlpha(opts.heroBg);
        }
      }
    };
  }

  global.BJDroneEngine = { mount: createDroneEngine };
})(window);
