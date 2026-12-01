// Hero waveform (SPEC §5.1): layered sine + noise lines stroked with the sunset gradient.
// - idle: slow travel and a gentle "breathing" amplitude
// - pointer / touch drag: amplitude swells around the pointer's x, with a fading spectrogram-like dot column
// - scroll: as the hero leaves, the lines calm and converge into one line (hand-off to Signal → Value)
// - reduced motion: drawn once, static; no pointer or scroll response
// Perf: one canvas, DPR ≤ 2, rAF only while the hero is on screen and the tab is visible.

const TAU = Math.PI * 2;

interface Column {
  x: number;
  life: number; // 1 → 0
  mags: Float32Array;
}

// Small deterministic 1D value noise (smoothstep between hashed lattice points).
const LATTICE = new Float32Array(256);
{
  let s = 1337;
  for (let i = 0; i < 256; i++) {
    s = (s * 16807) % 2147483647;
    LATTICE[i] = (s / 2147483647) * 2 - 1;
  }
}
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

export function initHeroWaveform(hero: HTMLElement, canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const root = document.documentElement;
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMq.matches;

  // Geometry (CSS px)
  let w = 0;
  let h = 0;
  let dpr = 1;
  let gradient: CanvasGradient | null = null;
  let heroBottom = 1; // document y of the hero's bottom edge

  // Animated state
  let t = 0;
  let intro = 0; // 0 → 1: the signal "comes alive" on load
  let px = -1; // smoothed pointer x
  let pxTarget = -1;
  let hover = 0; // smoothed 0..1 pointer presence
  let hoverTarget = 0;
  let calm = 0; // smoothed 0..1 scroll hand-off
  let calmTarget = 0;
  let lastEmitX = -1e9;
  const columns: Column[] = [];

  // Loop control
  let raf = 0;
  let last = 0;
  let onScreen = true;

  const LINES = [
    { alpha: 0.95, width: 1.75, amp: 1, phase: 0, freq: 1 },
    { alpha: 0.6, width: 1.25, amp: 0.86, phase: 0.9, freq: 1.07 },
    { alpha: 0.38, width: 1, amp: 0.74, phase: 1.8, freq: 1.14 },
    { alpha: 0.22, width: 1, amp: 0.62, phase: 2.7, freq: 1.21 },
  ];

  function readTheme() {
    const cs = getComputedStyle(root);
    const teal = cs.getPropertyValue('--teal').trim();
    const amber = cs.getPropertyValue('--amber').trim();
    const coral = cs.getPropertyValue('--coral').trim();
    const g = ctx!.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, teal);
    g.addColorStop(0.65, amber);
    g.addColorStop(1, coral);
    gradient = g;
  }

  function measure() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const hr = hero.getBoundingClientRect();
    heroBottom = Math.max(1, hr.bottom + window.scrollY);
    readTheme();
  }

  function readScroll() {
    // Calm fully once 70% of the hero has scrolled past the top of the viewport.
    calmTarget = Math.min(1, Math.max(0, window.scrollY / (heroBottom * 0.7)));
  }

  function emitColumn(x: number) {
    const rows = 13;
    const mags = new Float32Array(rows);
    const mid = (rows - 1) / 2;
    for (let r = 0; r < rows; r++) {
      const d = Math.abs(r - mid) / mid; // 0 centre → 1 edge
      const falloff = Math.exp(-d * d * 2.2);
      mags[r] = falloff * (0.35 + 0.65 * Math.random() ** 1.6);
    }
    columns.push({ x, life: 1, mags });
    if (columns.length > 64) columns.shift();
  }

  function draw() {
    const c = ctx!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (!gradient) return;

    const mobile = w < 768;
    const base = h * 0.58;
    const ampBase = (mobile ? 16 : 30) * (1 - (1 - intro) ** 3);
    const breathe = 0.84 + 0.16 * Math.sin(t * 0.9);
    const sigma = mobile ? 90 : 150;
    const k1 = TAU / (mobile ? 360 : 520);
    const k2 = TAU / (mobile ? 170 : 230);
    const k3 = TAU / 46; // fine "audio" detail that only shows inside the swell
    const settle = 1 - calm; // 1 at rest → 0 fully converged
    const spread = (mobile ? 6 : 9) * settle;
    const step = 4;

    c.strokeStyle = gradient;
    c.lineJoin = 'round';
    c.lineCap = 'round';

    for (let li = 0; li < LINES.length; li++) {
      const L = LINES[li];
      const offset = (li - 1.5) * spread;
      c.globalAlpha = L.alpha * (calm > 0 ? 1 - calm * 0.35 * (li === 0 ? 0 : 1) : 1);
      c.lineWidth = L.width;
      c.beginPath();
      for (let x = -step; x <= w + step; x += step) {
        const u = Math.min(1, Math.max(0, x / w));
        // Gentle taper towards the edges so the lines read as a signal, not a texture.
        const env = 0.35 + 0.65 * Math.sin(Math.PI * u) ** 0.8;
        let swell = 0;
        if (hover > 0.001 && px >= 0) {
          const dx = (x - px) / sigma;
          swell = Math.exp(-dx * dx) * hover;
        }
        const amp = ampBase * L.amp * env * breathe * (1 + 2.4 * swell) * (0.06 + 0.94 * settle);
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

    // Spectrogram-like dot columns left where the pointer passed.
    if (columns.length) {
      c.fillStyle = gradient;
      const rowGap = mobile ? 6 : 7;
      const size = 2;
      for (const col of columns) {
        const rows = col.mags.length;
        const mid = (rows - 1) / 2;
        for (let r = 0; r < rows; r++) {
          const a = col.mags[r] * col.life ** 1.6 * 0.6;
          if (a < 0.02) continue;
          c.globalAlpha = a;
          c.fillRect(col.x - size / 2, base + (r - mid) * rowGap - size / 2, size, size);
        }
      }
    }
    c.globalAlpha = 1;
  }

  function frame(now: number) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    t += dt;
    intro = Math.min(1, intro + dt / 1.4);

    hover = approach(hover, hoverTarget, hoverTarget > hover ? 6 : 2.5, dt);
    if (pxTarget >= 0) px = px < 0 ? pxTarget : approach(px, pxTarget, 10, dt);
    calm = approach(calm, calmTarget, 8, dt);

    for (let i = columns.length - 1; i >= 0; i--) {
      columns[i].life -= dt / 1.1;
      if (columns[i].life <= 0) columns.splice(i, 1);
    }

    draw();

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
    columns.length = 0;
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

  // Pointer (mouse / pen) and touch drag — x only.
  function setPointer(clientX: number) {
    if (reduced) return;
    const x = clientX - canvas.getBoundingClientRect().left;
    pxTarget = x;
    hoverTarget = 1;
    if (Math.abs(x - lastEmitX) >= 12) {
      emitColumn(Math.round(x));
      lastEmitX = x;
    }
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

  const io = new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    },
    { rootMargin: '0px' },
  );
  io.observe(hero);

  const mo = new MutationObserver(() => {
    readTheme();
    if (reduced) drawStatic();
  });
  mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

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
  calm = calmTarget; // loading mid-page: don't animate the hand-off
  applyMode();
  canvas.classList.add('is-ready');

  return () => {
    stop();
    ro.disconnect();
    io.disconnect();
    mo.disconnect();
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
