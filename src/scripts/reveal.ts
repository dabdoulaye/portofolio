import { animate, inView, stagger } from 'motion';

/**
 * Apparition au défilement, sans React : quelques Ko de Motion "vanilla".
 * - [data-reveal] : l'élément apparaît quand il entre dans l'écran.
 * - [data-reveal-group] : ses enfants directs [data-reveal] apparaissent en cascade.
 * Une fois l'animation finie, les styles en ligne sont retirés pour laisser
 * les effets :hover du CSS fonctionner.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible = { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0px)'] };

function show(targets: HTMLElement[], delay: number | ReturnType<typeof stagger> = 0) {
  const done = () =>
    targets.forEach((el) => {
      el.dataset.revealed = '';
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
    });
  if (reduce) return done();
  animate(targets, visible, {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
    delay,
  }).then(done);
}

document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
  inView(
    group,
    () => show(Array.from(group.querySelectorAll<HTMLElement>(':scope > [data-reveal]')), stagger(0.08)),
    { amount: 0.1 },
  );
});

document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
  if (el.parentElement?.hasAttribute('data-reveal-group')) return;
  inView(el, () => show([el]), { amount: 0.2 });
});
