import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  document.querySelectorAll<HTMLElement>('.reveal-block').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  document.querySelectorAll<HTMLElement>('.reveal-stagger').forEach((container) => {
    const items = container.querySelectorAll<HTMLElement>('.reveal-item');
    if (!items.length) return;

    gsap.from(items, {
      opacity: 0,
      y: 18,
      duration: 0.55,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: container,
        start: 'top 86%',
        once: true,
      },
    });
  });
}
