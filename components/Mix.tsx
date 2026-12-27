"use client";
import { useEffect, useRef, useState } from "react";
import { mixer, site } from "@/lib/content";
import { asset, loopWhileVisible, reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import { Rise, Seam } from "./bits";

const START = [30, 55, 20, 85, 35, 60];
function sentence(v: number[]) {
  if (v.every(n => n > 88)) return "All six at once. My favourite setting.";
  if (v.every(n => n < 8)) return "Silence. Even I need a break sometimes.";
  const [a, b] = v.map((n, i) => [n, i]).sort((x, y) => y[0] - x[0]);
  const s = mixer[a[1]].doing; const cap = s[0].toUpperCase() + s.slice(1);
  return b[0] < 12 ? `${cap}, and nothing else until it is done.` : `${cap} while ${mixer[b[1]].doing}.`;
}

/** Each fader is one side of her work and one voice in the wave. */
function Wave({ v }: { v: number[] }) {
  const cv = useRef<HTMLCanvasElement>(null), target = useRef(v); target.current = v;
  useEffect(() => {
    const c = cv.current!, g = c.getContext("2d")!, dpr = Math.min(devicePixelRatio, 2), now = [...target.current]; let W = 0, H = 0;
    const hex = ["#ffb020", "#d60f72", "#6f9a22", "#8558e0", "#ff7fa3", "#fdf3e7"];
    const size = () => { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; };
    const draw = (t: number) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = "round"; g.lineJoin = "round";
      now.forEach((_, i) => {
        now[i] += (target.current[i] - now[i]) * 0.08; const a = now[i] / 100; g.strokeStyle = hex[i]; g.lineWidth = 3 + a * (W < 700 ? 13 : 24); g.beginPath();
        for (let x = -30; x <= W + 30; x += 8) { const u = x / W, env = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI) ** 0.6, y = H / 2 + Math.sin(u * (5 + i * 2.6) + t / (700 + i * 130) + i * 1.4) * env * a * H * 0.36; x === -30 ? g.moveTo(x, y) : g.lineTo(x, y); }
        g.stroke();
      });
    };
    const rs = () => { size(); draw(0); }; rs(); addEventListener("resize", rs);
    const still = reduced(); const stop = loopWhileVisible(c, t => draw(still ? 0 : t));
    return () => { stop(); removeEventListener("resize", rs); };
  }, []);
  return <canvas ref={cv} aria-hidden className="block h-[240px] w-full lg:h-[340px]" />;
}

/** Photo prints scattered on the table. Pick one up and move it. */
function Prints() {
  const top = useRef(1);
  const lift = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || e.button) return;
    const el = e.currentTarget, x0 = e.clientX - +(el.dataset.x ?? 0), y0 = e.clientY - +(el.dataset.y ?? 0);
    el.setPointerCapture(e.pointerId); el.style.zIndex = String(++top.current); el.classList.add("held"); play(top.current, 0.08);
    const move = (m: PointerEvent) => { const x = m.clientX - x0, y = m.clientY - y0; el.dataset.x = String(x); el.dataset.y = String(y); el.style.translate = `${x}px ${y}px`; };
    const drop = () => { el.classList.remove("held"); el.removeEventListener("pointermove", move); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", drop, { once: true }); el.addEventListener("pointercancel", drop, { once: true });
  };
  return (
    <div className="prints relative z-[4] mt-24 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-8 lg:mt-36 lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0" tabIndex={0} role="group" aria-label="Photos of Shravya at work">
      {site.prints.map((p, i) => (
        <figure key={p.src} data-cursor="Drag me" onPointerDown={lift} className="print w-[66vw] max-w-[290px] flex-none snap-center select-none bg-malai p-3 lg:w-[23vw] lg:max-w-[370px]" style={{ rotate: `${[-5, 3, -2, 6][i % 4]}deg` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(p.src)} width={p.w} height={p.h} alt={p.alt} loading="lazy" draggable={false} className="aspect-[5/6] w-full object-cover" />
          <figcaption className="d pb-1 pt-3 text-[20px] lg:text-[23px]">{p.note}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Mix() {
  const [v, set] = useState(START);
  const nudge = (i: number, n: number) => set(o => { if (Math.floor(o[i] / 13) !== Math.floor(n / 13)) play(i + Math.floor(n / 34), 0.1); return o.map((x, k) => (k === i ? n : x)); });
  return (
    <section id="mix" className="relative overflow-clip bg-lilac pb-[clamp(120px,16vw,260px)] pt-[clamp(80px,9vw,140px)]">
      <div className="wrap grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">Mix your own Shravya</Rise>
        <p className="max-w-[27rem] text-[19px] lg:pb-3">Every project needs a different balance of me. Move the sliders and find out what I would be doing right now.</p>
      </div>
      <Wave v={v} />
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <p aria-live="polite" className="d min-h-[4.2em] text-[clamp(1.9rem,4.3vw,4.1rem)] lg:min-h-[4em]">{sentence(v)}</p>
        <div>
          <div className="grid gap-x-10 gap-y-1 sm:grid-cols-2">
            {mixer.map((m, i) => (
              <label key={m.name} className="block"><span className="text-[18px] font-semibold">{m.name}</span>
                <input className="fader" type="range" min={0} max={100} value={v[i]} onChange={e => nudge(i, +e.target.value)} style={{ ["--thumb" as string]: "var(--color-rani)", ["--track" as string]: `linear-gradient(90deg, ${m.name === "Content" ? "#8558e0" : `var(--color-${m.color})`} ${v[i]}%, var(--color-jamun) ${v[i]}%)` }} />
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn btn-dark" onClick={() => { set(START.map(() => Math.round(Math.random() * 100))); [0, 3, 5].forEach((n, i) => setTimeout(() => play(n + i), i * 90)); }}>Surprise me</button>
            <button className="btn btn-light" onClick={() => { set(START.map(() => 100)); [0, 2, 4, 7].forEach((n, i) => setTimeout(() => play(n), i * 80)); }}>Everything up</button>
          </div>
        </div>
      </div>
      <Prints />
      <Seam color="rani" />
    </section>
  );
}
