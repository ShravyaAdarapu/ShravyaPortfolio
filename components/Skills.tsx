"use client";
import { useState } from "react";
import { shelves } from "@/lib/content";
import { play } from "@/lib/sound";
import { Art, Plus, Rise } from "./bits";

/** Five tapes on a shelf. Pull one and it opens; the rest squeeze up to make room. */
export default function Skills() {
  const [open, set] = useState(0);
  return (
    <section id="skills" className="relative bg-blush pt-[clamp(70px,8vw,120px)]">
      <div className="wrap grid items-end gap-6 pb-12 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">What I can take off your plate</Rise>
        <p className="max-w-[26rem] text-[19px] lg:pb-3">Five shelves of skills. Press any shelf to open it.</p>
      </div>
      <div className="flex flex-col lg:h-[min(780px,calc(100svh-90px))] lg:min-h-[640px] lg:flex-row">
        {shelves.map((s, i) => {
          const on = i === open;
          return (
            <div key={s.name} className={`shelf relative min-w-0 overflow-hidden bg-c-${s.bg} fg-${s.fg}`} style={{ flex: on ? "7 1 0%" : "1 1 0%" }}>
              <h3>
                <button aria-expanded={on} aria-controls={`shelf-${i}`} onClick={() => { set(i); play(i + 1); }} onPointerEnter={e => { if (e.pointerType === "mouse" && !on) play(i + 1, 0.05); }}
                  className={`flex w-full items-center px-5 py-5 text-left lg:absolute lg:inset-0 lg:px-0 lg:py-0 ${on ? "lg:pointer-events-none lg:opacity-0" : ""}`}>
                  <span className="d text-[clamp(1.6rem,7.5vw,2.2rem)] lg:absolute lg:bottom-8 lg:left-1/2 lg:origin-left lg:-rotate-90 lg:[text-wrap:nowrap] lg:text-[clamp(1.9rem,2.7vw,2.7rem)] lg:leading-none"><span className="lg:relative lg:top-[.02em]">{s.name}</span></span>
                  {!on && <span className="ml-auto lg:absolute lg:left-1/2 lg:top-7 lg:ml-0 lg:-translate-x-1/2"><Plus /></span>}
                </button>
              </h3>
              <div id={`shelf-${i}`} hidden={!on} className="lg:h-full">
                <div className="relative px-5 pb-10 lg:h-full lg:w-[calc(63.6vw)] lg:px-[3.4vw] lg:py-[3vw]" style={{ animation: "pull .8s cubic-bezier(.3,1.1,.4,1)" }}>
                  <p aria-hidden className="d hide-sm max-w-[56%] text-[clamp(2.6rem,5vw,5rem)]">{s.name}</p>
                  <Art name={s.art} className="pointer-events-none absolute -top-14 right-3 h-[150px] w-[130px] lg:right-[2vw] lg:top-[2vw] lg:h-[34%] lg:w-[36%]" />
                  <ul className={`mt-4 grid gap-x-10 text-[19px] font-medium leading-snug lg:absolute lg:inset-x-[3.4vw] lg:bottom-[2.6vw] lg:mt-0 lg:grid-cols-2 lg:text-[clamp(1.1rem,1.5vw,1.45rem)]`}>
                    {s.items.map(t => <li key={t} className="border-t-2 border-current py-[.55em]">{t}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes pull{from{transform:translateY(60px)}to{transform:none}}`}</style>
    </section>
  );
}
