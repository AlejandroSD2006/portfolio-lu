import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis: Lenis | null = null;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.3 });
  else el.scrollIntoView({ behavior: 'auto' });
  history.replaceState(null, '', `#${id}`);
}

/** Smooth scroll (Lenis) + reveals y parallax (GSAP ScrollTrigger). No-op con prefers-reduced-motion. */
export function useMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('motion');
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis!.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0);
        gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const s = Number(el.dataset.parallax);
        gsap.fromTo(el, { yPercent: -s * 100 }, { yPercent: s * 100, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert(); gsap.ticker.remove(tick); lenis?.destroy(); lenis = null;
      document.documentElement.classList.remove('motion');
    };
  }, []);
}
