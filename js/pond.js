(function () {
  const { SITE, PROJECTS, ASCII, KOI } = window;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (id) => document.getElementById(id);
  const pond = $("pond");
  const grid = $("grid");
  const intro = $("intro");

  const FRAME_MS = 1000 / 60;
  const COVERED_FRAME_MS = 1000 / 30; // while the intro text is over the pond
  const LOWEST_FRAME_MS = 1000 / 30; // the last resort of quality control
  const FIRST_SHOWER_S = 3;
  const SHOWER_MIN_S = 8;
  const SHOWER_MAX_S = 14;
  const PAUSE_MIN_S = 10;
  const PAUSE_MAX_S = 18;
  const DROP_GAP_MIN_S = 0.2;
  const DROP_GAP_MAX_S = 0.55;
  const DROP_TRAIL = ["|", "|", "|", ":", ":", "'", "'"];
  const WAKE_SPACING = 10;

  // The pond is seen from about 35 degrees off straight down: round things look
  // 80% as tall as they are wide, and the far side is drawn 15% smaller.
  const SQUASH = 0.8;
  const FAR_SCALE = 0.85;

  // Seeded so the scenery stays put when the window is resized.
  function seeded(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---- Foreground text ----------------------------------------------------

  function fillIntro() {
    document.title = SITE.name + " | Portfolio";
    $("name").textContent = SITE.name.replaceAll("-", "\u2011");
    $("role").textContent = SITE.role;
    SITE.about.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      $("about").append(p);
    });
    SITE.contact.forEach((link) => {
      const li = document.createElement("li");
      const a = contactLink(link);
      const text = document.createElement("span");
      text.textContent = link.text;
      a.append(text);
      li.append(a);
      // A second address for the same link, as in "this or that".
      if (link.or) {
        const other = document.createElement("a");
        other.href = link.or.href;
        other.textContent = link.or.text;
        li.append(" or ", other);
      }
      $("contact").append(li);
    });
    fillPortrait();
  }

  const ICONS = {
    email: '<svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5zm2.4.5 7.6 6.2L19.6 6zM20 7.6l-8 6.5-8-6.5V18h16z"/></svg>',
    github: '<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0"/></svg>',
    resume: '<svg viewBox="0 0 24 24"><path d="M6 2h8.4L20 7.6V20.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20.5v-17A1.5 1.5 0 0 1 5.5 2zm.1 2v16h11.8V9H13V4zm2 8h7.8v1.8H8.1zm0 3.6h7.8v1.8H8.1z"/></svg>',
  };

  // A link with its icon. Files open in a new tab, so the pond stays open behind them.
  function contactLink({ label, href }) {
    const a = document.createElement("a");
    a.className = "contact-link";
    a.href = href;
    if (!href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.innerHTML = ICONS[label] || "";
    const icon = a.querySelector("svg");
    if (icon) icon.setAttribute("aria-hidden", "true");
    return a;
  }

  // Shows the photo in its round frame, or the initials if there isn't one yet.
  function fillPortrait() {
    const photo = $("portrait-photo");
    const useInitials = () => $("portrait").classList.add("no-photo");
    $("portrait-initials").textContent = SITE.name.split(/[\s-]+/).map((part) => part[0]).join("");
    photo.alt = SITE.name;
    if (!SITE.photo) return useInitials();
    photo.addEventListener("error", useInitials);
    photo.src = SITE.photo;
  }

  // ---- Water --------------------------------------------------------------

  const artCanvas = $("art");
  const waterCanvas = $("water");
  let art = null;
  // view is the size on screen. water is the same area before squashing.
  let view = { w: 1, h: 1 };
  let water = { w: 1, h: 1 };

  // Sharp screens can show smaller characters clearly than standard ones can.
  function artFontPx() {
    return (window.devicePixelRatio || 1) >= 1.5 ? 6 : 7;
  }

  function fishLength() {
    return Math.max(100, Math.min(190, innerWidth * 0.104));
  }

  // Things further up the screen are further away, so they are drawn smaller.
  function depthScale(waterY) {
    const near = Math.max(0, Math.min(1, waterY / water.h));
    return FAR_SCALE + (1 - FAR_SCALE) * near;
  }

  // The colour of the water at a point on screen, matching the background in
  // style.css: navy in the middle, turning teal at the edges.
  const DEPTH_LEVELS = 16;
  const SHALLOW = "#0f3238";
  const depthColors = [];
  for (let level = 0; level < DEPTH_LEVELS; level++) {
    const t = level / (DEPTH_LEVELS - 1);
    const middle = (0.74 - 0.46) / (1 - 0.46);
    depthColors.push(t < middle
      ? KOI.mix(KOI.COLORS.navy, "#0b2436", t / middle)
      : KOI.mix("#0b2436", SHALLOW, (t - middle) / (1 - middle)));
  }

  function depthLevelAt(x, y) {
    const out = Math.hypot((x - view.w / 2) / (view.w * 0.78), (y - view.h / 2) / (view.h * 0.78));
    return Math.round(Math.max(0, Math.min(1, (out - 0.46) / 0.54)) * (DEPTH_LEVELS - 1));
  }

  function fillBackdrop(grid) {
    const levels = new Uint8Array(grid.cols * grid.rows);
    for (let row = 0; row < grid.rows; row++) {
      for (let col = 0; col < grid.cols; col++) {
        levels[row * grid.cols + col] = depthLevelAt((col + 0.5) * grid.cw, (row + 0.5) * grid.ch);
      }
    }
    grid.setBackdrop(levels, depthColors);
  }

  // ---- The web of light, drifting across the water ------------------------

  // Only a sixth of the rows are redrawn each frame, which keeps a slow drift
  // cheap and suits the flickering look of light on water.
  const WATER_BANDS = 6;
  const WAVE_BEND = 70;
  let waterGrid = null;
  let waterTime = 0;
  let waterBand = 0;

  function drawWaterRow(row) {
    const layer = waterGrid;
    const t = waterTime;
    const rowY = ((row + 0.5) * layer.ch) / SQUASH;
    layer.ctx.clearRect(0, row * layer.ch, view.w, layer.ch);
    let bendX = 0;
    let bendY = 0;
    let crest = 0;
    for (let col = 0; col < layer.cols; col++) {
      let x = (col + 0.5) * layer.cw;
      let y = rowY;
      let lift = 0;
      if (wavesMoving) {
        // A wave bends the light passing through it, and brightens along its crest.
        // It changes slowly from one character to the next, so every fourth will do.
        if (col % 4 === 0) {
          bendX = (heightAt(x + WAVE_CELL, y) - heightAt(x - WAVE_CELL, y)) * WAVE_BEND;
          bendY = (heightAt(x, y + WAVE_CELL) - heightAt(x, y - WAVE_CELL)) * WAVE_BEND;
          crest = Math.max(0, heightAt(x, y)) * 4;
        }
        x -= bendX;
        y -= bendY;
        lift = crest;
      }
      const swell = Math.sin(x * 0.0073 + 1.3 + t * 0.05) + Math.sin(y * 0.0117 + 0.7 - t * 0.04) + Math.sin((x + y) * 0.0049 + 2.1);
      if (swell < -1.2) {
        if ((col * 7 + row * 13) % 97 < 2) layer.put(x, y, 0.14, "speck", 1);
        continue;
      }
      const strength = Math.min(1, (swell + 0.5) / 2);
      if (strength <= 0) continue;
      const across = Math.sin(x * 0.034 + 1.6 * Math.sin(y * 0.021 + t * 0.12) + t * 0.08);
      const down = Math.sin(y * 0.043 + 1.8 * Math.sin(x * 0.018 - t * 0.1) - t * 0.07);
      const line = 1 - Math.min(Math.abs(across), Math.abs(down)) / 0.09;
      if (line <= 0) continue;
      const edge = Math.hypot((x - water.w / 2) / (water.w / 2), (y - water.h / 2) / (water.h / 2));
      layer.put(x, y, 0.04 + line * strength * 0.22 + lift, edge > 0.85 ? "lightShallow" : "light", 1);
    }
  }

  function drawWaterBand(band) {
    for (let row = band; row < waterGrid.rows; row += WATER_BANDS) drawWaterRow(row);
    waterGrid.flush();
  }

  function drawWater(fontPx) {
    waterGrid = new KOI.CharGrid(waterCanvas, fontPx, SQUASH);
    waterGrid.resize(view.w, view.h);
    for (let band = 0; band < WATER_BANDS; band++) drawWaterBand(band);
  }

  // ---- Lily pads ----------------------------------------------------------

  function stampBud(layer, x, y, size) {
    const step = layer.cw * 0.5;
    for (let up = 0; up <= size; up += step) {
      const t = up / size;
      const half = (size * 0.32 * Math.sin(Math.min(1, t * 1.3 + 0.15) * Math.PI)) + 0.5;
      for (let v = -half; v <= half; v += step) {
        const seam = Math.abs(v) < 1 ? 0.2 : 0;
        layer.put(x + v, y - up / SQUASH, 0.75 + seam, t < 0.35 ? "sageLight" : "pink", 5);
      }
    }
  }

  function stampFlower(layer, x, y, size) {
    const step = layer.cw * 0.5;
    const petalRing = (reach, petals, turn, color, priority) => {
      for (let py = -reach; py <= reach; py += step) {
        for (let px = -reach; px <= reach; px += step) {
          const distance = Math.hypot(px, py);
          const angle = Math.atan2(py, px);
          const edge = reach * (0.3 + 0.7 * Math.pow(Math.abs(Math.cos((angle * petals) / 2 + turn)), 1.5));
          if (distance > edge) continue;
          const crease = Math.abs(Math.sin((angle * petals) / 2 + turn)) < 0.14 ? 0.16 : 0;
          layer.put(x + px, y + py, 0.9 - (distance / reach) * 0.5 - crease, color, priority);
        }
      }
    };
    petalRing(size, 6, 0.3, "pink", 4);
    petalRing(size * 0.68, 6, 0.82, "pinkLight", 5);
    const heart = size * 0.2;
    for (let py = -heart; py <= heart; py += step) {
      for (let px = -heart; px <= heart; px += step) {
        if (px * px + py * py < heart * heart) layer.put(x + px, y + py, 0.95, "flowerHeart", 6);
      }
    }
  }

  function stampPad(layer, pad) {
    const { x, y, r, notch, flower, bud, curl, beads } = pad;
    const step = layer.cw * 0.6;

    // Its soft shadow on the water, then the darker near edge that gives it depth.
    for (let py = -r; py <= r; py += step) {
      for (let px = -r; px <= r; px += step) {
        if (Math.hypot(px, py) > r) continue;
        layer.put(x + px + r * 0.05, y + py + r * 0.17, 0.16, "shadow", 1);
        layer.put(x + px, y + py + r * 0.07, 0.42, "sageDeep", 2);
      }
    }

    for (let py = -r; py <= r; py += step) {
      for (let px = -r; px <= r; px += step) {
        const distance = Math.hypot(px, py);
        if (distance > r) continue;
        const u = distance / r;
        const around = Math.atan2(py, px) - notch;
        const angle = Math.atan2(Math.sin(around), Math.cos(around));
        // A wedge cut from the rim, which gives the pad its heart shape.
        if (u > 0.06 && Math.abs(angle) < 0.17) continue;

        // Lighter and darker sections between the veins.
        const section = Math.sin((angle + 0.17) * 3.5);
        let density = 0.08 + u * 0.12 + (section > 0 ? 0.1 : 0);
        let color = section > 0 ? "sage" : "sageDeep";
        // Main veins, and finer ones branching toward the rim.
        if (u > 0.05 && Math.abs(Math.sin((angle + 0.17) * 3.5)) < 0.05 + 0.07 * (1 - u)) {
          density = 0.64;
          color = "sageLight";
        } else if (u > 0.45 && Math.abs(Math.sin((angle + 0.17) * 10.5)) < 0.05) {
          density = 0.42;
          color = "sage";
        }
        // The rim, lifted and catching the light where it curls.
        if (u > 0.9) {
          const lifted = Math.sin(angle * 2 + curl) > 0.2;
          density = lifted ? 0.72 : 0.52;
          color = lifted ? "sageLight" : "sage";
        }
        layer.put(x + px, y + py, density, color, 3);
      }
    }

    beads.forEach(([a, u]) => {
      layer.put(x + Math.cos(a) * r * u, y + Math.sin(a) * r * u, 0.8, "bead", 4);
    });
    if (flower) stampFlower(layer, x, y, r * 0.56);
    if (bud) stampBud(layer, x + r * 0.2, y - r * 0.1, r * 0.55);
  }

  // Pads hug the edges so the middle stays open water, and may run off the side.
  function layoutPads() {
    const rng = seeded(11);
    const base = Math.max(36, Math.min(82, Math.min(water.w, water.h) * 0.11));
    const wanted = Math.max(4, Math.min(11, Math.round((water.w * water.h) / 120000)));
    const placed = [];
    for (let i = 0; i < 300 && placed.length < wanted; i++) {
      const edge = Math.floor(rng() * 4);
      const inset = rng() * base * 1.4 - base * 0.25;
      const x = edge === 0 ? inset : edge === 1 ? water.w - inset : rng() * water.w;
      const y = edge === 2 ? inset : edge === 3 ? water.h - inset : rng() * water.h;
      const r = base * (0.62 + rng() * 0.55) * depthScale(y);
      if (onShore(x, y, r)) continue;
      if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + r + 8)) continue;
      const beads = [];
      for (let b = Math.floor(rng() * 4); b > 0; b--) beads.push([rng() * 6.28, 0.3 + rng() * 0.5]);
      placed.push({
        x, y, r, beads,
        notch: rng() * 6.28,
        curl: rng() * 6.28,
        flower: placed.length % 3 === 0,
        bud: placed.length % 3 === 1 && rng() < 0.7,
        sway: rng() * 6.28,
        // How far it has slid, which way it is dipping, and how far it has sunk,
        // with the speed of each.
        dx: 0, dy: 0, dipX: 0, dipY: 0, sink: 0,
        vx: 0, vy: 0, vDipX: 0, vDipY: 0, vSink: 0,
      });
    }
    return placed;
  }

  // Each pad is its own picture, so it can move on the water on its own.
  function drawPads(fontPx) {
    padSpots = layoutPads().sort((a, b) => a.y - b.y);
    padSpots.forEach((pad) => {
      pad.sprite = document.createElement("canvas");
      const layer = new KOI.CharGrid(pad.sprite, fontPx, SQUASH);
      const reach = pad.r * 1.3;
      const centerY = reach + (pad.bud ? pad.r * 0.8 : 0);
      pad.width = reach * 2;
      pad.height = (centerY + reach) * SQUASH;
      pad.originX = reach;
      pad.originY = centerY * SQUASH;
      layer.resize(pad.width, pad.height);
      stampPad(layer, Object.assign({}, pad, { x: reach, y: centerY }));
      const left = pad.x - pad.originX;
      const top = pad.y * SQUASH - pad.originY;
      layer.paintBackdrop((col, row) => depthColors[depthLevelAt(left + (col + 0.5) * layer.cw, top + (row + 0.5) * layer.ch)]);
      layer.flush();
    });
  }

  // Pads drift a little by themselves, and rock when a ripple reaches them.
  function stepPads(dt) {
    padSpots.forEach((pad) => {
      if (wavesMoving) {
        // The water around the rim: a pad slides down the slope of a passing wave
        // and leans with it, lifted on whichever side the water is higher.
        // It's measured just beyond the absorbing water around the pad.
        const reach = pad.r + WAVE_CELL * (SOFT_EDGE + 1);
        const slopeX = heightAt(pad.x + reach, pad.y) - heightAt(pad.x - reach, pad.y);
        const slopeY = heightAt(pad.x, pad.y + reach) - heightAt(pad.x, pad.y - reach);
        pad.vx -= slopeX * PAD_WAVE_SLIDE * dt;
        pad.vy -= slopeY * PAD_WAVE_SLIDE * dt;
        pad.vDipX -= slopeX * PAD_WAVE_LEAN * dt;
        pad.vDipY -= slopeY * PAD_WAVE_LEAN * dt;
      }
      // Heavy and slowed by the water: it settles without bouncing past its spot.
      const settle = (value, speed) => speed + (-PAD_SPRING * value - PAD_DRAG * speed) * dt;
      pad.vx = settle(pad.dx, pad.vx);
      pad.vy = settle(pad.dy, pad.vy);
      pad.vDipX = settle(pad.dipX, pad.vDipX);
      pad.vDipY = settle(pad.dipY, pad.vDipY);
      pad.vSink = settle(pad.sink, pad.vSink);
      pad.dx += pad.vx * dt;
      pad.dy += pad.vy * dt;
      pad.dipX += pad.vDipX * dt;
      pad.dipY += pad.vDipY * dt;
      pad.sink += pad.vSink * dt;
    });
  }

  const PAD_WAVE_SLIDE = 1000;
  const PAD_WAVE_LEAN = 22;
  const PAD_SPRING = 2.5;
  const PAD_DRAG = 3.2;

  function padAt(x, y) {
    for (let i = padSpots.length - 1; i >= 0; i--) {
      const pad = padSpots[i];
      if (Math.hypot(pad.x + pad.dx - x, pad.y + pad.dy - y) < pad.r) return pad;
    }
    return null;
  }

  // Your touch adds weight: the pad sinks a little, the side you touched dips,
  // and it slides slowly away from that side. It then floats back to its spot.
  function pushPad(pad, x, y) {
    const offX = pad.x + pad.dx - x;
    const offY = pad.y + pad.dy - y;
    const length = Math.hypot(offX, offY) || 1;
    const offCenter = Math.min(1, length / pad.r);
    const force = 20 + 23 * offCenter;
    pad.vx += (offX / length) * force;
    pad.vy += (offY / length) * force;
    pad.vDipX -= (offX / length) * offCenter * 0.43;
    pad.vDipY -= (offY / length) * offCenter * 0.43;
    pad.vSink += 0.12;
  }

  function drawPadSprites() {
    const ctx = art.ctx;
    const dpr = art.dpr;
    for (let p = 0; p < padSpots.length; p++) {
      const pad = padSpots[p];
      const driftX = reducedMotion ? 0 : Math.sin(waterTime * 0.45 + pad.sway) * 1.2;
      const driftY = reducedMotion ? 0 : Math.cos(waterTime * 0.37 + pad.sway) * 0.8;
      // Whole screen pixels only, so that a pad's characters stay sharp.
      const x = Math.round((pad.x + pad.dx + driftX) * dpr) / dpr;
      const y = Math.round(((pad.y + pad.dy) * SQUASH + driftY + pad.sink * pad.r * 0.3) * dpr) / dpr;
      const leaning = Math.abs(pad.dipX) + Math.abs(pad.dipY) + pad.sink > 0.003;
      ctx.save();
      ctx.translate(x, y);
      if (leaning) {
        // Parts of the pad on the dipping side move down the screen, and the
        // opposite side rises, which reads as the whole pad leaning in the water.
        ctx.imageSmoothingEnabled = true;
        ctx.transform(1, pad.dipX, 0, 1 + pad.dipY, 0, 0);
        ctx.scale(1 - pad.sink, 1 - pad.sink);
      }
      ctx.drawImage(pad.sprite, -pad.originX, -pad.originY, pad.width, pad.height);
      ctx.restore();
    }
  }

  // ---- Shoreline: a bank, mossy stones and reeds at each corner -------------

  const shoreCanvas = $("shore");
  let shoreReach = 100;

  function corners() {
    return [[0, 0, 1, 1], [water.w, 0, -1, 1], [0, water.h, 1, -1], [water.w, water.h, -1, -1]];
  }

  function onShore(x, y, margin) {
    return corners().some(([cx, cy]) => Math.hypot(cx - x, cy - y) < shoreReach + (margin || 0));
  }

  function stampBank(layer, cx, cy, dirX, dirY, seed) {
    const step = layer.cw * 0.7;
    for (let py = 0; py < shoreReach * 1.1; py += step) {
      for (let px = 0; px < shoreReach * 1.1; px += step) {
        const distance = Math.hypot(px, py);
        const angle = Math.atan2(py, px);
        const edge = shoreReach * (0.66 + 0.1 * Math.sin(angle * 5 + seed) + 0.05 * Math.sin(angle * 13 + seed * 2));
        if (distance > edge + 5) continue;
        const x = cx + dirX * px;
        const y = cy + dirY * py;
        if (distance > edge) layer.put(x, y, 0.34, "lightShallow", 1); // where it meets the water
        else layer.put(x, y, 0.12 + 0.2 * Math.abs(Math.sin(px * 0.31) * Math.cos(py * 0.27)), "bank", 2);
      }
    }
  }

  function stampStone(layer, x, y, r, priority) {
    const step = layer.cw * 0.55;
    for (let py = -r; py <= r; py += step) {
      for (let px = -r; px <= r; px += step) {
        const u = Math.hypot(px, py) / r;
        if (u > 1) continue;
        layer.put(x + px + r * 0.1, y + py + r * 0.3, 0.2, "shadow", 2);
        const height = Math.sqrt(1 - u * u);
        let density = 0.2 + height * 0.5 + ((px / r) * -0.42 + (py / r) * -0.62) * 0.45;
        if (Math.sin(px * 0.55 + py * 0.3) * Math.sin(py * 0.7 - px * 0.2) > 0.7) density -= 0.16;
        const growth = Math.sin((x + px) * 0.19) * Math.cos((y + py) * 0.23) + (py / r) * -0.7;
        const color = growth > 0.45 ? "moss" : density > 0.45 ? "stone" : "stoneDark";
        // A dark outline keeps overlapping stones apart.
        if (u > 0.86) layer.put(x + px, y + py, 0.16, "stoneDark", priority);
        else layer.put(x + px, y + py, Math.max(0.12, Math.min(1, density)), color, priority);
      }
    }
  }

  function stampReed(layer, x, y, height, lean, cattail) {
    const step = layer.cw * 0.5;
    for (let up = 0; up <= height; up += step) {
      const t = up / height;
      const at = x + lean * t * t * height * 0.28;
      const half = 0.5 + 1.4 * (1 - t);
      for (let v = -half; v <= half; v += step) {
        layer.put(at + v, y - up / SQUASH, 0.82 - t * 0.3, t > 0.72 ? "reedTip" : "sageLight", 200);
      }
      if (cattail && t > 0.62 && t < 0.84) {
        for (let v = -2.8; v <= 2.8; v += step) {
          layer.put(at + v, y - up / SQUASH, 0.9, "cattail", 201);
        }
      }
    }
  }

  function drawShore(fontPx) {
    const layer = new KOI.CharGrid(shoreCanvas, fontPx, SQUASH);
    layer.resize(view.w, view.h);
    const rng = seeded(29);
    corners().forEach(([cx, cy, dirX, dirY], corner) => {
      stampBank(layer, cx, cy, dirX, dirY, corner * 1.7 + 0.6);

      const stones = [];
      for (let i = 0; i < 6; i++) {
        const angle = (0.08 + rng() * 0.84) * (Math.PI / 2);
        const distance = shoreReach * (0.3 + rng() * 0.48);
        stones.push({
          x: cx + dirX * Math.cos(angle) * distance,
          y: cy + dirY * Math.sin(angle) * distance,
          r: shoreReach * (0.1 + rng() * 0.14),
        });
      }
      // Back to front, so that nearer stones overlap the ones behind them.
      stones.sort((a, b) => a.y - b.y).forEach((stone, i) => stampStone(layer, stone.x, stone.y, stone.r, 10 + i));

      const reeds = 7;
      for (let i = 0; i < reeds; i++) {
        const angle = (0.05 + rng() * 0.9) * (Math.PI / 2);
        const distance = shoreReach * (0.15 + rng() * 0.45);
        stampReed(
          layer,
          cx + dirX * Math.cos(angle) * distance,
          cy + dirY * Math.sin(angle) * distance,
          shoreReach * (0.55 + rng() * 0.6),
          -dirX * (0.3 + rng() * 0.7),
          i % 3 === 0
        );
      }
    });
    layer.paintBackdrop((col, row) => depthColors[depthLevelAt((col + 0.5) * layer.cw, (row + 0.5) * layer.ch)]);
    layer.flush();
  }

  // ---- The pond floor: faint pebbles and swaying weed ----------------------

  const floorCanvas = $("floor");
  let weeds = [];

  function drawFloor(fontPx) {
    const layer = new KOI.CharGrid(floorCanvas, fontPx, SQUASH);
    layer.resize(view.w, view.h);
    const rng = seeded(47);
    const step = layer.cw * 0.7;
    const clusters = Math.round((water.w * water.h) / 42000);
    for (let c = 0; c < clusters; c++) {
      const cx = rng() * water.w;
      const cy = rng() * water.h;
      for (let i = 4 + Math.floor(rng() * 8); i > 0; i--) {
        const x = cx + (rng() - 0.5) * 70;
        const y = cy + (rng() - 0.5) * 70;
        const r = 2.5 + rng() * 5;
        const tone = 0.12 + rng() * 0.2;
        for (let py = -r; py <= r; py += step) {
          for (let px = -r; px <= r; px += step) {
            if (px * px + py * py < r * r) layer.put(x + px, y + py, tone, "pebble", 1);
          }
        }
      }
    }
    layer.flush();

    weeds = [];
    const clumps = Math.round((water.w * water.h) / 110000);
    for (let i = 0; i < clumps; i++) {
      const blades = [];
      for (let b = 3 + Math.floor(rng() * 3); b > 0; b--) {
        blades.push({ x: (rng() - 0.5) * 22, height: 26 + rng() * 34, phase: rng() * 6.28 });
      }
      weeds.push({ x: rng() * water.w, y: rng() * water.h, blades });
    }
  }

  function stampWeeds() {
    const step = art.cw * 0.7;
    weeds.forEach((clump) => {
      clump.blades.forEach((blade) => {
        for (let up = 0; up < blade.height; up += step) {
          const t = up / blade.height;
          const sway = Math.sin(waterTime * 0.7 + blade.phase + t * 2) * t * t * 9;
          art.put(clump.x + blade.x + sway, clump.y - up / SQUASH, 0.26 - t * 0.12, "weed", 1);
        }
      });
    });
  }

  // ---- Petals and leaves drifting on the surface ---------------------------

  let floats = [];

  function fillFloats() {
    const rng = seeded(83);
    const count = Math.max(4, Math.min(12, Math.round((water.w * water.h) / 130000)));
    floats = [];
    for (let i = 0; i < count; i++) {
      const leaf = i % 3 === 0;
      floats.push({
        x: rng() * water.w,
        y: rng() * water.h,
        vx: 0,
        vy: 0,
        angle: rng() * 6.28,
        spin: (rng() - 0.5) * 0.2,
        phase: rng() * 6.28,
        size: leaf ? 6 + rng() * 3 : 3 + rng() * 2,
        color: leaf ? "leaf" : rng() < 0.5 ? "pink" : "pinkLight",
      });
    }
  }

  function stepFloats(dt) {
    floats.forEach((item) => {
      if (wavesMoving) {
        // Carried down the slope of whatever wave is passing underneath.
        item.vx -= (heightAt(item.x + WAVE_CELL, item.y) - heightAt(item.x - WAVE_CELL, item.y)) * 320 * dt;
        item.vy -= (heightAt(item.x, item.y + WAVE_CELL) - heightAt(item.x, item.y - WAVE_CELL)) * 320 * dt;
      }
      item.vx *= 1 - Math.min(1, dt * 0.9);
      item.vy *= 1 - Math.min(1, dt * 0.9);
      // A slow current, with each piece wandering a little.
      item.x += (item.vx + 3 + Math.sin(waterTime * 0.3 + item.phase) * 2) * dt;
      item.y += (item.vy + 1 + Math.cos(waterTime * 0.23 + item.phase) * 2) * dt;
      item.angle += item.spin * dt;
      if (item.x > water.w + 12) item.x = -12;
      if (item.y > water.h + 12) item.y = -12;
    });
  }

  function stampFloats() {
    const step = art.cw * 0.6;
    floats.forEach((item) => {
      const ax = Math.cos(item.angle);
      const ay = Math.sin(item.angle);
      for (let u = -item.size; u <= item.size; u += step) {
        const half = item.size * 0.48 * Math.sqrt(Math.max(0, 1 - (u * u) / (item.size * item.size)));
        for (let v = -half; v <= half; v += step) {
          const vein = Math.abs(v) < 0.8 ? 0.2 : 0;
          art.put(item.x + ax * u - ay * v, item.y + ay * u + ax * v, 0.55 + vein, item.color, 8);
        }
      }
    });
  }

  // ---- The water surface: a simulated height for every patch of the pond ----

  // Anything that touches the water pushes this surface, and the waves spread by
  // themselves from there. They combine where they cross, reflect off the shore
  // and lily pads, and die away in open water or at the edges of the screen.
  const WAVE_CELL = 7; // pixels per patch: far coarser than the characters, so it's cheap
  const WAVE_PULL = 0.075; // how strongly each patch follows its neighbours: sets wave speed
  const WAVE_CALM = 0.991; // how much movement survives each step
  const WAVE_STEP_S = 1 / 60;
  const SOFT_EDGE = 5; // patches of absorbing water around anything solid
  const SOFT_EDGE_CALM = 0.9; // how much movement survives right at the edge
  const WAVE_GAIN = 14; // from wave height to character density
  const RIPPLE_PERIOD_S = 0.3; // how often a touched spot sends out another ring
  let surface = null;
  let waveClock = 0;
  let wavesMoving = false;
  let splashes = [];
  let bobbing = [];

  function buildSurface() {
    const cols = Math.ceil(water.w / WAVE_CELL) + 2;
    const rows = Math.ceil(water.h / WAVE_CELL) + 2;
    const cells = cols * rows;
    surface = {
      cols,
      rows,
      height: new Float32Array(cells),
      speed: new Float32Array(cells),
      solid: new Uint8Array(cells),
      calm: new Float32Array(cells),
    };
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        const x = col * WAVE_CELL;
        const y = row * WAVE_CELL;
        // Near the edge of the screen waves fade out, as the pond carries on past it.
        const fromEdge = Math.min(col, row, cols - 1 - col, rows - 1 - row);
        surface.calm[i] = fromEdge < 8 ? WAVE_CALM * (0.9 + 0.0125 * fromEdge) : WAVE_CALM;
        // The bank and lily pads are solid, so waves reflect off them.
        const bank = corners().some(([cx, cy]) => Math.hypot(cx - x, cy - y) < shoreReach * 0.7);
        const pad = padSpots.some((spot) => Math.hypot(spot.x - x, spot.y - y) < spot.r * 0.92);
        surface.solid[i] = bank || pad ? 1 : 0;
      }
    }
    softenAroundSolids();
    wavesMoving = false;
  }

  // Water next to the bank and pads absorbs most of a wave, leaving only a soft
  // echo. A hard bounce off a perfect edge looks artificial.
  function softenAroundSolids() {
    const { cols, rows, solid, calm } = surface;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (!solid[row * cols + col]) continue;
        for (let dy = -SOFT_EDGE; dy <= SOFT_EDGE; dy++) {
          for (let dx = -SOFT_EDGE; dx <= SOFT_EDGE; dx++) {
            const r = row + dy;
            const c = col + dx;
            if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
            const reach = Math.max(Math.abs(dx), Math.abs(dy));
            const soft = WAVE_CALM * (SOFT_EDGE_CALM + ((1 - SOFT_EDGE_CALM) * (reach - 1)) / SOFT_EDGE);
            if (soft < calm[r * cols + c]) calm[r * cols + c] = soft;
          }
        }
      }
    }
  }

  // A drop makes the water at that spot bob up and down for a moment, and each
  // bob sends out another ring, weaker than the one before.
  function addBob(x, y, amount, spread, seconds) {
    if (reducedMotion) return;
    bobbing.push({ x, y, amount, spread, seconds, age: 0 });
    wavesMoving = true;
  }

  function stepBobbing() {
    for (let i = 0; i < bobbing.length; i++) {
      const bob = bobbing[i];
      const fade = 1 - bob.age / bob.seconds;
      disturb(bob.x, bob.y, bob.amount * fade * Math.sin((bob.age / RIPPLE_PERIOD_S) * 6.28318), bob.spread);
      bob.age += WAVE_STEP_S;
    }
    if (bobbing.length && bobbing[0].age >= bobbing[0].seconds) bobbing = bobbing.filter((bob) => bob.age < bob.seconds);
  }

  // Pushes the water down at a point, and the waves spread from there.
  function disturb(x, y, amount, spread) {
    if (reducedMotion || !surface) return;
    const { cols, rows, height, solid } = surface;
    const reach = Math.ceil((spread * 2.5) / WAVE_CELL);
    const centerCol = Math.round(x / WAVE_CELL);
    const centerRow = Math.round(y / WAVE_CELL);
    for (let row = Math.max(1, centerRow - reach); row <= Math.min(rows - 2, centerRow + reach); row++) {
      for (let col = Math.max(1, centerCol - reach); col <= Math.min(cols - 2, centerCol + reach); col++) {
        const i = row * cols + col;
        if (solid[i]) continue;
        const dx = col * WAVE_CELL - x;
        const dy = row * WAVE_CELL - y;
        height[i] -= amount * Math.exp(-(dx * dx + dy * dy) / (2 * spread * spread));
      }
    }
    wavesMoving = true;
  }

  function stepSurface() {
    const { cols, rows, height, speed, solid, calm } = surface;
    let largest = 0;
    for (let row = 1; row < rows - 1; row++) {
      for (let i = row * cols + 1, end = row * cols + cols - 1; i < end; i++) {
        if (solid[i]) continue;
        const pull = height[i - 1] + height[i + 1] + height[i - cols] + height[i + cols] - 4 * height[i];
        speed[i] = (speed[i] + pull * WAVE_PULL) * calm[i];
      }
    }
    for (let i = 0; i < height.length; i++) {
      height[i] += speed[i];
      const size = height[i] < 0 ? -height[i] : height[i];
      if (size > largest) largest = size;
    }
    // Once the water is flat there's nothing to work out until the next touch.
    if (largest < 0.002 && !bobbing.length) {
      height.fill(0);
      speed.fill(0);
      wavesMoving = false;
    }
  }

  function stepWaves(dt) {
    if (!wavesMoving) {
      waveClock = 0;
      return;
    }
    waveClock = Math.min(WAVE_STEP_S * 2, waveClock + dt);
    while (waveClock >= WAVE_STEP_S && wavesMoving) {
      stepBobbing();
      stepSurface();
      waveClock -= WAVE_STEP_S;
    }
  }

  // The height of the water at any point.
  function heightAt(x, y) {
    const col = Math.max(0, Math.min(surface.cols - 1, Math.round(x / WAVE_CELL)));
    const row = Math.max(0, Math.min(surface.rows - 1, Math.round(y / WAVE_CELL)));
    return surface.height[row * surface.cols + col];
  }

  // Crests are bright, dense characters, and troughs are dim ones, so waves look raised.
  function waveCell(x, y, value) {
    const size = (value < 0 ? -value : value) * WAVE_GAIN;
    if (value > 0) art.put(x, y, size > 0.92 ? 0.92 : size, size > 0.45 ? "rippleLight" : "ripple", 3);
    else art.put(x, y, size * 0.5 > 0.3 ? 0.3 : size * 0.5, "rippleDeep", 3);
  }

  // Busy water draws fewer of its faintest parts, so it never costs too much.
  const WAVE_BUDGET = 1500;
  let waveFloor = 1;

  function stampWaves() {
    if (!wavesMoving) return;
    const { cols, rows, height, solid } = surface;
    const faintest = quality.waveDetail * waveFloor;
    const strong = faintest * 3;
    const half = art.cw / 2;
    let drawn = 0;
    for (let row = 1; row < rows - 1; row++) {
      for (let col = 1; col < cols - 1; col++) {
        const i = row * cols + col;
        const value = height[i];
        if ((value < faintest && value > -faintest) || solid[i]) continue;
        const x = col * WAVE_CELL;
        const y = row * WAVE_CELL;
        if (value >= strong || value <= -strong) {
          // Strong parts of a wave are solid lines, two characters per patch.
          waveCell(x - half, y, value);
          waveCell(x + half, y, (value + height[i + 1]) / 2);
          drawn += 2;
        } else if ((row + col) % 2 === 0) {
          // Weak parts thin out to scattered dots, and troughs fade out sooner.
          if (value > 0) waveCell(x, y, value);
          drawn++;
        }
      }
    }
    if (drawn > WAVE_BUDGET) waveFloor = Math.min(5, waveFloor * 1.08);
    else if (drawn < WAVE_BUDGET * 0.7) waveFloor = Math.max(1, waveFloor * 0.98);
  }

  // The small dense splash where a drop lands, gone almost at once.
  function addSplash(x, y, size) {
    splashes.push({ x, y, size, age: 0 });
  }

  function stampSplashes() {
    const step = art.cw * 0.7;
    for (let s = 0; s < splashes.length; s++) {
      const splash = splashes[s];
      const t = splash.age / SPLASH_S;
      const size = 1 + (1 - t) * splash.size;
      for (let a = -size; a <= size; a += step) {
        for (let b = -size; b <= size; b += step) {
          if (a * a + b * b <= size * size) art.put(splash.x + a, splash.y + b, 0.85 - t * 0.4, "rippleLight", 4);
        }
      }
    }
  }

  const SPLASH_S = 0.2;

  function clickWater(x, y) {
    if (reducedMotion || onShore(x, y)) return;
    const pad = padAt(x, y);
    if (pad) {
      // Pads are solid, so a push on one makes its waves at the rim.
      const offX = x - pad.x;
      const offY = y - pad.y;
      const length = Math.hypot(offX, offY) || 1;
      pushPad(pad, x, y);
      addBob(pad.x + (offX / length) * (pad.r + 6), pad.y + (offY / length) * (pad.r + 6), 0.05, 10, 0.6);
      return;
    }
    addBob(x, y, 0.085, 8, 0.85);
    addSplash(x, y, 4);
  }

  // ---- Drizzle: showers of drops that fall and ripple where they land ------

  let drops = [];
  let padSpots = [];
  let raining = false;
  let nextChange = FIRST_SHOWER_S;
  let nextDrop = 0;

  function between(low, high) {
    return low + Math.random() * (high - low);
  }

  function openWater(x, y) {
    return !onShore(x, y) && !padSpots.some((pad) => Math.hypot(pad.x - x, pad.y - y) < pad.r + 8);
  }

  function addDrop() {
    let x = 0;
    let y = 0;
    for (let tries = 0; tries < 6; tries++) {
      x = Math.random() * water.w;
      y = Math.random() * water.h;
      if (openWater(x, y)) break;
    }
    if (!openWater(x, y)) return;
    const near = depthScale(y);
    drops.push({ x, y, near, age: 0, life: between(0.45, 0.7), fall: between(150, 230) * near });
  }

  function stepDrizzle(dt) {
    nextChange -= dt;
    if (nextChange <= 0) {
      raining = !raining;
      nextChange = raining ? between(SHOWER_MIN_S, SHOWER_MAX_S) : between(PAUSE_MIN_S, PAUSE_MAX_S);
    }
    nextDrop -= dt;
    if (raining && nextDrop <= 0 && currentOpacity > 0.5) {
      nextDrop = between(DROP_GAP_MIN_S, DROP_GAP_MAX_S);
      addDrop();
    }
    drops.forEach((drop) => {
      drop.age += dt;
      if (drop.age >= drop.life) {
        // Drops land at random sizes, with big ones less common than small ones.
        const size = Math.random() * Math.random();
        addBob(drop.x, drop.y, (0.03 + size * 0.07) * drop.near, 4.5 + size * 4, 0.4 + size * 0.4);
        addSplash(drop.x, drop.y, 1.5 + size * 3);
      }
    });
    drops = drops.filter((drop) => drop.age < drop.life);
  }

  // Falling drops are in the air, so they pass in front of everything in the pond.
  function drawDrops() {
    const ctx = art.ctx;
    ctx.save();
    ctx.fillStyle = KOI.COLORS.rain;
    drops.forEach((drop) => {
      const t = drop.age / drop.life;
      const above = drop.fall * (1 - t * t); // speeds up as it falls
      const headX = drop.x - above * 0.07;
      const headY = drop.y * SQUASH - above;
      const col = Math.floor(headX / art.cw);
      DROP_TRAIL.forEach((glyph, i) => {
        const row = Math.floor(headY / art.ch) - i;
        ctx.globalAlpha = Math.min(1, t * 5) * (0.9 - i * 0.11);
        ctx.fillText(glyph, col * art.cw, row * art.ch);
      });
    });
    ctx.restore();
  }

  // ---- Mouse wake: the cursor pushes the water as it moves ------------------

  let lastWake = null;

  // Moving faster than the waves spread is what draws out a V behind the cursor.
  function stirWater(position, time) {
    const calm = reducedMotion || !pond.classList.contains("is-live") || fishes.some(isActive);
    if (calm || !lastWake) {
      lastWake = { x: position.x, y: position.y, time };
      return;
    }
    const dx = position.x - lastWake.x;
    const dy = position.y - lastWake.y;
    const moved = Math.hypot(dx, dy);
    if (moved < WAKE_SPACING) return;
    const speed = moved / Math.max(0.001, (time - lastWake.time) / 1000);
    if (speed >= 60) { // a slow drift leaves the water still
      const force = Math.max(0.2, Math.min(1, speed / 1000));
      const pushes = Math.min(12, Math.ceil(moved / WAKE_SPACING));
      for (let i = 1; i <= pushes; i++) {
        disturb(lastWake.x + (dx * i) / pushes, lastWake.y + (dy * i) / pushes, 0.028 * force, 7);
      }
    }
    lastWake = { x: position.x, y: position.y, time };
  }

  // ---- Koi ----------------------------------------------------------------

  let fishes = [];
  let lastPointerType = "mouse";
  let pointer = null;

  // How a koi moves: bursts of tail beats, long glides, and the occasional pause
  // or dart. speed is a share of the fish's cruising speed, beat of its tail effort.
  const SWIM = {
    thrust: { speed: 1, beat: 1, ease: 1.1, seconds: [1.2, 3], next: [["glide", 0.7], ["rest", 0.15], ["dart", 0.15]] },
    glide: { speed: 0.45, beat: 0.12, ease: 0.7, seconds: [1, 3], next: [["thrust", 0.75], ["rest", 0.15], ["dart", 0.1]] },
    rest: { speed: 0.08, beat: 0.04, ease: 0.9, seconds: [1.5, 4], next: [["thrust", 0.85], ["dart", 0.15]] },
    dart: { speed: 2.2, beat: 1, ease: 3, seconds: [0.5, 0.9], next: [["glide", 1]] },
  };

  function nextSwimMode(fish) {
    let roll = Math.random();
    const choice = fish.mode.next.find(([, chance]) => (roll -= chance) < 0) || fish.mode.next[0];
    fish.mode = SWIM[choice[0]];
    fish.modeLeft = between(fish.mode.seconds[0], fish.mode.seconds[1]);
  }

  function makeFish(project, index) {
    const a = document.createElement("a");
    a.className = "fish";
    a.href = "project.html?p=" + encodeURIComponent(project.slug);
    const dates = ASCII.projectDates(project);
    const when = dates ? " Started " + dates.start + ", finished " + dates.end + "." : "";
    a.setAttribute("aria-label", "Project: " + project.title + ". " + project.tagline + when);
    $("fishes").append(a);

    const fish = {
      project,
      el: a,
      baseLength: fishLength(),
      koi: KOI.createKoi(index, fishLength()),
      speed: 28 + Math.random() * 20,
      swimming: 0,
      mode: SWIM.thrust,
      modeLeft: Math.random() * 2,
      pair: null,
      pairRest: between(3, 20),
      turned: 0,
      lastAngle: 0,
      depthGoal: Math.random() * 0.7,
      depthChange: between(4, 15),
      surfacing: false,
      tx: 0,
      ty: 0,
      hovered: false,
      focused: false,
      linked: false,
      bubble: null,
    };

    a.addEventListener("focus", () => {
      if (a.matches(":focus-visible")) {
        fish.focused = true;
        sync(fish);
      }
    });
    a.addEventListener("blur", () => {
      fish.focused = false;
      sync(fish);
    });
    return fish;
  }

  function isActive(fish) {
    return fish.hovered || fish.focused || fish.linked;
  }

  function sync(fish) {
    const active = isActive(fish);
    if (active && fish.pair) endPair(fish.pair);
    fish.el.classList.toggle("is-active", active);
    if (active && !fish.bubble) showBubble(fish);
    if (!active && fish.bubble) {
      fish.bubble.remove();
      fish.bubble = null;
    }
    needsDraw = true;
  }

  // The card over a fish: based on a tooltip from Uiverse.io by treecore-id.
  function showBubble(fish) {
    const card = document.createElement("div");
    card.className = "koi-card";
    card.setAttribute("aria-hidden", "true");

    const line = (className, text) => {
      const part = document.createElement("div");
      part.className = className;
      if (text) part.textContent = text;
      card.append(part);
      return part;
    };
    const fact = (className, label, value) => {
      const row = line("koi-card-row " + className);
      const name = document.createElement("span");
      name.className = "koi-card-label";
      name.textContent = label;
      const detail = document.createElement("span");
      detail.textContent = value;
      row.append(name, detail);
    };

    line("koi-card-title", fish.project.title);
    const dates = ASCII.projectDates(fish.project);
    if (dates) {
      line("koi-card-rule");
      fact("is-first", "Started", dates.start);
      fact("is-second", "Finished", dates.end);
    }
    if (lastPointerType === "touch") line("koi-card-row is-second koi-card-hint", "tap again to open");
    const arrow = line("koi-card-arrow");

    grid.append(card);
    placeCard(card, arrow, KOI.bounds(fish.koi));
    fish.bubble = card;
  }

  // Sits above the fish if there is room, otherwise below it, and stays inside
  // the pond and clear of the list of links. The arrow keeps pointing at the fish.
  function placeCard(card, arrow, box) {
    const EDGE = 8;
    const GAP = 12;
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    const fishX = box.x + box.w / 2;
    const fishTop = box.y * SQUASH;
    const fishBottom = (box.y + box.h) * SQUASH;
    const maxLeft = grid.clientWidth - width - EDGE;
    const maxTop = grid.clientHeight - height - EDGE;

    const above = fishTop - GAP - height >= EDGE;
    const top = above ? fishTop - GAP - height : Math.max(EDGE, Math.min(maxTop, fishBottom + GAP));
    let left = Math.max(EDGE, Math.min(maxLeft, fishX - width / 2));

    const links = $("pond-links").getBoundingClientRect();
    if (links.width && left < links.right && top < links.bottom && top + height > links.top && links.right + EDGE <= maxLeft) {
      left = links.right + EDGE;
    }

    card.classList.toggle("is-below", !above);
    card.style.left = left + "px";
    card.style.top = top + "px";
    arrow.style.left = Math.max(14, Math.min(width - 14, fishX - left)) + "px";
  }

  function swimArea(fish) {
    const margin = fish.koi.length * 0.6;
    return { minX: margin, maxX: Math.max(margin, water.w - margin), minY: margin, maxY: Math.max(margin, water.h - margin) };
  }

  function pickTarget(fish) {
    const b = swimArea(fish);
    for (let tries = 0; tries < 8; tries++) {
      fish.tx = b.minX + Math.random() * (b.maxX - b.minX);
      fish.ty = b.minY + Math.random() * (b.maxY - b.minY);
      if (!onShore(fish.tx, fish.ty, fish.koi.length)) break;
    }
  }

  function scatter() {
    const columns = Math.max(1, Math.round(Math.sqrt((fishes.length * water.w) / water.h)));
    const lanes = Math.ceil(fishes.length / columns);
    fishes.forEach((fish, i) => {
      const b = swimArea(fish);
      const u = ((i % columns) + 0.25 + Math.random() * 0.5) / columns;
      const v = (Math.floor(i / columns) + 0.25 + Math.random() * 0.5) / lanes;
      const y = b.minY + v * (b.maxY - b.minY);
      fish.koi.length = fish.baseLength * depthScale(y);
      KOI.layStraight(fish.koi, b.minX + u * (b.maxX - b.minX), y, Math.random() * 6.28);
      pickTarget(fish);
    });
  }

  // ---- Pairs: two nearby koi swim a circle or two together ----------------

  const PAIR_MAX_S = 50;
  let pairCheck = between(3, 8);

  function wrapAngle(a) {
    return Math.atan2(Math.sin(a), Math.cos(a));
  }

  // Needs open water clear of the shore, the pads and every other fish.
  function roomForPair(x, y, radius, a, b) {
    const need = radius + a.koi.length * 0.9;
    if (x < need || y < need || x > water.w - need || y > water.h - need) return false;
    if (onShore(x, y, need)) return false;
    if (padSpots.some((pad) => Math.hypot(pad.x - x, pad.y - y) < pad.r + radius + 10)) return false;
    return !fishes.some((fish) => fish !== a && fish !== b && Math.hypot(fish.koi.x - x, fish.koi.y - y) < need);
  }

  function stepPairs(dt) {
    fishes.forEach((fish) => {
      const pair = fish.pair;
      if (!pair || fish !== pair.a) return;
      const lap = Math.PI * 2 * pair.turns;
      if ((pair.a.turned >= lap && pair.b.turned >= lap) || pair.age > PAIR_MAX_S) endPair(pair);
    });
    // Only one pair circles at a time, so it stays a rare and noticeable moment.
    if (fishes.some((fish) => fish.pair)) return;
    pairCheck -= dt;
    if (pairCheck > 0) return;
    pairCheck = between(3, 7);
    const free = fishes.filter((fish) => !fish.pair && !isActive(fish) && fish.pairRest <= 0);
    for (let i = 0; i < free.length; i++) {
      for (let j = i + 1; j < free.length; j++) {
        const a = free[i];
        const b = free[j];
        const length = Math.max(a.koi.length, b.koi.length);
        if (Math.hypot(a.koi.x - b.koi.x, a.koi.y - b.koi.y) > length * 4.2) continue;
        const x = (a.koi.x + b.koi.x) / 2;
        const y = (a.koi.y + b.koi.y) / 2;
        const radius = length * 0.75;
        if (!roomForPair(x, y, radius, a, b)) continue;
        const pair = {
          a, b, x, y, radius,
          direction: Math.random() < 0.5 ? 1 : -1,
          turns: Math.random() < 0.5 ? 1 : 2,
          age: 0,
        };
        [a, b].forEach((fish) => {
          fish.pair = pair;
          fish.turned = 0;
          fish.lastAngle = Math.atan2(fish.koi.y - y, fish.koi.x - x);
          fish.depthGoal = 0.1;
          fish.surfacing = false;
        });
        return;
      }
    }
  }

  function endPair(pair) {
    [pair.a, pair.b].forEach((fish) => {
      fish.pair = null;
      fish.pairRest = between(20, 45);
      pickTarget(fish);
    });
  }

  // Each fish heads for a point a little further round the circle, and speeds up
  // or slows down to stay on the opposite side from its partner.
  function steerInPair(fish, dt) {
    const pair = fish.pair;
    const koi = fish.koi;
    const partner = fish === pair.a ? pair.b : pair.a;
    const angle = Math.atan2(koi.y - pair.y, koi.x - pair.x);
    const partnerAngle = Math.atan2(partner.koi.y - pair.y, partner.koi.x - pair.x);
    const fromCenter = Math.hypot(koi.x - pair.x, koi.y - pair.y);
    if (Math.abs(fromCenter - pair.radius) < pair.radius * 0.5) {
      fish.turned += Math.abs(wrapAngle(angle - fish.lastAngle));
    }
    fish.lastAngle = angle;
    pair.age += dt / 2; // each of the two fish adds half
    const toX = pair.x + Math.cos(angle + pair.direction * 0.65) * pair.radius;
    const toY = pair.y + Math.sin(angle + pair.direction * 0.65) * pair.radius;
    const offset = wrapAngle(partnerAngle - angle - Math.PI) * pair.direction;
    return { x: toX - koi.x, y: toY - koi.y, pace: 1.1 + Math.max(-0.35, Math.min(0.35, offset * 0.35)) };
  }

  // ---- Depth and surfacing ------------------------------------------------

  let bubbles = [];

  function addBubbles(x, y) {
    for (let i = 0; i < 5; i++) {
      bubbles.push({ x: x + between(-8, 8), y: y + between(-8, 8), age: -i * 0.12, life: between(0.8, 1.4) });
    }
  }

  function stampBubbles() {
    bubbles.forEach((bubble) => {
      if (bubble.age < 0) return;
      const t = bubble.age / bubble.life;
      art.put(bubble.x, bubble.y - t * 7, 0.55 - t * 0.35, "bead", 8);
    });
  }

  // Fish drift between depths. Sometimes one rises right to the surface, leaving
  // a small ring and a few bubbles.
  function stepDepth(fish, dt) {
    const koi = fish.koi;
    fish.depthChange -= dt;
    if (fish.depthChange <= 0 && !fish.pair) {
      fish.depthChange = between(10, 25);
      fish.surfacing = Math.random() < 0.4;
      fish.depthGoal = fish.surfacing ? 0 : Math.random();
    }
    koi.depth += (fish.depthGoal - koi.depth) * Math.min(1, dt * 0.35);
    if (fish.surfacing && koi.depth < 0.1) {
      fish.surfacing = false;
      addBob(koi.x, koi.y, 0.045, 7, 0.6);
      addBubbles(koi.x, koi.y);
    }
  }

  function step(fish, dt) {
    const koi = fish.koi;
    fish.pairRest -= dt;
    stepDepth(fish, dt);
    let dx = fish.tx - koi.x;
    let dy = fish.ty - koi.y;
    let pace = 0;
    if (fish.pair) {
      const steer = steerInPair(fish, dt);
      dx = steer.x;
      dy = steer.y;
      pace = steer.pace;
    } else if (Math.hypot(dx, dy) < koi.length * 0.6) {
      pickTarget(fish);
    }

    let wantX = dx / (Math.hypot(dx, dy) || 1);
    let wantY = dy / (Math.hypot(dx, dy) || 1);
    const partner = fish.pair ? (fish === fish.pair.a ? fish.pair.b : fish.pair.a) : null;
    for (let i = 0; i < fishes.length; i++) {
      const other = fishes[i];
      if (other === fish || other === partner) continue;
      const ox = koi.x - other.koi.x;
      const oy = koi.y - other.koi.y;
      const near = Math.hypot(ox, oy);
      const reach = koi.length * 1.3;
      if (near > 0 && near < reach) {
        wantX += (ox / near) * (1 - near / reach) * 1.6;
        wantY += (oy / near) * (1 - near / reach) * 1.6;
      }
    }

    fish.modeLeft -= dt;
    if (fish.modeLeft <= 0) nextSwimMode(fish);

    // Turn gradually toward the wanted direction rather than snapping to it.
    let turn = Math.atan2(wantY, wantX) - koi.heading;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    // It can only turn as tightly as its speed allows, or the head would swing
    // round while the body stayed put, bending the fish into an arch.
    const maxTurn = (Math.max(4, fish.swimming) / (koi.length * 0.45)) * dt;
    koi.heading += Math.max(-maxTurn, Math.min(maxTurn, turn));
    koi.turn += (Math.max(-1, Math.min(1, turn * 1.2)) - koi.turn) * Math.min(1, dt * 3);

    const want = pace ? fish.speed * pace : fish.speed * fish.mode.speed * (1 - Math.min(0.45, Math.abs(turn) * 0.3));
    fish.swimming += (want - fish.swimming) * Math.min(1, dt * (pace ? 1 : fish.mode.ease));
    koi.beat += ((pace ? 0.75 : fish.mode.beat) - koi.beat) * Math.min(1, dt * 2.5);
    const speed = fish.swimming * depthScale(koi.y);
    const b = swimArea(fish);
    koi.x = Math.max(b.minX * 0.6, Math.min(water.w - b.minX * 0.6, koi.x + Math.cos(koi.heading) * speed * dt));
    koi.y = Math.max(b.minY * 0.6, Math.min(water.h - b.minY * 0.6, koi.y + Math.sin(koi.heading) * speed * dt));
    koi.phase += dt * (0.8 + koi.beat * 3 + speed * 0.07);
    koi.finPhase += dt * (1 + (1 - koi.beat) * 1.8);
    koi.length = fish.baseLength * depthScale(koi.y);
    KOI.followHead(koi);
  }

  // Keeps each link over its fish, so keyboard focus and screen readers agree
  // with what is on screen.
  function placeAnchor(fish) {
    const box = KOI.bounds(fish.koi);
    fish.el.style.transform = `translate(${box.x}px, ${box.y * SQUASH}px)`;
    fish.el.style.width = box.w + "px";
    fish.el.style.height = box.h * SQUASH + "px";
  }

  // ---- Hover --------------------------------------------------------------

  function fishAt(x, y, reach) {
    let best = null;
    let bestDistance = reach;
    fishes.forEach((fish) => {
      const distance = KOI.distanceTo(fish.koi, x, y);
      if (distance < bestDistance) {
        best = fish;
        bestDistance = distance;
      }
    });
    return best;
  }

  // From a point on screen to the same point on the unsquashed water.
  function toWater(event) {
    const rect = pond.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: (event.clientY - rect.top) / SQUASH };
  }

  // Fish swim under a still cursor too, so this also runs every frame.
  function updateHover() {
    if (lastPointerType === "touch") return;
    const blocked = !pointer || !pond.classList.contains("is-live");
    let current = fishes.find((fish) => fish.hovered) || null;
    // A hovered fish keeps a little extra reach, which stops it flickering.
    if (current && (blocked || KOI.distanceTo(current.koi, pointer.x, pointer.y) > 14)) {
      current.hovered = false;
      sync(current);
      current = null;
    }
    if (!current && !blocked) {
      const next = fishAt(pointer.x, pointer.y, 7);
      if (next) {
        next.hovered = true;
        sync(next);
      }
    }
  }

  // ---- Drawing ------------------------------------------------------------

  let needsDraw = true;

  function drawGlow(koi) {
    const ctx = art.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i <= KOI.LINKS; i += 4) {
      const x = koi.spine[i * 4];
      const y = koi.spine[i * 4 + 1] * SQUASH;
      const radius = koi.length * 0.4;
      const halo = ctx.createRadialGradient(x, y, 0, x, y, radius);
      halo.addColorStop(0, "rgba(127,232,232,0.09)");
      halo.addColorStop(1, "rgba(127,232,232,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    ctx.restore();
  }

  function draw() {
    const ctx = art.ctx;
    ctx.clearRect(0, 0, view.w, view.h);

    if (quality.weeds) stampWeeds();
    stampWaves();
    stampSplashes();
    let anyActive = false;
    for (let i = 0; i < fishes.length; i++) {
      const fish = fishes[i];
      if (quality.shadows) KOI.stampShadow(art, fish.koi);
      if (isActive(fish)) anyActive = true;
      else KOI.stampKoi(art, fish.koi);
    }
    stampBubbles();
    stampFloats();
    art.flush(true);

    drawPadSprites();

    // A selected fish rises above the pads, with a soft glow along its body.
    if (anyActive) {
      for (let i = 0; i < fishes.length; i++) {
        if (isActive(fishes[i])) KOI.stampKoi(art, fishes[i].koi, { glow: true });
      }
      art.flush(true);
      for (let i = 0; i < fishes.length; i++) {
        if (isActive(fishes[i])) drawGlow(fishes[i].koi);
      }
    }
    if (drops.length) drawDrops();
  }

  const FAINTEST_WAVE = 0.012;

  // ---- Quality control: gives up details before it gives up smoothness ------

  const quality = { level: 0, floor: true, weeds: true, shadows: true, light: true, waveDetail: FAINTEST_WAVE, frameMs: FRAME_MS };
  // What each level turns off, on top of the levels before it.
  const QUALITY_STEPS = [
    () => { quality.weeds = false; },
    () => { quality.floor = false; },
    () => { quality.shadows = false; },
    () => { quality.light = false; },
    () => { quality.waveDetail = FAINTEST_WAVE * 2.5; },
    () => { quality.frameMs = LOWEST_FRAME_MS; },
  ];

  function setQuality(level) {
    quality.level = level;
    quality.floor = quality.weeds = quality.shadows = quality.light = true;
    quality.waveDetail = FAINTEST_WAVE;
    quality.frameMs = FRAME_MS;
    for (let i = 0; i < level; i++) QUALITY_STEPS[i]();
    floorCanvas.style.visibility = quality.floor ? "visible" : "hidden";
  }

  let slowSpell = 0;
  let calmSpell = 0;
  let calmNeeded = 6;
  let averageWork = 0;
  let averageGap = FRAME_MS;

  // Drops a level after 1.5 seconds of struggling, and only tries going back up
  // after a long calm, waiting longer each time so that it doesn't keep flipping.
  function watchQuality(gap, work, dt) {
    if (gap > 250) return; // the tab was hidden or paused
    averageWork += (work - averageWork) * 0.05;
    averageGap += (gap - averageGap) * 0.05;
    const struggling = averageWork > 11 || averageGap > quality.frameMs * 1.35;
    const easy = averageWork < 5 && averageGap < quality.frameMs * 1.1;
    slowSpell = struggling ? slowSpell + dt : 0;
    calmSpell = easy ? calmSpell + dt : 0;
    if (slowSpell > 1.5 && quality.level < QUALITY_STEPS.length) {
      setQuality(quality.level + 1);
      slowSpell = 0;
      calmSpell = 0;
      averageGap = quality.frameMs;
    } else if (calmSpell > calmNeeded && quality.level > 0) {
      setQuality(quality.level - 1);
      calmSpell = 0;
      calmNeeded = Math.min(30, calmNeeded * 1.5);
      averageGap = quality.frameMs;
    }
  }

  // ---- Frame rate counter: add ?fps to the address to see it -----------------

  const meter = new URLSearchParams(location.search).has("fps") ? document.createElement("div") : null;
  let meterFrames = 0;
  let meterWorst = 0;
  let meterStart = 0;

  if (meter) {
    meter.className = "fps-meter";
    document.body.append(meter);
  }

  function updateMeter(time, gap, work) {
    meterFrames++;
    if (gap < 250 && gap > meterWorst) meterWorst = gap;
    if (time - meterStart < 500) return;
    const fps = (meterFrames * 1000) / (time - meterStart);
    meter.textContent = `${fps.toFixed(0)} fps | work ${averageWork.toFixed(1)}ms | slowest frame ${meterWorst.toFixed(0)}ms | quality ${quality.level}/${QUALITY_STEPS.length}`;
    meterFrames = 0;
    meterWorst = 0;
    meterStart = time;
  }

  let lastTime = 0;
  let nextFrameAt = 0;
  let waterTick = 0;

  function loop(time) {
    requestAnimationFrame(loop);
    if (!scattered) return;
    const covered = currentOpacity < 0.3;
    const target = covered ? Math.max(COVERED_FRAME_MS, quality.frameMs) : quality.frameMs;
    // Keeps an average of 60 on any screen: 60Hz draws every refresh, 120Hz every
    // other one, and in-between rates like 75Hz or 144Hz a mix. The small allowance
    // stops a 60Hz screen from skipping frames at random.
    if (time < nextFrameAt - 2) return;
    nextFrameAt = time - nextFrameAt > target ? time + target : nextFrameAt + target;
    const gap = time - lastTime;
    const dt = Math.min(0.1, gap / 1000 || 0);
    lastTime = time;
    const started = performance.now();

    if (!reducedMotion) {
      for (let i = 0; i < fishes.length; i++) {
        if (!isActive(fishes[i])) step(fishes[i], dt);
      }
      stepWaves(dt);
      for (let i = 0; i < splashes.length; i++) splashes[i].age += dt;
      if (splashes.length && splashes[0].age >= SPLASH_S) splashes = splashes.filter((splash) => splash.age < SPLASH_S);
      stepDrizzle(dt);
      stepPads(dt);
      stepPairs(dt);
      stepFloats(dt);
      for (let i = 0; i < bubbles.length; i++) bubbles[i].age += dt;
      if (bubbles.length) bubbles = bubbles.filter((bubble) => bubble.age < bubble.life);
      waterTime += dt;
      // The light drifts slowly, so one band every other frame is plenty.
      waterTick = (waterTick + 1) % 2;
      if (quality.light && !covered && waterTick === 0) {
        waterBand = (waterBand + 1) % WATER_BANDS;
        drawWaterBand(waterBand);
      }
    }
    updateHover();
    if (reducedMotion && !needsDraw) return;
    needsDraw = false;
    for (let i = 0; i < fishes.length; i++) placeAnchor(fishes[i]);
    draw();
    const work = performance.now() - started;
    if (!covered) watchQuality(gap, work, dt);
    if (meter) updateMeter(time, gap, work);
  }

  // ---- Scroll: text leaves, pond fades up ----------------------------------

  let currentOpacity = 0;

  function onScroll() {
    const bottom = intro.getBoundingClientRect().bottom;
    const height = innerHeight;
    const progress = Math.max(0, Math.min(1, 1 - bottom / height));
    currentOpacity = 0.12 + 0.88 * progress * progress;
    pond.style.opacity = currentOpacity.toFixed(3);
    intro.style.opacity = Math.max(0, Math.min(1, 1 - (progress - 0.45) / 0.45)).toFixed(3);
    pond.classList.toggle("is-live", progress > 0.9);
  }

  function scrollToPond() {
    scrollTo({ top: $("pond-space").offsetTop, behavior: reducedMotion ? "auto" : "smooth" });
  }

  // ---- List of links in the corner of the pond ----------------------------

  function buildLinks() {
    PROJECTS.forEach((project, index) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "project.html?p=" + encodeURIComponent(project.slug);
      a.textContent = project.title;
      // Pointing at a name lights up its fish.
      const light = (on) => {
        fishes[index].linked = on;
        sync(fishes[index]);
      };
      a.addEventListener("mouseenter", () => light(true));
      a.addEventListener("mouseleave", () => light(false));
      a.addEventListener("focus", () => {
        if (a.matches(":focus-visible")) light(true);
      });
      a.addEventListener("blur", () => light(false));
      li.append(a);
      $("links-projects").append(li);
    });
    SITE.contact.forEach((link) => {
      const li = document.createElement("li");
      const a = contactLink(link);
      a.setAttribute("aria-label", link.label);
      a.title = link.label;
      li.append(a);
      $("links-icons").append(li);
    });
    $("links-hint").textContent = matchMedia("(hover: none)").matches
      ? "tap a koi, or tap the water"
      : "hover a koi, or click the water";
    $("links-toggle").addEventListener("click", () => {
      const open = $("pond-links").classList.toggle("is-open");
      $("links-toggle").setAttribute("aria-expanded", String(open));
    });
  }

  function closeLinks() {
    $("pond-links").classList.remove("is-open");
    $("links-toggle").setAttribute("aria-expanded", "false");
  }

  // ---- Setup ---------------------------------------------------------------

  let scattered = false;

  // A background tab or hidden frame can report no size yet. Resize retries.
  function build() {
    if (pond.clientWidth < 100 || pond.clientHeight < 100) return;

    view = { w: pond.clientWidth, h: pond.clientHeight };
    water = { w: view.w, h: view.h / SQUASH };
    const fontPx = artFontPx();
    if (!art || art.fontPx !== fontPx) art = new KOI.CharGrid(artCanvas, fontPx, SQUASH);
    art.resize(view.w, view.h);
    fillBackdrop(art);
    shoreReach = Math.max(70, Math.min(170, Math.min(water.w, water.h) * 0.2));
    drawFloor(fontPx);
    drawWater(fontPx);
    drawShore(fontPx);
    drawPads(fontPx);
    buildSurface();
    fillFloats();
    fishes.forEach((fish) => { if (fish.pair) endPair(fish.pair); });

    const length = fishLength();
    fishes.forEach((fish) => {
      fish.baseLength = length;
      if (!scattered) return;
      const b = swimArea(fish);
      const x = Math.max(b.minX, Math.min(b.maxX, fish.koi.x));
      const y = Math.max(b.minY, Math.min(b.maxY, fish.koi.y));
      fish.koi.length = length * depthScale(y);
      KOI.layStraight(fish.koi, x, y, fish.koi.heading);
      pickTarget(fish);
    });
    if (!scattered) {
      scattered = true;
      scatter();
    }
    fishes.forEach(placeAnchor);
    needsDraw = true;
    draw();
  }

  fillIntro();
  fishes = PROJECTS.map(makeFish);
  buildLinks();
  build();
  onScroll();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      KOI.resetSheets();
      art = null;
      build();
      onScroll();
    });
  }

  let resizeTimer;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      build();
      onScroll();
    }, 120);
  });
  addEventListener("scroll", onScroll, { passive: true });

  addEventListener("pointerdown", (event) => { lastPointerType = event.pointerType; }, true);
  pond.addEventListener("pointermove", (event) => {
    lastPointerType = event.pointerType;
    if (event.pointerType !== "mouse") return;
    // The list sits above the water, so the water ignores the mouse over it.
    if (event.target.closest(".pond-links")) {
      pointer = null;
      lastWake = null;
    } else {
      pointer = toWater(event);
      stirWater(pointer, event.timeStamp);
    }
    updateHover();
  });
  pond.addEventListener("pointerleave", () => {
    pointer = null;
    lastWake = null;
  });

  // A hovered fish's link takes the click and opens the project. Otherwise a
  // click lands on the water. On touch, the first tap on a fish selects it,
  // which turns its link on, so the second tap opens it.
  pond.addEventListener("click", (event) => {
    if (event.target.closest(".fish, .pond-links")) return;
    closeLinks();
    const { x, y } = toWater(event);
    if (lastPointerType !== "touch") {
      const clicked = fishAt(x, y, 7);
      if (clicked) {
        location.href = clicked.el.href;
        return;
      }
    }
    const tapped = lastPointerType === "touch" ? fishAt(x, y, 12) : null;
    fishes.forEach((fish) => {
      fish.focused = fish === tapped;
      sync(fish);
    });
    if (!tapped) clickWater(x, y);
  });

  // Tabbing to anything in the pond brings the pond into view.
  pond.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible") && !pond.classList.contains("is-live")) scrollToPond();
  });

  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("pond-links").classList.contains("is-open")) {
      closeLinks();
      $("links-toggle").focus();
    }
  });

  requestAnimationFrame(loop);
})();
