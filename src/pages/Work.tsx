import {useMemo, useState} from 'react';
import {asset, categories, type CategoryKey, works} from '../content';
import {Lightbox, Reveal, WorkCard, catLabel, navigate, useRoute} from '../ui';

const isKey = (v: string | null): v is CategoryKey | 'all' =>
  !!v && categories.some((c) => c.key === v);

export function Work() {
  const route = useRoute();
  const active: CategoryKey | 'all' = isKey(route.query.get('c')) ? (route.query.get('c') as CategoryKey) : 'all';
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(() => (active === 'all' ? works : works.filter((w) => w.cat === active)), [active]);
  const grid = filtered.filter((w) => !w.long);
  const long = filtered.filter((w) => w.long);
  const order = [...grid, ...long];

  return (
    <div className="shell pt-[clamp(40px,7vh,84px)]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="eyebrow">作品 / Work</span>
          <h1 className="mt-4 font-serif-zh text-[clamp(34px,4.4vw,56px)] leading-[1.06] font-semibold">
            51 件，按系列排。
          </h1>
          <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-mute">
            界面、器物、香氛、海报与道具，五个系列。统一网格看缩略，长图单独一组保留原始比例；点开任意一件可以左右翻看。
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
          Index 01—51 · 5 Series
        </p>
      </div>

      <div className="sticky top-14 z-30 -mx-5 mt-10 border-y border-line bg-page/85 px-5 py-3 backdrop-blur-md md:top-16">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => {
            const n = c.key === 'all' ? works.length : works.filter((w) => w.cat === c.key).length;
            const on = c.key === active;
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={on}
                onClick={() => navigate(c.key === 'all' ? '/work' : `/work?c=${c.key}`)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors md:gap-2 md:px-3.5 md:py-2 md:text-[12px] ${
                  on ? 'bg-ink text-page' : 'border border-line text-ink hover:bg-panel'
                }`}
              >
                {c.label}
                <span className={`font-mono text-[10px] ${on ? 'text-page/60' : 'text-mute'}`}>{n}</span>
              </button>
            );
          })}
          <span className="ml-auto hidden text-[11px] tracking-[0.06em] text-mute md:block">
            当前 {filtered.length} 件
          </span>
        </div>
      </div>

      {filtered.length === 0 && <p className="py-24 text-center text-[14px] text-mute">这个分类还没有作品。</p>}

      <div className="mt-10 grid items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((work, i) => (
          <Reveal key={work.slug} delay={(i % 3) * 50}>
            <WorkCard
              work={work}
              index={String(works.findIndex((w) => w.slug === work.slug) + 1).padStart(2, '0')}
              onOpen={(w) => setOpen(order.findIndex((it) => it.slug === w.slug))}
            />
          </Reveal>
        ))}
      </div>

      {long.length > 0 && (
        <div className="mt-20 pb-24">
          <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-6">
            <h2 className="font-serif-zh text-[clamp(22px,2.4vw,30px)] font-semibold">长图与大幅</h2>
            <p className="text-[11px] uppercase tracking-[0.08em] text-mute">三折页 / 票券 / 画册 · 保留原始比例</p>
          </div>
          <div className="mt-7 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {long.map((work, i) => (
              <Reveal key={work.slug} delay={(i % 2) * 60}>
                <button
                  type="button"
                  onClick={() => setOpen(order.findIndex((it) => it.slug === work.slug))}
                  className="group block w-full text-left"
                  aria-label={`查看 ${work.name} 大图`}
                >
                  <div className="flex aspect-[2/1] w-full items-center justify-center overflow-hidden border border-line bg-panel p-3">
                    <img
                      src={asset(`/works/t/${work.slug}.webp`)}
                      alt={`${work.name} — ${catLabel(work.cat)}`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain shadow-[0_10px_30px_rgba(18,20,27,.10)]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[16px] font-bold">{work.name}</h3>
                    <span className="text-[10px] uppercase tracking-[0.08em] text-mute">{catLabel(work.cat)}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {open !== null && (
        <Lightbox
          items={order.map((w) => ({
            src: asset(`/works/f/${w.slug}.webp`),
            name: w.name,
            sub: `${catLabel(w.cat)} · ${w.sub ?? ''}`,
            note: `${w.blurb}　角色：${w.role}`,
          }))}
          index={open}
          onClose={() => setOpen(null)}
          onIndex={setOpen}
        />
      )}
    </div>
  );
}

