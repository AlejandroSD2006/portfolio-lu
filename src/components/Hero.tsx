import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useI18n } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { prefersReducedMotion, scrollToId } from '../lib/motion';

const Scene3D = lazy(() => import('../scene/Scene3D'));

/** WebGL solo en equipos con ratón, buena pantalla y sin ahorro de datos / movimiento reducido. */
function use3D() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const nav = navigator as any;
    const light = matchMedia('(pointer: coarse)').matches || innerWidth < 900 || nav.connection?.saveData || prefersReducedMotion();
    if (light) return;
    const start = () => setOn(true);
    const id = 'requestIdleCallback' in window ? (window as any).requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 800);
    return () => ('cancelIdleCallback' in window ? (window as any).cancelIdleCallback(id) : clearTimeout(id));
  }, []);
  return on;
}

/** Fallback ligero (solo CSS): gota que se deforma, anillo y destellos. Se ve en móvil y mientras carga WebGL. */
function CssOrb({ hidden }: { hidden: boolean }) {
  return (
    <div aria-hidden="true" className="orb absolute inset-0 grid place-items-center transition-opacity duration-1000" style={{ opacity: hidden ? 0 : 1 }}>
      <span className="orb-ring" />
      <span className="orb-blob" />
      <span className="orb-pearl orb-pearl-1" /><span className="orb-pearl orb-pearl-2" /><span className="orb-pearl orb-pearl-3" />
    </div>
  );
}

export function Hero() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const on3D = use3D();
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-in]', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, delay: 0.1 });
      gsap.from('[data-stage]', { scale: 0.85, opacity: 0, duration: 1.6, ease: 'power3.out', delay: 0.3 });
      gsap.to('[data-stage]', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="relative isolate overflow-hidden pb-24 pt-24 sm:pt-28" style={{ background: 'var(--grad-hero)' }}>
      <div className="wrap text-center">
        <p data-hero-in className="eyebrow">{t('hero.eyebrow')}</p>
        <h1 data-hero-in className="display mx-auto mt-6 max-w-[16ch] text-[clamp(2.6rem,min(8.2vw,11vh),6.4rem)]">
          {t('hero.title1')} <em>{t('hero.title2')}</em>{t('hero.title3')}
        </h1>
      </div>

      <div data-stage aria-hidden="true" className="pointer-events-none relative mx-auto -mb-4 mt-2 h-[min(80vw,30rem,36vh)] min-h-[13rem] w-full max-w-[90rem] [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_84%,transparent)] sm:mt-4">
        <CssOrb hidden={ready} />
        {on3D && <Suspense fallback={null}><Scene3D theme={theme} onReady={() => setReady(true)} /></Suspense>}
      </div>

      <div className="wrap mt-4 text-center">
        <p data-hero-in className="mx-auto max-w-xl text-lg text-muted">{t('hero.sub')}</p>
        <div data-hero-in className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }} className="btn btn-primary no-underline">{t('hero.cta1')}</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToId('gallery'); }} className="btn btn-ghost no-underline">{t('hero.cta2')}</a>
        </div>
      </div>
    </section>
  );
}
