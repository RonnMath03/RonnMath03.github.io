// Signal → Value (SPEC §5.2), standout moment 2.
// Desktop (≥900×600): the section pins for ~200vh of scroll. A scrubbed timeline brings the heading up from the
// centre, draws the rail in from the left edge (where the hero's single line left off) step by step, shows each
// step as the rail reaches it (figures appear with the step, no counting), and starts small dots travelling slowly
// along the finished edges, like events moving through a process map.
// Phones: no pinning. The connecting line draws down as you scroll; the steps themselves stay put.
// Reduced motion: this module isn't loaded; the static markup is the final state.
// Only transform, opacity and clip-path are animated.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = '(min-width: 900px) and (min-height: 600px)';
const REDUCE = '(prefers-reduced-motion: reduce)';
const EASE_OUT = 'power3.out'; // close to the site's cubic-bezier(0.22, 1, 0.36, 1)
const DOT_SPEED = 80; // px/s: small and slow

export function initSignalToValue(section: HTMLElement) {
  const head = section.querySelector<HTMLElement>('[data-stv-head]');
  const rail = section.querySelector<HTMLElement>('[data-stv-rail]');
  const nodes = [...section.querySelectorAll<HTMLElement>('[data-stv-node]')];
  const markers = nodes.map((n) => n.querySelector<HTMLElement>('[data-stv-marker]')!);
  const bodies = nodes.map((n) => n.querySelector<HTMLElement>('[data-stv-body]')!);
  const edges = nodes.map((n) => n.querySelector<HTMLElement>('[data-stv-edge]')!);
  const tokens = [...section.querySelectorAll<HTMLElement>('[data-stv-token]')];
  if (!head || !rail || nodes.length === 0) return;

  const mm = gsap.matchMedia();

  // gsap.matchMedia only calls back while at least one condition matches, hence the always-true `all`.
  // Reverting a context (breakpoint change, reduced motion switched on) undoes every gsap.set/tween it made.
  mm.add({ all: 'all', desktop: DESKTOP, reduce: REDUCE }, (ctx) => {
    const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
    if (reduce) return;
    return desktop ? desktopSequence() : phoneSequence();
  });

  /* ------------------------------------------------------------ desktop: pinned + scrubbed */
  function desktopSequence() {
    const flowWrap = rail!.parentElement!;
    // Where each step appears along the timeline (0..1). The rest is lead-in and a short hold at the end.
    const at = [0.2, 0.35, 0.5, 0.65, 0.8];
    const shown = nodes.map(() => false);

    // Geometry, re-measured on every ScrollTrigger refresh (resize, fonts).
    let railLeft = 0;
    let railWidth = 1;
    let markerX: number[] = [];
    const measure = () => {
      const r = rail!.getBoundingClientRect();
      const w = flowWrap.getBoundingClientRect();
      railLeft = r.left - w.left;
      railWidth = Math.max(1, r.width);
      markerX = markers.map((m) => {
        const b = m.getBoundingClientRect();
        return b.left + b.width / 2 - w.left;
      });
    };
    measure();
    const inset = (i: number) => `inset(0% ${Math.max(0, 100 - ((markerX[i] - railLeft) / railWidth) * 100)}% 0% 0%)`;

    // Dots: edge j runs into step j (edge 0 comes in from the left edge of the viewport).
    let loops: gsap.core.Timeline[] = [];
    let onScreen = false;
    const fades: (gsap.core.Tween | null)[] = tokens.map(() => null);
    const buildLoops = () => {
      loops.forEach((l) => l.kill());
      loops = tokens.map((tok, j) => {
        const from = j === 0 ? railLeft + 24 : markerX[j - 1] + 14;
        const to = markerX[j] - 14;
        const dur = Math.max(1.4, (to - from) / DOT_SPEED);
        const loop = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 + (j % 3) * 0.5 });
        loop
          .fromTo(tok, { x: from, opacity: 0 }, { x: to, duration: dur, ease: 'none' }, 0)
          .to(tok, { opacity: 0.85, duration: 0.3, ease: 'power2.out' }, 0)
          .to(tok, { opacity: 0, duration: 0.35, ease: 'power2.out' }, dur - 0.35);
        return loop;
      });
      syncLoops();
    };
    const syncLoops = () => {
      loops.forEach((loop, j) => {
        if (onScreen && shown[j]) {
          // Start from the beginning so a dot departs as its edge completes (rather than popping in mid-edge).
          if (loop.paused()) {
            fades[j]?.kill();
            fades[j] = null;
            loop.restart();
          }
        } else if (!loop.paused()) {
          // Fade out where it is, then stop (no pop when scrubbing back past a step).
          loop.pause();
          fades[j] = gsap.to(tokens[j], { opacity: 0, duration: 0.15, ease: 'power2.out' });
        }
      });
    };

    const sync = (p: number) => {
      let changed = false;
      at.forEach((t, i) => {
        const show = p >= t + 0.02;
        if (show === shown[i]) return;
        shown[i] = show;
        changed = true;
      });
      if (changed) syncLoops();
    };

    gsap.set(markers, { scale: 0.9, opacity: 0 });
    gsap.set(bodies, { y: 12, opacity: 0 });
    gsap.set(rail, { clipPath: 'inset(0% 100% 0% 0%)' });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefreshInit: measure,
      },
      onUpdate: () => sync(tl.progress()),
    });

    // Heading: starts low and centred over the empty flow, then settles into place above it.
    tl.fromTo(head, { y: () => flowWrap.offsetHeight / 2 + 24 }, { y: 0, duration: 0.16, ease: 'power2.inOut' }, 0);
    // Rail: draws to each step just before it appears.
    at.forEach((t, i) => {
      const start = i === 0 ? 0.06 : at[i - 1] + 0.03;
      tl.to(rail, { clipPath: () => inset(i), duration: t - start, ease: 'power1.inOut' }, start);
      tl.to(markers[i], { scale: 1, opacity: 1, duration: 0.04, ease: EASE_OUT }, t);
      tl.to(bodies[i], { y: 0, opacity: 1, duration: 0.07, ease: EASE_OUT }, t + 0.01);
    });
    tl.to({}, { duration: 0.1 }, 0.9); // short hold on the finished flow before unpinning

    // Watch the pin spacer, not the section: the section's own "bottom top" ignores the pinned scroll distance,
    // so the dots would stop halfway through the sequence.
    const spacer = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : section;
    const visibility = ScrollTrigger.create({
      trigger: spacer,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        onScreen = self.isActive;
        syncLoops();
      },
    });
    onScreen = visibility.isActive;

    const onRefresh = () => {
      measure();
      buildLoops();
    };
    ScrollTrigger.addEventListener('refresh', onRefresh);
    buildLoops();
    sync(tl.progress());

    return () => {
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      loops.forEach((l) => l.kill());
      fades.forEach((f) => f?.kill());
      visibility.kill();
    };
  }

  /* ------------------------------------------------------------ phones: vertical, no pinning */
  function phoneSequence() {
    // Each segment of the line draws down to the next step as you scroll (scrubbed, so it follows the finger).
    gsap.set(edges, { scaleY: 0 });
    nodes.forEach((node, i) => {
      if (i === nodes.length - 1) return;
      gsap.to(edges[i], {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: node, start: 'top 75%', end: 'bottom 75%', scrub: 0.4 },
      });
    });
  }
}
