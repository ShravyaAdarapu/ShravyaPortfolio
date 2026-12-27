"use client";
import { useEffect, useRef, useState } from "react";
import { asset, clamp, lerp, loopWhileVisible, reduced } from "@/lib/util";
import { onHit, onSound, play, setSound } from "@/lib/sound";
import { Seam } from "./bits";

const LETTERS = [..."SHRAVYA"];

/** The name fills the screen at every size. Letters trade width with each other, so one can only swell if the rest make room. */
function Name({ cap = 0.41 }: { cap?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!, els = [...box.children] as HTMLElement[];
    let w: number[][] = [], lines: { idx: number[]; fs: number }[] = [], W = 0, dead = false;
    const weight = els.map(() => 1); let px = -9999, near = 0;
    const measure = () => {
      els.forEach(e => { e.style.width = "auto"; e.style.fontSize = "200px"; });
      w = els.map(() => []);
      [50, 100, 150].forEach((s, k) => { els.forEach(e => (e.style.fontStretch = s + "%")); els.forEach((e, i) => (w[i][k] = e.getBoundingClientRect().width / 200)); });
    };
    const layout = () => {
      W = box.clientWidth;
      const groups = innerWidth < 720 ? [[0, 1, 2, 3], [4, 5, 6]] : [[0, 1, 2, 3, 4, 5, 6]];
      lines = groups.map(idx => {
        const min = idx.reduce((s, i) => s + w[i][0], 0);
        return { idx, fs: Math.min(W / (min * 1.2), innerHeight * (groups.length > 1 ? 0.3 : cap)) };
      });
      lines.forEach(l => l.idx.forEach(i => (els[i].style.fontSize = l.fs + "px")));
    };
    const draw = (t: number) => {
      const rects = near > 0.01 ? els.map(e => e.getBoundingClientRect()) : [];
      els.forEach((_, i) => {
        const idle = 1 + 0.75 * Math.sin(t / 1100 - i * 0.85);
        let target = idle;
        if (near > 0.01) { const c = rects[i].left + rects[i].width / 2; const d = (c - px) / (W * 0.13); target = lerp(idle, 0.12 + 4.2 * Math.exp(-d * d), near); }
        weight[i] = lerp(weight[i], target, 0.11);
      });
      near = lerp(near, px > -999 ? 1 : 0, 0.08);
      lines.forEach(({ idx, fs }) => {
        const min = idx.reduce((s, i) => s + w[i][0] * fs, 0), extra = W - min - 1, sum = idx.reduce((s, i) => s + weight[i], 0);
        let spare = 0; const width: Record<number, number> = {};
        idx.forEach(i => { const want = w[i][0] * fs + (extra * weight[i]) / sum, max = w[i][2] * fs; width[i] = Math.min(want, max); spare += want - width[i]; });
        idx.forEach(i => {
          width[i] += spare / idx.length;
          const em = width[i] / fs, [a, b, c] = w[i];
          const s = em < b ? 50 + 50 * clamp((em - a) / (b - a)) : 100 + 50 * clamp((em - b) / (c - b));
          els[i].style.fontStretch = s.toFixed(1) + "%"; els[i].style.width = width[i].toFixed(2) + "px";
        });
      });
    };
    let stop = () => {};
    const fit = () => { if (!dead && w.length) { layout(); draw(0); } };
    document.fonts.load("900 100px 'Anybody Variable'").finally(() => {
      if (dead) return; measure(); layout(); draw(1500);
      if (!reduced()) stop = loopWhileVisible(box, draw);
    });
    const move = (e: PointerEvent) => { px = e.clientX; }, leave = () => { px = -9999; };
    box.addEventListener("pointermove", move); box.addEventListener("pointerleave", leave); addEventListener("resize", fit);
    return () => { dead = true; stop(); removeEventListener("resize", fit); box.removeEventListener("pointermove", move); box.removeEventListener("pointerleave", leave); };
  }, [cap]);
  return (
    <h1 aria-label="Shravya Adarapu">
      <div ref={ref} aria-hidden className="name flex-wrap" style={{ fontSize: "24vw", fontStretch: "55%", rowGap: ".04em" }}>
        {LETTERS.map((l, i) => <span key={i} onPointerEnter={() => play(i)} onPointerDown={() => play(i)}>{l}</span>)}
      </div>
    </h1>
  );
}

/** The radio is a live 3D model. It falls back to a still when WebGL or motion is unavailable. */
function Radio() {
  const wrap = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (reduced()) return;
    let clean = () => {}, dead = false;
    const start = async () => {
      try {
        const { radio, stage } = await import("@/lib/objects");
        if (dead || !cv.current) return;
        const s = stage(cv.current, Math.min(devicePixelRatio, 1.75)), r = radio();
        s.scene.add(r.root); s.camera.position.z = 14.6; s.camera.lookAt(0, 0.66, 0);
        const size = () => { const n = wrap.current!.clientWidth; s.renderer.setSize(n, n, false); };
        size();
        let mx = 0, my = 0, rx = 0, ry = 0, thump = 0, spin = 0, kick = 0, last = scrollY;
        const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
        const off = onHit(() => { thump = 1; }), tune = () => { thump = 1; kick += 0.32; };
        addEventListener("station", tune);
        addEventListener("pointermove", move); addEventListener("resize", size);
        const stop = loopWhileVisible(wrap.current!, t => {
          rx = lerp(rx, my * 0.45, 0.06); ry = lerp(ry, mx * 0.95, 0.06); thump *= 0.9;
          spin = lerp(spin, spin + (scrollY - last) * 0.012, 0.9) + kick; kick *= 0.9; last = scrollY;
          r.root.rotation.set(0.16 + rx + Math.sin(t / 1700) * 0.03, -0.42 + ry + scrollY * 0.0006, 0.03 + Math.sin(t / 1300) * 0.035);
          r.root.position.y = Math.sin(t / 1100) * 0.08;
          r.knob.rotation.z = -spin - mx * 3; r.knob2.rotation.z = spin * 0.6 + my * 3;
          r.needle.position.x = 0.96 + Math.sin(spin * 0.35 + mx * 2.4 - 0.5) * 0.7;
          const k = 1 + thump * 0.13 + Math.max(0, Math.sin(t / 240)) * 0.018; r.cone.scale.set(k, k, 1 + thump * 2);
          r.antenna.rotation.z = -0.42 + Math.sin(t / 420) * 0.02 + thump * 0.16 * Math.sin(t / 40);
          s.renderer.render(s.scene, s.camera);
        });
        setLive(true);
        clean = () => { stop(); off(); removeEventListener("station", tune); removeEventListener("pointermove", move); removeEventListener("resize", size); s.dispose(); };
      } catch { /* the still image stays */ }
    };
    const id = setTimeout(start, 900);
    return () => { dead = true; clearTimeout(id); clean(); };
  }, []);
  return (
    <div ref={wrap} className="relative aspect-square w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("obj/radio.webp")} alt="A marigold and pink toy radio" fetchPriority="high" className={`absolute inset-[13%] h-[74%] w-[74%] object-contain transition-opacity duration-500 ${live ? "opacity-0" : ""}`} />
      <canvas ref={cv} aria-hidden className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${live ? "" : "opacity-0"}`} />
    </div>
  );
}

export function SoundButton() {
  const [on, set] = useState(false);
  useEffect(() => onSound(set), []);
  return (
    <button aria-pressed={on} onClick={() => { setSound(!on); if (!on) [0, 2, 4, 7].forEach((n, i) => setTimeout(() => play(n), i * 110)); }} className="link min-h-11 font-semibold">
      {on ? "Turn sound off" : "Turn sound on"}
    </button>
  );
}

/** Each press of the radio is a new station: a new line and a new colour. */
const STATIONS = [
  { a: "I find the idea,", b: "then bring it to life.", bg: "lilac", ink: "jamun", note: 0 },
  { a: "I plan the website,", b: "page by page.", bg: "pista", ink: "jamun", note: 2 },
  { a: "I write the script,", b: "word by word.", bg: "blush", ink: "jamun", note: 4 },
  { a: "I keep the team", b: "moving together.", bg: "rani", ink: "malai", note: 5 },
];

/** The opening: her name in motion, and a radio to play with. */
export default function Hero() {
  const [n, set] = useState(0), s = STATIONS[n];
  const go = (k: number) => { const i = k % STATIONS.length; set(i); play(STATIONS[i].note); dispatchEvent(new Event("station")); };
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-var(--bar))] flex-col overflow-clip pb-[clamp(56px,7svh,84px)] transition-colors duration-700" style={{ background: `var(--color-${s.bg})`, color: `var(--color-${s.ink})` }}>
      <header className="relative z-20 flex items-center justify-between px-5 pb-3 pt-4 lg:px-10">
        <a href="#top" className="d min-h-11 content-center text-[19px] no-underline">Shravya Adarapu</a>
        <div className="flex items-center gap-6"><SoundButton /><a href="#contact" className="hide-sm link content-center min-h-11 font-semibold">Write to me</a></div>
      </header>
      <div className="px-4 pt-2 lg:px-9"><Name /></div>
      <div className="pointer-events-none relative z-10 grid flex-1 items-end gap-x-8 px-5 lg:grid-cols-[minmax(0,1fr)_min(38vw,62svh)_minmax(0,1fr)] lg:px-10">
        <div className="pointer-events-auto order-2 pb-5 lg:order-1 lg:pb-2">
          <p aria-live="polite" className="d text-[clamp(2.1rem,min(3.1vw,6.4svh),4rem)] leading-[.98]"><span key={n} className="station block">{s.a}<br />{s.b}</span></p>
          <div role="group" aria-label="Stations" className="mt-3 flex items-center gap-1">
            {STATIONS.map((k, i) => <button key={i} aria-label={`${k.a} ${k.b}`} aria-pressed={i === n} onClick={() => go(i)} className="grid h-11 w-7 shrink-0 place-items-center"><i className={`block w-[5px] rounded-full bg-current transition-[height] duration-300 ${i === n ? "h-9" : "h-4"}`} /></button>)}
            <span className="whitespace-nowrap pl-1 text-[15px] lg:text-[16px]">Press the radio to change station</span>
          </div>
        </div>
        <div className="relative order-1 mx-auto -mt-[20vw] w-[min(100%,440px)] lg:order-2 lg:-mx-[14%] lg:-mb-[9svh] lg:-mt-[29svh] lg:w-[128%]">
          <Radio />
          <button onClick={() => go(n + 1)} aria-label="Change the station" className="pointer-events-auto absolute inset-x-[16%] bottom-[20%] top-[34%] cursor-pointer rounded-[24px]" />
        </div>
        <div className="pointer-events-auto order-3 lg:pb-3">
          <p className="mb-5 max-w-[33rem] text-[17px] lg:text-[clamp(16px,1.25vw,20px)]">I am Shravya. I plan websites, write scripts, grow brands online and keep teams moving, wherever creative, technology and business meet.</p>
          <div className="flex flex-wrap gap-3 text-jamun"><a className="btn btn-dark" href="#work">See my work</a><a className="btn btn-light" href="#about">Meet me first</a></div>
        </div>
      </div>
      <Seam color="malai" />
    </section>
  );
}
