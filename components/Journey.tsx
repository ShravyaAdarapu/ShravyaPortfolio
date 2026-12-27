"use client";
import { useEffect, useRef } from "react";
import { journey } from "@/lib/content";
import { asset, clamp, loopWhileVisible, reduced } from "@/lib/util";
import { Art, Rise, Seam } from "./bits";

/** 150 people, drawn one by one. They wander in, find their places, and step aside for your cursor. */
function Crowd() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, g = c.getContext("2d")!, dpr = Math.min(devicePixelRatio, 2); let W = 0, H = 0, r = 10, mx = -999, my = -999;
    const pal = ["#360a30", "#d60f72", "#fdf3e7", "#8a5fe0", "#360a30", "#d60f72"];
    const P = Array.from({ length: 150 }, (_, i) => ({ x: 0, y: 0, hx: 0, hy: 0, c: pal[(i * 7) % 6], s: Math.random(), t: 0.9 + Math.random() * 0.25 }));
    const place = (jump: boolean) => {
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr;
      const cols = W < 700 ? 15 : 25, rows = 150 / cols; r = Math.min(W / cols / 2.7, H / (rows + 1) / 2.4);
      P.forEach((p, i) => { const row = Math.floor(i / cols), k = i % cols; p.hx = r * 1.3 + ((k + 0.25 + (row % 2 ? 0.5 : 0)) / cols) * (W - r * 2.6); p.hy = H * 0.14 + ((row + 0.4) / rows) * H * 0.84; if (jump) { p.x = p.hx; p.y = p.hy; } });
    };
    place(true);
    const draw = (t: number) => {
      const b = c.getBoundingClientRect(), gather = clamp((innerHeight - b.top) / (innerHeight * 0.75)), e = reduced() ? 1 : gather * gather * (3 - 2 * gather);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      P.forEach((p, i) => {
        const a = p.s * 6.28 + i, wx = p.hx + Math.cos(a) * W * 0.32, wy = p.hy + Math.sin(a * 1.7) * H * 0.5;
        let tx = wx + (p.hx - wx) * e, ty = wy + (p.hy - wy) * e; const dx = tx - mx, dy = ty - my, d = Math.hypot(dx, dy);
        if (d < 95) { tx += (dx / (d || 1)) * (95 - d) * 0.9; ty += (dy / (d || 1)) * (95 - d) * 0.6; }
        p.x += (tx - p.x) * 0.12; p.y += (ty - p.y) * 0.12;
        const hop = Math.abs(Math.sin(t / 380 + p.s * 20)) * r * 0.16, R = r * p.t;
        g.fillStyle = p.c; g.beginPath(); g.roundRect(p.x - R * 0.92, p.y - hop, R * 1.84, R * 1.6, [R, R, R * 0.3, R * 0.3]); g.fill();
        g.beginPath(); g.arc(p.x, p.y - R * 0.72 - hop, R * 0.64, 0, 7); g.fill();
      });
    };
    draw(0); const rs = () => { place(true); draw(0); }; addEventListener("resize", rs);
    const mv = (e: PointerEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }, lv = () => { mx = my = -999; };
    c.addEventListener("pointermove", mv); c.addEventListener("pointerleave", lv);
    const stop = reduced() ? () => {} : loopWhileVisible(c, draw);
    return () => { stop(); removeEventListener("resize", rs); c.removeEventListener("pointermove", mv); c.removeEventListener("pointerleave", lv); };
  }, []);
  return <canvas ref={cv} role="img" aria-label="A crowd of 150 small figures" className="block h-[340px] w-full lg:h-[430px]" />;
}

function Path() {
  const wrap = useRef<HTMLDivElement>(null), path = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = wrap.current!, p = path.current!, items = [...el.querySelectorAll<HTMLElement>("li")];
    if (reduced()) return;
    let q = false;
    const run = () => { q = false; const r = el.getBoundingClientRect(), t = clamp((innerHeight * 0.72 - r.top) / r.height); p.style.clipPath = `inset(-20px -20px ${((1 - t) * 100).toFixed(2)}% -20px)`; items.forEach(i => i.toggleAttribute("data-on", i.getBoundingClientRect().top < innerHeight * 0.72)); };
    const on = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true }); run();
    return () => removeEventListener("scroll", on);
  }, []);
  const n = journey.length; let d = "M50 0"; for (let i = 0; i < n; i++) { const y = i * 100, s = i % 2 ? 50 - 34 : 50 + 34; d += ` C ${s} ${y + 22}, ${s} ${y + 78}, 50 ${y + 100}`; }
  return (
    <div ref={wrap} className="relative">
      <svg aria-hidden viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" className="hide-sm absolute inset-y-0 left-1/2 h-full w-[260px] -translate-x-1/2">
        <path d={d} fill="none" stroke="var(--color-malai)" strokeWidth="16" vectorEffect="non-scaling-stroke" />
        <path ref={path} d={d} fill="none" stroke="var(--color-rani)" strokeWidth="16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="border-l-[12px] border-rani pl-6 lg:border-0 lg:pl-0">
        {journey.map((j, i) => (
          <li key={j.title} className={`stop grid py-8 lg:h-[clamp(360px,31vw,480px)] lg:grid-cols-2 lg:items-center lg:gap-[290px] lg:py-0`}>
            <div className={i % 2 ? "lg:col-start-2 lg:row-start-1" : "lg:text-right"}>
              <h3 className="d text-[clamp(2.3rem,5vw,4.9rem)]">{j.title}</h3>
              <p className="mt-3 text-[20px] font-semibold">{j.where}</p>
              <p className={`mt-1 max-w-[27rem] text-[18px] ${i % 2 ? "" : "lg:ml-auto"}`}>{j.text}</p>
            </div>
            <div className={`stop-pic mt-6 lg:mt-0 lg:row-start-1 ${i % 2 ? "lg:col-start-1" : "lg:col-start-2"}`}>
              {j.photo
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={asset(j.photo.src)} alt={j.photo.alt} loading="lazy" decoding="async" className={`max-h-[380px] w-full rounded-[14px] object-cover lg:h-[clamp(290px,25vw,390px)] lg:max-h-none ${i % 2 ? "lg:-rotate-2" : "lg:rotate-2"}`} />
                : j.art && <Art name={j.art} className="h-[200px] w-full lg:h-[clamp(240px,20vw,320px)]" />}
            </div>
          </li>
        ))}
      </ol>
      <style>{`@media (min-width:60rem) and (prefers-reduced-motion:no-preference){.stop h3{font-stretch:50%;transition:font-stretch .9s cubic-bezier(.2,1.5,.4,1)}.stop[data-on] h3{font-stretch:84%}.stop-pic{clip-path:inset(-8% 100% -8% 0);transition:clip-path 1s cubic-bezier(.7,0,.2,1)}.stop:nth-child(even) .stop-pic{clip-path:inset(-8% 0 -8% 100%)}.stop[data-on] .stop-pic{clip-path:inset(-8% -8% -8% -8%)!important}}`}</style>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-clip bg-genda pb-[clamp(110px,15vw,240px)] pt-[clamp(80px,9vw,140px)]">
      <div className="wrap grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">About 150 people, one plan</Rise>
        <p className="max-w-[28rem] text-[19px] lg:pb-3">As Vice Chairperson of the CVR Technical CSE Club, I helped lead and coordinate a team of roughly this size. Walk through them, they will make room.</p>
      </div>
      <div className="mt-10 px-3 lg:px-10"><Crowd /></div>
      <div className="wrap mt-24 lg:mt-32"><Path /></div>
      <Seam color="lilac" />
    </section>
  );
}
