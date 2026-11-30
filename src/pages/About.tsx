import {about, faces, links, person} from '../content';
import {ContactCta, ExperienceList} from './Home';
import {Reveal} from '../ui';

const DOTS = 5;

export function About() {
  return (
    <>
      <div className="shell pt-[clamp(40px,7vh,84px)]">
        <span className="eyebrow">关于 / About</span>
        <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="font-serif-zh text-[clamp(38px,5vw,68px)] leading-[1.02] font-semibold">关于我</h1>
          <p className="max-w-[38ch] text-[13px] leading-relaxed text-mute md:text-right">
            简历上写不下的部分：怎么做、为什么这么做、以及现在还差什么。
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
          <Reveal>
            <figure>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-disc">
                <img
                  src={faces.base.src}
                  alt="胡灿的 3D 卡通形象"
                  className="absolute inset-x-0 bottom-0 h-[112%] w-full object-contain object-bottom"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[11px] text-mute">
                <span>胡灿 · 2026</span>
                <span className="font-mono">PORTRAIT / 3D</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="space-y-8">
            <Reveal>
              <p className="text-[16.5px] leading-[1.9]">{about.intro}</p>
            </Reveal>

            <Reveal delay={60}>
              <div>
                <div className="flex items-baseline justify-between border-b border-line pb-3">
                  <h2 className="text-[11px] uppercase tracking-[0.1em] text-mute">技能 / Skills</h2>
                  <span className="text-[10px] text-mute">熟练 · 掌握</span>
                </div>
                <ul>
                  {about.skills.map((s) => {
                    const filled = s.level === '熟练' ? 5 : 3;
                    return (
                      <li key={s.name} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-3.5">
                        <div className="min-w-0">
                          <p className="font-display text-[14px] font-bold leading-tight">{s.name}</p>
                          <p className="mt-0.5 truncate text-[11.5px] text-mute">{s.note}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex gap-1" aria-label={s.level}>
                            {Array.from({length: DOTS}).map((_, i) => (
                              <span
                                key={i}
                                className={`h-1 w-3 ${i < filled ? 'bg-ink' : 'bg-line'}`}
                                aria-hidden
                              />
                            ))}
                          </span>
                          <span className="w-8 text-right text-[11px] text-mute">{s.level}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <section className="section mt-6">
          <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-14">
            <div>
              <span className="eyebrow">教育与荣誉</span>
              <h2 className="mt-4 font-serif-zh text-[clamp(26px,2.8vw,36px)] leading-tight font-semibold">一路做下来的事</h2>
            </div>
            <div>
              <ExperienceList />
            </div>
          </div>
        </section>

        <section className="grid gap-6 border-t border-line py-12 md:grid-cols-[260px_1fr] md:gap-14">
          <div>
            <span className="eyebrow">团队</span>
            <h2 className="mt-4 font-serif-zh text-[clamp(26px,2.8vw,36px)] leading-tight font-semibold">50 余人，怎么带</h2>
          </div>
          <div className="space-y-4">
            <p className="max-w-[66ch] text-[15px] leading-[1.9]">{about.team}</p>
            <p className="text-[13px] leading-relaxed text-mute">
              找工作这件事，我更希望被当成一个能把手上的活交付出来的人：给需求、给时间、给一个能打样的文件。
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-4 border-t border-line py-8 text-[12px]">
          <a href={links.resume} download={links.resumeName} className="link-u font-semibold">
            下载简历 PDF ↓
          </a>
          <span className="text-mute">·</span>
          <a href={links.email} className="link-u font-semibold">
            {person.email}
          </a>
          <span className="text-mute">·</span>
          <span className="text-mute">{person.location}</span>
        </div>
      </div>

      <section className="section border-t border-line">
        <ContactCta />
      </section>
    </>
  );
}
