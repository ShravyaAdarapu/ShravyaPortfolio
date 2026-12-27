"use client";
import { useEffect, useRef } from "react";
import { clamp, lerp, loopWhileVisible, reduced } from "@/lib/util";
import { play } from "@/lib/sound";

type Props = {
  text: string;
  /** Font size for a given box width. `min` is the narrowest the word can be, in em. */
  size: (width: number, min: number) => number;
  className?: string;
};

/** A word that always fills its box, in one line whatever the screen. Letters trade width with each other, so one can only swell if the rest make room. */
export default function Elastic({ text, size, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!, els = [...box.children] as HTMLElement[];
    let w: number[][] = [], fs = 0, W = 0, dead = false, px = -9999, near = 0;
    const weight = els.map(() => 1);
    const measure = () => {
      els.forEach(e => { e.style.width = "auto"; e.style.fontSize = "200px"; });
      w = els.map(() => []);
      [50, 100, 150].forEach((s, k) => { els.forEach(e => (e.style.fontStretch = s + "%")); els.forEach((e, i) => (w[i][k] = e.getBoundingClientRect().width / 200)); });
    };
    const layout = () => {
      W = box.clientWidth;
      fs = size(W, w.reduce((s, x) => s + x[0], 0)); els.forEach(e => (e.style.fontSize = fs + "px"));
    };
    const draw = (t: number) => {
      const rects = near > 0.01 ? els.map(e => e.getBoundingClientRect()) : [];
      els.forEach((_, i) => {
        const idle = 1 + 0.75 * Math.sin(t / 1100 - i * 0.85);
        let target = idle;
        if (near > 0.01) { const c = rects[i].left + rects[i].width / 2, d = (c - px) / (W * 0.13); target = lerp(idle, 0.12 + 4.2 * Math.exp(-d * d), near); }
        weight[i] = lerp(weight[i], target, 0.11);
      });
      near = lerp(near, px > -999 ? 1 : 0, 0.08);
      const extra = W - w.reduce((s, x) => s + x[0] * fs, 0) - 1, sum = weight.reduce((s, x) => s + x, 0); let spare = 0;
      const width = w.map((x, i) => { const want = x[0] * fs + (extra * weight[i]) / sum, got = Math.min(want, x[2] * fs); spare += want - got; return got; });
      els.forEach((e, i) => {
        const px = width[i] + spare / els.length, em = px / fs, [a, b, c] = w[i];
        e.style.fontStretch = (em < b ? 50 + 50 * clamp((em - a) / (b - a)) : 100 + 50 * clamp((em - b) / (c - b))).toFixed(1) + "%"; e.style.width = px.toFixed(2) + "px";
      });
    };
    let stop = () => {};
    const fit = () => { if (!dead && w.length) { layout(); draw(0); } };
    document.fonts.load("900 100px 'Anybody Variable'").finally(() => {
      if (dead) return; measure(); layout(); draw(1500);
      if (!reduced()) stop = loopWhileVisible(box, draw);
    });
    const ro = new ResizeObserver(fit); ro.observe(box);
    const move = (e: PointerEvent) => { px = e.clientX; }, leave = () => { px = -9999; };
    box.addEventListener("pointermove", move); box.addEventListener("pointerleave", leave); addEventListener("resize", fit);
    return () => { dead = true; stop(); ro.disconnect(); removeEventListener("resize", fit); box.removeEventListener("pointermove", move); box.removeEventListener("pointerleave", leave); };
  }, [text, size]);
  return (
    <div ref={ref} aria-hidden className={`name ${className}`}>
      {[...text].map((l, i) => <span key={i} onPointerEnter={() => play(i)} onPointerDown={() => play(i)}>{l}</span>)}
    </div>
  );
}
