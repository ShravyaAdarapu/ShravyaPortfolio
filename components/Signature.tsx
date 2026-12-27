"use client";
import { useEffect, useRef } from "react";
import { signature } from "@/lib/signature";
import { reduced } from "@/lib/util";

/** Her sign off. It writes itself, stroke by stroke, the first time it is seen. */
export default function Signature({ className = "", line = "var(--color-genda)" }: { className?: string; line?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const svg = ref.current!, strokes = [...svg.querySelectorAll("path")], long = strokes.map(p => p.getTotalLength()), all = long.reduce((a, b) => a + b, 0);
    strokes.forEach((p, i) => { p.style.strokeDasharray = `${long[i]} ${long[i] + 120}`; p.style.strokeDashoffset = String(long[i] + 50); });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); let at = 0.2;
      strokes.forEach((p, i) => { const d = (long[i] / all) * 2.5; p.style.transition = `stroke-dashoffset ${d.toFixed(3)}s linear ${at.toFixed(3)}s`; p.style.strokeDashoffset = "0"; at += d + 0.012; });
    }, { threshold: 0.45 });
    io.observe(svg); return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox={`0 0 ${signature.w} ${signature.h}`} role="img" aria-label="Talk soon, Shravya" className={`block h-auto ${className}`} fill="none" stroke="currentColor" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round">
      {signature.strokes.map((d, i) => <path key={i} d={d} />)}
      <path d={signature.flourish} stroke={line} />
    </svg>
  );
}
