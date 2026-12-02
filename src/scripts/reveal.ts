// Card and entry rise-in (SPEC §4 "Final polish", the one reveal allowed): the selected-work cards, Other projects
// entries, Experience timeline entries, the Education and Leadership boxes and the Publications entry each rise 16px
// and fade in once, when about 15% of them is in view, over 650ms with a gentle overshoot. Items that enter together
// stagger by 70ms. Only transform and opacity.
// Safe by default: the hidden start state only exists behind html.reveal-on, which an inline <head> script adds
// before first paint (never without JS, under reduced motion, or on a deep link). Anything already in view when this
// runs shows at once, without animating.
const DURATION = 650;
const STAGGER = 70;
const CURVE = 'cubic-bezier(0.34, 1.4, 0.64, 1)'; // = --ease-overshoot

export function initReveal() {
  const root = document.documentElement;
  if (!root.classList.contains('reveal-on')) return;
  const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];

  const pending = items.filter((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.classList.add('is-in');
      return false;
    }
    return true;
  });

  const io = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        });
      entering.forEach((el, i) => {
        io.unobserve(el);
        const delay = i * STAGGER;
        el.style.transition = `opacity ${DURATION}ms ${CURVE} ${delay}ms, transform ${DURATION}ms ${CURVE} ${delay}ms`;
        el.classList.add('is-in');
        // Then hand the element back to its own transitions (hover, press).
        window.setTimeout(() => (el.style.transition = ''), DURATION + delay + 50);
      });
    },
    { threshold: 0.15 },
  );
  pending.forEach((el) => io.observe(el));

  // iOS Safari only applies :active (the touch press) when the page listens for touches.
  document.addEventListener('touchstart', () => {}, { passive: true });
}
