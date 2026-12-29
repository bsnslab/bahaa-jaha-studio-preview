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
     SHAPE 0: HERO DRONE-LIGHT SKYLINE + GLOWING WORD + WATER REFLECTION
     ------------------------------------------------------------------------ */
  function genHeroSkyline(word, accentRgb) {
    var b = makeBuf(COUNT);
    var rng = mulberry32(101);
    var txt = (word || 'ONE MIND').toUpperCase();
    var pts = [];
    var colCursor = 0;
    for (var c = 0; c < txt.length; c++) {
      var ch = FONT_5X7[txt[c]] || FONT_5X7[' '];
      var cw = ch[0].length;
      for (var r = 0; r < ch.length; r++) {
        for (var k = 0; k < cw; k++) {
          if (ch[r][k] === '1') {
            pts.push([colCursor + k, 6 - r]);
          }
        }
      }
      colCursor += cw + 1;
    }
    var totalW = Math.max(1, colCursor - 1);
    var scaleX = (IS_MOB ? 1.55 : 2.15) / totalW;
    var scaleY = scaleX * 1.15;
    var wordY = IS_MOB ? 0.14 : 0.16;

    // 48% Drone-light hero letters, 24% city skyline silhouette, 20% rippling water reflection, 8% sky stars
    var nWord = Math.floor(COUNT * 0.48);
    var nSky = Math.floor(COUNT * 0.24);
    var nWater = Math.floor(COUNT * 0.20);

    var ar = accentRgb ? accentRgb[0] : 0.96;
    var ag = accentRgb ? accentRgb[1] : 0.84;
    var ab = accentRgb ? accentRgb[2] : 0.62;

    for (var i = 0; i < COUNT; i++) {
      if (i < nWord && pts.length) {
        var gp = pts[i % pts.length];
        var lx = (gp[0] - totalW * 0.5) * scaleX + (rng() - 0.5) * 0.012;
        var ly = wordY + (gp[1] - 3) * scaleY + (rng() - 0.5) * 0.012;
        var lz = (rng() - 0.5) * 0.08;
        var glow = 0.85 + rng() * 0.15;
        setPt(b, i, lx, ly, lz, 0.95 * glow, 0.96 * glow, 1.0 * glow, 1.6 + rng() * 1.1);
      } else if (i < nWord + nSky) {
        // Architectural skyline towers along y = -0.34 .. 0.02
        var bldg = Math.floor(rng() * 34);
        var bx = -2.2 + (bldg / 34) * 4.4 + (rng() - 0.5) * 0.11;
        var bh = 0.10 + ((Math.sin(bldg * 1.7 + 0.4) * 0.5 + 0.5) * 0.38);
        var by = -0.35 + rng() * bh;
        var bz = -0.32 + (rng() - 0.5) * 0.24;
        var lit = rng() > 0.52;
        if (lit) {
          setPt(b, i, bx, by, bz, Math.min(1, ar * 1.15), Math.min(1, ag * 1.15), Math.min(1, ab * 1.15), 1.65 + rng() * 1.1);
        } else {
          setPt(b, i, bx, by, bz, 0.52, 0.56, 0.66, 1.05 + rng() * 0.7);
        }
      } else if (i < nWord + nSky + nWater) {
        // Shimmering night-water reflection below y = -0.35
        var wx = (rng() - 0.5) * 4.4;
        var wy = -0.36 - Math.pow(rng(), 0.72) * 0.80;
        var wz = 0.05 + (rng() - 0.5) * 0.28;
        var nearCenter = Math.max(0, 1 - Math.abs(wx) / 1.55);
        var bright = 0.36 + nearCenter * 0.62 * rng();
        setPt(b, i, wx, wy, wz, Math.min(1, ar * bright + 0.22), Math.min(1, ag * bright + 0.20), Math.min(1, ab * bright + 0.24), 1.35 + rng() * 1.15);
      } else {
        // Subtle atmospheric drone bokeh stars
        setPt(b, i, (rng() - 0.5) * 4.6, -0.2 + rng() * 1.6, -0.6 + rng() * 0.8, 0.78, 0.84, 0.96, 0.8 + rng() * 0.85);
      }
    }
    return b;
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
    'out vec3 vCol;',
    'out float vAlpha;',
    'void main() {',
    '  // Per-particle staggered morph timing for organic liquid transition!',
    '  float delay = aSeed * 0.26;',
    '  float t = clamp((uMorph - delay) / (1.0 - 0.26), 0.0, 1.0);',
    '  float ease = t * t * (3.0 - 2.0 * t);',
    '  vec3 pos = mix(aPosA, aPosB, ease);',
    '  // 3D Helical Vortex Burst mid-transition (Camera -> Perfume -> Package energy!)',
    '  float burst = sin(ease * 3.14159265);',
    '  float swirl = burst * (2.6 + aSeed * 2.2);',
    '  float cs = cos(swirl);',
    '  float sn = sin(swirl);',
    '  pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;',
    '  pos.xy += vec2(cos(aSeed * 62.83 + uTime * 1.4), sin(aSeed * 41.2 - uTime * 1.2)) * burst * 0.28;',
    '  pos.z += (aSeed - 0.5) * burst * 0.9;',
    '  // Gentle living drone-hover breathing',
    '  pos.y += sin(uTime * 1.25 + aSeed * 28.0) * 0.009;',
    '  // 3D Orbit Rotation + Mouse Parallax',
    '  float ry = uRotY + uMouse.x * 0.22;',
    '  float rx = 0.10 + uMouse.y * 0.14;',
    '  float cy = cos(ry), sy = sin(ry);',
    '  pos.xz = mat2(cy, -sy, sy, cy) * pos.xz;',
    '  float cx = cos(rx), sx = sin(rx);',
    '  pos.yz = mat2(cx, -sx, sx, cx) * pos.yz;',
    '  pos *= uScale;',
    '  pos.x += uShiftX;',
    '  // Perspective Projection',
    '  float camZ = 3.15;',
    '  float z = camZ - pos.z;',
    '  float fov = 1.68;',
    '  vec2 proj = (pos.xy * fov) / max(0.45, z);',
    '  proj.x /= max(0.5, uAspect);',
    '  gl_Position = vec4(proj, clamp((z - 0.5) / 8.0, -1.0, 1.0), 1.0);',
    '  float sz = mix(aSizeA, aSizeB, ease);',
    '  float depthScale = clamp(2.8 / max(0.8, z), 0.55, 2.2);',
    '  gl_PointSize = clamp((sz * depthScale * (1.0 + burst * 0.55)) * uDpr * 1.55, 1.2, 16.0);',
    '  vCol = mix(aColA, aColB, ease);',
    '  float twinkle = 0.84 + 0.16 * sin(uTime * 2.2 + aSeed * 90.0);',
    '  vAlpha = clamp(twinkle * uFade * clamp(1.35 - z * 0.18, 0.25, 1.0), 0.0, 1.0);',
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
    '  // Crisp glowing drone-light core + soft bokeh halo',
    '  float core = smoothstep(0.5, 0.06, d);',
    '  float hot = smoothstep(0.24, 0.0, d) * 0.45;',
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
      targetShiftX: 0,
      targetRotY: 0,
      targetScale: 1,
      targetFade: 1,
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
      uFade: gl.getUniformLocation(prog, 'uFade')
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
      state.mouseX += (state.tMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.tMouseY - state.mouseY) * 0.06;
      state.shiftX += (state.targetShiftX - state.shiftX) * 0.09;
      state.rotY += (state.targetRotY - state.rotY) * 0.09;
      state.scale += (state.targetScale - state.scale) * 0.09;
      state.fade += (state.targetFade - state.fade) * 0.1;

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
        // Gentle idle orbit when beyond hero skyline
        var autoSpin = (!REDUCE && (state.idxA > 0 || state.idxB > 0)) ? Math.sin(elapsed * 0.35) * 0.24 : 0;
        gl.uniform1f(loc.uRotY, state.rotY + autoSpin);
        gl.uniform1f(loc.uScale, state.scale);
        gl.uniform1f(loc.uFade, state.fade);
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
        }
      }
    };
  }

  global.BJDroneEngine = { mount: createDroneEngine };
})(window);
