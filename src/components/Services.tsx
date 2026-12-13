import { useI18n } from '../lib/i18n';
import { Heading } from './Section';

const ICONS = [
  <path key="a" d="M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 7.5L20 18M8.6 16.5L20 6" />,
  <path key="b" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />,
  <path key="c" d="M8 3h8l1 5-5 4-5-4 1-5zM12 12v9M8 21h8" />,
];

export function Services() {
  const { t } = useI18n();
  const items: { title: string; text: string }[] = t('services.items');
  return (
    <section id="services" className="section sheet">
      <div className="wrap">
        <Heading eyebrow={t('services.eyebrow')} title={t('services.title')} sub={t('services.sub')} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <article key={it.title} data-reveal data-delay={i * 0.1} className="card group flex flex-col p-8 transition-transform duration-500 hover:-translate-y-1.5">
              <span className="grid h-14 w-14 place-items-center rounded-2xl text-[var(--accent)]" style={{ background: 'var(--surface-2)' }}>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg>
              </span>
              <h3 className="display mt-8 text-3xl">{it.title}</h3>
              <p className="mt-4 text-muted">{it.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
