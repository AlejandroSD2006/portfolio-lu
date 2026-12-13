import { useEffect, useState } from 'react';
import { useI18n, type Lang } from '../lib/i18n';
import { scrollToId } from '../lib/motion';
import { ThemeToggle } from './ThemeToggle';

const LINKS = ['about', 'brands', 'services', 'gallery', 'videos', 'contact'] as const;

export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); scrollToId(id); };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav aria-label="Main" className="mx-auto flex max-w-[78rem] items-center justify-between gap-2 rounded-full border border-line py-2 pl-5 pr-2 backdrop-blur-xl transition-shadow"
        style={{ background: 'var(--nav-bg)', boxShadow: scrolled ? 'var(--shadow-nav)' : 'none' }}>
        <a href="#top" onClick={go('top')} className="display text-xl no-underline" aria-label="xiromakeup">xiro<em>makeup</em></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l}><a href={`#${l}`} onClick={go(l)} className="rounded-full px-3.5 py-2 text-sm font-medium text-muted no-underline transition-colors hover:text-ink">{t(`nav.${l}`)}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={t('nav.lang')} className="flex rounded-full border border-line p-0.5 text-xs font-semibold">
            {(['en', 'es'] as Lang[]).map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}
                className={`min-h-9 min-w-9 rounded-full px-2.5 uppercase transition-colors ${lang === l ? 'bg-[var(--btn-bg)] text-[var(--btn-text)]' : 'text-muted hover:text-ink'}`}>{l}</button>
            ))}
          </div>
          <ThemeToggle />
          <a href="#contact" onClick={go('contact')} className="btn btn-primary hidden !min-h-11 !py-2 no-underline sm:inline-flex">{t('nav.book')}</a>
          <button type="button" aria-label={t('nav.menu')} aria-expanded={open} onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden">
            <span className="block h-0.5 w-5 bg-current transition-transform" style={{ boxShadow: open ? 'none' : '0 6px 0 currentColor, 0 -6px 0 currentColor', transform: open ? 'rotate(45deg)' : 'none' }} />
            {open && <span className="absolute block h-0.5 w-5 -rotate-45 bg-current" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="card mx-auto mt-2 max-w-[78rem] p-3 lg:hidden" style={{ background: 'var(--overlay)', backdropFilter: 'blur(20px)' }}>
          <ul className="grid gap-1">
            {LINKS.map((l) => (
              <li key={l}><a href={`#${l}`} onClick={go(l)} className="block rounded-2xl px-4 py-3 text-lg font-medium no-underline hover:bg-surface2">{t(`nav.${l}`)}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
