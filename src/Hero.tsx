import {useCallback, useRef, useState} from 'react';
import {bio, faces, faceZh, honors, links, person} from './content';
import {FaceCanvas, type Mood} from './face/FaceCanvas';
import {useFitHeadline} from './hooks';

const DISC = '#2f4bf0';

function MoodMeter({mood}: {mood: Mood}) {
  const p = mood.patience;
  const zh = faceZh[faces[mood.face].mood] ?? '放松';
  return (
    <div className="w-full max-w-[380px] space-y-3" aria-live="polite">
      <div className="flex items-baseline justify-between text-micro uppercase">
        <span className="text-mute">当前表情 / Mood</span>
        <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-ink normal-case">{zh}</span>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-micro uppercase text-mute">
          <span>耐心 / Patience</span>
          <span className="tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{width: `${p}%`, background: `color-mix(in oklab, var(--disc) ${p}%, #e8412c)`}}
          />
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = links.email;
    }
  };
  return (
    <div className="w-full max-w-[380px] space-y-3 md:text-right">
      <p className="text-micro uppercase text-mute">投递与合作 / Contact</p>
      <button type="button" onClick={copy} className="group inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-[-0.01em]">
        {person.email}
        <svg viewBox="0 0 16 16" className="size-3.5 text-mute" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3">
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.2" />
          <path d="M10.5 5.5V3.2A1.2 1.2 0 009.3 2H3.2A1.2 1.2 0 002 3.2v6.1A1.2 1.2 0 003.2 1.2h2.3" />
        </svg>
      </button>
      <p className="text-[11px] text-mute transition-opacity" aria-live="polite">
        {copied ? '已复制到剪贴板' : '点一下复制邮箱'}
      </p>
      <a
        href={links.resume}
        download={links.resumeName}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-ui font-semibold uppercase tracking-[0.08em] text-page transition-transform active:scale-95"
      >
        下载简历 PDF ↓
      </a>
    </div>
  );
}

export function Hero({onMood}: {onMood: (m: Mood) => void}) {
  const title = useFitHeadline<HTMLHeadingElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>({face: 'base', patience: 100, pulls: 0});
  const report = useCallback(
    (m: Mood) => {
      setMood(m);
      onMood(m);
    },
    [onMood],
  );

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-10rem)] flex-col overflow-x-clip">
        <div className="relative flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(16px,4vh,44px)] text-center">
          <h1 ref={title} className="headline relative z-0 inline-block text-[19vw] md:whitespace-nowrap">
            <span className="block md:inline">Hey, I’m </span>
            <span className="marker">{person.latin}</span>
          </h1>

          <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-10 md:grid-cols-2 text-left lg:grid-cols-[1fr_auto_1fr]">
            <div
              ref={stageRef}
              className="stage relative mx-auto aspect-square w-[min(100vw,560px)] md:col-span-2 lg:col-span-1 lg:order-2 md:w-[min(76vw,64svh)] lg:w-[min(46vw,62svh)]"
            >
              <p
                className={`hint absolute top-[9%] right-[11%] z-30 hidden rotate-6 font-serif-zh text-[clamp(16px,1.35vw,20px)] text-ink [text-shadow:0_0_10px_var(--page),0_0_2px_var(--page)] lg:block md:right-[-19%] md:[text-shadow:none] ${
                  mood.pulls ? 'translate-y-2 opacity-0' : ''
                }`}
              >
                拉一下我的脸
                <span className="mt-1 block text-[10px] tracking-[0.06em] text-mute">头发 / 脸颊 / 下巴 · 松手会弹回来</span>
                <svg viewBox="0 0 60 40" className="ml-8 mt-1 block h-8 w-12 -scale-x-100" fill="none" aria-hidden>
                  <path d="M4 4c18 2 34 12 44 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M40 31l8 4 1-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>

            <div className="relative z-10 max-w-[380px] space-y-3.5 pb-[clamp(16px,4vh,42px)] lg:order-1">
              <p className="flex items-start gap-2 text-[12px] leading-relaxed text-mute lg:hidden">
                <span aria-hidden className="text-[14px] leading-none text-ink">
                  ↑
                </span>
                拉一下我的脸：头发、脸颊、下巴，松手会弹回来。
              </p>
              <p className="text-micro uppercase text-mute">胡灿 HUCAN · 艺术设计在读</p>
              {bio.map((b, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'font-display text-[1.32em] font-bold leading-[1.25] tracking-[-0.015em]'
                      : 'text-lede leading-relaxed text-mute'
                  }
                >
                  {b}
                </p>
              ))}
              <p className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[12px] font-semibold">
                <a href="#/work" className="link-u">
                  看 51 件作品 →
                </a>
                <a href="#/about" className="link-u">
                  关于我
                </a>
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-8 pb-[clamp(16px,4vh,42px)] lg:order-3 md:items-end">
              <MoodMeter mood={mood} />
              <Contact />
            </div>
          </div>
        </div>

        <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={report} />
      </section>

      <div className="relative z-10 border-y border-line">
        <div className="shell flex items-stretch gap-6 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-[auto_repeat(5,1fr)] lg:items-center lg:gap-x-8 lg:overflow-visible">
          <span className="flex shrink-0 items-center text-micro uppercase text-mute">荣誉 / Honors</span>
          {honors.map((h) => (
            <div key={h.name} className="min-w-[176px] shrink-0 lg:min-w-0">
              <span className={`text-[10px] tabular-nums tracking-[0.06em] text-mute ${h.year.length > 4 ? 'font-mono' : 'font-wide'}`}>{h.year}</span>
              <p className="mt-1 text-[12.5px] font-semibold leading-snug">{h.name}</p>
              <p className="mt-0.5 text-[10px] leading-snug text-mute">{h.note}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}








