// TEMPO loading intro: a small, quiet mark in the centre of the screen.
//
// The letters T E M P O flicker through the centre in ASCII characters above a
// an ASCII progress bar, then slide out into the word and settle into faint
// outlined letters. A thin line cuts through and knocks the E over so it lands
// in front of the T and the M. Once the page has loaded, the word fades out
// and the intro goes with it. About 3 seconds in all.
//
// Plain JavaScript, no dependencies, drawn on one canvas like the pond.
// Colours are read from the CSS variables at the top of css/style.css.
//
// Load it as the FIRST thing inside <body>, so it covers the page before
// anything else paints:
//   <body class="home">
//     <script src="js/intro.js"></script>
//
// URL options (like ?fps):
//   ?intro          play it even if it already played in this browser tab
//   ?introAt=1.6    freeze on the frame at 2.8 s, for tuning; click to close
(function () {
  "use strict";

  // ---- Tweakables ---------------------------------------------------------
  const ONCE_PER_SESSION = true; // play once per tab, not on every return to the home page
  const WORD_SHARE = 0.08;       // width of the finished word as a share of the screen width
  const WORD_MIN = 80, WORD_MAX = 150; // ...kept between these many pixels
  const OUTLINE_ALPHA = 0.45;    // how visible the outlines are (0 to 1)
  const FILL_ALPHA = 0.04;       // how visible the letter fill is (0 to 1)
  const TILT = -30;              // degrees the E is knocked to (matches the blade angle)
  const E_SCALE = 1.2;           // how much the E grows so it overlaps the T and M
  const STEP = 0.32;             // seconds per letter in the loader
  const LOADER_SCALE = 1.5;      // the single letters in the loader are drawn this much bigger
  const BAR_CELLS = 20;          // "#" and "." characters in the ASCII loading bar
  // ------------------------------------------------------------------------

  const params = new URLSearchParams(location.search);
  const freezeAt = params.has("introAt") ? parseFloat(params.get("introAt")) || 0 : null;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try { seen = sessionStorage.getItem("tempo-intro-seen") === "1"; } catch (e) { /* storage blocked */ }
  if (freezeAt === null && (reduce || (ONCE_PER_SESSION && seen && !params.has("intro")))) return;
  try { sessionStorage.setItem("tempo-intro-seen", "1"); } catch (e) { /* storage blocked */ }

  // ---- Theme from style.css ----------------------------------------------
  const css = getComputedStyle(document.documentElement);
  const v = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const C = {
    bg: v("--navy", "#0a192f"),
    accent: v("--muted", "#8892b0"),  // outlines, cuts and characters: the quiet slate
    blade: v("--text", "#ccd6f6"),
    text: v("--text", "#ccd6f6"),
    muted: v("--muted", "#8892b0"),
  };
  const FONT = '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  // ---- Letters --------------------------------------------------------------
  // Logo units: letters are 100 tall with strokes 22 thick. Square corners are
  // nearly sharp, outer curves are generous, and E, M, P and O each have one
  // stencil cut at the same height on their left stroke.
  const S = 22;
  const GAP = 26;
  const CUT = [60, 2.5]; // y and thickness of the stencil cuts
  const box = (p, x, y, w, h, r = 2) => p.roundRect(x, y, w, h, r);
  const svg = (p, d) => p.addPath(new Path2D(d));
  // Shapes go clockwise; holes go anticlockwise, so the counters stay open.
  const LETTERS = [
    {
      w: 84, // T
      shape(p) { box(p, 0, 0, 84, S); box(p, 31, 0, S, 100); },
      cuts: [],
    },
    {
      w: 82, // E: the lower-left corner is a wide curve
      shape(p) {
        box(p, 0, 0, 82, S);
        box(p, 0, 0, S, 76);
        box(p, 0, 38, 72, S);
        svg(p, "M0 60H22V74Q22 78 26 78H80Q82 78 82 80V98Q82 100 80 100H24Q0 100 0 76Z");
      },
      cuts: [[0, CUT[0], S, CUT[1]]],
    },
    {
      w: 116, // M: rounded shoulders and rounded tops to its two counters
      shape(p) {
        svg(p, "M0 24Q0 0 24 0H92Q116 0 116 24V40H0Z");
        svg(p, "M22 28V40H46V28Q46 22 40 22H28Q22 22 22 28Z");
        svg(p, "M70 28V40H94V28Q94 22 88 22H76Q70 22 70 28Z");
        box(p, 0, 24, S, 76, [0, 0, 2, 2]);
        box(p, 46, 20, 24, 80, [0, 0, 2, 2]);
        box(p, 94, 24, S, 76, [0, 0, 2, 2]);
      },
      cuts: [[0, CUT[0], S, CUT[1]]],
    },
    {
      w: 82, // P: round bowl, small counter
      shape(p) {
        svg(p, "M0 2Q0 0 2 0H58Q82 0 82 24V36Q82 60 58 60H0Z");
        svg(p, "M22 22V38H54Q60 38 60 32V28Q60 22 54 22Z");
        box(p, 0, 0, S, 100);
      },
      cuts: [[0, CUT[0], S, CUT[1]]],
    },
    {
      w: 82, // O
      shape(p) {
        box(p, 0, 0, 82, 100, 24);
        svg(p, "M22 27V73Q22 78 27 78H55Q60 78 60 73V27Q60 22 55 22H27Q22 22 22 27Z");
      },
      cuts: [[0, CUT[0], S, CUT[1]]],
    },
  ];

  // Lay the word out around its middle.
  let cursor = 0;
  for (const L of LETTERS) { L.x = cursor; cursor += L.w + GAP; }
  const WORD_W = cursor - GAP;
  const MID = WORD_W / 2;

  // A grid of character cells over each letter, for the ASCII states.
  const CW = 5, CH = 8;
  const RAMP = "#%@&$8WMB*+=";
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const probe = document.createElement("canvas").getContext("2d");
  for (const L of LETTERS) {
    L.path = new Path2D();
    L.shape(L.path);
    L.cells = [];
    for (let y = 0; y < 100; y += CH) {
      for (let x = 0; x < L.w; x += CW) {
        L.cells.push({
          x, y,
          inside: probe.isPointInPath(L.path, x + CW / 2, y + CH / 2),
          thr: 0.6 * rnd() + 0.4 * (x / L.w), // settles roughly left to right
          seed: rnd() * 1000,
          // Clip box for the solid letter; edge cells reach out to keep the outline.
          x0: x === 0 ? -6 : x, y0: y === 0 ? -6 : y,
          x1: x + CW >= L.w ? L.w + 6 : x + CW, y1: y + CH >= 100 ? 106 : y + CH,
        });
      }
    }
  }

  // ---- The blade --------------------------------------------------------------
  const E = LETTERS[1];
  const ECX = E.x + E.w / 2, ECY = 50;
  const ang = (TILT * Math.PI) / 180;
  const DIR = [Math.cos(ang), Math.sin(ang)];
  const A = [ECX - DIR[0] * 240, ECY - DIR[1] * 240];
  const B = [ECX + DIR[0] * 240, ECY + DIR[1] * 240];
  const at = (s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s];

  // ---- Timeline (seconds) -------------------------------------------------------
  const LOAD0 = 0.2;
  const SPREAD = LOAD0 + LETTERS.length * STEP + 0.08;
  const SPREAD_LEN = 0.3;              // the letters sliding out into the word
  const LOCK = SPREAD + 0.12;
  const LOCK_LEN = 0.16;
  const SLASH = LOCK + LOCK_LEN + 0.02;
  const HIT = SLASH + 0.05;            // the blade reaches the E
  const HOLD_END = SLASH + 0.2;        // earliest the intro may leave
  const WORD_FADE = 0.5;               // the finished word fading out
  const FADE_DELAY = 0.4;              // the intro starts to go as the word finishes
  const FADE = 0.25;                   // the intro fading away

  const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const expoOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const backOut = (x) => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
  const settle = (u) => (u <= 0 ? 0 : 1 - Math.exp(-7 * u) * Math.cos(12 * u));
  const bump = (u) => (u > 0 && u < 0.25 ? Math.sin((Math.PI * u) / 0.25) : 0);
  const hash = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

  function letterState(i, t, exitAt) {
    const L = LETTERS[i];
    const home = MID - L.w / 2;
    const st = { x: home, a: 0, s: 1, rot: 0, skew: 0, lock: 0, front: false };
    const start = LOAD0 + i * STEP;

    if (t < SPREAD) {
      // Loader: one letter at a time in the centre.
      const u = t - start;
      if (u >= 0) {
        st.a = clamp(u / 0.06);
        st.s = LOADER_SCALE * (0.85 + 0.15 * backOut(clamp(u / 0.12)));
        if (i < LETTERS.length - 1) {
          const out = clamp((t - (start + STEP - 0.06)) / 0.06);
          st.a *= 1 - out;
          st.s *= 1 + 0.1 * out;
        }
      }
      return st;
    }

    // Spread: slide out from the centre, leaning slightly, then settle.
    const u = t - SPREAD - 0.025 * Math.abs(i - 2);
    const p = expoOut(clamp(u / SPREAD_LEN));
    st.x = home + (L.x - home) * p;
    st.s = 1 + (LOADER_SCALE - 1) * (1 - p);
    st.a = i === LETTERS.length - 1 ? 1 : clamp((t - SPREAD - 0.06) / 0.15);
    const w = Math.max(0, t - SPREAD);
    st.skew = (i - 2) * 0.12 * Math.exp(-14 * w) * Math.cos(24 * w);
    st.lock = clamp((t - LOCK) / LOCK_LEN);

    // The cut: the E tips over and grows in front; T and M are nudged aside.
    const h = t - HIT;
    if (i === 1) {
      st.front = true;
      const k = settle(h * 2.5);
      st.rot = ang * k;
      st.s *= 1 + (E_SCALE - 1) * k;
    }
    if (i === 0) st.x -= 6 * bump(h * 1.5);
    if (i === 2) st.x += 6 * bump(h * 1.5);

    return st;
  }

  // ---- Drawing ------------------------------------------------------------------
  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText = `position:fixed;inset:0;z-index:1000;background:${C.bg};cursor:default;`;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
  overlay.append(canvas);
  document.body.prepend(overlay);
  const root = document.documentElement;
  const prevOverflow = root.style.overflow;
  root.style.overflow = "hidden";

  const ctx = canvas.getContext("2d");
  // The word is drawn opaque on its own layer, then laid onto the screen
  // see-through. That keeps overlaps clean: no seams inside letters, and the
  // E can cut its neighbours out from behind itself.
  const layer = document.createElement("canvas");
  const lctx = layer.getContext("2d");
  let W = 0, H = 0, dpr = 1, k = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = layer.width = Math.round(W * dpr);
    canvas.height = layer.height = Math.round(H * dpr);
    k = Math.min(WORD_MAX, Math.max(WORD_MIN, W * WORD_SHARE)) / WORD_W;
  }
  resize();

  function drawLetter(c, L, st, t) {
    if (st.a <= 0.001) return;
    c.save();
    c.translate(st.x + L.w / 2, 50);
    c.rotate(st.rot);
    c.scale(st.s, st.s);
    c.transform(1, 0, st.skew, 1, 0, 0);
    c.translate(-L.w / 2, -50);

    if (st.front) {
      // Erase whatever is behind the E, plus a thin margin, so it sits in front.
      c.save();
      c.globalCompositeOperation = "destination-out";
      c.lineJoin = "round";
      c.lineWidth = Math.max(12, 5 / k);
      c.stroke(L.path);
      c.fill(L.path);
      c.restore();
    }

    if (st.lock > 0) {
      c.save();
      if (st.lock < 1) {
        const clip = new Path2D();
        for (const cell of L.cells) if (st.lock > cell.thr) clip.rect(cell.x0, cell.y0, cell.x1 - cell.x0, cell.y1 - cell.y0);
        c.clip(clip);
      }
      // Outline: stroke the shape, then clear its inside so only the outer
      // edge remains, then add a faint fill and the stencil cuts.
      c.lineJoin = "round";
      c.globalAlpha = st.a;
      c.strokeStyle = C.accent;
      c.lineWidth = 2.4 / k; // about 1px of outline on screen
      c.stroke(L.path);
      c.globalCompositeOperation = "destination-out";
      c.globalAlpha = 1;
      c.fill(L.path);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = st.a * (FILL_ALPHA / OUTLINE_ALPHA);
      c.fillStyle = C.text;
      c.fill(L.path);
      c.globalAlpha = st.a;
      c.fillStyle = C.accent;
      const cut = Math.max(CUT[1], 1 / k);
      for (const [x, y, w] of L.cuts) c.fillRect(x, y, w, cut);
      c.restore();
    }

    if (st.lock < 1) {
      c.globalAlpha = st.a;
      c.fillStyle = C.accent;
      c.font = `500 ${CH * 1.05}px ${FONT}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const tick = Math.floor(t * 16);
      for (const cell of L.cells) {
        if (!cell.inside || st.lock > cell.thr) continue;
        c.fillText(RAMP[Math.floor(hash(cell.seed, tick) * RAMP.length)], cell.x + CW / 2, cell.y + CH / 2 + 0.5);
      }
    }
    c.restore();
  }

  function drawLoaderBar(t) {
    const a = 1 - clamp((t - SPREAD) / 0.15);
    if (a <= 0) return;
    const p = clamp(t / SPREAD);
    const filled = Math.round(p * BAR_CELLS);
    const bar = "[" + "#".repeat(filled) + ".".repeat(BAR_CELLS - filled) + "]";
    ctx.save();
    // Sized to 90% of the finished word's width (a monospace character is 0.6em wide).
    const barPx = Math.max(5.4, (0.9 * WORD_W * k) / ((BAR_CELLS + 7) * 0.6));
    ctx.font = `500 ${barPx}px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = C.muted;
    ctx.globalAlpha = 0.8 * a;
    const barY = Math.round(H / 2 + 50 * k * LOADER_SCALE + barPx);
    ctx.fillText(bar, W / 2, barY);
    ctx.fillText(Math.floor(p * 100) + "%", W / 2, barY + Math.round(barPx * 1.5));
    ctx.restore();
  }

  function drawBlade(t) {
    const head = Math.pow(clamp((t - SLASH) / 0.07), 2);
    const tail = Math.pow(clamp((t - SLASH - 0.08) / 0.1), 2);
    if (head <= tail) return;
    const grad = ctx.createLinearGradient(A[0], A[1], B[0], B[1]);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.5, C.blade);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = grad;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1 / k; // 1px on screen
    ctx.beginPath(); ctx.moveTo(...at(tail)); ctx.lineTo(...at(head)); ctx.stroke();
    ctx.restore();
  }

  function render(t, exitAt) {
    const word = [dpr * k, 0, 0, dpr * k, dpr * (W / 2 - MID * k), dpr * (H / 2 - 50 * k)];

    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, layer.width, layer.height);
    lctx.setTransform(...word);
    // The E is drawn last so it sits in front of its neighbours.
    for (const i of [0, 2, 3, 4, 1]) drawLetter(lctx, LETTERS[i], letterState(i, t, exitAt), t);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Once it's time to leave, the word fades out gently.
    const leaving = clamp((t - exitAt) / WORD_FADE);
    ctx.globalAlpha = OUTLINE_ALPHA * (1 - leaving * leaving * (3 - 2 * leaving));
    ctx.drawImage(layer, 0, 0);
    ctx.globalAlpha = 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawLoaderBar(t);
    ctx.setTransform(...word);
    drawBlade(t);
  }

  // ---- Running it ------------------------------------------------------------------
  let loaded = document.readyState === "complete";
  addEventListener("load", () => { loaded = true; });
  let t0 = null, exitAt = Infinity, skipAt = Infinity, finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    overlay.remove();
    root.style.overflow = prevOverflow;
    removeEventListener("resize", onResize);
    removeEventListener("keydown", skip);
    dispatchEvent(new Event("tempo-intro-done"));
  }

  function skip() {
    if (freezeAt !== null) return finish();
    if (skipAt === Infinity && t0 !== null) skipAt = (performance.now() - t0) / 1000;
  }

  function frame(now) {
    if (finished) return;
    if (t0 === null) t0 = now;
    const t = (now - t0) / 1000;
    // Leave once the show is over and the page is ready (or after 8 s regardless).
    if (exitAt === Infinity && t >= HOLD_END && (loaded || t > 8)) exitAt = t;
    render(t, exitAt);
    const fade = clamp((t - exitAt - FADE_DELAY) / FADE) || 0;
    const skipFade = clamp((t - skipAt) / 0.3) || 0;
    overlay.style.opacity = String((1 - fade) * (1 - skipFade));
    if (t > exitAt + FADE_DELAY + FADE || t > skipAt + 0.3) return finish();
    requestAnimationFrame(frame);
  }

  function onResize() {
    resize();
    if (freezeAt !== null) render(freezeAt, HOLD_END);
  }
  addEventListener("resize", onResize);
  overlay.addEventListener("pointerdown", skip);
  addEventListener("keydown", skip);

  // Wait briefly for IBM Plex Mono so the characters don't swap font mid-animation.
  const fontReady = document.fonts ? document.fonts.load(`500 16px "IBM Plex Mono"`).catch(() => {}) : Promise.resolve();
  Promise.race([fontReady, new Promise((r) => setTimeout(r, 700))]).then(() => {
    if (freezeAt !== null) render(freezeAt, HOLD_END);
    else requestAnimationFrame(frame);
  });
})();
