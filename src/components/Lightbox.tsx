import { useEffect, useRef } from 'react';
import { useI18n } from '../lib/i18n';
import { lenis } from '../lib/motion';
import { Picture, type Photo } from './Picture';

type Props = { list: Photo[]; index: number; onIndex: (i: number) => void; onClose: () => void };

export function Lightbox({ list, index, onIndex, onClose }: Props) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const p = list[index];
  const n = list.length;
  const go = (d: number) => onIndex((index + d + n) % n);

  useEffect(() => {
    const d = ref.current!;
    const prevFocus = document.activeElement as HTMLElement | null;
    d.showModal(); lenis?.stop(); document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => { d.close(); lenis?.start(); document.documentElement.style.overflow = ''; prevFocus?.focus(); };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });

  // Fotos de la misma modelo/sesión
  const siblings = list.map((x, i) => ({ x, i })).filter(({ x }) => x.look === p.look);
  const touch = useRef(0);

  return (
    <dialog ref={ref} aria-label={p.alt.en} onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); }}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-ink backdrop:bg-transparent">
      <div className="flex h-full flex-col items-center justify-center gap-4 p-4 backdrop-blur-xl" style={{ background: 'var(--overlay)' }}>
        <div className="flex w-full max-w-5xl items-center justify-between">
          <span className="eyebrow">{index + 1} {t('gallery.count')} {n}</span>
          <button ref={closeBtn} type="button" onClick={onClose} className="btn btn-ghost !min-h-11 !py-2">{t('gallery.close')}</button>
        </div>
        <div className="relative flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
          <button type="button" aria-label={t('gallery.prev')} onClick={() => go(-1)} className="btn btn-ghost absolute left-0 z-10 !min-h-12 !w-12 !p-0 backdrop-blur" style={{ background: 'var(--nav-bg)' }}>‹</button>
          <Picture key={p.id} photo={p} sizes="90vw" className="max-h-full w-auto max-w-full rounded-3xl object-contain" style={{ boxShadow: 'var(--shadow-card)', maxHeight: 'calc(100dvh - 12rem)' }} />
          <button type="button" aria-label={t('gallery.next')} onClick={() => go(1)} className="btn btn-ghost absolute right-0 z-10 !min-h-12 !w-12 !p-0 backdrop-blur" style={{ background: 'var(--nav-bg)' }}>›</button>
        </div>
        <p className="max-w-xl text-center text-sm text-muted"><LangAlt photo={p} /></p>
        {siblings.length > 1 && (
          <div className="flex items-center gap-3" aria-label={t('gallery.sameLook')}>
            <span className="eyebrow hidden sm:block">{t('gallery.sameLook')}</span>
            {siblings.map(({ x, i }) => (
              <button key={x.id} type="button" onClick={() => onIndex(i)} aria-current={i === index} aria-label={x.alt.en}
                className={`h-14 w-11 overflow-hidden rounded-lg border-2 ${i === index ? 'border-[var(--accent)]' : 'border-transparent opacity-70'}`}>
                <img src={`/img/${x.id}-480.webp`} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

function LangAlt({ photo }: { photo: Photo }) {
  const { lang } = useI18n();
  return <>{photo.alt[lang]}</>;
}
