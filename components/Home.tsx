"use client";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, type Project } from "@/lib/content";
import { reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import About from "./About";
import { Arrow } from "./bits";
import CaseStudy from "./CaseStudy";
import Contact from "./Contact";
import Hero from "./Hero";
import Journey from "./Journey";
import Mix from "./Mix";
import { Data, Programmes } from "./More";
import Skills from "./Skills";
import Tuner from "./Tuner";
import Work from "./Work";

/** A marigold badge that follows the mouse over anything with data-cursor. */
function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reduced()) return;
    const el = ref.current!, b = el.firstElementChild!; let x = 0, y = 0, tx = 0, ty = 0, id = 0;
    const tick = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; el.style.transform = `translate3d(${x}px,${y}px,0)`; id = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0; };
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; const h = (e.target as Element).closest?.("[data-cursor]"); if (h) { if (!el.classList.contains("on")) { x = tx; y = ty; } b.textContent = h.getAttribute("data-cursor"); } el.classList.toggle("on", !!h); if (!id) id = requestAnimationFrame(tick); };
    addEventListener("pointermove", mv, { passive: true });
    return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(id); };
  }, []);
  return <div ref={ref} aria-hidden className="cursor"><b /></div>;
}

export default function Home() {
  const [p, setP] = useState<Project | null>(null), dlg = useRef<HTMLDialogElement>(null);
  const open = useCallback((proj: Project, e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); const d = dlg.current!;
    const r = e.currentTarget.getBoundingClientRect(), key = e.detail === 0;
    d.style.setProperty("--x", (key ? r.left + r.width / 2 : e.clientX) + "px"); d.style.setProperty("--y", (key ? r.top + r.height / 2 : e.clientY) + "px");
    setP(proj); play(4);
    if (!d.open) d.showModal(); d.scrollTop = 0; document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("in")));
  }, []);
  const close = useCallback(() => {
    const d = dlg.current!; d.classList.remove("in");
    setTimeout(() => { d.close(); setP(null); document.documentElement.style.overflow = ""; }, reduced() ? 0 : 800);
  }, []);
  const write = () => { close(); setTimeout(() => document.getElementById("contact")!.scrollIntoView(), reduced() ? 20 : 820); };
  const beside = (d: number) => projects[(projects.indexOf(p!) + d + projects.length) % projects.length], next = p && beside(1);
  const turn = (d: number) => { setP(beside(d)); dlg.current!.scrollTop = 0; play(d > 0 ? 4 : 2); };
  return (
    <>
      <div aria-hidden className="intro">{[..."SHRAVYA"].map((l, i) => <b key={i} style={{ ["--i" as string]: i }}><span>{l}</span></b>)}</div>
      <Tuner />
      <main><Hero /><About /><Skills /><Work open={open} /><Programmes /><Data /><Journey /><Mix /><Contact /></main>
      <dialog ref={dlg} className="sheet" aria-label={p?.name ?? "Project"} onCancel={e => { e.preventDefault(); close(); }}>
        {p && <CaseStudy key={p.slug} p={p} close={<><div className="mr-auto flex gap-2">{[-1, 1].map(d => <button key={d} className="btn btn-dark btn-icon" onClick={() => turn(d)} aria-label={`${d < 0 ? "Previous" : "Next"} website, ${beside(d).name}`}><Arrow to={d < 0 ? "left" : "right"} /></button>)}</div><button className="btn btn-light" onClick={write}>Write to me</button><button className="btn btn-dark" onClick={close}>Close</button></>}
          next={<p className="mt-24"><button className="d text-left text-[clamp(2rem,5vw,4.6rem)]" onClick={() => turn(1)}>Next, {next!.name}</button></p>} />}
      </dialog>
      <Cursor />
    </>
  );
}
