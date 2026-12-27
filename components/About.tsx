"use client";
import { useEffect, useRef, useState } from "react";
import { disciplines, site, strengths } from "@/lib/content";
import { asset, clamp, reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import { Art, Drift, Rise, Seam } from "./bits";

const STORY = "I like to listen first, understand the problem properly, then go looking for the idea that solves it. I have never fitted into one job title. I studied computer science. I write scripts. I plan websites. I talk to clients and keep teams moving. Bringing creativity and technology into the same room, and leaving with something real, is the part I enjoy most.";

/** Words come up to full volume as you read down. */
function Story() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = ref.current!, words = [...el.children] as HTMLElement[]; let q = false;
    const run = () => { q = false; const r = el.getBoundingClientRect(), p = clamp((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3)) * (words.length + 6); words.forEach((w, i) => (w.style.opacity = String(0.42 + 0.58 * clamp((p - i) / 5)))); };
    const on = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true }); run();
    return () => removeEventListener("scroll", on);
  }, []);
  return <p ref={ref} className="text-[clamp(1.45rem,2.7vw,2.55rem)] font-medium leading-[1.24] tracking-[-.012em]">{STORY.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

function Portrait() {
  const { portrait, portraitAlt } = site.photos;
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[min(100%,calc((100svh-290px)*.8+60px))] max-lg:max-w-full overflow-clip rounded-[14px] bg-rani" style={{ borderTopRightRadius: "50% 40%", borderTopLeftRadius: "50% 40%" }}>
      {portrait
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={asset(portrait)} alt={portraitAlt} loading="lazy" className="absolute inset-[-8%_0] h-[116%] w-full object-cover" />
        : <>
            <div aria-hidden className="absolute inset-0 flex items-end">{[38, 62, 48, 80, 92, 74, 88, 58, 70, 44].map((h, i) => <i key={i} className="flex-1 rounded-t-full bg-[#b8095f]" style={{ height: h + "%" }} />)}</div>
            <Drift by={-70} className="absolute inset-x-[12%] bottom-[5%] top-[11%]"><Art name="mic" className="h-full w-full" alt="A pink studio microphone" /></Drift>
          </>}
    </div>
  );
}

function Dial() {
  const [v, set] = useState(0), i = Math.round(v), d = disciplines[i];
  return (
    <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div aria-live="polite" className="min-h-[11.5rem] lg:min-h-[15rem]">
        <p key={d.name} className="d text-[clamp(2.7rem,7.6vw,7.4rem)]" style={{ animation: "tune .55s cubic-bezier(.2,1.4,.4,1)" }}>{d.name}</p>
      </div>
      <div className="pb-2">
        <p className="min-h-[5.4rem] text-[20px] leading-snug">{d.line}</p>
        <label className="mt-3 block font-semibold" htmlFor="dial">Turn the dial</label>
        <input id="dial" className="fader" type="range" min={0} max={disciplines.length - 1} step={0.01} value={v} aria-valuetext={d.name}
          onChange={e => { const n = +e.target.value; if (Math.round(n) !== i) play(Math.round(n)); set(n); }}
          onPointerUp={() => set(i)} onKeyDown={e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); const n = clamp(i + k, 0, disciplines.length - 1); set(n); play(n); } }} />
        <div aria-hidden className="ticks h-4" />
      </div>
      <style>{`@keyframes tune{from{font-stretch:50%;transform:skewX(-14deg) translateX(-.1em)}to{font-stretch:78%}}`}</style>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-clip bg-malai pb-[clamp(110px,15vw,240px)] pt-[clamp(80px,9vw,140px)]">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="relative lg:sticky lg:top-6 lg:self-start">
          <Portrait />
          <p lang="te" className="relative z-10 mt-[.02em] text-center font-telugu text-[clamp(6rem,11.5vw,11rem)] font-extrabold leading-[1.15] text-jamun" title="Shravya, in Telugu">శ్రావ్య</p>
        </div>
        <div className="lg:pt-10">
          <Rise className="d h2">{"Hello, I\u00a0am Shravya."}</Rise>
          <p className="mt-6 max-w-[34rem] text-[19px]">In Telugu, my name describes something pleasant to listen to. I took the hint.</p>
          <div className="mt-14"><Story /></div>
          <h3 className="mt-20 text-[19px] font-semibold">What you can count on me for</h3>
          <ul className="stretchy mt-4">{strengths.map(s => <li key={s} className="d py-[.18em] text-[clamp(1.55rem,2.9vw,2.7rem)] leading-[1.02]"><span>{s}</span></li>)}</ul>
        </div>
      </div>
      <div className="wrap mt-28 lg:mt-40"><Dial /></div>
      <Seam color="blush" />
    </section>
  );
}
