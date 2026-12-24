import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  // Smooth scrolling con Lenis sincronizado con GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Revelados sutiles GPU-friendly (solo transform y opacity)
  document.querySelectorAll<HTMLElement>('.reveal-up').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 22,
      duration: 0.65,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  document.querySelectorAll<HTMLElement>('.reveal-group').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('.reveal-item');
    if (!items.length) return;
    gsap.from(items, {
      opacity: 0,
      y: 18,
      duration: 0.55,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 86%',
        once: true,
      },
    });
  });
}
