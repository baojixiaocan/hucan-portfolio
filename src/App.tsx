import {useEffect, useRef} from 'react';
import {links, nav, person, asset} from './content';
import {About} from './pages/About';
import {Home} from './pages/Home';
import {Project} from './pages/Project';
import {Work} from './pages/Work';
import {useRoute} from './ui';
import {useTheme} from './hooks';

function Header({dark, onToggle}: {dark: boolean; onToggle: () => void}) {
  const {path} = useRoute();
  const isWork = path === '/work' || path.startsWith('/p/');
  const isAbout = path === '/about';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-md">
      <div className="shell flex h-14 items-center justify-between gap-3 md:h-16">
        <a href="#/" className="group flex shrink-0 items-center gap-2.5">
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-disc">
            <img src={asset('/faces/base.webp')} alt="" className="absolute top-[-64%] left-[-60%] w-[220%] max-w-none" />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-display text-[15px] font-black tracking-[-0.01em]">胡灿</span>
            <span className="hidden text-[10px] uppercase tracking-[0.12em] text-mute sm:inline">HUCAN</span>
          </span>
        </a>

        <nav aria-label="主导航" className="flex items-center gap-1.5 md:gap-2">
          {nav.map((l) => {
            const active = l.href === '#/work' ? isWork : l.href === '#/about' ? isAbout : false;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                  active ? 'bg-ink text-page' : 'text-ink hover:bg-panel'
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href={links.resume}
            download={links.resumeName}
            className="ml-1 inline-flex h-8 items-center gap-1.5 rounded-full border border-ink/25 px-3 text-[12px] font-semibold transition-colors hover:bg-ink hover:text-page"
          >
            简历
            <svg viewBox="0 0 16 16" className="size-3" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 2v8m0 0l-3-3m3 3l3-3M2.5 13.5h11" />
            </svg>
          </a>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={dark}
            aria-label={dark ? '切换浅色' : '切换深色'}
            className="ml-1 flex h-7 w-11 shrink-0 items-center rounded-full bg-sun p-1"
          >
            <span className={`size-5 rounded-full bg-ink transition-transform duration-300 ${dark ? 'translate-x-4' : ''}`} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-[19px] font-black tracking-[-0.01em]">
            胡灿 <span className="text-mute">HUCAN</span>
          </p>
          <p className="mt-2 text-[12px] text-mute">{person.role}</p>
          <a href={links.email} className="link-u mt-5 inline-block font-display text-[15px] font-bold">
            {person.email}
          </a>
        </div>
        <nav aria-label="页脚导航">
          <p className="text-[10px] uppercase tracking-[0.1em] text-mute">站点 / Site</p>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            <li>
              <a href="#/" className="link-u">首页</a>
            </li>
            <li>
              <a href="#/work" className="link-u">作品 51 件</a>
            </li>
            <li>
              <a href="#/about" className="link-u">关于</a>
            </li>
            <li>
              <a href={links.resume} download={links.resumeName} className="link-u">简历 PDF</a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-[10px] uppercase tracking-[0.1em] text-mute">坐标 / Where</p>
          <p className="mt-4 text-[13px] leading-relaxed">
            {person.location}
            <br />
            {person.school}
            <br />
            2027 年 7 月毕业
          </p>
        </div>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-[10px] uppercase tracking-[0.08em] text-mute">
        <span>© 2026 胡灿 · 个人作品集</span>
        <span className="hidden sm:inline">Product · Graphic · 3D — 江西 · 南昌</span>
        <button
          type="button"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
        >
          回到顶部
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M8 14V3m0 0l-4 4m4-4l4 4" />
          </svg>
        </button>
      </div>
    </footer>
  );
}

function NotFound() {
  return (
    <div className="shell py-32 text-center">
      <p className="font-mono text-[12px] tracking-[0.1em] text-mute">404</p>
      <h1 className="mt-4 font-serif-zh text-[clamp(30px,4vw,48px)] font-semibold">这一页还没做。</h1>
      <a href="#/" className="link-u mt-6 inline-block text-[13px] font-semibold">
        回首页 →
      </a>
    </div>
  );
}

export default function App() {
  const [dark, toggle] = useTheme();
  const route = useRoute();
  const prevPath = useRef(route.path);

  useEffect(() => {
    if (prevPath.current !== route.path) {
      window.scrollTo({top: 0, behavior: 'auto'});
      prevPath.current = route.path;
    }
  }, [route.path]);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': '胡灿 — 产品设计 / 平面 / 三维渲染',
      '/work': '作品 51 件 — 胡灿',
      '/about': '关于我 — 胡灿',
    };
    document.title = titles[route.path] ?? (route.path.startsWith('/p/') ? '案例 — 胡灿' : '胡灿 — 作品集');
  }, [route.path]);

  let view = <NotFound />;
  if (route.path === '/' || route.path === '') view = <Home />;
  else if (route.path === '/work') view = <Work />;
  else if (route.path.startsWith('/p/')) view = <Project slug={route.path.slice(3)} />;
  else if (route.path === '/about') view = <About />;

  return (
    <div className="flex min-h-[100svh] flex-col bg-page text-ink">
      <Header dark={dark} onToggle={toggle} />
      <main className="flex-1">{view}</main>
      <Footer />
    </div>
  );
}
