"use client";
import { useState } from "react";
import { programmes, site } from "@/lib/content";
import { pic } from "@/lib/util";
import { play } from "@/lib/sound";
import { Art, Drift, Plus, Rise, Seam } from "./bits";

export function Programmes() {
  const [open, set] = useState(0);
  return (
    <section id="more" className="relative overflow-clip bg-malai pb-(--out) pt-(--air)">
      <div className="wrap grid items-end gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Rise className="d h2">Behind the camera, beside the client</Rise>
        <p className="max-w-[27rem] text-[19px] lg:pb-3">Most of a good reel happens before anyone says action. This is the work around the work. Press a name to open it.</p>
      </div>
      <div className="mt-7 lg:mt-9">
        {programmes.map((p, i) => {
          const on = open === i;
          return (
            <div key={p.name} className={`prog ${on ? "open" : ""} border-t-2 border-jamun transition-colors duration-500 last:border-b-2 ${on ? `bg-c-${p.bg}` : ""}`}>
              <h3><button aria-expanded={on} aria-controls={`prog-${i}`} onClick={() => { set(on ? -1 : i); play(i + 2); }} className="d wrap flex items-center justify-between gap-5 py-4 text-left text-[clamp(2rem,5.6vw,5.4rem)] lg:py-5" style={{ fontStretch: "68%" }}>{p.name}<Plus on={on} /></button></h3>
              <div className="prog-panel" id={`prog-${i}`}><div>
                <div className="wrap grid items-center gap-6 pb-8 lg:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.9fr)]">
                  <p className="text-[clamp(1.25rem,1.7vw,1.6rem)] font-medium leading-snug">{p.text}</p>
                  <ul className="text-[18px]">{p.items.map(t => <li key={t} className="border-b-2 border-jamun/25 py-2 last:border-0">{t}</li>)}</ul>
                  <Art name={p.art} className="mx-auto h-[210px] w-full lg:h-[330px]" />
                </div>
              </div></div>
            </div>
          );
        })}
      </div>
      {site.photos.behindTheScenes && (
        <div className="wrap mt-(--gap)"><div className="relative aspect-[4/3] overflow-clip rounded-[14px] lg:aspect-[16/7]"><Drift by={-50} className="absolute inset-x-0 -top-[14%] h-[128%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...pic(site.photos.behindTheScenes, "92vw")} alt={site.photos.behindTheScenesAlt} loading="lazy" className="h-full w-full object-cover" />
        </Drift></div></div>
      )}
      <Seam color="jamun" />
    </section>
  );
}
