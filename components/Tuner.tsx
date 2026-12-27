"use client";
import { useEffect, useRef, useState } from "react";
import { stations } from "@/lib/content";
import { clamp, lerp } from "@/lib/util";

/** Navigation as a radio dial. The needle glides between stations as you scroll. */
export default function Tuner() {
  const bar = useRef<HTMLElement>(null), needle = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0), [open, setOpen] = useState(false);
  useEffect(() => {
    let q = false, cur = -1;
    const run = () => {
      q = false;
      const mid = innerHeight * 0.45, tops = stations.map(s => document.getElementById(s.id)?.getBoundingClientRect().top ?? 1e9);
      let i = 0; tops.forEach((t, k) => { if (t <= mid) i = k; });
      if (i !== cur) { cur = i; setNow(i); }
      const next = tops[i + 1] ?? document.documentElement.getBoundingClientRect().bottom, f = clamp((mid - tops[i]) / Math.max(1, next - tops[i]));
      const links = bar.current!.querySelectorAll<HTMLElement>("[data-st]"), base = bar.current!.getBoundingClientRect().left;
      const c = (k: number) => { const r = links[Math.min(k, links.length - 1)].getBoundingClientRect(); return r.left - base + r.width / 2; };
      const wide = links.length && links[0].offsetParent;
      const x = wide ? lerp(c(i), c(i + 1), i === stations.length - 1 ? 0 : f) : ((i + f) / stations.length) * bar.current!.clientWidth;
      needle.current!.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    };
    const on = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); run(); const id = setTimeout(run, 600);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); clearTimeout(id); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <div id="stations" hidden={!open} className="fixed inset-0 z-50 overflow-y-auto bg-rani px-5 pb-24 pt-8 text-malai lg:hidden">
        <ul>{stations.map((s, i) => <li key={s.id}><a onClick={() => setOpen(false)} href={`#${s.id}`} className="d block py-2 text-[13vw]" aria-current={i === now ? "true" : undefined}>{s.label}</a></li>)}</ul>
      </div>
      <nav ref={bar} aria-label="Sections" className="tuner">
        <div aria-hidden className="ticks absolute inset-x-0 top-0 h-[11px]" />
        <div ref={needle} aria-hidden className="needle" />
        <ul className="hide-sm relative z-10 flex h-full items-center justify-around px-8 pt-2">
          {stations.map((s, i) => <li key={s.id}><a data-st href={`#${s.id}`} aria-current={i === now ? "true" : undefined} className={s.id === "contact" ? "call block" : "block px-2 py-4"}>{s.label}</a></li>)}
        </ul>
        <div className="relative z-10 flex h-full items-center gap-1 pl-5 pr-2 pt-2 lg:hidden">
          <span className="d mr-auto text-[19px]">{open ? "Go to" : stations[now].label}</span>
          <a href="#letter" data-write onClick={() => setOpen(false)} className="call">Write to me</a>
          <button className="min-h-11 px-3 font-semibold" aria-expanded={open} aria-controls="stations" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </nav>
    </>
  );
}
