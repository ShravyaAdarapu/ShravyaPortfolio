"use client";
import { useEffect, useRef, useState } from "react";
import { education, finsight, programmes, site, tools } from "@/lib/content";
import { asset, clamp, loopWhileVisible, reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import { Art, Drift, Plus, Rise, Seam } from "./bits";

export function Programmes() {
  const [open, set] = useState(0);
  return (
    <section id="more" className="relative overflow-clip bg-malai pb-[clamp(120px,16vw,260px)] pt-[clamp(80px,9vw,140px)]">
      <div className="wrap grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">Behind the camera, beside the client</Rise>
        <p className="max-w-[27rem] text-[19px] lg:pb-3">Most of a good reel happens before anyone says action. This is the work around the work. Press a name to open it.</p>
      </div>
      <div className="mt-14 lg:mt-20">
        {programmes.map((p, i) => {
          const on = open === i;
          return (
            <div key={p.name} className={`prog ${on ? "open" : ""} border-t-2 border-jamun transition-colors duration-500 last:border-b-2 ${on ? `bg-c-${p.bg}` : ""}`}>
              <h3><button aria-expanded={on} aria-controls={`prog-${i}`} onClick={() => { set(on ? -1 : i); play(i + 2); }} className="d wrap flex items-center justify-between gap-5 py-5 text-left text-[clamp(2rem,6.3vw,6.2rem)] lg:py-7" style={{ fontStretch: "68%" }}>{p.name}<Plus on={on} /></button></h3>
              <div className="prog-panel" id={`prog-${i}`}><div>
                <div className="wrap grid items-center gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.9fr)]">
                  <p className="text-[clamp(1.25rem,1.7vw,1.6rem)] font-medium leading-snug">{p.text}</p>
                  <ul className="text-[18px]">{p.items.map(t => <li key={t} className="border-b-2 border-jamun/25 py-2 last:border-0">{t}</li>)}</ul>
                  <Art name={p.art} className="mx-auto h-[260px] w-full lg:h-[380px]" />
                </div>
              </div></div>
            </div>
          );
        })}
      </div>
      {site.photos.behindTheScenes && (
        <div className="wrap mt-20"><div className="relative aspect-[4/3] overflow-clip rounded-[14px] lg:aspect-[16/8]"><Drift by={-50} className="absolute inset-x-0 -top-[14%] h-[128%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(site.photos.behindTheScenes)} alt={site.photos.behindTheScenesAlt} loading="lazy" className="h-full w-full object-cover" />
        </Drift></div></div>
      )}
      <Seam color="jamun" />
    </section>
  );
}

type Dot = { x: number; y: number; v: number; bad: boolean; lane: number; s: number };
/** Transactions stream left to right. Suspicious ones turn pink and drop out at fraud detection; the rest stack up as a report. */
function Flow() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, g = c.getContext("2d")!; let W = 0, H = 0; const dpr = Math.min(devicePixelRatio, 2);
    const pal = ["#cdb8f8", "#c5e294", "#ffb020", "#ffc6d5"];
    const N = innerWidth < 700 ? 90 : 190;
    const mk = (x = -0.05 - Math.random() * 0.2): Dot => ({ x, y: Math.random(), v: 0.0011 + Math.random() * 0.0011, bad: Math.random() < 0.11, lane: Math.floor(Math.random() * 5), s: Math.random() });
    const dots = Array.from({ length: N }, () => mk(Math.random() * 1.1 - 0.05)), bars = [0.42, 0.6, 0.5, 0.78, 0.94]; let mx = -99, my = -99;
    const size = () => { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; };
    const frame = () => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const r = clamp(W / 170, 3.2, 7.5), end = 0.86;
      dots.forEach((d, i) => {
        d.x += d.v; let y = d.y;
        const tidy = clamp((d.x - 0.2) / 0.2), lane = 0.18 + d.lane * 0.16; y = y * (1 - tidy) * 0.9 + 0.05 * (1 - tidy) + lane * tidy;
        const out = d.bad ? clamp((d.x - 0.5) / 0.14) : 0; y += out * out * 1.2;
        const px = d.x * W, py = y * H + Math.sin(d.x * 18 + d.s * 9) * 5 * (1 - tidy);
        const dx = px - mx, dy = py - my, q = Math.hypot(dx, dy), push = q < 80 ? (80 - q) * 0.5 : 0;
        g.fillStyle = d.bad && d.x > 0.44 ? "#ff3d97" : pal[d.lane % 4]; g.beginPath(); g.arc(px + (q ? (dx / q) * push : 0), py + (q ? (dy / q) * push : 0), r * (0.7 + d.s * 0.7) * (d.bad && d.x > 0.44 ? 1.35 : 1), 0, 7); g.fill();
        if (d.x > end || y > 1.15) { if (!d.bad) bars[d.lane] = Math.min(1, bars[d.lane] + 0.012); dots[i] = mk(); }
      });
      const bw = (W * (1 - end)) / 5.6;
      bars.forEach((b, i) => { bars[i] = b - (b - [0.34, 0.52, 0.44, 0.7, 0.86][i]) * 0.01; g.fillStyle = [pal[0], pal[1], pal[3], "#fdf3e7", pal[2]][i]; const h = b * H * 0.82; g.beginPath(); g.roundRect(W * (end + 0.012) + i * bw, H - h, bw * 0.78, h, [bw * 0.38, bw * 0.38, 0, 0]); g.fill(); });
    };
    size(); addEventListener("resize", size);
    const mv = (e: PointerEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }, lv = () => { mx = my = -99; };
    c.addEventListener("pointermove", mv); c.addEventListener("pointerleave", lv);
    frame(); const stop = reduced() ? () => {} : loopWhileVisible(c, frame);
    return () => { stop(); removeEventListener("resize", size); c.removeEventListener("pointermove", mv); c.removeEventListener("pointerleave", lv); };
  }, []);
  return <canvas ref={cv} role="img" aria-label="Animated illustration: transactions flow through a pipeline, suspicious ones drop out, and the rest become a chart" className="block h-[260px] w-full lg:h-[380px]" />;
}

export function Data() {
  return (
    <section id="data" className="relative overflow-clip bg-jamun pb-[clamp(120px,16vw,260px)] pt-[clamp(80px,9vw,140px)] text-malai">
      <div className="wrap grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">I also speak fluent database</Rise>
        <p className="max-w-[27rem] text-[19px] lg:pb-3">Computer science taught me to ask where the information comes from, where it goes, and who needs it at the end.</p>
      </div>
      <div className="mt-20 lg:mt-28">
        <Flow />
        <ol className="wrap mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-5">{finsight.stages.map(s => <li key={s} className="d border-t-2 border-malai/40 py-3 text-[clamp(1.25rem,1.75vw,1.65rem)] leading-tight">{s}</li>)}</ol>
        <div className="wrap mt-10 grid items-end gap-6 lg:grid-cols-2">
          <h3 className="d text-[clamp(3.4rem,10vw,9.5rem)] text-genda" style={{ fontStretch: "92%" }}>{finsight.name}</h3>
          <div className="lg:pb-4"><p className="text-[clamp(1.25rem,1.8vw,1.7rem)] font-medium leading-snug">{finsight.full}</p><p className="mt-3 text-[18px]">{finsight.text} The moving picture above is an illustration, not live data.</p></div>
        </div>
      </div>
      <div className="wrap mt-28 grid gap-16 lg:mt-40 lg:grid-cols-2 lg:gap-24">
        <div>
          <h3 className="text-[19px] font-semibold">My technical toolkit</h3>
          <ul className="stretchy mt-4 flex flex-wrap gap-x-[.42em]">{tools.map((t, i) => <li key={t} className="d text-[clamp(2.1rem,4.6vw,4.3rem)] leading-[1.02]" style={{ color: ["var(--color-lilac)", "var(--color-malai)", "var(--color-pista)", "var(--color-blush)"][i % 4] }}><span>{t}</span></li>)}</ul>
        </div>
        <div>
          <h3 className="text-[19px] font-semibold">Where I studied</h3>
          <ul className="mt-4">{education.map(e => (
            <li key={e.what} className="grid grid-cols-[minmax(7.4rem,.8fr)_1.4fr] items-center gap-6 border-t-2 border-malai/40 py-6 last:border-b-2">
              <p className="d text-[clamp(2.7rem,5.2vw,4.8rem)] text-genda">{e.mark}{e.unit && <span className="ml-2 align-baseline text-[18px] text-malai" style={{ fontStretch: "85%" }}>{e.unit}</span>}</p>
              <div><p className="text-[19px] font-semibold leading-snug">{e.what}</p>{e.where && <p className="mt-1">{e.where}</p>}</div>
            </li>))}</ul>
        </div>
      </div>
      <Seam color="genda" />
    </section>
  );
}
