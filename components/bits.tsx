"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { asset, pic, reduced, trackProgress } from "@/lib/util";
import type { Shot } from "@/lib/content";

/** Equaliser bars that rise out of the bottom of a section in the colour of the next one. */
export function Seam({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, bars = [...el.children] as HTMLElement[];
    const set = (p: number) => bars.forEach((b, i) => {
      const w = Math.sin(i * 0.72 + p * 5) * 0.5 + Math.sin(i * 1.9 - p * 7) * 0.3;
      b.style.setProperty("--h", String(Math.max(0.12, 0.18 + (0.62 + w * 0.55) * Math.min(1, p * 1.25))));
    });
    if (reduced()) { set(0.6); return; }
    let q = false;
    const run = () => { q = false; const r = el.getBoundingClientRect(); if (r.top < innerHeight + 200 && r.bottom > -100) set(Math.min(1, Math.max(0, (innerHeight - r.top) / innerHeight))); };
    const on = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true }); run();
    return () => removeEventListener("scroll", on);
  }, []);
  return <div ref={ref} aria-hidden className="seam" style={{ color: `var(--color-${color})` }}>{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div>;
}

const TURN = { right: 0, down: 90, left: 180, up: 270 };
export const Arrow = ({ to = "right" }: { to?: keyof typeof TURN }) => (
  <svg aria-hidden viewBox="0 0 28 28" className="arrow" style={{ rotate: `${TURN[to]}deg` }} fill="none" stroke="currentColor" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 14H22M14.5 5.5L23 14L14.5 22.5" /></svg>
);
/** A plus that turns into a minus, for anything that opens. */
export const Plus = ({ on = false }: { on?: boolean }) => <i aria-hidden className="plus" data-on={on || undefined} />;

/** Heading whose lines slide up from behind their own baseline, once. */
export function Rise({ as: Tag = "h2", className = "", children, ...rest }: { as?: ElementType; className?: string; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    let stop = () => {}, dead = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const [{ gsap }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/SplitText")]);
      if (dead || !ref.current) return;
      gsap.registerPlugin(SplitText);
      const s = new SplitText(ref.current, { type: "lines", mask: "lines", linesClass: "pb-[.12em] -mb-[.12em]" });
      const t = gsap.from(s.lines, { yPercent: 115, fontStretch: "50%", duration: 1.05, ease: "expo.out", stagger: 0.09, onComplete: () => s.revert() });
      stop = () => { t.kill(); s.revert(); };
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(ref.current!);
    return () => { dead = true; io.disconnect(); stop(); };
  }, []);
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}

export function Art({ name, className = "", float = true, alt = "" }: { name: string; className?: string; float?: boolean; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`obj/${name}.webp`)} alt={alt} loading="lazy" decoding="async" draggable={false} className={`object-contain ${float ? "float" : ""} ${className}`} />;
}
export function Pic({ shot, className = "", eager, wide }: { shot: Shot; className?: string; eager?: boolean; wide?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...pic(shot.src, wide)} width={shot.w} height={shot.h} alt={shot.alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} className={`block h-auto w-full ${className}`} />;
}
export function Browser({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <header><i className="bg-rani" /><i className="bg-genda" /><i className="bg-pista" /><span className="ml-3 truncate opacity-80">{url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</span></header>
      {children}
    </div>
  );
}

/** Moves its child vertically as it passes through the viewport. */
export function Drift({ by = 60, className = "", children }: { by?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = ref.current!; let q = false;
    const run = () => { q = false; const r = el.parentElement!.getBoundingClientRect(); const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; if (Math.abs(p) < 1.6) el.style.transform = `translate3d(0,${(p * by).toFixed(1)}px,0)`; };
    const on = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true }); run();
    return () => removeEventListener("scroll", on);
  }, [by]);
  return <div ref={ref} className={className}>{children}</div>;
}
export { trackProgress };
