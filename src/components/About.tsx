import { useI18n } from '../lib/i18n';
import { byId, Picture } from './Picture';
import { Heading } from './Section';

export function About() {
  const { t } = useI18n();
  const tags: string[] = t('about.tags');
  return (
    <section id="about" className="section sheet" style={{ marginTop: '-2.25rem' }}>
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div data-reveal className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative aspect-[2/3] overflow-hidden rounded-[2rem]" style={{ boxShadow: 'var(--shadow-card)' }}>
            <div data-parallax="0.04" className="absolute -inset-[5%]">
              <Picture photo={byId('lucia-portrait')} sizes="(min-width:1024px) 34vw, 80vw" className="h-full w-full object-cover object-[35%_30%]" />
            </div>
          </div>
          <span aria-hidden="true" className="absolute -right-5 -top-5 -z-10 h-40 w-40 rounded-full blur-3xl" style={{ background: 'var(--glow-a)' }} />
        </div>
        <div>
          <Heading eyebrow={t('about.eyebrow')} title={t('about.title')} />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p data-reveal>{t('about.p1')}</p>
            <p data-reveal>{t('about.p2')}</p>
            <p data-reveal>{t('about.p3')}</p>
          </div>
          <ul data-reveal className="mt-8 flex flex-wrap gap-2.5">
            {tags.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2 text-sm font-medium">{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
