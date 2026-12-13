import Tilt from 'react-parallax-tilt';
import { useI18n } from '../lib/i18n';
import { Heading } from './Section';
import { useCanTilt } from '../lib/useCanTilt';

// Logos facilitados por Lucía. Se muestran siempre sobre un panel claro para que se lean en modo noche.
const BRANDS = [
  { key: 'oulac', logo: '/brands/oulac.webp', w: 1617, h: 876, logoW: 'w-[62%]' },
  { key: 'bewell', logo: '/brands/bewell.webp', w: 516, h: 204, logoW: 'w-[48%]' },
] as const;

export function Brands() {
  const { t } = useI18n();
  const tilt = useCanTilt();
  const strip = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <section id="brands" className="section sheet sheet-soft">
      <div className="wrap">
        <Heading eyebrow={t('brands.eyebrow')} title={t('brands.title')} sub={t('brands.sub')} center />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {BRANDS.map((b, i) => (
            <div key={b.key} data-reveal data-delay={i * 0.1}>
              <Tilt tiltEnable={tilt} tiltMaxAngleX={6} tiltMaxAngleY={6} perspective={1200} scale={1.015} transitionSpeed={1200}
                glareEnable={tilt} glareMaxOpacity={0.25} glareColor="#ffffff" glareBorderRadius="1.75rem" style={{ transformStyle: 'preserve-3d' }}>
                <article className="card overflow-hidden p-3">
                  <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[1.3rem]"
                    style={{ background: 'radial-gradient(70% 80% at 50% 40%, #fffdfb, #f6e6e0)' }}>
                    <span aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl" style={{ background: 'var(--glow-a)' }} />
                    <img src={b.logo} width={b.w} height={b.h} alt={`${t(`brands.${b.key}`)} logo`} loading="lazy" decoding="async"
                      className={`relative h-auto ${b.logoW}`} style={{ transform: 'translateZ(60px)' }} />
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 pb-4 pt-5">
                    <div>
                      <h3 className="display text-2xl sm:text-3xl">{t(`brands.${b.key}`)}</h3>
                      <p className="mt-1 text-sm text-muted">{t('brands.role')}</p>
                    </div>
                    <span className="eyebrow">0{i + 1}</span>
                  </div>
                </article>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
      {/* Banda de logos en bucle, a lo horizonx */}
      <div aria-hidden="true" className="marquee-wrap mt-16 overflow-hidden border-y border-line py-8 opacity-80 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
        <div className="marquee items-center">
          {[...strip, ...strip].map((b, i) => (
            <span key={i} className="grid h-14 w-44 shrink-0 place-items-center rounded-2xl px-4" style={{ background: '#fbf1ed' }}>
              <img src={b.logo} alt="" loading="lazy" className="max-h-9 w-auto max-w-full" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
