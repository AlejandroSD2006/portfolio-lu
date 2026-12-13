import { useI18n } from '../lib/i18n';
import { lenis } from '../lib/motion';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="sheet sheet-soft border-t border-line py-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
        <a href="#top" onClick={(e) => { e.preventDefault(); lenis ? lenis.scrollTo(0) : scrollTo(0, 0); }} className="font-semibold text-ink no-underline">{t('footer.top')} ↑</a>
      </div>
    </footer>
  );
}
