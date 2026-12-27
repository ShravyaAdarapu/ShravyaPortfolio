"use client";
import { useState } from "react";
import { site } from "@/lib/content";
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
        <div className="d mt-14 max-w-[24em] text-[clamp(1.65rem,3.9vw,3.7rem)] leading-[1.32] lg:mt-20">
          Hi Shravya, I am {field("who", "Your name", "your name")} from {field("from", "Your company or city", "your company")} and I would like your help with {field("need", "What you need help with", "a website, a reel, a mess")}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          {email && <a className="btn btn-light" href={`mailto:${email}?subject=${encodeURIComponent("Hello from your website")}&body=${encodeURIComponent(letter)}`}>Email this to me</a>}
          <button className={`btn ${email ? "btn-dark" : "btn-light"}`} onClick={copy}>Copy this message</button>
          <p role="status" className="font-semibold">{said}</p>
        </div>
        <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-2 text-[20px] font-semibold empty:hidden">
          {email && <li><a className="link" href={`mailto:${email}`}>{email}</a></li>}
          {phone && <li><a className="link" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>}
          {linkedin && <li><a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          {instagram && <li><a className="link" href={instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
        </ul>
      </div>
      <footer className="mt-24 bg-genda text-jamun lg:mt-36">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-7"><p className="d text-[clamp(1.5rem,2.4vw,2.2rem)]">Shravya Adarapu</p><p>Thank you for tuning in.</p><a className="link font-semibold" href="#top">Back to the start</a></div>
      </footer>
    </section>
  );
}
