"use client";
import { useEffect, useRef } from "react";
import { clamp, lerp, loopWhileVisible, reduced } from "@/lib/util";
import { play } from "@/lib/sound";

type Props = {
  text: string;
  /** Font size for a given box width. `min` is the narrowest the widest row can be, in em. */
  size: (width: number, min: number, rows: number) => number;
  /** Split the letters into rows, by index. One row by default. */
  rows?: () => number[][];
  className?: string;
};

/** A word that always fills its box. Letters trade width with each other, so one can only swell if the rest make room. */
export default function Elastic({ text, size, rows, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!, els = [...box.children] as HTMLElement[];
    let w: number[][] = [], lines: { idx: number[]; fs: number }[] = [], W = 0, dead = false, px = -9999, near = 0;
    const weight = els.map(() => 1);
    const measure = () => {
      els.forEach(e => { e.style.width = "auto"; e.style.fontSize = "200px"; });
      w = els.map(() => []);
      [50, 100, 150].forEach((s, k) => { els.forEach(e => (e.style.fontStretch = s + "%")); els.forEach((e, i) => (w[i][k] = e.getBoundingClientRect().width / 200)); });
    };
    const layout = () => {
      W = box.clientWidth;
      const groups = rows?.() ?? [els.map((_, i) => i)];
      lines = groups.map(idx => ({ idx, fs: size(W, idx.reduce((s, i) => s + w[i][0], 0), groups.length) }));
      lines.forEach(l => l.idx.forEach(i => (els[i].style.fontSize = l.fs + "px")));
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
    const ro = new ResizeObserver(fit); ro.observe(box);
    const move = (e: PointerEvent) => { px = e.clientX; }, leave = () => { px = -9999; };
    box.addEventListener("pointermove", move); box.addEventListener("pointerleave", leave); addEventListener("resize", fit);
    return () => { dead = true; stop(); ro.disconnect(); removeEventListener("resize", fit); box.removeEventListener("pointermove", move); box.removeEventListener("pointerleave", leave); };
  }, [text, size, rows]);
  return (
    <div ref={ref} aria-hidden className={`name flex-wrap ${className}`}>
      {[...text].map((l, i) => <span key={i} onPointerEnter={() => play(i)} onPointerDown={() => play(i)}>{l}</span>)}
    </div>
  );
}
