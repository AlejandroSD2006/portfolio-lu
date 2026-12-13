import { useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { CONTACT } from '../data/contact';
import { Heading } from './Section';

type ReelProps = { src: string; poster: string; label: string; className: string };

function Reel({ src, poster, label, className }: ReelProps) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current!;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <figure data-reveal className={`card relative overflow-hidden !rounded-[1.75rem] ${className}`}>
      <video ref={ref} src={src} poster={poster} preload="none" playsInline loop controls={playing}
        aria-label={label} onEnded={() => setPlaying(false)} className="h-full w-full object-cover" />
      {!playing && (
        <button type="button" onClick={toggle} aria-label={`${t('videos.play')}: ${label}`} className="group absolute inset-0 grid place-items-center">
          <span className="grid h-20 w-20 place-items-center rounded-full backdrop-blur-md transition-transform duration-300 group-hover:scale-110" style={{ background: 'var(--nav-bg)', boxShadow: '0 0 60px var(--glow-a)' }}>
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
        </button>
      )}
    </figure>
  );
}

export function Videos() {
  const { t } = useI18n();
  return (
    <section id="videos" className="section sheet relative overflow-hidden">
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: 'var(--glow-a)', opacity: 0.4 }} />
      <div className="wrap relative flex flex-col items-center text-center">
        <Heading eyebrow={t('videos.eyebrow')} title={t('videos.title')} sub={t('videos.sub')} center />
        {/* Un reel vertical y otro horizontal, a la misma altura en escritorio */}
        <div className="mt-14 flex w-full flex-col items-center justify-center gap-6 lg:flex-row">
          <Reel src="/video/reel-1.mp4" poster="/video/reel-1-poster.webp" label={t('videos.reel1')} className="aspect-[9/16] w-[min(100%,20rem)] lg:h-[min(30rem,36vw)] lg:w-auto" />
          <Reel src="/video/reel-2.mp4" poster="/video/reel-2-poster.webp" label={t('videos.reel2')} className="aspect-[16/9] w-full max-w-3xl lg:h-[min(30rem,36vw)] lg:w-auto lg:max-w-none" />
        </div>
        <a data-reveal href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-10 no-underline">{t('videos.follow')} ↗</a>
      </div>
    </section>
  );
}
