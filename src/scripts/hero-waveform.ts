// Hero sea (SPEC §4 hero items 5–6, §5.1). One canvas, laid over the top of the sea, draws:
//   - the sea edge: a long, slow swell (amplitude ~4px, wavelength ~760px) with a faint --sun line along it
//   - the sun's glints: short --sun strokes under the sun that twinkle gently (opacity only, staggered 3–5s cycles)
//   - the waves: 4 layered lines just below the horizon (the audio waveform), teal → amber → coral → teal along the
//     width, brightest under the sun
// Motion:
//   - arrival: the waves grow from flat over ~1.6s (the sun and glow arrival is CSS, in Hero.astro)
//   - idle: the waves travel and breathe; the glints twinkle
//   - pointer / touch: the waves swell under the pointer ("louder sound") and nearby glints brighten
//   - scroll (scrubbed, no pin): as the hero leaves, the sun sinks ~40px, the glow dims ~30%, and the waves calm and
//     converge into one line that hands off to Signal → Value
//   - reduced motion: drawn once, static; no pointer or scroll response
// Perf: DPR ≤ 2, rAF only while the hero is on screen and the tab is visible. Only canvas drawing, plus transform and
// opacity on the sun and glow wrappers.

const TAU = Math.PI * 2;

// The canvas starts EDGE_TOP px above the horizon, so the swell can rise above it.
export const EDGE_TOP = 12;

// Small deterministic 1D value noise (smoothstep between hashed lattice points).
const LATTICE = new Float32Array(256);
let seed = 1337;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
for (let i = 0; i < 256; i++) LATTICE[i] = rand() * 2 - 1;
function noise1(x: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const a = LATTICE[i & 255];
  const b = LATTICE[(i + 1) & 255];
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
}

const approach = (cur: number, target: number, rate: number, dt: number) =>
  cur + (target - cur) * (1 - Math.exp(-rate * dt));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

type RGB = [number, number, number];
function hexToRgb(hex: string): RGB {
  const h = hex.replace('#', '').trim();
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;

interface Glint {
  dx: number; // offset from the sun's x, as a fraction of the reflection's half-width at this depth
  dy: number; // depth below the horizon (px)
  len: number;
  period: number;
  phase: number;
}

interface Parts {
  hero: HTMLElement;
  canvas: HTMLCanvasElement;
  sun: HTMLElement; // wrapper that sinks on scroll
  glow: HTMLElement; // wrapper that dims on scroll
}

export function initHeroWaveform({ hero, canvas, sun, glow }: Parts): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMq.matches;

  // Geometry (CSS px)
  let w = 0;
  let h = 0;
  let dpr = 1;
  let sunX = 0; // sun centre, canvas x
  let sunR = 110;
  let heroBottom = 1; // document y of the hero's bottom edge
  let mobile = false;
  let waveStroke: CanvasGradient | null = null;
  let colours = { sun: [247, 201, 139] as RGB, near: [24, 50, 43] as RGB };

  // Animated state
  let t = 0;
  let intro = 0; // 0 → 1: the waves grow from flat
  let px = -1; // smoothed pointer x
  let pxTarget = -1;
  let hover = 0; // smoothed 0..1 pointer presence
  let hoverTarget = 0;
  let calm = 0; // smoothed 0..1 scroll progress (the sunset)
  let calmTarget = 0;
  let appliedCalm = -1;

  // Loop control
  let raf = 0;
  let last = 0;
  let onScreen = true;

  const LINES = [
    { alpha: 0.95, width: 1.75, amp: 1, phase: 0, freq: 1 },
    { alpha: 0.62, width: 1.25, amp: 0.86, phase: 0.9, freq: 1.07 },
    { alpha: 0.4, width: 1, amp: 0.74, phase: 1.8, freq: 1.14 },
    { alpha: 0.24, width: 1, amp: 0.62, phase: 2.7, freq: 1.21 },
  ];

  // A fixed scatter of glints: a reflection column under the sun that widens towards the viewer.
  seed = 4242;
  const GLINTS: Glint[] = Array.from({ length: 18 }, (_, i) => ({
    dx: rand() * 2 - 1,
    dy: 10 + (i / 17) ** 1.25 * 62 + rand() * 4,
    len: 5 + rand() * 12,
    period: 3 + rand() * 2,
    phase: rand() * TAU,
  }));

  function readColours() {
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string) => hexToRgb(cs.getPropertyValue(name));
    const teal = v('--teal');
    const amber = v('--amber');
    const coral = v('--coral');
    colours = { sun: v('--sun'), near: v('--water-near') };

    // Colour along the width: teal → amber → coral → teal, with the brightness peaking under the sun.
    const stops: [number, RGB][] = [
      [0, teal],
      [0.46, amber],
      [0.8, coral],
      [1, teal],
    ];
    const colourAt = (u: number): RGB => {
      for (let i = 1; i < stops.length; i++) {
        if (u <= stops[i][0]) {
          const [u0, c0] = stops[i - 1];
          const [u1, c1] = stops[i];
          return mix(c0, c1, (u - u0) / (u1 - u0));
        }
      }
      return stops[stops.length - 1][1];
    };
    const g = ctx!.createLinearGradient(0, 0, w, 0);
    const spread = Math.max(160, w * 0.2);
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const d = (u * w - sunX) / spread;
      g.addColorStop(u, rgba(colourAt(u), 0.5 + 0.5 * Math.exp(-d * d)));
    }
    waveStroke = g;
  }

  function measure() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    mobile = w < 768;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    // The sun wrapper may be mid-sink; its transform only moves it vertically, so x is unaffected.
    const s = sun.getBoundingClientRect();
    sunX = s.left + s.width / 2 - rect.left;
    sunR = s.width / 2;
    const hr = hero.getBoundingClientRect();
    heroBottom = Math.max(1, hr.bottom + window.scrollY);
    readColours();
  }

  function readScroll() {
    // The sunset is complete once 70% of the hero has scrolled past the top of the viewport.
    calmTarget = clamp01(window.scrollY / (heroBottom * 0.7));
  }

  // The sea edge: a long, slow swell around the horizon.
  const edgeY = (x: number) => EDGE_TOP + 4 * Math.sin((TAU * x) / 760 + t * 0.35) + 0.6 * Math.sin((TAU * x) / 310 - t * 0.5);

  function draw() {
    const c = ctx!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (!waveStroke) return;
    const step = 4;

    // 1. Sea edge: fill from the swell down to where the sea block starts (EDGE_TOP + 4), then the faint sun line.
    c.beginPath();
    c.moveTo(-step, edgeY(-step));
    for (let x = 0; x <= w + step; x += step) c.lineTo(x, edgeY(x));
    c.lineTo(w + step, EDGE_TOP + 7);
    c.lineTo(-step, EDGE_TOP + 7);
    c.closePath();
    c.fillStyle = rgba(colours.near, 1);
    c.fill();

    c.beginPath();
    c.moveTo(-step, edgeY(-step));
    for (let x = 0; x <= w + step; x += step) c.lineTo(x, edgeY(x));
    c.strokeStyle = rgba(colours.sun, 0.45);
    c.lineWidth = 1.3;
    c.stroke();

    // 2. Glints under the sun: opacity only. They brighten near the pointer.
    const glintScale = mobile ? 0.7 : 1;
    c.lineCap = 'round';
    c.lineWidth = 1.5;
    for (const g of GLINTS) {
      const dy = g.dy * glintScale;
      const half = (sunR * 0.55 + dy * 0.7) * glintScale;
      const x = sunX + g.dx * half;
      const y = EDGE_TOP + dy;
      const tw = 0.5 + 0.5 * Math.sin((TAU * t) / g.period + g.phase);
      let a = 0.12 + 0.55 * tw * tw;
      if (hover > 0.001 && px >= 0) {
        const d = (x - px) / (mobile ? 90 : 140);
        a += 0.35 * hover * Math.exp(-d * d);
      }
      a *= 1 - 0.5 * calm; // the glints fade a little as the sun sets
      c.strokeStyle = rgba(colours.sun, Math.min(0.95, a));
      c.beginPath();
      c.moveTo(x - g.len / 2, y);
      c.lineTo(x + g.len / 2, y);
      c.stroke();
    }

    // 3. Waves: 4 layered lines just below the horizon.
    const base = EDGE_TOP + (mobile ? 40 : 50);
    const ampBase = (mobile ? 8 : 13) * (1 - (1 - intro) ** 3);
    const breathe = 0.84 + 0.16 * Math.sin(t * 0.9);
    const sigma = mobile ? 90 : 150;
    const k1 = TAU / (mobile ? 360 : 520);
    const k2 = TAU / (mobile ? 170 : 230);
    const k3 = TAU / 46; // fine "audio" detail that only shows inside the swell
    const settle = 1 - calm; // 1 at rest → 0 fully converged
    const spread = (mobile ? 5 : 8) * settle;

    c.strokeStyle = waveStroke;
    c.lineJoin = 'round';
    for (let li = 0; li < LINES.length; li++) {
      const L = LINES[li];
      const offset = (li - 1.5) * spread;
      c.globalAlpha = L.alpha * (li === 0 ? 1 : 1 - calm * 0.5);
      c.lineWidth = L.width;
      c.beginPath();
      for (let x = -step; x <= w + step; x += step) {
        const u = clamp01(x / w);
        const env = 0.45 + 0.55 * Math.sin(Math.PI * u) ** 0.8;
        let swell = 0;
        if (hover > 0.001 && px >= 0) {
          const dx = (x - px) / sigma;
          swell = Math.exp(-dx * dx) * hover;
        }
        const amp = ampBase * L.amp * env * breathe * (1 + 1.8 * swell) * (0.08 + 0.92 * settle);
        const s =
          Math.sin(k1 * L.freq * x + t * 0.9 + L.phase) * 0.6 +
          Math.sin(k2 * L.freq * x - t * 0.62 + L.phase * 1.3) * 0.28 +
          noise1(x * 0.0035 + t * 0.16 + li * 7.3) * 0.5 +
          Math.sin(k3 * x + t * 5.2 + L.phase) * 0.38 * swell;
        const y = base + offset + s * amp;
        if (x === -step) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  // Sunset on scroll: the sun sinks ~40px and the glow dims ~30%.
  function applySunset() {
    if (Math.abs(calm - appliedCalm) < 0.0005) return;
    appliedCalm = calm;
    sun.style.transform = `translate3d(0, ${(calm * 40).toFixed(2)}px, 0)`;
    glow.style.opacity = (1 - 0.3 * calm).toFixed(3);
  }

  function frame(now: number) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    t += dt;
    intro = Math.min(1, intro + dt / 1.6);

    hover = approach(hover, hoverTarget, hoverTarget > hover ? 6 : 2.5, dt);
    if (pxTarget >= 0) px = px < 0 ? pxTarget : approach(px, pxTarget, 10, dt);
    calm = approach(calm, calmTarget, 14, dt);

    draw();
    applySunset();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduced || !onScreen || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function drawStatic() {
    t = 1.7;
    intro = 1;
    hover = 0;
    calm = 0;
    sun.style.transform = '';
    glow.style.opacity = '';
    appliedCalm = -1;
    draw();
  }

  function applyMode() {
    if (reduced) {
      stop();
      drawStatic();
    } else {
      start();
    }
  }

  // Pointer (mouse / pen) and touch drag: x only.
  function setPointer(clientX: number) {
    if (reduced) return;
    pxTarget = clientX - canvas.getBoundingClientRect().left;
    hoverTarget = 1;
  }
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return; // handled by touch events so page scrolling stays native
    setPointer(e.clientX);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') hoverTarget = 0;
  };
  const onTouch = (e: TouchEvent) => {
    const tp = e.touches[0];
    if (tp) setPointer(tp.clientX);
  };
  const onTouchEnd = () => {
    hoverTarget = 0;
  };
  const onScroll = () => readScroll();
  const onVisibility = () => (document.hidden ? stop() : start());
  const onReducedChange = () => {
    reduced = reducedMq.matches;
    applyMode();
  };

  const ro = new ResizeObserver(() => {
    measure();
    readScroll();
    if (reduced) drawStatic();
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) start();
    else stop();
  });
  io.observe(hero);

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
  hero.addEventListener('touchstart', onTouch, { passive: true });
  hero.addEventListener('touchmove', onTouch, { passive: true });
  hero.addEventListener('touchend', onTouchEnd, { passive: true });
  hero.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  reducedMq.addEventListener('change', onReducedChange);

  measure();
  readScroll();
  calm = calmTarget; // loading mid-page: don't animate the sunset
  applyMode();
  canvas.classList.add('is-ready');

  return () => {
    stop();
    ro.disconnect();
    io.disconnect();
    hero.removeEventListener('pointermove', onPointerMove);
    hero.removeEventListener('pointerleave', onPointerLeave);
    hero.removeEventListener('touchstart', onTouch);
    hero.removeEventListener('touchmove', onTouch);
    hero.removeEventListener('touchend', onTouchEnd);
    hero.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVisibility);
    reducedMq.removeEventListener('change', onReducedChange);
  };
}
