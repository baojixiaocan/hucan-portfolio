import {useState} from 'react';
import {projects, projectBySlug} from '../content';
import {Lightbox, Reveal, catEn, catLabel} from '../ui';

export function Project({slug}: {slug: string}) {
  const project = projectBySlug[slug];
  const [open, setOpen] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="shell py-32 text-center">
        <p className="text-[13px] uppercase tracking-[0.08em] text-mute">404</p>
        <h1 className="mt-3 font-serif-zh text-[36px]">这一页还没做。</h1>
        <a href="#/work" className="link-u mt-6 inline-block text-[13px] font-semibold">
          回到作品页 →
        </a>
      </div>
    );
  }

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const shots = [...project.process.map((s) => ({...s, group: '过程'})), ...project.result.map((s) => ({...s, group: '成果'}))];
  const openAt = (src: string) => setOpen(shots.findIndex((s) => s.src === src));

  return (
    <article className="shell pt-[clamp(28px,5vh,56px)]">
      <div className="flex items-center justify-between border-b border-line pb-4 text-[11px] uppercase tracking-[0.08em]">
        <a href="#/work" className="inline-flex items-center gap-2 text-mute transition-colors hover:text-ink">
          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 8H3M7 4l-4 4 4 4" />
          </svg>
          全部作品
        </a>
        <span className="font-mono text-mute">
          案例 {project.index} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <header className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.1em] text-mute">
            <span>{catLabel(project.cat)}</span>
            <span className="h-px w-6 bg-line" />
            <span>{project.period}</span>
          </div>
          <h1 className="mt-4 font-serif-zh text-[clamp(40px,5.6vw,82px)] leading-[0.98] font-semibold tracking-[-0.01em]">
            {project.name}
          </h1>
          <p className="mt-3 font-wide text-[12px] tracking-[0.14em] text-mute">{project.en}</p>
        </div>
        <p className="max-w-[420px] text-[15px] leading-[1.7] text-mute md:text-right">{project.lead}</p>
      </header>

      <Reveal className="mt-10">
        <figure className="overflow-hidden border border-line bg-panel">
          <img
            src={project.cover}
            alt={`${project.name} 封面`}
            className="h-auto w-full"
            loading="eager"
            decoding="async"
          />
        </figure>
        <figcaption className="mt-2 flex justify-between text-[11px] text-mute">
          <span>封面 · {project.name}</span>
          <span className="font-mono">{catEn(project.cat)}</span>
        </figcaption>
      </Reveal>

      <dl className="mt-12 grid gap-y-6 border-t border-line pt-6 md:grid-cols-[1.6fr_1fr_0.8fr] md:gap-x-8">
        <div>
          <dt className="text-[10px] uppercase tracking-[0.1em] text-mute">我的角色 / Role</dt>
          <dd className="mt-2 text-[14px] leading-relaxed">{project.role}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.1em] text-mute">工具 / Tools</dt>
          <dd className="mt-2 text-[14px] leading-relaxed">{project.tools}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.1em] text-mute">周期 / Period</dt>
          <dd className="mt-2 text-[14px] leading-relaxed">{project.period.replace(' · ', '，')}</dd>
        </div>
      </dl>

      <section className="mt-16 grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
        <h2 className="text-[11px] uppercase tracking-[0.1em] text-mute md:pt-1.5">概述 / Overview</h2>
        <p className="max-w-[68ch] text-[15.5px] leading-[1.9]">{project.overview}</p>
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-6">
          <h2 className="font-serif-zh text-[clamp(22px,2.4vw,30px)] font-semibold">{project.processTitle}</h2>
          <p className="max-w-[52ch] text-[12px] leading-relaxed text-mute md:text-right">{project.processNote}</p>
        </div>
        <div className="mt-7 grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
          {project.process.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 50}>
              <button type="button" onClick={() => openAt(shot.src)} className="group block w-full text-left">
                <div className="media w-full overflow-hidden border border-line bg-panel">
                  <img src={shot.src} alt={shot.cap} loading="lazy" decoding="async" className="h-auto w-full" />
                </div>
                <p className="mt-3 text-[12px] text-mute">
                  <span className="font-mono mr-2 text-ink/60">{String(i + 1).padStart(2, '0')}</span>
                  {shot.cap}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-6">
          <h2 className="font-serif-zh text-[clamp(22px,2.4vw,30px)] font-semibold">成果</h2>
          <p className="text-[11px] uppercase tracking-[0.08em] text-mute">点击任意一张看大图</p>
        </div>
        <div className="mt-7 space-y-6">
          <button type="button" onClick={() => openAt(project.result[0].src)} className="media block w-full overflow-hidden border border-line bg-panel">
            <img src={project.result[0].src} alt={project.result[0].cap} loading="lazy" decoding="async" className="h-auto w-full" />
          </button>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {project.result.slice(1).map((shot) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => openAt(shot.src)}
                className="group block text-left"
              >
                <div className="media w-full overflow-hidden border border-line bg-panel">
                  <img src={shot.src} alt={shot.cap} loading="lazy" decoding="async" className="h-auto w-full" />
                </div>
                <p className="mt-2 text-[12px] text-mute">{shot.cap}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 grid gap-6 border-t border-line pt-8 md:grid-cols-[220px_1fr] md:gap-12">
        <h2 className="text-[11px] uppercase tracking-[0.1em] text-mute md:pt-1.5">复盘 / Review</h2>
        <div>
          <p className="max-w-[62ch] font-serif-zh text-[clamp(19px,2.1vw,25px)] leading-[1.75]">{project.review}</p>
        </div>
      </section>

      <nav className="mt-20 mb-24 grid gap-px overflow-hidden border-y border-line md:grid-cols-2">
        <a href={`#/p/${prev.slug}`} className="group flex flex-col gap-2 border-b border-line py-7 pr-6 md:border-b-0 md:border-r">
          <span className="text-[10px] uppercase tracking-[0.1em] text-mute">上一件 / {prev.en}</span>
          <span className="font-serif-zh text-[26px] font-semibold transition-colors group-hover:text-disc">{prev.name}</span>
        </a>
        <a href={`#/p/${next.slug}`} className="group flex flex-col items-start gap-2 py-7 md:items-end md:pl-6">
          <span className="text-[10px] uppercase tracking-[0.1em] text-mute">下一件 / {next.en}</span>
          <span className="font-serif-zh text-[26px] font-semibold transition-colors group-hover:text-disc">{next.name}</span>
        </a>
      </nav>

      {open !== null && (
        <Lightbox
          items={shots.map((s) => ({src: s.src, name: `${project.name} · ${s.group}`, sub: s.cap}))}
          index={open}
          onClose={() => setOpen(null)}
          onIndex={setOpen}
        />
      )}
    </article>
  );
}
