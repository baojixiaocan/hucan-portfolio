import {useEffect, useRef, useState, type ReactNode} from 'react';
import {asset, categories, type CategoryKey, type Work, dims} from './content';

/* ------------------------------------------------------------------ route */

export type Route = {path: string; query: URLSearchParams};

function read(): Route {
  const raw = window.location.hash.replace(/^#/, '');
  const [path, search = ''] = raw.split('?');
  return {path: path || '/', query: new URLSearchParams(search)};
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read);
  useEffect(() => {
    const onHash = () => setRoute(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export function navigate(to: string) {
  const next = `#${to}`;
  if (window.location.hash !== next) window.location.hash = to;
}

export const catLabel = (key: CategoryKey) => categories.find((c) => c.key === key)?.label ?? '';
export const catEn = (key: CategoryKey) => categories.find((c) => c.key === key)?.en ?? '';

/* ---------------------------------------------------------------- reveal */

export function Reveal({children, className = '', delay = 0}: {children: ReactNode; className?: string; delay?: number}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('on');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (delay) el.style.transitionDelay = `${delay}ms`;
        el.classList.add('on');
        io.disconnect();
      },
      {rootMargin: '0px 0px -10% 0px'},
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- section */

export function SectionHead({
  eyebrow,
  title,
  note,
  aside,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-4 font-serif-zh text-[clamp(30px,4vw,50px)] leading-[1.08] font-semibold tracking-[-0.01em]">
          {title}
        </h2>
        {note && <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-mute">{note}</p>}
      </div>
      {aside}
    </div>
  );
}

/* ------------------------------------------------------------------ card */

export function WorkCard({
  work,
  index,
  onOpen,
  size = 'md',
}: {
  work: Work;
  index?: string;
  onOpen: (w: Work) => void;
  size?: 'md' | 'sm';
}) {
  const href = work.project ? `#/p/${work.project}` : null;
  const body = (
    <>
      <div
        className="media relative w-full overflow-hidden bg-panel"
        style={{aspectRatio: work.long ? '16 / 10' : dims[work.slug] ? `${dims[work.slug][0]} / ${dims[work.slug][1]}` : '4 / 3'}}
      >
        <img
          src={asset(`/works/t/${work.slug}.webp`)}
          alt={`${work.name} — ${catLabel(work.cat)}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        {work.project && (
          <span className="absolute left-3 top-3 rounded-full bg-page/90 px-2.5 py-1 text-micro font-semibold uppercase tracking-[0.08em] text-ink backdrop-blur">
            案例
          </span>
        )}
        {index && (
          <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-[0.08em] text-white/85 mix-blend-difference">
            {index}
          </span>
        )}
      </div>
      <div className="pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className={`font-display font-bold tracking-[-0.015em] ${size === 'sm' ? 'text-[16px]' : 'text-[17px]'}`}>
            {work.name}
          </h3>
          <span className="shrink-0 text-micro uppercase tracking-[0.08em] text-mute">{catLabel(work.cat)}</span>
        </div>
        {size === 'md' && <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-mute">{work.blurb}</p>}
      </div>
    </>
  );

  return href ? (
    <a href={href} className="group block" aria-label={`${work.name} 项目页`}>
      {body}
      <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100">
        看项目 →
      </span>
    </a>
  ) : (
    <button type="button" onClick={() => onOpen(work)} className="group block w-full text-left" aria-label={`查看 ${work.name} 大图`}>
      {body}
    </button>
  );
}

/* --------------------------------------------------------------- lightbox */

export type LightItem = {src: string; name: string; sub?: string; note?: string};

export function Lightbox({items, index, onClose, onIndex}: {items: LightItem[]; index: number; onClose: () => void; onIndex: (i: number) => void}) {
  const touch = useRef<{x: number; y: number} | null>(null);
  const count = items.length;
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % count);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + count) % count);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, count, onClose, onIndex]);

  useEffect(() => {
    [items[(index + 1) % count], items[(index - 1 + count) % count]].forEach((it) => {
      const img = new Image();
      img.src = it.src;
    });
  }, [index, items, count]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[#0a0c11]/95 text-white backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) touch.current = {x: t.clientX, y: t.clientY};
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        const t = e.changedTouches[0];
        touch.current = null;
        if (!start || !t) return;
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          onIndex(dx < 0 ? (index + 1) % count : (index - 1 + count) % count);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="min-w-0">
          <p className="truncate font-display text-[16px] font-bold">{item.name}</p>
          {item.sub && <p className="mt-0.5 truncate text-[11px] uppercase tracking-[0.1em] text-white/45">{item.sub}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="font-mono text-[11px] tabular-nums text-white/55">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭大图"
            className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={onClose}>
        <img
          key={item.src}
          src={item.src}
          alt={item.name}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,.45)]"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="上一张"
              onClick={(e) => {
                e.stopPropagation();
                onIndex((index - 1 + count) % count);
              }}
              className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15 md:left-6"
            >
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 5l-6 5 6 5" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="下一张"
              onClick={(e) => {
                e.stopPropagation();
                onIndex((index + 1) % count);
              }}
              className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15 md:right-6"
            >
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M8 5l6 5-6 5" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>

      <div className="px-4 pb-5 pt-3 text-center text-[12px] text-white/50 md:px-8">{item.note || '点击遮罩或按 Esc 关闭'}</div>
    </div>
  );
}

