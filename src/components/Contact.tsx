import { useI18n } from '../lib/i18n';
import { CONTACT } from '../data/contact';
import { Heading } from './Section';

const IG = <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5zM17.2 6.8h.01" />;
const WA = <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5L3 21zm6-12c0 4 3 6.5 6.2 6.8l1-1.6-2-1-1 .8c-1-.4-2-1.3-2.4-2.4l.8-1-.9-2z" />;
const MAIL = <path d="M3 6h18v12H3V6zm0 0l9 7 9-7" />;

export function Contact() {
  const { t } = useI18n();
  const rows = [
    { k: 'instagram', icon: IG, label: CONTACT.instagramHandle, href: CONTACT.instagram, ext: true },
    { k: 'whatsapp', icon: WA, label: CONTACT.whatsappDisplay, href: `https://wa.me/${CONTACT.whatsapp}`, ext: true },
    { k: 'email', icon: MAIL, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];
  return (
    <section id="contact" className="section sheet sheet-soft relative overflow-hidden">
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: 'var(--glow-a)', opacity: 0.32 }} />
      <div className="wrap relative">
        <Heading eyebrow={t('contact.eyebrow')} title={t('contact.title')} sub={t('contact.sub')} center />
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-3">
          {rows.map((r, i) => {
            const body = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-full text-[var(--accent)]" style={{ background: 'var(--surface-2)' }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{r.icon}</svg>
                </span>
                <span className="eyebrow mt-6">{t(`contact.${r.k}`)}</span>
                <span className={`mt-1 break-words text-lg font-semibold ${r.href ? '' : 'text-muted'}`}>{r.label}</span>
              </>
            );
            const cls = 'card flex flex-col items-start p-7 no-underline transition-transform duration-300';
            return r.href
              ? <a key={r.k} data-reveal data-delay={i * 0.08} href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} hover:-translate-y-1.5`}>{body}</a>
              : <div key={r.k} data-reveal data-delay={i * 0.08} className={`${cls} border-dashed`}>{body}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
