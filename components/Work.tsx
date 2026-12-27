"use client";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { flagship, projects, type Project } from "@/lib/content";
import { clamp, lerp, reduced, trackProgress } from "@/lib/util";
import { play } from "@/lib/sound";
import { Arrow, Art, Browser, Pic, Rise, Seam } from "./bits";

export const caseHref = (slug: string) => (process.env.NEXT_PUBLIC_PREVIEW ? "#work" : `/work/${slug}`);
type Open = (p: Project, e: MouseEvent) => void;

function Flagship({ sec, open }: { sec: RefObject<HTMLDivElement | null>; open: Open }) {
  const frame = useRef<HTMLDivElement>(null), long = useRef<HTMLDivElement>(null), view = useRef<HTMLDivElement>(null), phone = useRef<HTMLDivElement>(null), title = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const p = projects[0];
  useEffect(() => {
    let cur = 0; const still = reduced();
    return trackProgress(sec.current!, t => {
      const enter = clamp(1 - sec.current!.getBoundingClientRect().top / (innerHeight * 0.6)), s = clamp((t - 0.05) / 0.85) * (flagship.length - 1), i = Math.min(flagship.length - 1, Math.round(s));
      if (i !== cur) { cur = i; setStep(i); play(i * 2, 0.08); }
      const a = Math.floor(s), e = clamp((s - a - 0.2) / 0.6), k = e * e * (3 - 2 * e);
      const y = lerp(flagship[a].y, flagship[Math.min(a + 1, flagship.length - 1)].y, k);
      long.current!.style.transform = `translate3d(0,${-y * Math.max(0, long.current!.offsetHeight - view.current!.clientHeight)}px,0)`;
      if (still) return;
      const o = 1 - Math.pow(1 - enter, 3);
      frame.current!.style.transform = `perspective(1600px) translate3d(0,${lerp(16, 0, o)}vh,0) rotateX(${lerp(30, 0, o)}deg) rotateY(${lerp(0, 5 - t * 10, o)}deg) scale(${lerp(0.82, 1, o)})`;
      title.current!.style.setProperty("--ts", lerp(60, innerWidth < 960 ? 66 : innerHeight < 740 ? 108 : 85, o).toFixed(1) + "%");
      phone.current!.style.opacity = t > 0.7 ? "1" : "0"; phone.current!.style.transform = `translate3d(0,${lerp(130, 0, clamp((t - 0.72) / 0.16))}%,0) rotate(${lerp(18, 5, clamp((t - 0.72) / 0.2))}deg)`;
    });
  }, [sec]);
  return (
    <div ref={sec} className="relative h-[300vh] bg-rani text-malai">
      <div className="flag">
        <h3 ref={title} className="d flag-name" style={{ fontStretch: "var(--ts, 60%)" }}>UPSC Radio</h3>
        <div className="flag-grid">
          <div className="relative">
            <div ref={frame} className="origin-top will-change-transform">
              <Browser url={p.url}>
                <div ref={view} className="flag-view">
                  <div ref={long} className="will-change-transform"><Pic shot={p.shots[0]} /></div>
                  <div className="absolute inset-0 bg-white transition-[clip-path] duration-700 ease-in-out" style={{ clipPath: step === 3 ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}><Pic shot={p.shots[1]} /></div>
                </div>
              </Browser>
            </div>
            <div ref={phone} className="phone flag-phone" style={{ transform: "translateY(130%)", opacity: 0 }}><Pic shot={p.shots[2]} /></div>
          </div>
          <div className="flag-words">
            <ol className="grid">
              {flagship.map((f, i) => (
                <li key={f.title} className="col-start-1 row-start-1 transition-[opacity,translate] duration-500" style={{ opacity: i === step ? 1 : 0, translate: i === step ? "0 0" : i < step ? "0 -24px" : "0 24px", pointerEvents: i === step ? "auto" : "none" }}>
                  <h4 className="d h3">{f.title}</h4><p>{f.text}</p>
                </li>
              ))}
            </ol>
            <div className="pair">
              <a className="btn btn-light" href={caseHref(p.slug)} onClick={e => open(p, e)}>Read the project</a>
              <a className="btn" href={p.url} target="_blank" rel="noreferrer" style={{ background: "#a90a59" }}>Visit the site</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One website. What it is on the left, what it looks like on the right. While it is still waiting at the edge, pressing it brings it forward. */
function Panel({ p, here, open, bring }: { p: Project; here: boolean; open: Open; bring: () => void }) {
  const [desk, , phone] = p.shots;
  return (
    <article className={`site group bg-c-${p.bg} fg-${p.fg}`} data-cursor={here ? undefined : "See this one"}>
      <div className="site-words">
        <p className="font-semibold">{p.kind}</p>
        <h3 className="d site-name">{p.name}</h3>
        <p className="site-intro">{p.intro}</p>
        <div className="pair">
          <a className="btn btn-dark site-link" href={caseHref(p.slug)} aria-label={`Read the project, ${p.name}`} onClick={e => { if (here || !wide()) return open(p, e); e.preventDefault(); bring(); }}>Read the project</a>
          <a className="btn btn-light relative z-10" href={p.url} aria-label={`Visit the ${p.name} website`} target="_blank" rel="noreferrer">Visit the site</a>
        </div>
      </div>
      {desk
        ? <div className="site-shots"><div data-par="-46"><div className="site-desk"><Browser url={p.url}><Pic shot={desk} /></Browser></div></div>{phone && <div data-par="60" className="site-phone"><div className="phone"><Pic shot={phone} /></div></div>}</div>
        : <div className="site-shots"><Art name={p.art} className="h-full w-full" /></div>}
    </article>
  );
}

const Names = ({ p }: { p: Project }) => <><span className="hide-sm">{p.name}</span><span className="lg:hidden">{p.short}</span></>;
const wide = () => matchMedia("(min-width: 60rem)").matches;
const ease = (f: number) => { const k = clamp((f - 0.2) / 0.6); return k * k * (3 - 2 * k); };

export default function Work({ open }: { open: Open }) {
  const flag = useRef<HTMLDivElement>(null), row = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null), now = useRef(0);
  const [at, setAt] = useState(0);
  const side = projects.slice(1), last = projects.length - 1;

  /** Takes you straight to one website. The first is the big one, the others stand side by side. */
  const go = useCallback((i: number) => {
    if (i < 0 || i > last) return;
    const top = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY, r = row.current!; play(i * 2, 0.1);
    if (i === 0) return scrollTo({ top: top(flag.current!) + (flag.current!.offsetHeight - innerHeight) * 0.03 });
    if (wide()) return scrollTo({ top: top(r) + ((i - 1) / (last - 1)) * (r.offsetHeight - innerHeight) });
    const t = track.current!, there = Math.abs(r.getBoundingClientRect().top) < innerHeight * 0.5;
    scrollTo({ top: top(r) + r.offsetHeight - innerHeight + 60 });
    t.scrollTo({ left: (t.children[i - 1] as HTMLElement).offsetLeft, behavior: there && !reduced() ? "smooth" : "instant" });
  }, [last]);

  useEffect(() => {
    const t = track.current!, r = row.current!, b = bar.current!, par = [...t.querySelectorAll<HTMLElement>("[data-par]")]; let queued = false;
    const run = () => {
      queued = false;
      // how far the row has come up to the place where it rests, just above the bar
      const box = r.getBoundingClientRect(), big = wide(), come = clamp(1 - (box.top - Math.max(0, innerHeight - 60 - box.height) - 30) / (innerHeight * 0.6)); let x = come;
      if (big) { // each website rests for a while, then gives way to the next
        const s = clamp(-box.top / Math.max(1, box.height - innerHeight)) * (last - 1), a = Math.min(last - 2, Math.floor(s)), p = a + ease(s - a);
        t.style.transform = `translate3d(${((-p / (last - 1)) * (t.scrollWidth - innerWidth)).toFixed(1)}px,0,0)`; if (box.top <= 0) x = 1 + p;
      } else { t.style.transform = ""; x = come * (1 + clamp(t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)) * (last - 1)); }
      if (!reduced()) par.forEach(n => { const q = n.parentElement!.getBoundingClientRect(); n.style.transform = `translate3d(${(((q.left + q.width / 2 - innerWidth / 2) / innerWidth) * +n.dataset.par!).toFixed(1)}px,0,0)`; });
      const names = b.querySelectorAll<HTMLElement>(".switch-names > :first-child > li"), i = Math.min(last - 1, Math.floor(x)), f = x - i, m = names[i], n = names[i + 1];
      b.style.setProperty("--x", lerp(m.offsetLeft, n.offsetLeft, f).toFixed(1) + "px"); b.style.setProperty("--w", lerp(m.offsetWidth, n.offsetWidth, f).toFixed(1) + "px");
      const k = Math.round(x); if (k !== now.current) { now.current = k; setAt(k); }
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    // a sideways swipe on a trackpad moves the row, as people expect
    const swipe = (e: WheelEvent) => { if (!wide() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); scrollBy({ top: e.deltaX, behavior: "instant" }); };
    const keys = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest("input, textarea, dialog")) return;
      const box = b.parentElement!.getBoundingClientRect(); if (box.top > innerHeight * 0.4 || box.bottom < innerHeight * 0.6) return; e.preventDefault(); go(now.current + d);
    };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); addEventListener("keydown", keys); t.addEventListener("scroll", on, { passive: true }); r.addEventListener("wheel", swipe, { passive: false });
    document.fonts.ready.then(on); run();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { b.classList.add("hello"); io.disconnect(); } }, { rootMargin: "-90px 0px" }); io.observe(b);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); removeEventListener("keydown", keys); t.removeEventListener("scroll", on); r.removeEventListener("wheel", swipe); };
  }, [go, last]);

  return (
    <section id="work" className="relative">
      <div className="relative bg-malai pb-(--out) pt-(--air)">
        <div className="wrap grid items-end gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Rise className="d h2">Websites with somewhere to go</Rise>
          <p className="max-w-[26rem] text-[19px] lg:pb-3">Here are all four. Press one to jump to it, or keep scrolling to see them one by one.</p>
        </div>
        <ol className="wrap glance">
          {projects.map((p, i) => (
            <li key={p.slug}><button onClick={() => go(i)} aria-label={`Go to ${p.name}`} className={`bg-c-${p.bg} fg-${p.fg}`}>
              <span className="glance-shot"><Pic shot={p.shots[0]} /></span>
              <span className="glance-name"><b className="d">{p.name}</b><Arrow to="down" /></span>
            </button></li>
          ))}
        </ol>
        <Seam color="rani" />
      </div>
      <div className="relative">
        <Flagship sec={flag} open={open} />
        <div ref={row} data-gallery className="relative bg-jamun lg:h-[240vh]">
          <div className="overflow-clip lg:sticky lg:top-0 lg:h-[calc(100svh-var(--bar))]">
            <div ref={track} className="sites-row">
              {side.map((p, i) => <div key={p.slug} className="site-slot" onFocus={e => { if (e.target.matches(":focus-visible") && now.current !== i + 1) go(i + 1); }}><Panel p={p} open={open} here={at === i + 1} bring={() => go(i + 1)} /></div>)}
            </div>
          </div>
        </div>
        <nav ref={bar} aria-label="Move between websites" className="switch">
          <button className="switch-step" onClick={() => go(at - 1)} disabled={at === 0} aria-label={at ? `Previous website, ${projects[at - 1].name}` : "Previous website"}><Arrow to="left" /></button>
          <div className="switch-names">
            <ol>{projects.map((p, i) => <li key={p.slug}><button aria-label={p.name} aria-current={i === at ? "true" : undefined} onClick={() => go(i)}><Names p={p} /></button></li>)}</ol>
            <ol aria-hidden className="switch-lit">{projects.map(p => <li key={p.slug}><span><Names p={p} /></span></li>)}</ol>
          </div>
          <button className="switch-step" data-go={at < last || undefined} onClick={() => go(at + 1)} disabled={at === last} aria-label={at < last ? `Next website, ${projects[at + 1].name}` : "Next website"}><Arrow /></button>
        </nav>
      </div>
    </section>
  );
}
