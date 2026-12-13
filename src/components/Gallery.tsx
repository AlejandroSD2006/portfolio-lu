import { useMemo, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { useI18n } from '../lib/i18n';
import { useCanTilt } from '../lib/useCanTilt';
import { PHOTOS, Picture, type Photo } from './Picture';
import { Heading } from './Section';
import { Lightbox } from './Lightbox';

// Cada bloque es una categoría; dentro, las fotos de la misma persona van seguidas.
const GROUPS = ['glam', 'ahumado', 'natural', 'colorido'] as const;
type Group = (typeof GROUPS)[number];

export function Gallery() {
  const { t } = useI18n();
  const tilt = useCanTilt();
  const [active, setActive] = useState<'all' | Group>('all');
  const [open, setOpen] = useState<number | null>(null);

  const groups = useMemo(
    () => GROUPS.map((id) => ({ id, photos: PHOTOS.filter((p) => p.gallery && p.category === id) })).filter((g) => g.photos.length),
    [],
  );
  const visible = groups.filter((g) => active === 'all' || g.id === active);
  const flat = useMemo(() => visible.flatMap((g) => g.photos), [visible]);
  const indexOf = (p: Photo) => flat.findIndex((x) => x.id === p.id);

  return (
    <section id="gallery" className="section sheet sheet-soft">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} sub={t('gallery.sub')} />
          <p data-reveal className="eyebrow hidden lg:block">{t('gallery.hint')}</p>
        </div>

        <div data-reveal role="group" aria-label="Filter" className="mt-10 flex flex-wrap gap-2">
          {(['all', ...groups.map((g) => g.id)] as const).map((c) => (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-[background-color,color,box-shadow] ${active === c ? 'border-transparent bg-[var(--btn-bg)] text-[var(--btn-text)] shadow-lg' : 'border-line hover:bg-surface2'}`}>
              {c === 'all' ? t('gallery.all') : t(`gallery.groups.${c}.title`)}
            </button>
          ))}
        </div>

        <div key={active} className="mt-12 grid gap-6 sm:gap-8">
          {visible.map((g, gi) => (
            <article key={g.id} aria-labelledby={`g-${g.id}`} className="gal-in card relative overflow-hidden p-5 sm:p-8 lg:p-10" style={{ animationDelay: `${gi * 90}ms` }}>
              {/* Numeral grande y glow: separan visualmente a cada persona */}
              <span aria-hidden="true" className="display pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] leading-none opacity-[0.06] sm:text-[13rem]">{String(gi + 1).padStart(2, '0')}</span>
              <span aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full blur-3xl" style={{ background: 'var(--glow-a)', opacity: 0.35 }} />

              <div className="relative grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-14">
                <header className="lg:sticky lg:top-28 lg:self-start">
                  <p className="eyebrow">{String(gi + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}</p>
                  <h3 id={`g-${g.id}`} className="display mt-3 text-4xl sm:text-5xl">{t(`gallery.groups.${g.id}.title`)}</h3>
                  <p className="mt-4 text-muted">{t(`gallery.groups.${g.id}.desc`)}</p>
                  <p className="mt-6 inline-flex rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted">
                    {g.photos.length} {t(g.photos.length === 1 ? 'gallery.photo1' : 'gallery.photos')}
                  </p>
                </header>

                <ul className={`grid items-start gap-3 sm:gap-5 ${g.photos.length === 1 ? 'max-w-xs grid-cols-1' : g.photos.length === 2 || g.photos.length === 4 ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3'}`}>
                  {g.photos.map((p, i) => (
                    <li key={p.id} className={g.photos.length === 3 && i === 2 ? 'col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-full' : ''}>
                      <Tilt tiltEnable={tilt} tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} scale={1.03} transitionSpeed={1400}
                        glareEnable={tilt} glareMaxOpacity={0.28} glareColor="#fff" glareBorderRadius="1.4rem" style={{ transformStyle: 'preserve-3d' }}>
                        <button type="button" onClick={() => setOpen(indexOf(p))} aria-label={`${t('gallery.open')}: ${p.alt.en}`}
                          className="group relative block w-full overflow-hidden rounded-[1.1rem] sm:rounded-[1.4rem]" style={{ boxShadow: 'var(--shadow-card)', backgroundColor: p.color }}>
                          {/* Foto completa: sin object-cover, nada se recorta */}
                          <Picture photo={p} sizes="(min-width:1024px) 22vw, 44vw" className="block h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]" />
                          <span aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'linear-gradient(to top, rgb(12 6 9 / .55), transparent 45%)' }} />
                          <span aria-hidden="true" className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full text-lg text-white opacity-0 backdrop-blur-md transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                            style={{ background: 'rgb(255 255 255 / .22)' }}>↗</span>
                        </button>
                      </Tilt>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox list={flat} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
