import {useState} from 'react';
import {asset, capabilities, experience, links, person, selected, worksBySlug} from '../content';
import {Hero} from '../Hero';
import {Lightbox, Reveal, SectionHead, WorkCard, catLabel} from '../ui';

export function ContactCta() {
  return (
    <div className="shell">
      <div className="flex flex-col gap-10 border-t border-line pt-10 md:flex-row md:items-end md:justify-between md:pt-14">
        <div>
          <span className="eyebrow">联系 / Contact</span>
          <h2 className="mt-5 font-serif-zh text-[clamp(32px,4.6vw,60px)] leading-[1.06] font-semibold">要不要一起做点东西？</h2>
          <a href={links.email} className="link-u mt-6 inline-block font-display text-[clamp(18px,2vw,26px)] font-bold tracking-[-0.01em]">
            {person.email}
          </a>
          <p className="mt-3 text-[13px] text-mute">
            {person.location} · {person.school} · 2027 年 7 月毕业
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pb-1">
          <a
            href={links.resume}
            download={links.resumeName}
            className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-ui font-semibold uppercase tracking-[0.08em] text-page transition-transform active:scale-95"
          >
            下载简历 PDF ↓
          </a>
          <a
            href="#/work"
            className="inline-flex h-11 items-center rounded-full border border-line px-6 text-ui font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-panel"
          >
            作品 51 件
          </a>
        </div>
      </div>
    </div>
  );
}

export function ExperienceList() {
  return (
    <ol>
      {experience.map((row, i) => (
        <Reveal key={row.what} delay={i * 40}>
          <li className="grid gap-2 border-t border-line py-6 md:grid-cols-[170px_1fr] md:gap-8">
            <span className="font-mono text-[11px] tracking-[0.04em] text-mute md:pt-1">{row.when}</span>
            <div>
              <p className="text-[15px] font-semibold leading-snug">{row.what}</p>
              <p className="mt-1.5 max-w-[62ch] text-[13px] leading-relaxed text-mute">{row.note}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function Home() {
  const items = selected.map((slug) => worksBySlug[slug]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <Hero onMood={() => {}} />

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="01 — Selected works"
            title="精选作品"
            note="六件，覆盖界面、器物、平面与渲染。带「案例」标记的进项目页，其余点开看大图。"
            aside={
              <a href="#/work" className="link-u text-[13px] font-semibold">
                全部 51 件 →
              </a>
            }
          />
          <div className="grid items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((work, i) => (
              <Reveal key={work.slug} delay={i * 60}>
                <WorkCard work={work} index={String(i + 1).padStart(2, '0')} onOpen={(w) => setOpen(items.findIndex((it) => it.slug === w.slug))} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell section">
          <SectionHead eyebrow="02 — What I do" title="能力矩阵" note="四件事，每件都能指出具体作品和具体分工，不写「熟练掌握」。" />
          <div className="grid gap-y-10 md:grid-cols-4 md:gap-x-8">
            {capabilities.map((c, i) => (
              <Reveal key={c.n} delay={i * 60}>
                <div className="border-t border-line pt-5">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-mute">{c.n}</span>
                  <h3 className="mt-3 font-serif-zh text-[23px] leading-tight font-semibold">{c.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-mute">{c.body}</p>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.1em] text-mute">{c.tag}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell section">
          <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-14">
            <SectionHead eyebrow="03 — Background" title="教育与经历" />
            <div>
              <ExperienceList />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <ContactCta />
      </section>

      {open !== null && (
        <Lightbox
          items={items.map((w) => ({src: asset(`/works/f/${w.slug}.webp`), name: w.name, sub: `${catLabel(w.cat)} · ${w.sub ?? ''}`, note: w.blurb}))}
          index={open}
          onClose={() => setOpen(null)}
          onIndex={setOpen}
        />
      )}
    </>
  );
}

