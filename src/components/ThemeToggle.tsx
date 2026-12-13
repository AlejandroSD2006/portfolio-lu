import { useRef } from 'react';
import { useTheme } from '../lib/theme';
import { useI18n } from '../lib/i18n';

/** Sol/luna con morph: la máscara desliza un círculo que "muerde" el sol y los rayos se encogen. */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const ref = useRef<HTMLButtonElement>(null);
  const dark = theme === 'dark';
  return (
    <button
      ref={ref} type="button" aria-label={t('nav.theme')} aria-pressed={dark}
      onClick={() => {
        const r = ref.current!.getBoundingClientRect();
        toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface2"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <mask id="moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <circle cx={dark ? 16 : 30} cy={dark ? 8 : 0} r="6.5" fill="#000" style={{ transition: 'cx .6s cubic-bezier(.65,0,.25,1), cy .6s cubic-bezier(.65,0,.25,1)' }} />
        </mask>
        <circle cx="12" cy="12" r={dark ? 8 : 4.6} mask="url(#moon-mask)" fill="currentColor" stroke="none" style={{ transition: 'r .6s cubic-bezier(.65,0,.25,1)' }} />
        <g style={{ transformOrigin: '12px 12px', transform: dark ? 'rotate(60deg) scale(.2)' : 'rotate(0) scale(1)', opacity: dark ? 0 : 1, transition: 'transform .6s cubic-bezier(.65,0,.25,1), opacity .4s' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.6" x2="12" y2="4.6" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
