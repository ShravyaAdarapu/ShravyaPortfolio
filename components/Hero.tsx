"use client";
import { useEffect, useRef, useState } from "react";
import { asset, lerp, loopWhileVisible, reduced } from "@/lib/util";
import { onHit, onSound, play, setSound } from "@/lib/sound";
import { Seam } from "./bits";
import Elastic from "./Elastic";

/** Her name is one word on one line, edge to edge, on every screen. A phone gives the letters a little less room to trade, so they stay tall. */
const size = (width: number, min: number) => Math.min(width / (min * (width < 700 ? 1.09 : 1.2)), innerHeight * 0.41);

const canDraw3D = () => {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true }); if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info"), chip = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext(); return !/swiftshader|llvmpipe|software|basic render/i.test(chip);
};

/** The radio is a live 3D model. It falls back to a still when WebGL or motion is unavailable. */
function Radio() {
  const wrap = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    // the still picture is enough when motion is unwanted, data is being saved, or there is no graphics chip to draw with
    if (reduced() || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData || !canDraw3D()) return;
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
        let frames = 0, spent = 0, before = 0;
        const stop = loopWhileVisible(wrap.current!, t => {
          // if this device cannot keep up, give the still picture back instead of a slow page
          if (++frames > 12 && frames <= 72) { spent += Math.min(120, t - before); if (frames === 72 && spent / 60 > 42) { setLive(false); clean(); return; } }
          before = t;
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
    // after the opening, when the browser has a moment
    const id = setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1200 }) : start()), Math.max(300, 1500 - performance.now()));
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
    <section id="top" className="relative flex min-h-[calc(100svh-var(--bar))] flex-col overflow-clip pb-[calc(var(--seam)*.86+6px)] transition-colors duration-700" style={{ background: `var(--color-${s.bg})`, color: `var(--color-${s.ink})` }}>
      <header className="relative z-20 flex items-center justify-between px-4 pt-1 lg:px-10 lg:pb-3 lg:pt-4">
        <a href="#top" className="d min-h-11 content-center whitespace-nowrap text-[19px] no-underline">Shravya Adarapu</a>
        <div className="flex items-center gap-6"><SoundButton /><a href="#letter" data-write className="hide-sm link content-center min-h-11 font-semibold">Write to me</a></div>
      </header>
      <div className="hero-name mx-4 mt-2 lg:mx-9"><h1 aria-label="Shravya Adarapu"><Elastic text="SHRAVYA" size={size} /></h1></div>
      <div className="hero-grid">
        <div className="hero-line">
          <p aria-live="polite" className="d"><span key={n} className="station block">{s.a}<br />{s.b}</span></p>
          <div role="group" aria-label="Stations" className="hero-dial">
            {STATIONS.map((k, i) => <button key={i} aria-label={`${k.a} ${k.b}`} aria-pressed={i === n} onClick={() => go(i)}><i className={`block w-[5px] rounded-full bg-current transition-[height] duration-300 ${i === n ? "h-9" : "h-4"}`} /></button>)}
            <span>Press the radio to change station</span>
          </div>
        </div>
        <div className="hero-radio">
          <Radio />
          <button onClick={() => go(n + 1)} aria-label="Change the station" className="pointer-events-auto absolute inset-x-[16%] bottom-[20%] top-[34%] cursor-pointer rounded-[24px]" />
        </div>
        <div className="hero-say">
          <p>I am Shravya. I plan websites, write scripts, grow brands online and keep teams moving, where creative, technology and business meet.</p>
          <div className="flex flex-wrap gap-3 text-jamun"><a className="btn btn-dark" href="#work">See my work</a><a className="btn btn-light" href="#about">Meet me first</a></div>
        </div>
      </div>
      <Seam color="malai" />
    </section>
  );
}
