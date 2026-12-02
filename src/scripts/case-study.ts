// Case-study interactions (vanilla, no dependencies). Every piece is progressive: the HTML already shows
// final states, and under prefers-reduced-motion nothing counts, grows or autoplays.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4); // close to --ease-out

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

/* ---------- Big-number counters ---------- */
function initCounters() {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>('[data-counters]').forEach((group) => {
    const nums = [...group.querySelectorAll<HTMLElement>('[data-count]')];
    const fmt = (el: HTMLElement, v: number) => v.toFixed(Number(el.dataset.decimals ?? 0));
    // Start values: 0, or data-from (e.g. 53.9 → 65.5 counts from the baseline).
    nums.forEach((el) => (el.textContent = fmt(el, Number(el.dataset.from ?? 0))));
    onceInView(group, () => {
      const start = performance.now();
      const dur = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        nums.forEach((el, i) => {
          const local = Math.min(1, Math.max(0, (now - start - i * 80) / (dur - 320)));
          const from = Number(el.dataset.from ?? 0);
          const to = Number(el.dataset.count);
          el.textContent = fmt(el, from + (to - from) * easeOut(local));
        });
        if (t < 1) requestAnimationFrame(tick);
        else nums.forEach((el) => (el.textContent = fmt(el, Number(el.dataset.count))));
      };
      requestAnimationFrame(tick);
    });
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
