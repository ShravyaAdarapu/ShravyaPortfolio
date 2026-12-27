"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flagship, projects, type Project } from "@/lib/content";
import { clamp, lerp, reduced, trackProgress } from "@/lib/util";
import { play } from "@/lib/sound";
import { Art, Browser, Pic, Rise, Seam } from "./bits";

export const caseHref = (slug: string) => (process.env.NEXT_PUBLIC_PREVIEW ? "#work" : `/work/${slug}`);
type Open = (p: Project, e: MouseEvent) => void;

function Flagship({ open }: { open: Open }) {
  const sec = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null), long = useRef<HTMLDivElement>(null), view = useRef<HTMLDivElement>(null), phone = useRef<HTMLDivElement>(null), title = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const p = projects[0];
  useEffect(() => {
    let cur = 0; const still = reduced();
    return trackProgress(sec.current!, t => {
      const enter = clamp(t / 0.16), s = clamp((t - 0.14) / 0.8) * (flagship.length - 1) , i = Math.min(flagship.length - 1, Math.round(s));
      if (i !== cur) { cur = i; setStep(i); play(i * 2, 0.08); }
      const a = Math.floor(s), e = clamp((s - a - 0.2) / 0.6), k = e * e * (3 - 2 * e);
      const y = lerp(flagship[a].y, flagship[Math.min(a + 1, flagship.length - 1)].y, k);
      long.current!.style.transform = `translate3d(0,${-y * Math.max(0, long.current!.offsetHeight - view.current!.clientHeight)}px,0)`;
      if (still) return;
      const o = 1 - Math.pow(1 - enter, 3);
      frame.current!.style.transform = `perspective(1600px) translate3d(0,${lerp(38, 0, o)}vh,0) rotateX(${lerp(38, 0, o)}deg) rotateY(${lerp(0, 5 - t * 10, o)}deg) scale(${lerp(0.82, 1, o)})`;
      title.current!.style.setProperty("--ts", lerp(60, innerWidth < 960 ? 66 : 85, o).toFixed(1) + "%");
      phone.current!.style.opacity = t > 0.7 ? "1" : "0"; phone.current!.style.transform = `translate3d(0,${lerp(130, 0, clamp((t - 0.72) / 0.16))}%,0) rotate(${lerp(18, 5, clamp((t - 0.72) / 0.2))}deg)`;
    });
  }, []);
  return (
    <div ref={sec} className="relative h-[460vh] bg-rani text-malai">
      <div className="sticky top-0 flex h-[calc(100svh-var(--bar))] flex-col overflow-clip pt-6 lg:pt-8">
        <h3 ref={title} className="d whitespace-nowrap px-5 text-[21vw] leading-[.8] lg:px-10 lg:text-[17.6vw]" style={{ fontStretch: "var(--ts, 60%)" }}>UPSC Radio</h3>
        <div className="relative mx-auto grid w-full max-w-[1480px] flex-1 gap-6 px-5 lg:-mt-[5vw] lg:grid-cols-[minmax(0,1.72fr)_minmax(0,1fr)] lg:gap-[4vw] lg:px-10">
          <div className="relative -mt-[5vw] lg:mt-0">
            <div ref={frame} className="origin-top will-change-transform">
              <Browser url={p.url}>
                <div ref={view} className="relative h-[38svh] overflow-hidden lg:h-[min(62svh,40vw)]">
                  <div ref={long} className="will-change-transform"><Pic shot={p.shots[0]} /></div>
                  <div className="absolute inset-0 bg-white transition-[clip-path] duration-700 ease-in-out" style={{ clipPath: step === 3 ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}><Pic shot={p.shots[1]} /></div>
                </div>
              </Browser>
            </div>
            <div ref={phone} className="phone absolute -bottom-8 right-[-10px] w-[27%] max-w-[210px] lg:-bottom-6 lg:-right-[5%]" style={{ transform: "translateY(130%)", opacity: 0 }}><Pic shot={p.shots[2]} /></div>
          </div>
          <div className="relative z-10 flex flex-col justify-start pb-4 lg:justify-center lg:pb-10 lg:pt-[9vw]">
            <ol className="grid">
              {flagship.map((f, i) => (
                <li key={f.title} className="col-start-1 row-start-1 transition-[opacity,translate] duration-500" style={{ opacity: i === step ? 1 : 0, translate: i === step ? "0 0" : i < step ? "0 -24px" : "0 24px", pointerEvents: i === step ? "auto" : "none" }}>
                  <h4 className="d h3">{f.title}</h4><p className="mt-3 max-w-[28rem] text-[18px] lg:mt-5 lg:text-[20px]">{f.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-8">
              <a className="btn btn-light" href={caseHref(p.slug)} onClick={e => open(p, e)}>Read the project</a>
              <a className="btn hide-sm" href={p.url} target="_blank" rel="noreferrer" style={{ background: "#a90a59" }}>Visit the site</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ p, open }: { p: Project; open: Open }) {
  const [desk, , phone] = p.shots;
  return (
    <a href={caseHref(p.slug)} onClick={e => open(p, e)} data-cursor="Open project" className={`group relative block h-full w-full overflow-clip bg-c-${p.bg} fg-${p.fg}`}>
      <div className="relative z-10 p-6 lg:p-[3vw]">
        <h3 className="d text-[clamp(2.7rem,6.4vw,6.4rem)] transition-[font-stretch] duration-700 group-hover:[font-stretch:92%]">{p.name}</h3>
        <p className="mt-3 max-w-[27rem] text-[19px] lg:mt-5">{p.intro}</p>
      </div>
      {desk ? (
        <>
          <div data-par="-60" className="absolute bottom-[-6%] left-[7%] w-[104%] origin-bottom-left lg:left-[22%] lg:w-[72%]"><div className="transition-transform duration-700 ease-out group-hover:-translate-y-5 group-hover:-rotate-1"><Browser url={p.url}><Pic shot={desk} /></Browser></div></div>
          <div data-par="70" className="absolute bottom-[-5%] left-[5%] w-[34%] lg:left-[8%] lg:w-[18%]"><div className="phone transition-transform duration-700 ease-out group-hover:-translate-y-9 group-hover:rotate-3"><Pic shot={phone} /></div></div>
        </>
      ) : (
        <div data-par="-70" className="absolute inset-x-[8%] bottom-[4%] top-[42%] lg:left-[32%] lg:right-[4%] lg:top-[27%]"><div className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.07] group-hover:-rotate-3"><Art name={p.art} className="h-full w-full" /></div></div>
      )}
    </a>
  );
}

function Gallery({ open }: { open: Open }) {
  const sec = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null);
  const list = projects.slice(1);
  useEffect(() => {
    const el = track.current!, mq = matchMedia("(min-width: 60rem)");
    const par = [...el.querySelectorAll<HTMLElement>("[data-par]")];
    const shift = () => { if (reduced()) return; par.forEach(n => { const r = n.parentElement!.getBoundingClientRect(); n.style.transform = `translate3d(${(((r.left + r.width / 2 - innerWidth / 2) / innerWidth) * +n.dataset.par!).toFixed(1)}px,0,0)`; }); };
    const stop = trackProgress(sec.current!, t => { el.style.transform = mq.matches ? `translate3d(${-t * (el.scrollWidth - innerWidth)}px,0,0)` : ""; shift(); });
    el.addEventListener("scroll", shift, { passive: true });
    return () => { stop(); el.removeEventListener("scroll", shift); };
  }, []);
  /** Keyboard focus on an off screen panel scrolls the page to the matching point. */
  const focus = (i: number) => { if (!matchMedia("(min-width: 60rem)").matches) return; const s = sec.current!; const top = s.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (i / (list.length - 1)) * (s.offsetHeight - innerHeight) }); };
  return (
    <div ref={sec} className="relative bg-jamun lg:h-[320vh]">
      <div className="overflow-clip lg:sticky lg:top-0 lg:h-[calc(100svh-var(--bar))]">
        <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto lg:h-full lg:w-max lg:snap-none lg:overflow-visible">
          {list.map((p, i) => <div key={p.slug} onFocus={e => { if (e.target.matches(":focus-visible")) focus(i); }} className="h-[min(620px,82svh)] w-[88vw] flex-none snap-start lg:h-full lg:w-[80vw]"><Panel p={p} open={open} /></div>)}
        </div>
      </div>
    </div>
  );
}

export default function Work({ open }: { open: Open }) {
  return (
    <section id="work" className="relative">
      <div className="relative bg-malai pb-[clamp(120px,15vw,240px)] pt-[clamp(80px,9vw,140px)]">
        <div className="wrap grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Rise className="d h2">Websites with somewhere to go</Rise>
          <p className="max-w-[26rem] text-[19px] lg:pb-3">Four websites. The first one is a whole classroom, so it gets a little more room.</p>
        </div>
        <Seam color="rani" />
      </div>
      <Flagship open={open} />
      <Gallery open={open} />
    </section>
  );
}
