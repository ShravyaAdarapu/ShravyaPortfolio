"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { byEmail, byGmail, byWhatsApp } from "@/lib/post";
import { asset, pic } from "@/lib/util";
import { play } from "@/lib/sound";
import { Rise } from "./bits";
import Letter from "./Letter";
import { Copy } from "./Mail";
import Signature from "./Signature";
import { useToys } from "./Toys";

const { email, linkedin, instagram, whatsapp } = site.contact;
const digits = whatsapp.replace(/\D/g, "");
const spoken = /^91\d{10}$/.test(digits) ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
/** The four ways to reach her. One that is not filled in yet in lib/content.ts stays off the page. */
const ways = [
  { on: email, name: "Email", toy: "letter", bg: "genda", wide: 118, href: byEmail(), at: email, does: "Opens a new email, already addressed to me." },
  { on: digits, name: "WhatsApp", toy: "chat", bg: "pista", wide: 80, href: byWhatsApp(), at: spoken, does: "Opens our chat, with a hello already typed.", out: true },
  { on: linkedin, name: "LinkedIn", toy: "card", bg: "lilac", wide: 92, href: linkedin, at: linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, ""), does: "Opens my profile in a new tab.", out: true },
  { on: instagram, name: "Instagram", toy: "camera", bg: "blush", wide: 74, href: `https://www.instagram.com/${instagram}/`, at: `@${instagram}`, does: "Opens my profile in a new tab.", out: true },
].filter(w => w.on);
/** On a computer many people have no mail app, so there Email opens Gmail in a new tab. A phone opens its own mail app. */
const useDesk = () => { const [d, set] = useState(false); useEffect(() => set(matchMedia("(hover: hover) and (pointer: fine)").matches), []); return d; };
const to = (w: (typeof ways)[number], desk: boolean) => { const g = w.name === "Email" && desk; return { href: g ? byGmail() : w.href, ...((w.out || g) && { target: "_blank", rel: "noreferrer" }) }; };

function Brew() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(ref.current!); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="brew wide">
      <h2 className="d brew-title" aria-label="Got something brewing?"><span aria-hidden>Got something</span> <span aria-hidden className="simmer">{[..."brewing?"].map((c, i) => <b key={i} style={{ ["--k" as string]: i }}>{c}</b>)}</span></h2>
      <div aria-hidden className="brew-cup" onPointerEnter={() => [0, 2, 4].forEach((n, i) => setTimeout(() => play(n, 0.1), i * 90))}>
        <svg viewBox="0 0 220 170" className="steam" fill="none" stroke="var(--color-malai)" strokeWidth={13} strokeLinecap="round">{[62, 110, 158].map((x, i) => <path key={x} pathLength={100} style={{ ["--k" as string]: i }} d={`M${x} 176C${x - 26} 148 ${x + 26} 122 ${x} 94S${x + 26} 40 ${x} 12`} />)}</svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("obj/chai.webp")} alt="" loading="lazy" draggable={false} />
      </div>
      <p className="brew-say">Tell me about it. Pick the way that suits you, or <a className="link font-semibold" href="#letter">leave me a letter</a> right here.</p>
    </div>
  );
}

/** Four rooms that trade space with each other. Point at one and it grows, while its toy wakes up. */
function Ways() {
  const ref = useRef<HTMLDivElement>(null), desk = useDesk(); useToys(ref);
  return (
    <div ref={ref} className="ways" data-n={ways.length}>
      {ways.map((w, i) => (
        <article key={w.name} data-way className="way" style={{ background: `var(--color-${w.bg})`, ["--wide" as string]: w.wide + "%" }} onPointerEnter={e => { if (e.pointerType === "mouse") play(i * 2, 0.1); }}>
          <div className="way-words">
            <h3><a className="d way-name" {...to(w, desk)}>{w.name}</a></h3>
            <p className="way-at">{w.at}</p>
            <p className="way-does">{w.does}</p>
            {w.name === "Email" && <div className="way-more">{desk && <a className="way-copy" href={byEmail()}>Open my mail app</a>}<Copy className="way-copy" /></div>}
          </div>
          <div aria-hidden className="way-toy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`obj/${w.toy}.webp`)} alt="" loading="lazy" draggable={false} /><canvas data-toy={w.toy} />
          </div>
        </article>
      ))}
      <div className="ways-face">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...pic(site.photos.contact, "20vw")} alt={site.photos.contactAlt} loading="lazy" draggable={false} />
      </div>
    </div>
  );
}

export default function Contact() {
  const desk = useDesk();
  return (
    <section id="contact" className="relative overflow-clip bg-rani text-malai">
      <Brew />
      <Ways />
      <div id="letter" className="letter wide">
        <Rise as="h3" className="d letter-title">Or leave me a letter.</Rise>
        <Letter />
      </div>
      <footer className="bg-genda text-jamun">
        <div className="wide foot">
          <Signature className="foot-sign" line="var(--color-rani)" />
          <div>
            <p className="d h3">Thank you for tuning in.</p>
            <ul>{ways.map(w => <li key={w.name}><a className="link" {...to(w, desk)}>{w.name}</a></li>)}<li><a className="link" href="#top">Back to the start</a></li></ul>
          </div>
        </div>
      </footer>
    </section>
  );
}
