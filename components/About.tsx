"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { disciplines, fits, site, story, strengths } from "@/lib/content";
import { asset, clamp, lerp, reduced, trackProgress } from "@/lib/util";
import { play } from "@/lib/sound";
import Elastic from "./Elastic";
import { Arrow, Rise, Seam } from "./bits";

const LABELS = [...disciplines, fits], N = LABELS.length;
const phone = () => innerWidth < 960;

/** One label, seven names. Each job title is squeezed or stretched to fit the same box. Only the last one, her own name, sits right. */
function Misfit() {
  const wrap = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), head = useRef<HTMLDivElement>(null), perch = useRef<HTMLDivElement>(null), label = useRef<HTMLDivElement>(null), ruler = useRef<HTMLDivElement>(null), before = useRef(0);
  const [i, set] = useState(0), [fit, setFit] = useState<{ fs: number; word: { fontStretch: string; letterSpacing: string }[] }>();
  const now = LABELS[i], last = i === N - 1, fs = fit?.fs ?? 0;
  const own = useCallback(() => fs, [fs]);

  useEffect(() => {
    let em: number[][] = [], dead = false;
    const layout = () => {
      if (dead || !em.length) return;
      const st = stage.current!, inner = perch.current!.clientWidth * 0.965, most = Math.max(...em.map(w => w[0]));
      const size = Math.min(inner / (most * 1.01), st.clientHeight * 0.31);
      setFit({ fs: size, word: em.map((w, k) => {
        const want = inner / size, s = want < w[1] ? 50 + (50 * (want - w[0])) / (w[1] - w[0]) : 100 + (50 * (want - w[1])) / (w[2] - w[1]);
        return { fontStretch: clamp(s, 50, 150).toFixed(1) + "%", letterSpacing: Math.max(0, (want - w[2]) / LABELS[k].name.length).toFixed(4) + "em" };
      }) });
      requestAnimationFrame(() => {
        if (dead) return;
        const top = perch.current!.offsetTop, room = phone() ? top - head.current!.offsetTop - head.current!.offsetHeight + 10 : top - 10 - st.clientWidth * 0.014;
        st.style.setProperty("--her", Math.min(room, st.clientWidth * (phone() ? 1.06 : 0.5)) + "px");
      });
    };
    document.fonts.load("900 100px 'Anybody Variable'").finally(() => {
      if (dead) return;
      const words = [...ruler.current!.children] as HTMLElement[]; em = words.map(() => []);
      [50, 100, 150].forEach((s, k) => { ruler.current!.style.fontStretch = s + "%"; words.forEach((w, j) => (em[j][k] = w.getBoundingClientRect().width / 100)); });
      layout();
    });
    addEventListener("resize", layout);
    const stop = reduced() ? (set(N - 1), () => {}) : trackProgress(wrap.current!, p => set(Math.min(N - 1, Math.floor(p * N + 0.001))));
    return () => { dead = true; stop(); removeEventListener("resize", layout); };
  }, []);

  const hop = () => { if (!reduced()) perch.current!.animate({ translate: ["0 0", "0 -26px", "0 4px", "0 0"] }, { duration: 620, easing: "cubic-bezier(.3,0,.3,1)" }); };
  useEffect(() => {
    if (before.current === i) return; before.current = i;
    if (reduced()) return;
    play(i, 0.1);
    if (i === N - 1) hop();
    else perch.current!.animate({ translate: ["0 0", "-13px 0", "10px 0", "-6px 0", "3px 0", "0 0"], rotate: ["0deg", "-.5deg", ".4deg", "-.2deg", "0deg", "0deg"] }, { duration: 430, easing: "ease-out" });
  }, [i]);
  const go = (k: number) => { const w = wrap.current!, r = w.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((k + 0.5) / N) * (r.height - innerHeight) }); };

  return (
    <div ref={wrap} className="misfit" style={{ ["--steps" as string]: N }}>
      <div ref={stage} className="misfit-stage">
        <div ref={head} className="misfit-head"><Rise className="d misfit-title">I have never fitted into one job title.</Rise></div>
        <div className="misfit-say" aria-hidden>
          <div key={i} className="misfit-line"><p className="d h3">{now.aside}</p><p>{now.line}</p></div>
          <p className="misfit-hint" data-off={last || undefined}><Arrow to="down" />Keep scrolling, the next title is waiting</p>
        </div>
        <div ref={perch} className="perch">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(site.photos.cutout)} width={951} height={1120} alt={site.photos.cutoutAlt} loading="lazy" draggable={false} onClick={hop} className="her" />
          <div ref={label} aria-hidden className="misfit-label" data-own={last || undefined} style={{ background: `var(--color-${now.bg})`, color: `var(--color-${now.fg})`, fontSize: fs || undefined }}>
            {last && fs ? <Elastic text={now.name.toUpperCase()} size={own} /> : <div key={i} className="misfit-word" data-tail={/[gpqy]/.test(now.name) || undefined} style={fit?.word[i]}>{[...now.name].map((c, k) => <b key={k} style={{ ["--k" as string]: k }}>{c === " " ? "\u00a0" : c}</b>)}</div>}
          </div>
        </div>
        <div className="misfit-ticks">{LABELS.map((l, k) => <button key={l.name} aria-label={`Show ${l.name}`} aria-pressed={k === i} onClick={() => go(k)}><i /></button>)}</div>
        <div ref={ruler} aria-hidden className="misfit-ruler">{LABELS.map(l => <span key={l.name}>{l.name}</span>)}</div>
      </div>
      <dl className="misfit-list">{LABELS.map(l => <div key={l.name}><dt className="d h3">{l.name}</dt><dd>{l.line}</dd></div>)}</dl>
    </div>
  );
}

/** Her story in one breath, with pictures sitting inside the sentence. Point at one to see it large. */
function Story() {
  const text = useRef<HTMLParagraphElement>(null), big = useRef<HTMLDivElement>(null);
  const [n, show] = useState(-1), pics = story.filter(s => typeof s !== "string"), pic = pics[n];
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -14% 0px" });
    text.current!.querySelectorAll(".peek").forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (n < 0) return;
    const el = big.current!; let x = -1, y = 0, tx = 0, ty = 0, id = 0;
    const tick = () => { const dx = tx - x; x = lerp(x, tx, 0.14); y = lerp(y, ty, 0.14); el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${clamp(dx * 0.05, -9, 9).toFixed(2)}deg)`; id = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); tx = clamp(e.clientX + 26, 16, innerWidth - el.offsetWidth - 16); ty = clamp(e.clientY - el.offsetHeight - 18, 16, innerHeight - el.offsetHeight - 80); if (x < 0) { x = tx; y = ty + 30; } void r; };
    addEventListener("pointermove", move); id = requestAnimationFrame(tick);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(id); };
  }, [n < 0]); // eslint-disable-line react-hooks/exhaustive-deps
  let k = -1;
  return (
    <>
      <p ref={text} className="d story">
        {story.map((s, i) => {
          if (typeof s === "string") return <span key={i}>{s} </span>;
          const at = ++k;
          return (
            <span key={i} className="peek" style={{ background: `var(--color-${s.bg ?? "rani"})`, ["--w" as string]: s.wide ?? 2 }} onPointerEnter={e => { if (e.pointerType === "mouse") { show(at); play(at, 0.08); } }} onPointerLeave={() => show(-1)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(s.src)} alt={s.alt} loading="lazy" draggable={false} className={s.art ? "object-contain p-[.06em]" : "object-cover"} style={{ objectPosition: s.at }} />
            </span>
          );
        })}
      </p>
      <div ref={big} aria-hidden className="peek-big" data-on={pic ? true : undefined} style={{ background: `var(--color-${pic?.bg ?? "rani"})` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {pics.map((p, i) => <img key={p.src} src={asset(p.src)} alt="" loading="lazy" className={p.art ? "object-contain p-8" : "object-cover"} style={{ opacity: i === n ? 1 : 0, objectPosition: p.at }} />)}
      </div>
    </>
  );
}

/** What she stands on: eight strengths as eight equaliser bars. */
const TALL = [0.74, 0.92, 0.68, 1, 0.82, 0.95, 0.7, 0.88], WIDE = [100, 84, 92, 98, 88, 96, 80, 90];
const HUE = [["genda", "jamun"], ["rani", "malai"], ["lilac", "jamun"], ["pista", "jamun"], ["jamun", "malai"], ["genda", "jamun"], ["rani", "malai"], ["lilac", "jamun"]];
function Levels() {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px -18% 0px" });
    io.observe(ref.current!); return () => io.disconnect();
  }, []);
  return (
    <ul ref={ref} className="levels">
      {strengths.map((s, i) => (
        <li key={s} className="d" onPointerEnter={() => play(i, 0.1)} style={{ background: `var(--color-${HUE[i % 8][0]})`, color: `var(--color-${HUE[i % 8][1]})`, ["--i" as string]: i, ["--tall" as string]: TALL[i % 8], ["--wide" as string]: WIDE[i % 8] + "%" }}><span>{s}</span></li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-clip bg-malai">
      <Misfit />
      <div className="wide pt-[clamp(84px,10vw,170px)]"><Story /></div>
      <div className="wide pt-[clamp(84px,10vw,170px)]"><h3 className="d h3">What you can count on me for</h3></div>
      <Levels />
      <Seam color="blush" />
    </section>
  );
}
