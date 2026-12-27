"use client";
import { useState } from "react";
import { site } from "@/lib/content";
import { asset } from "@/lib/util";
import { Rise } from "./bits";

export default function Contact() {
  const [f, set] = useState({ who: "", from: "", need: "" }), [said, say] = useState("");
  const { email, linkedin, instagram, phone } = site.contact;
  const letter = `Hi Shravya, I am ${f.who || "..."} from ${f.from || "..."} and I would like your help with ${f.need || "..."}.`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(letter); say("Copied. Paste it wherever we talk."); }
    catch { say("Copying is blocked here. Select the sentence above and copy it by hand."); }
  };
  const field = (k: keyof typeof f, label: string, hint: string) => <input id={`c-${k}`} aria-label={label} placeholder={hint} value={f[k]} autoComplete="off" onChange={e => { set({ ...f, [k]: e.target.value }); say(""); }} className="blank" size={Math.max(hint.length, f[k].length)} />;
  return (
    <section id="contact" className="relative overflow-clip bg-rani pt-[clamp(80px,9vw,140px)] text-malai">
      <div className="wrap">
        <Rise className="d text-[clamp(3.9rem,12.5vw,12.5rem)]">Your turn.<br />{"I\u00a0am listening."}</Rise>
        <div className="mt-14 grid items-end gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16"><div className="self-start lg:pb-28">
        <div className="d max-w-[24em] text-[clamp(1.65rem,3.9vw,3.7rem)] leading-[1.32]">
          Hi Shravya, I am {field("who", "Your name", "your name")} from {field("from", "Your company or city", "your company")} and I would like your help with {field("need", "What you need help with", "a website, a reel, a mess")}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          {email && <a className="btn btn-light" href={`mailto:${email}?subject=${encodeURIComponent("Hello from your website")}&body=${encodeURIComponent(letter)}`}>Email this to me</a>}
          {linkedin && <a className="btn btn-dark" href={linkedin} target="_blank" rel="noreferrer" onClick={() => { navigator.clipboard?.writeText(letter).then(() => say("Your message is copied. Paste it into LinkedIn."), () => {}); }}>Message me on LinkedIn</a>}
          {!email && !linkedin && <button className={`btn ${email ? "btn-dark" : "btn-light"}`} onClick={copy}>Copy this message</button>}
          <p role="status" className="font-semibold">{said}</p>
        </div>
        <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-2 text-[18px] font-semibold empty:hidden lg:text-[20px]">
          {email && <li><a className="link" href={`mailto:${email}`}>{email}</a></li>}
          {phone && <li><a className="link" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>}
          {linkedin && <li><a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          {instagram && <li><a className="link" href={instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
        </ul>
        </div>
        {site.photos.contact && (
          <div className="relative mx-auto w-full max-w-[460px] lg:-mt-[4vw]">
            <svg aria-hidden width="0" height="0" className="absolute"><clipPath id="bars" clipPathUnits="objectBoundingBox">{[.2, .1, .03, 0, .07, .16].map((y, i) => <rect key={i} x={i / 6 - 0.001} y={y} width={1 / 6 + 0.002} height={1.3} rx={1 / 12} ry={0.056} />)}</clipPath></svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(site.photos.contact)} width={1000} height={1566} alt={site.photos.contactAlt} loading="lazy" className="block aspect-[2/3] w-full object-cover object-bottom" style={{ clipPath: "url(#bars)" }} />
          </div>
        )}
        </div>
      </div>
      <footer className="bg-genda text-jamun max-lg:mt-0">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-7"><p className="d text-[clamp(1.5rem,2.4vw,2.2rem)]">Shravya Adarapu</p><p>Thank you for tuning in.</p><a className="link font-semibold" href="#top">Back to the start</a></div>
      </footer>
    </section>
  );
}
