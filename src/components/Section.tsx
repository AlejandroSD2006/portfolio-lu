import type { ReactNode } from 'react';
export function Heading({ eyebrow, title, sub, center }: { eyebrow: string; title: ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p data-reveal className="eyebrow">{eyebrow}</p>
      <h2 data-reveal data-delay="0.08" className="display mt-4 text-[clamp(2.2rem,5.5vw,4.2rem)]">{title}</h2>
      {sub && <p data-reveal data-delay="0.16" className="mt-5 text-lg text-muted">{sub}</p>}
    </div>
  );
}
