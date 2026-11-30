// Draws koi as characters on a canvas. Shapes are sampled into a grid of cells,
// and each cell's density picks a character from RAMP, so the body is dense in
// the middle and thins out at the edges.
//
// Shapes are given in "water" coordinates, as if looking straight down. The grid
// squashes y as it draws, which gives the view of a pond from an angle.
window.KOI = (function () {
  const RAMP = " .:;+*#@";

  const COLORS = {
    navy: "#0a192f",
    speck: "#1e3a5f",
    light: "#2b4a70",
    lightShallow: "#2c6468",
    shadow: "#264668",
    ripple: "#5f7fb0",
    rippleLight: "#a4bddc",
    rippleDeep: "#34507a",
    rain: "#8fa9c9",
    // Koi bodies are the brightest things in the pond...
    cream: "#f4ecd8",
    clay: "#e0523c",
    gold: "#e8b04a",
    goldLight: "#f5d98a",
    silver: "#a9bccd",
    ink: "#3d4a5c",
    // ...and their fins and ridges are darker, so the body stands out from them.
    finPale: "#6f7a84",
    finWarm: "#8a7050",
    finCool: "#5f7286",
    ridgePale: "#bdb096",
    ridgeWarm: "#c8923f",
    ridgeCool: "#7e93a8",
    eye: "#16263c",
    sage: "#4f7f6a",
    sageDeep: "#2f5546",
    sageLight: "#7aa68f",
    pink: "#c98fa0",
    pinkLight: "#e0b7c2",
    flowerHeart: "#c9a86a",
    leaf: "#6f8f5f",
    weed: "#2f5e58",
    pebble: "#2a4055",
    bead: "#a9c9cf",
    stone: "#76828c",
    stoneDark: "#4a5661",
    moss: "#5f8a63",
    bank: "#26383a",
    reedTip: "#9ab88e",
    cattail: "#7d5f45",
    glow: "#7fe8e8",
  };

  // Real koi varieties. Each coat has a base colour, fin and ridge colours, and
  // patches at (s along the body, side offset as a fraction of body width, radius
  // as a fraction of length). belly colours the sides; sheen lights up the back.
  const COATS = [
    { // Kohaku: white with red patches
      base: "cream", fin: "finPale", ridge: "ridgePale",
      patches: [["clay", 0.1, 0, 0.07], ["clay", 0.3, 0.3, 0.08], ["clay", 0.5, -0.2, 0.07], ["clay", 0.68, 0.1, 0.05]],
    },
    { // Tancho: white with a single red spot on the head
      base: "cream", fin: "finPale", ridge: "ridgePale",
      patches: [["clay", 0.085, 0, 0.06]],
    },
    { // Sanke: white with red patches and small black marks
      base: "cream", fin: "finCool", ridge: "ridgePale",
      patches: [["clay", 0.22, -0.3, 0.075], ["ink", 0.34, 0.45, 0.04], ["clay", 0.52, 0.1, 0.07], ["ink", 0.62, -0.5, 0.03], ["ink", 0.72, 0.1, 0.03]],
    },
    { // Ogon: solid metallic gold
      base: "gold", fin: "finWarm", ridge: "ridgeWarm", sheen: "goldLight",
      patches: [],
    },
    { // Showa: black with red and white patches
      base: "ink", fin: "finCool", ridge: "ridgeCool",
      patches: [["clay", 0.1, 0.1, 0.07], ["cream", 0.27, -0.35, 0.08], ["clay", 0.44, 0.3, 0.085], ["cream", 0.63, -0.1, 0.055]],
    },
    { // Asagi: blue-grey back with red along the sides
      base: "silver", fin: "finCool", ridge: "ridgeCool", belly: "clay",
      patches: [],
    },
  ];

  const SHADES = 5;

  function hexToRgb(hex) {
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  }

  function mix(from, to, amount) {
    const a = hexToRgb(from);
    const b = hexToRgb(to);
    const part = (i) => Math.round(a[i] + (b[i] - a[i]) * amount).toString(16).padStart(2, "0");
    return "#" + part(0) + part(1) + part(2);
  }

  // Each colour in shades from dim to full. "name!" is its glowing version, and
  // "name~1" and "name~2" are versions seen through more water.
  const DEEP_WATER = "#16304a";
  const shades = {};
  Object.keys(COLORS).forEach((name) => {
    const ramp = (color) => {
      const levels = [];
      for (let level = 0; level < SHADES; level++) {
        levels.push(mix(COLORS.navy, color, 0.5 + (0.5 * level) / (SHADES - 1)));
      }
      return levels;
    };
    shades[name] = ramp(COLORS[name]);
    shades[name + "~1"] = ramp(mix(COLORS[name], DEEP_WATER, 0.18));
    shades[name + "~2"] = ramp(mix(COLORS[name], DEEP_WATER, 0.36));
    shades[name + "!"] = Array(SHADES).fill(mix(COLORS[name], COLORS.glow, 0.55));
  });

  // Colour names with a tone added, made once so that drawing a fish doesn't build
  // new strings for every character.
  const TONED = { "": {}, "!": {}, "~1": {}, "~2": {} };
  Object.keys(COLORS).forEach((name) => {
    Object.keys(TONED).forEach((tone) => { TONED[tone][name] = name + tone; });
  });

  // ---- Prepared characters -------------------------------------------------

  // Each character in each colour is drawn once onto a sheet, then copied from
  // there, which is far quicker than drawing text every frame. Cells are a whole
  // number of screen pixels, which also keeps every character crisp.
  const GLYPHS = RAMP.length;
  const SHEET_SIZE = 1024;
  const sheets = new Map();

  function sheetFor(font, fontPx, dpr) {
    const key = fontPx + "@" + dpr;
    if (sheets.has(key)) return sheets.get(key);
    const canvas = document.createElement("canvas");
    canvas.width = SHEET_SIZE;
    canvas.height = SHEET_SIZE;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.font = font;
    ctx.textBaseline = "top";
    const advance = (ctx.measureText("0".repeat(20)).width / 20) * dpr;
    const sheet = {
      canvas, ctx, dpr,
      cellW: Math.max(1, Math.round(advance)),
      cellH: Math.max(1, Math.ceil(fontPx * 1.05 * dpr)),
      nextX: 0,
      nextY: 0,
      tiles: {},
    };
    sheets.set(key, sheet);
    return sheet;
  }

  function tileFor(sheet, color, level, glyph) {
    let tiles = sheet.tiles[color];
    if (!tiles) tiles = sheet.tiles[color] = new Int32Array(SHADES * GLYPHS).fill(-1);
    const slot = level * GLYPHS + glyph;
    if (tiles[slot] >= 0) return tiles[slot];
    const { cellW, cellH, dpr, ctx } = sheet;
    if (sheet.nextX + cellW > SHEET_SIZE) {
      sheet.nextX = 0;
      sheet.nextY += cellH;
    }
    ctx.fillStyle = shades[color][level];
    ctx.fillText(RAMP[glyph], sheet.nextX / dpr, sheet.nextY / dpr);
    tiles[slot] = (sheet.nextX << 16) | sheet.nextY;
    sheet.nextX += cellW;
    return tiles[slot];
  }

  // Sheets made before the web font arrived hold the wrong characters.
  function resetSheets() {
    sheets.clear();
  }

  // A screen of character cells. Shapes call put(); flush() draws and clears.
  // Higher priority hides lower, so a fish fully covers a ripple beneath it.
  class CharGrid {
    constructor(canvas, fontPx, squash) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.fontPx = fontPx;
      this.squash = squash || 1;
      this.font = "500 " + fontPx + 'px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace';
      this.resize(1, 1);
    }

    resize(width, height) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.dpr = dpr;
      this.width = width;
      this.height = height;
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
      this.canvas.style.width = width + "px";
      this.canvas.style.height = height + "px";
      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.font = this.font;
      ctx.textBaseline = "top";
      this.sheet = sheetFor(this.font, this.fontPx, dpr);
      this.cw = this.sheet.cellW / dpr;
      this.ch = this.sheet.cellH / dpr;
      this.cols = Math.ceil(width / this.cw);
      this.rows = Math.ceil(height / this.ch);
      const cells = this.cols * this.rows;
      this.den = new Float32Array(cells);
      this.pri = new Uint8Array(cells);
      this.color = new Array(cells);
      this.touched = new Int32Array(cells);
      this.count = 0;
    }

    // x and y are water coordinates in pixels. density runs from 0 to 1.
    put(x, y, density, color, priority) {
      const col = Math.floor(x / this.cw);
      const row = Math.floor((y * this.squash) / this.ch);
      if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) return;
      const i = row * this.cols + col;
      if (this.pri[i] === 0) this.touched[this.count++] = i;
      else if (priority < this.pri[i]) return;
      else if (priority === this.pri[i] && density <= this.den[i]) return;
      this.pri[i] = priority;
      this.den[i] = density;
      this.color[i] = color;
    }

    // Gives every cell the colour of the water behind it, so that masked
    // characters hide what is beneath them without leaving a visible patch.
    // levels holds each cell's index into colors.
    setBackdrop(levels, colors) {
      this.backdrop = levels;
      this.backdropColors = colors;
      this.levelCounts = new Int32Array(colors.length + 1);
      this.sorted = new Int32Array(levels.length);
    }

    // Paints an opaque cell behind every waiting character, for pictures that
    // are drawn once. colorAt is given the column and row of each.
    paintBackdrop(colorAt) {
      const { ctx, cols, touched, count, sheet, dpr } = this;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let t = 0; t < count; t++) {
        const i = touched[t];
        const col = i % cols;
        const row = Math.floor(i / cols);
        ctx.fillStyle = colorAt(col, row);
        ctx.fillRect(col * sheet.cellW, row * sheet.cellH, sheet.cellW, sheet.cellH);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    fillMask() {
      const { ctx, cols, touched, count, backdrop, backdropColors, levelCounts, sorted, sheet } = this;
      const { cellW, cellH } = sheet;
      // Sorting cells by colour means one fill per colour, not one per cell.
      levelCounts.fill(0);
      for (let t = 0; t < count; t++) levelCounts[backdrop[touched[t]] + 1]++;
      for (let c = 1; c < levelCounts.length; c++) levelCounts[c] += levelCounts[c - 1];
      for (let t = 0; t < count; t++) sorted[levelCounts[backdrop[touched[t]]]++] = touched[t];
      let t = 0;
      for (let level = 0; level < backdropColors.length; level++) {
        if (t >= count || backdrop[sorted[t]] !== level) continue;
        ctx.fillStyle = backdropColors[level];
        ctx.beginPath();
        while (t < count && backdrop[sorted[t]] === level) {
          const i = sorted[t++];
          ctx.rect((i % cols) * cellW, Math.floor(i / cols) * cellH, cellW, cellH);
        }
        ctx.fill();
      }
    }

    // With mask, each character's cell is covered first, hiding what is beneath it.
    flush(mask) {
      const { ctx, cols, touched, count, den, color, pri, sheet, dpr } = this;
      const { cellW, cellH, canvas } = sheet;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (mask) this.fillMask();
      const lastGlyph = GLYPHS - 1;
      for (let t = 0; t < count; t++) {
        const i = touched[t];
        const d = den[i] < 0 ? 0 : den[i] > 0.999 ? 0.999 : den[i];
        const tile = tileFor(sheet, color[i], Math.floor(d * SHADES), 1 + Math.floor(d * lastGlyph));
        ctx.drawImage(canvas, tile >> 16, tile & 0xffff, cellW, cellH, (i % cols) * cellW, Math.floor(i / cols) * cellH, cellW, cellH);
        pri[i] = 0;
      }
      this.count = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  // ---- A koi: a chain of points with a swimming wave along it -----------

  const LINKS = 20;

  function createKoi(index, length) {
    return {
      index,
      length,
      coat: COATS[index % COATS.length],
      x: 0,
      y: 0,
      heading: 0,
      phase: Math.random() * 6.28,
      finPhase: Math.random() * 6.28,
      beat: 1, // how hard the tail is working, from 0 (gliding) to 1
      turn: 0, // how sharply it is turning, from -1 to 1
      depth: 0, // how far below the surface, from 0 to 1
      chain: new Float32Array((LINKS + 1) * 2),
      spine: new Float32Array((LINKS + 1) * 4),
    };
  }

  function layStraight(koi, x, y, heading) {
    koi.x = x;
    koi.y = y;
    koi.heading = heading;
    const gap = koi.length / LINKS;
    for (let i = 0; i <= LINKS; i++) {
      koi.chain[i * 2] = x - Math.cos(heading) * gap * i;
      koi.chain[i * 2 + 1] = y - Math.sin(heading) * gap * i;
    }
    updateSpine(koi);
  }

  // The head leads and each link follows the one in front, so the tail trails
  // through turns.
  function followHead(koi) {
    const gap = koi.length / LINKS;
    koi.chain[0] = koi.x;
    koi.chain[1] = koi.y;
    for (let i = 1; i <= LINKS; i++) {
      const dx = koi.chain[i * 2] - koi.chain[i * 2 - 2];
      const dy = koi.chain[i * 2 + 1] - koi.chain[i * 2 - 1];
      const d = Math.hypot(dx, dy) || 1;
      koi.chain[i * 2] = koi.chain[i * 2 - 2] + (dx / d) * gap;
      koi.chain[i * 2 + 1] = koi.chain[i * 2 - 1] + (dy / d) * gap;
    }
    updateSpine(koi);
  }

  // Adds the sideways wave and stores x, y and the side direction per point.
  function updateSpine(koi) {
    const { chain, spine, length, phase, beat } = koi;
    for (let i = 0; i <= LINKS; i++) {
      const a = Math.max(0, i - 1);
      const b = Math.min(LINKS, i + 1);
      let tx = chain[a * 2] - chain[b * 2];
      let ty = chain[a * 2 + 1] - chain[b * 2 + 1];
      const d = Math.hypot(tx, ty) || 1;
      tx /= d;
      ty /= d;
      const s = i / LINKS;
      const wave = Math.sin(phase - s * 4.2) * length * (0.03 + 0.055 * beat) * Math.pow(s, 1.6);
      spine[i * 4] = chain[i * 2] - ty * wave;
      spine[i * 4 + 1] = chain[i * 2 + 1] + tx * wave;
      spine[i * 4 + 2] = -ty;
      spine[i * 4 + 3] = tx;
    }
  }

  // Interpolated position and side direction at s, from 0 (nose) to 1 (tail).
  function at(koi, s, out) {
    const f = Math.max(0, Math.min(0.9999, s)) * LINKS;
    const i = Math.floor(f);
    const u = f - i;
    const sp = koi.spine;
    for (let k = 0; k < 4; k++) out[k] = sp[i * 4 + k] + (sp[(i + 1) * 4 + k] - sp[i * 4 + k]) * u;
    return out;
  }

  // Half-width of the body as a fraction of length: a blunt head, broad
  // shoulders, then a long taper into a slim tail.
  function bodyRadius(s) {
    if (s < 0.1) return 0.122 * Math.sqrt(s / 0.1);
    if (s < 0.3) {
      const u = (s - 0.1) / 0.2;
      return 0.122 + 0.03 * u * u * (3 - 2 * u);
    }
    return 0.152 * Math.pow(Math.max(0, 1 - (s - 0.3) / 0.52), 1.4) + 0.012;
  }

  const point = new Float32Array(4);

  // A point at distance d from the nose, carrying on straight past the last link
  // so that long tail fins can trail beyond the spine.
  function along(koi, d, out) {
    at(koi, d / koi.length, out);
    if (d > koi.length) {
      const extra = d - koi.length;
      out[0] += -out[3] * extra;
      out[1] += out[2] * extra;
    }
    return out;
  }

  // A fin that fans out from the body, curling back and rippling along its length.
  function stampFin(grid, koi, s, side, reach, breadth, sweep, curl, color) {
    at(koi, s, point);
    const L = koi.length;
    const root = bodyRadius(s) * L * 0.8 * side;
    let x = point[0] + point[2] * root;
    let y = point[1] + point[3] * root;
    const start = Math.atan2(point[3] * side, point[2] * side) + side * sweep;
    const steps = grid.cw * 0.5;
    const length = reach * L;
    for (let u = 0; u <= length; u += steps) {
      const t = u / length;
      const ripple = Math.sin(koi.finPhase * 0.9 - t * 2.4) * 0.14 * t;
      const angle = start + side * (curl * t + ripple);
      const ax = Math.cos(angle);
      const ay = Math.sin(angle);
      x += ax * steps;
      y += ay * steps;
      const half = breadth * L * Math.sin(Math.min(1, 0.14 + t * 0.92) * Math.PI);
      for (let v = -half; v <= half; v += steps) {
        // Rays run the length of the fin as lighter and denser stripes.
        const ray = Math.sin((v / (half + 0.01)) * 7.5) > 0.2 ? 0.1 : 0;
        grid.put(x - ay * v, y + ax * v, 0.52 - t * 0.3 + ray, color, 5);
      }
    }
  }

  // Two long lobes that spread apart and sway behind the body.
  function stampTail(grid, koi, color) {
    const L = koi.length;
    const step = grid.cw * 0.5;
    const start = 0.76 * L;
    const length = 0.36 * L;
    for (let side = -1; side <= 1; side += 2) {
      for (let u = 0; u <= length; u += step) {
        const t = u / length;
        along(koi, start + u, point);
        const spread = side * L * (0.008 + 0.078 * Math.pow(t, 1.25));
        const sway = Math.sin(koi.phase * 0.8 - t * 3.2 + side * 0.5) * L * 0.032 * t;
        const half = L * 0.042 * Math.sin(Math.min(1, 0.16 + t * 0.9) * Math.PI);
        for (let v = -half; v <= half; v += step) {
          const ray = Math.sin((v / (half + 0.01)) * 6) > 0.1 ? 0.1 : 0;
          const off = spread + sway + v;
          grid.put(point[0] + point[2] * off, point[1] + point[3] * off, 0.54 - t * 0.3 + ray, color, 5);
        }
      }
    }
  }

  // The colour of the coat at a point on the body. Patch edges are uneven, with
  // a broken band of characters so that they blend instead of ending abruptly.
  function coatColor(koi, d, v, across) {
    const L = koi.length;
    const coat = koi.coat;
    const patches = coat.patches;
    let color = coat.base;
    if (coat.belly && across > 0.66) color = coat.belly;
    if (coat.sheen && across < 0.3) color = coat.sheen;
    for (let p = 0; p < patches.length; p++) {
      const patch = patches[p];
      const pr = patch[3];
      const ds = d - patch[1] * L;
      const dv = v - patch[2] * bodyRadius(patch[1]) * L;
      const reach = pr * L * 1.3;
      const squared = ds * ds + dv * dv;
      if (squared > reach * reach) continue;
      const edge = pr * L * (1 + 0.28 * Math.sin(Math.atan2(dv, ds) * 3 + p * 2.1 + koi.index));
      if (squared < edge * edge * 0.72) color = patch[0];
      else if (squared < edge * edge && (Math.floor(d * 0.45) + Math.floor(v * 0.45)) % 2 === 0) color = patch[0];
    }
    return color;
  }

  // The direction light comes from, in water coordinates: the far left of the pond.
  const LIGHT_X = -0.42;
  const LIGHT_Y = -0.62;

  function stampKoi(grid, koi, options) {
    const opts = options || {};
    // Selected fish glow; deeper fish are seen through more water.
    const tone = opts.glow ? "!" : koi.depth > 0.66 ? "~2" : koi.depth > 0.33 ? "~1" : "";
    const L = koi.length;
    const step = grid.cw * 0.5;
    const toned = TONED[tone];
    const fin = toned[koi.coat.fin];
    // The side fins paddle most when the tail is resting, and the one on the
    // inside of a turn folds back.
    const paddle = Math.sin(koi.finPhase) * (0.08 + 0.28 * (1 - koi.beat));
    for (let side = -1; side <= 1; side += 2) {
      const fold = side * koi.turn * 0.45;
      stampFin(grid, koi, 0.2, side, 0.25, 0.07, 0.72 + paddle + fold, 0.75, fin);
      stampFin(grid, koi, 0.52, side, 0.13, 0.036, 0.72 - paddle * 0.5 + fold, 0.6, fin);
    }
    stampTail(grid, koi, fin);

    // Body, measured along and across the bent spine so markings bend with it.
    for (let d = 0; d <= 0.82 * L; d += step) {
      const s = d / L;
      const radius = Math.max(0.5, bodyRadius(s) * L);
      at(koi, s, point);
      // The dorsal fin: a ridge down the back that sways with the body.
      const ridgeHalf = s > 0.27 && s < 0.63 ? 2.2 * Math.sin(((s - 0.27) / 0.36) * Math.PI) + 0.4 : 0;
      const ridgeAt = ridgeHalf ? Math.sin(koi.phase - s * 6) * L * 0.012 : 0;
      for (let v = -radius; v <= radius; v += step) {
        const across = v / radius;
        // Treating the body as a rounded back: lit toward the light, darker on
        // the far side and at the edges.
        const height = Math.sqrt(Math.max(0, 1 - across * across));
        const facing = across * (point[2] * LIGHT_X + point[3] * LIGHT_Y);
        let density = Math.max(0.3, Math.min(1, 0.26 + height * 0.68 + facing * 0.42));
        let color = coatColor(koi, d, v, Math.abs(across));
        // Scales: a fine diamond pattern that thins the characters slightly.
        if (s > 0.16 && s < 0.76 && Math.sin(d * 0.95 + Math.abs(v) * 0.5) * Math.sin(v * 0.95) > 0.5) {
          density -= 0.1;
        }
        if (ridgeHalf && Math.abs(v - ridgeAt) < ridgeHalf) {
          density = 0.88;
          color = koi.coat.ridge;
        }
        // The curved edge of the gill behind the head.
        if (Math.abs(across) < 0.92 && Math.abs(d - (0.15 * L + (v * v) / (L * 0.15))) < 1) {
          density = 0.5;
          color = koi.coat.ridge;
        }
        grid.put(point[0] + point[2] * v, point[1] + point[3] * v, density, toned[color], 6);
      }
    }

    // Dark eyes sit last, over the top of the head.
    for (let side = -1; side <= 1; side += 2) {
      at(koi, 0.07, point);
      const off = bodyRadius(0.07) * L * 0.68 * side;
      grid.put(point[0] + point[2] * off, point[1] + point[3] * off, 0.98, "eye", 7);
    }
  }

  // A soft dark copy on the water below the fish, so it looks submerged.
  function stampShadow(grid, koi) {
    const L = koi.length;
    // The deeper a fish swims, the closer it is to its shadow on the pond floor.
    const dx = L * (0.05 - koi.depth * 0.02);
    const dy = L * (0.15 - koi.depth * 0.06);
    const step = grid.cw * 0.7;
    for (let d = 0; d <= 0.82 * L; d += step) {
      const s = d / L;
      const radius = bodyRadius(s) * L * 0.95;
      at(koi, s, point);
      for (let v = -radius; v <= radius; v += step) {
        grid.put(point[0] + point[2] * v + dx, point[1] + point[3] * v + dy, 0.17, "shadow", 2);
      }
    }
  }

  // Distance from a water point to the fish's body, for hit testing. Under 0 is inside.
  function distanceTo(koi, x, y) {
    let best = Infinity;
    const L = koi.length;
    for (let i = 0; i <= LINKS; i++) {
      const s = i / LINKS;
      const radius = s < 0.84 ? bodyRadius(s) * L : L * 0.08;
      const d = Math.hypot(koi.spine[i * 4] - x, koi.spine[i * 4 + 1] - y) - radius;
      if (d < best) best = d;
    }
    return best;
  }

  function bounds(koi) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const pad = koi.length * 0.3;
    for (let i = 0; i <= LINKS; i++) {
      const x = koi.spine[i * 4];
      const y = koi.spine[i * 4 + 1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    return { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 };
  }

  return { LINKS, COLORS, CharGrid, resetSheets, mix, createKoi, layStraight, followHead, updateSpine, stampKoi, stampShadow, distanceTo, bounds };
})();
