"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { asset, reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import Letter from "./Letter";
import Mail from "./Mail";

/** Any link with data-write opens the letter right where the visitor is. Their words are still there if they close it and come back. */
export default function Write() {
  const dlg = useRef<HTMLDialogElement>(null), [made, make] = useState(false);
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[data-write]"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); make(true); play(4);
      const d = dlg.current!, r = a.getBoundingClientRect(), key = e.detail === 0;
      d.style.setProperty("--x", (key ? r.left + r.width / 2 : e.clientX) + "px"); d.style.setProperty("--y", (key ? r.top + r.height / 2 : e.clientY) + "px");
      if (!d.open) d.showModal(); d.scrollTop = 0; document.documentElement.style.overflow = "hidden";
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("in")));
    };
    addEventListener("click", on, true); return () => removeEventListener("click", on, true);
  }, []);
  const close = useCallback(() => {
    const d = dlg.current!; d.classList.remove("in");
    setTimeout(() => { d.close(); if (!document.querySelector("dialog[open]")) document.documentElement.style.overflow = ""; }, reduced() ? 0 : 750);
  }, []);
  return (
    <dialog ref={dlg} className="sheet write" aria-labelledby="write-title" onCancel={e => { e.preventDefault(); close(); }}>
      <div className="write-bar"><button className="btn btn-dark" onClick={close}>Close</button></div>
      <div className="wide write-in">
        <div className="write-words">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="write-face"><img src={asset(site.photos.contact)} alt="" loading="lazy" draggable={false} /></div>
          <h2 id="write-title" className="d">Write to me</h2>
          <p className="write-say">Seal the letter and it goes straight to my inbox. Or use your own email, already addressed to me.</p>
          <Mail tone="btn-light" />
        </div>
        <div>{made && <Letter />}</div>
      </div>
    </dialog>
  );
}
