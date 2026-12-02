// Case-study interactions (vanilla, no dependencies). Every piece is progressive: the HTML already shows
// final states, and under prefers-reduced-motion nothing counts, grows or autoplays.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `fn` once, the first time `el` is well inside the viewport. */
function onceInView(el: Element, fn: () => void, rootMargin = '0px 0px -15% 0px') {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { rootMargin },
  );
  io.observe(el);
}

/* ---------- Big-number counters (SPEC §5.3: the one count-up on the site) ---------- */
// Safeguards, so a wrong number is never what someone takes away:
// - the final figure is in the HTML; the digits are aria-hidden and a visually hidden copy holds the final text
// - the figures only drop to their start value while the group is fully off screen, and count once, when the group
//   is at least 60% in view (or fills 60% of the viewport, for groups taller than the screen)
// - 800ms, cubic-bezier(0.22, 1, 0.36, 1), ending on exactly the final value and formatting
// - reduced motion: nothing counts (this function returns before touching the DOM)
const COUNT_MS = 800;

/** cubic-bezier(x1, y1, x2, y2) as a function of time, solved for x by Newton–Raphson. */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const a = (p1: number, p2: number) => 1 - 3 * p2 + 3 * p1;
  const b = (p1: number, p2: number) => 3 * p2 - 6 * p1;
  const c = (p1: number) => 3 * p1;
  const at = (t: number, p1: number, p2: number) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
  const slope = (t: number, p1: number, p2: number) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const d = slope(t, x1, x2);
      if (Math.abs(d) < 1e-6) break;
      t -= (at(t, x1, x2) - x) / d;
    }
    return at(t, y1, y2);
  };
}
const countEase = cubicBezier(0.22, 1, 0.36, 1);

function initCounters() {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>('[data-counters]').forEach((group) => {
    const nums = [...group.querySelectorAll<HTMLElement>('[data-count]')];
    if (!nums.length) return;
    const fmt = (el: HTMLElement, v: number) => v.toFixed(Number(el.dataset.decimals ?? 0));
    const from = (el: HTMLElement) => Number(el.dataset.from ?? 0);
    const to = (el: HTMLElement) => Number(el.dataset.count);
    let done = false;
    let primed = false;

    const run = () => {
      done = true;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / COUNT_MS);
        const e = countEase(t);
        nums.forEach((el) => (el.textContent = fmt(el, from(el) + (to(el) - from(el)) * e)));
        if (t < 1) requestAnimationFrame(tick);
        else nums.forEach((el) => (el.textContent = fmt(el, to(el))));
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (done) return;
          if (!entry.isIntersecting) {
            // Fully off screen: safe to show the start values (nobody can see them).
            if (!primed) {
              nums.forEach((el) => (el.textContent = fmt(el, from(el))));
              primed = true;
            }
            continue;
          }
          const visible = entry.intersectionRect.height;
          const enough = entry.intersectionRatio >= 0.6 || visible >= window.innerHeight * 0.6;
          // Already in view when the page loads (e.g. a deep link): keep the final values, never count.
          if (!primed) {
            done = true;
            io.disconnect();
            return;
          }
          if (enough) {
            io.disconnect();
            run();
          }
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );
    io.observe(group);
  });
}

/* ---------- Results chart: bars grow once ---------- */
function initChart() {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>('[data-chart]').forEach((chart) => {
    // Already on screen at load (e.g. deep link): leave it in its final state.
    const r = chart.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    chart.classList.add('arm');
    onceInView(chart, () => chart.classList.add('is-in'), '0px 0px -25% 0px');
  });
}

/* ---------- t-SNE compare slider ---------- */
function initCompare() {
  document.querySelectorAll<HTMLElement>('[data-compare]').forEach((fig) => {
    const range = fig.querySelector<HTMLInputElement>('input[type="range"]');
    const after = fig.querySelector<HTMLElement>('.after');
    const track = fig.querySelector<HTMLElement>('.handle-track');
    if (!range || !after || !track) return;
    // Write the two moving parts directly (not a CSS variable on the figure) so a drag only touches them.
    const set = () => {
      after.style.clipPath = `inset(0 0 0 ${range.value}%)`;
      track.style.transform = `translateX(${range.value}%)`;
      range.setAttribute('aria-valuetext', `${range.value}% no adaptation, ${100 - Number(range.value)}% PaSST + GRL`);
    };
    range.addEventListener('input', set);
    set();
  });
}

/* ---------- Demo video: plays only on screen; reduced motion → poster + play button ---------- */
function initVideo() {
  document.querySelectorAll<HTMLElement>('[data-video]').forEach((wrap) => {
    const video = wrap.querySelector('video');
    const btn = wrap.querySelector<HTMLButtonElement>('[data-video-toggle]');
    if (!video || !btn) return;
    let userPaused = false;
    let visible = false;

    const sync = () => {
      const playing = !video.paused;
      wrap.classList.toggle('playing', playing);
      btn.setAttribute('aria-label', (playing ? btn.dataset.labelPause : btn.dataset.labelPlay) ?? '');
    };
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);

    const play = () => video.play().catch(() => sync());

    btn.addEventListener('click', () => {
      if (video.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        video.pause();
      }
    });

    new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) {
          if (!video.paused) video.pause();
        } else if (!userPaused && !reduced()) {
          play();
        }
      },
      { threshold: 0.35 },
    ).observe(video);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) video.pause();
      else if (visible && !userPaused && !reduced()) play();
    });
  });
}

/* ---------- Two sides of one conversation: steps drive the highlights (desktop) ---------- */
function initTwoSides() {
  document.querySelectorAll<HTMLElement>('[data-two-sides]').forEach((root) => {
    const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
    const hls = [...root.querySelectorAll<HTMLElement>('[data-hl]')];
    let current = -1;
    const activate = (n: number) => {
      if (n === current) return;
      current = n;
      steps.forEach((s) => s.classList.toggle('on', Number(s.dataset.step) === n));
      hls.forEach((h) => h.classList.toggle('on', Number(h.dataset.hl) === n));
    };
    // The step crossing the middle band of the viewport is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) activate(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.forEach((s) => io.observe(s));
    activate(0);
  });
}

export function initCaseStudy() {
  initCounters();
  initChart();
  initCompare();
  initVideo();
  initTwoSides();
}
