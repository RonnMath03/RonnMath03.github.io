// Signal → Value (SPEC §5.2).
// Desktop (≥900×640): the section pins for 120vh. The main wave draws left to right with scroll (stroke-dashoffset,
// scrubbed). As the line reaches each step, its dot appears (scale 0.6 → 1, 300ms) and its label fades in. Once step
// 5 lands, the feedback curve draws from 5 back to 2 (~0.8s, eased), then its arrowhead appears, then the sentence.
// Afterwards small --sun dots travel slowly along the main wave, and now and then one rides the feedback curve back.
// Phones: no pin. The vertical line draws as you scroll; the feedback curve draws once step 5 is on screen.
// Reduced motion: this module isn't loaded; the static markup is the final state.
// Only stroke-dashoffset, transform and opacity are animated.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = '(min-width: 900px) and (min-height: 640px)';
const PHONE = '(max-width: 899px)';
const REDUCE = '(prefers-reduced-motion: reduce)';
const EASE_OUT = 'power3.out'; // close to the site's cubic-bezier(0.22, 1, 0.36, 1)
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Arc length at which a path that is monotonic along one axis reaches `target` on that axis. */
function lengthAt(path: SVGPathElement, total: number, target: number, axis: 'x' | 'y'): number {
  let lo = 0;
  let hi = total;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid)[axis] < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

interface Parts {
  svg: SVGSVGElement;
  main: SVGPathElement;
  under: SVGPathElement;
  fb: SVGPathElement;
  arrow: SVGPathElement;
  dots: SVGCircleElement[];
}

function parts(svg: SVGSVGElement): Parts {
  return {
    svg,
    main: svg.querySelector<SVGPathElement>('[data-stv-main]')!,
    under: svg.querySelector<SVGPathElement>('[data-stv-under]')!,
    fb: svg.querySelector<SVGPathElement>('[data-stv-fb]')!,
    arrow: svg.querySelector<SVGPathElement>('[data-stv-arrow]')!,
    dots: [...svg.querySelectorAll<SVGCircleElement>('[data-stv-dot]')],
  };
}

/** The feedback curve draws, then its arrowhead, then the sentence. Played forward and back by the caller. */
function feedbackTimeline(p: Parts, sentence: HTMLElement | null) {
  // Hidden until it starts drawing: a zero-length dash with round caps still paints a dot at the curve's end.
  gsap.set(p.fb, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 });
  gsap.set(p.arrow, { opacity: 0 });
  if (sentence) gsap.set(sentence, { opacity: 0 });
  const tl = gsap.timeline({ paused: true });
  tl.set(p.fb, { opacity: 1 })
    .to(p.fb, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' })
    .to(p.arrow, { opacity: 1, duration: 0.2, ease: 'power2.out' })
    .to(sentence ?? {}, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '+=0.05');
  return tl;
}

export function initSignalToValue(section: HTMLElement) {
  const svgD = section.querySelector<SVGSVGElement>('[data-stv-svg="desktop"]');
  const svgM = section.querySelector<SVGSVGElement>('[data-stv-svg="phone"]');
  const labels = [...section.querySelectorAll<HTMLElement>('[data-stv-label]')];
  const sentence = section.querySelector<HTMLElement>('[data-stv-sentence]');
  if (!svgD || !svgM || labels.length !== 5) return;

  const mm = gsap.matchMedia();
  mm.add({ desktop: DESKTOP, phone: PHONE, reduce: REDUCE }, (ctx) => {
    const { desktop, phone, reduce } = ctx.conditions as Record<string, boolean>;
    if (reduce) return;
    if (desktop) return desktopSequence(parts(svgD));
    if (phone) return phoneSequence(parts(svgM));
  });

  /* ------------------------------------------------------------ desktop: pinned + scrubbed */
  function desktopSequence(p: Parts) {
    const total = p.main.getTotalLength();
    const stepX = p.dots.map((d) => Number(d.dataset.x));
    // Where the line is when each step is reached, plus the visible start and end (the viewport edges).
    let stepLen: number[] = [];
    let startLen = 0;
    let endLen = total;
    const measure = () => {
      const box = p.svg.getBoundingClientRect();
      const unit = box.width / p.svg.viewBox.baseVal.width; // px per viewBox unit
      const leftEdge = -box.left / unit;
      const rightEdge = (document.documentElement.clientWidth - box.left) / unit;
      stepLen = stepX.map((x) => lengthAt(p.main, total, x, 'x'));
      startLen = lengthAt(p.main, total, leftEdge, 'x');
      endLen = lengthAt(p.main, total, rightEdge, 'x');
    };
    measure();

    // Scroll progress (0..1) at which the line reaches each step; then the tail runs out to the right edge.
    const at = [0.1, 0.25, 0.4, 0.55, 0.7];
    const TAIL_END = 0.8;
    const drawn = { len: startLen };
    const applyDraw = () => {
      const off = total - drawn.len;
      p.main.style.strokeDashoffset = String(off);
      p.under.style.strokeDashoffset = String(off);
    };
    gsap.set([p.main, p.under], { strokeDasharray: `${total} ${total}` });
    applyDraw();

    // Steps: hidden until the line reaches them.
    gsap.set(p.dots, { scale: 0.6, opacity: 0 });
    gsap.set(labels, { opacity: 0 });
    const shown = labels.map(() => false);
    const showStep = (i: number, on: boolean) => {
      if (shown[i] === on) return;
      shown[i] = on;
      const dur = on ? 0.3 : 0.15;
      gsap.to(p.dots[i], { scale: on ? 1 : 0.6, opacity: on ? 1 : 0, duration: dur, ease: EASE_OUT, overwrite: 'auto' });
      gsap.to(labels[i], { opacity: on ? 1 : 0, duration: on ? 0.4 : 0.15, ease: EASE_OUT, overwrite: 'auto' });
    };

    const feedback = feedbackTimeline(p, sentence);
    let feedbackOn = false;
    const travellers = makeTravellers(p, () => stepLen, () => feedbackOn);
    const setFeedback = (on: boolean) => {
      if (on === feedbackOn) return;
      feedbackOn = on;
      if (on) feedback.timeScale(1).play();
      else feedback.timeScale(2.5).reverse();
      travellers.sync();
    };

    const onProgress = (prog: number) => {
      at.forEach((a, i) => showStep(i, prog >= a));
      setFeedback(prog >= at[4] + 0.03);
    };

    // Lengths are re-measured on refresh, so the tweens read them through functions.
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=120%', // Ron, 2 Dec: 120vh
        pin: true,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefreshInit: measure,
      },
      onUpdate: () => onProgress(tl.progress()),
    });
    tl.fromTo(drawn, { len: () => startLen }, { len: () => stepLen[0], duration: at[0], onUpdate: applyDraw, ease: 'power1.out' }, 0);
    at.slice(1).forEach((a, i) => {
      tl.to(drawn, { len: () => stepLen[i + 1], duration: a - at[i], onUpdate: applyDraw, ease: 'power1.inOut' }, at[i]);
    });
    tl.to(drawn, { len: () => endLen, duration: TAIL_END - at[4], onUpdate: applyDraw, ease: 'power1.in' }, at[4]);
    tl.to({}, { duration: 1 - TAIL_END }, TAIL_END); // hold on the finished diagram before unpinning

    // Watch the pin spacer, not the section: the section's own "bottom top" ignores the pinned scroll distance.
    const spacer = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : section;
    const visibility = ScrollTrigger.create({
      trigger: spacer,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => travellers.setOnScreen(self.isActive),
    });
    travellers.setOnScreen(visibility.isActive);
    onProgress(tl.progress());

    return () => {
      travellers.destroy();
      visibility.kill();
      feedback.kill();
      p.main.style.strokeDashoffset = '';
      p.under.style.strokeDashoffset = '';
    };
  }

  /* ------------------------------------------------------------ phones: vertical, no pinning */
  function phoneSequence(p: Parts) {
    const total = p.main.getTotalLength();
    const H = p.svg.viewBox.baseVal.height;
    const startLen = lengthAt(p.main, total, 0, 'y');
    const endLen = lengthAt(p.main, total, H, 'y');
    const drawn = { len: startLen };
    const applyDraw = () => {
      const off = total - drawn.len;
      p.main.style.strokeDashoffset = String(off);
      p.under.style.strokeDashoffset = String(off);
    };
    gsap.set([p.main, p.under], { strokeDasharray: `${total} ${total}` });
    applyDraw();

    // The line follows the reader down the steps (scrubbed, so it tracks the finger).
    gsap.to(drawn, {
      len: endLen,
      ease: 'none',
      onUpdate: applyDraw,
      scrollTrigger: { trigger: p.svg, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
    });

    // The feedback curve draws once step 5 is on screen.
    const feedback = feedbackTimeline(p, sentence);
    const trigger = ScrollTrigger.create({
      trigger: labels[4],
      start: 'top 75%',
      onEnter: () => feedback.timeScale(1).play(),
      onLeaveBack: () => feedback.timeScale(2.5).reverse(),
    });

    return () => {
      trigger.kill();
      feedback.kill();
      p.main.style.strokeDashoffset = '';
      p.under.style.strokeDashoffset = '';
    };
  }
}

/* ------------------------------------------------------------ travelling dots (desktop) */
// Small --sun dots set off from step 1 every few seconds and travel slowly to step 5. Every third one, once the
// feedback curve is drawn, rides it back to step 2. Positions come from lookup tables, so a frame is just a few
// transform writes. The loop runs only while the section is on screen and the tab is visible.
function makeTravellers(p: Parts, stepLens: () => number[], feedbackReady: () => boolean) {
  const SPEED = 70; // viewBox units per second: small and slow
  const SPAWN_EVERY = 3.6;
  const group = p.svg.querySelector<SVGGElement>('[data-stv-travellers]')!;
  interface Dot {
    el: SVGCircleElement;
    s: number; // distance travelled along the current path
    onFb: boolean;
    rides: boolean;
    age: number;
  }
  const dots: Dot[] = [];
  let spawnIn = 0.4;
  let count = 0;
  let raf = 0;
  let last = 0;
  let onScreen = false;
  let mainLut: DOMPoint[] = [];
  let mainSpan = 0;
  const fbLen = (p.fb as SVGGeometryElement).getTotalLength();
  const fbLut = Array.from({ length: 201 }, (_, i) => p.fb.getPointAtLength((i / 200) * fbLen));

  const buildLut = () => {
    const L = stepLens();
    if (L.length < 5) return;
    mainSpan = L[4] - L[0];
    mainLut = Array.from({ length: 401 }, (_, i) => p.main.getPointAtLength(L[0] + (i / 400) * mainSpan));
  };
  const lookup = (lut: DOMPoint[], f: number) => lut[Math.round(Math.min(1, Math.max(0, f)) * (lut.length - 1))];

  const running = () => onScreen && !document.hidden && stepsDone();
  const stepsDone = () => feedbackReady();

  function frame(now: number) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    spawnIn -= dt;
    if (spawnIn <= 0 && mainLut.length) {
      spawnIn = SPAWN_EVERY;
      const el = document.createElementNS(SVG_NS, 'circle');
      el.setAttribute('r', '3.5');
      el.setAttribute('class', 'traveller');
      el.style.opacity = '0';
      group.appendChild(el);
      dots.push({ el, s: 0, onFb: false, rides: count++ % 3 === 2, age: 0 });
    }
    for (let i = dots.length - 1; i >= 0; i--) {
      const d = dots[i];
      d.s += SPEED * dt;
      d.age += dt;
      const span = d.onFb ? fbLen * 0.97 : mainSpan;
      const f = d.s / span;
      if (f >= 1) {
        if (!d.onFb && d.rides && feedbackReady()) {
          d.onFb = true;
          d.s = 0;
          continue;
        }
        d.el.remove();
        dots.splice(i, 1);
        continue;
      }
      const pt = lookup(d.onFb ? fbLut : mainLut, f);
      // Fade in after leaving a dot, fade out before arriving (unless it continues onto the feedback curve).
      const fadeIn = Math.min(1, d.age / 0.4);
      const endsHere = d.onFb || !d.rides;
      const fadeOut = endsHere ? Math.min(1, (1 - f) * span / 24) : 1;
      d.el.style.opacity = String(0.9 * fadeIn * fadeOut);
      d.el.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    }
    raf = requestAnimationFrame(frame);
  }

  const sync = () => {
    if (running()) {
      if (!raf) {
        if (!mainLut.length) buildLut();
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      // Scrolled back past the end of the sequence: clear the dots so nothing hangs mid-wave.
      if (!feedbackReady()) {
        dots.forEach((d) => d.el.remove());
        dots.length = 0;
        spawnIn = 0.4;
      }
    }
  };
  const onRefresh = () => {
    buildLut();
  };
  const onVisibility = () => sync();
  ScrollTrigger.addEventListener('refresh', onRefresh);
  document.addEventListener('visibilitychange', onVisibility);

  return {
    sync,
    setOnScreen(v: boolean) {
      onScreen = v;
      sync();
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      dots.forEach((d) => d.el.remove());
      dots.length = 0;
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
