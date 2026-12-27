"use client";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { purposes, site } from "@/lib/content";
import { blank, byWhatsApp, check, post, type Letter as Note, type Problems } from "@/lib/post";
import { asset, reduced } from "@/lib/util";
import { play } from "@/lib/sound";
import Mail from "./Mail";
import Signature from "./Signature";

const Wing = ({ side }: { side: "l" | "r" }) => (
  <svg aria-hidden viewBox="0 0 120 120" className={`wing wing-${side}`} fill="none" stroke="var(--color-malai)" strokeWidth={17} strokeLinecap="round">
    <g transform={side === "r" ? "translate(120 0) scale(-1 1)" : undefined}>{[[14, 14], [10, 46], [24, 76], [52, 100]].map(([x, y], i) => <path key={i} d={`M104 ${84 + i * 6}L${x} ${y}`} />)}</g>
  </svg>
);

/** A letter with a few gaps to fill in. It slides into its envelope, gets sealed, and flies off once it has really been delivered. */
export default function Letter() {
  const [l, set] = useState<Note>(blank), [bad, setBad] = useState<Problems>({}), [stage, setStage] = useState<"write" | "sending" | "sent">("write"), [failed, setFailed] = useState<"" | "asleep" | "lost">(""), id = useId(), [today, setToday] = useState("");
  const wrap = useRef<HTMLDivElement>(null), form = useRef<HTMLFormElement>(null), trap = useRef<HTMLInputElement>(null), done = useRef<HTMLHeadingElement>(null), oops = useRef<HTMLDivElement>(null);
  const shut = useRef<gsap.core.Timeline | null>(null), wait = useRef<gsap.core.Tween | null>(null);
  const kind = purposes.find(p => p.name === l.purpose);

  useEffect(() => setToday(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })), []);
  useEffect(() => { if (stage !== "sent") return; done.current!.focus({ preventScroll: true }); done.current!.parentElement!.scrollIntoView({ block: "center" }); }, [stage]);
  useEffect(() => { if (!failed) return; oops.current!.focus({ preventScroll: true }); oops.current!.scrollIntoView({ block: "center" }); }, [failed]);
  useEffect(() => () => { shut.current?.kill(); wait.current?.kill(); }, []);

  const put = (k: keyof Note, v: string) => { const next = { ...l, [k]: v }; set(next); if (bad[k]) setBad({ ...bad, [k]: check(next)[k] }); };
  const leave = (k: keyof Note) => { if (l[k].trim()) setBad({ ...bad, [k]: check(l)[k] }); };

  /** The paper slides in, the flap comes down, and the envelope hovers while the message is on its way. */
  const seal = async () => {
    if (reduced()) return;
    const { gsap } = await import("gsap"), f = form.current!, q = gsap.utils.selector(f), paper = q(".paper")[0], env = q(".env-back")[0].offsetHeight;
    gsap.set(f, { transformOrigin: `50% ${f.offsetHeight - env / 2}px` });
    const t = gsap.timeline(); shut.current = t;
    t.to(q(".seal"), { scale: 0.84, rotate: -16, duration: 0.12 })
      .to(q(".seal"), { scale: 1, rotate: 0, duration: 0.4, ease: "back.out(3)" })
      .to(paper, { y: paper.offsetHeight - env + 26, duration: 0.95, ease: "power3.inOut" }, 0.12)
      .to(q(".env-flap"), { rotateX: 90, duration: 0.2, ease: "power1.in" }, ">-0.12")
      .set(q(".env-flap"), { zIndex: 5 })
      .to(q(".env-flap"), { rotateX: 0, duration: 0.3, ease: "back.out(1.4)" })
      .to(q(".seal"), { scale: 1.18, duration: 0.12, yoyo: true, repeat: 1 }, "<0.1")
      .to(f, { y: -Math.min(paper.offsetHeight * 0.36, innerHeight * 0.3), duration: 0.6, ease: "power2.inOut" }, "<");
    await t;
    wait.current = gsap.to(f, { y: "-=16", rotate: 1.2, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 });
  };
  const unseal = () => new Promise<void>(ok => { const t = shut.current; wait.current?.kill(); if (reduced() || !t) return ok(); t.eventCallback("onReverseComplete", () => { t.kill(); shut.current = null; ok(); }).timeScale(1.7).reverse(); });
  const fly = async () => {
    if (reduced()) return;
    const { gsap } = await import("gsap"), f = form.current!, q = gsap.utils.selector(f), box = wrap.current!, k = innerWidth < 960 ? 0.64 : 0.88; wait.current?.kill(); let last = 0;
    [0, 2, 4, 7].forEach((n, i) => setTimeout(() => play(n), i * 120));
    gsap.fromTo(q(".wing-l"), { rotate: 24 }, { rotate: -30, duration: 0.1, yoyo: true, repeat: 19, ease: "sine.inOut" }); gsap.fromTo(q(".wing-r"), { rotate: -24 }, { rotate: 30, duration: 0.1, yoyo: true, repeat: 19, ease: "sine.inOut" });
    const crumb = () => {
      const now = performance.now(); if (now - last < 75) return; last = now;
      const e = q(".env-front")[0].getBoundingClientRect(), b = box.getBoundingClientRect(), i = document.createElement("i"); i.className = "crumb"; i.style.left = e.left + e.width / 2 - b.left + "px"; i.style.top = e.top + e.height / 2 - b.top + "px"; box.append(i); setTimeout(() => i.remove(), 1500);
    };
    await gsap.timeline()
      .to(f, { scale: k, duration: 0.3, ease: "power2.out" })
      .to(q(".wing"), { scale: 1, duration: 0.35, ease: "back.out(2.4)" }, "<0.08")
      .to(f, { y: "+=40", rotate: -4, scaleX: k * 1.04, scaleY: k * 0.94, duration: 0.28, ease: "power2.out" })
      .to(f, { x: () => innerWidth * 0.62, duration: 1.35, ease: "power1.in", onUpdate: crumb }, "go")
      .to(f, { y: () => -innerHeight * 1.15, duration: 1.35, ease: "power2.in" }, "go")
      .to(f, { rotate: 17, scaleX: 0.28, scaleY: 0.28, duration: 1.35, ease: "power1.in" }, "go");
  };
  const reset = async () => {
    if (!reduced()) { const { gsap } = await import("gsap"); shut.current?.kill(); shut.current = null; gsap.set([form.current, ...form.current!.querySelectorAll(".paper, .env-flap, .seal, .wing")], { clearProps: "all" }); }
    set({ ...blank, name: l.name, email: l.email }); setBad({}); setStage("write"); requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("textarea")?.focus());
  };

  const send = async (e: FormEvent) => {
    e.preventDefault(); if (stage !== "write") return;
    const p = check(l), first = (Object.keys(blank) as (keyof Note)[]).find(k => p[k]); setBad(p); setFailed("");
    if (first) {
      if (!reduced()) form.current!.querySelector(".seal")!.animate({ translate: ["0 0", "-9px 0", "8px 0", "-5px 0", "0 0"] }, { duration: 360 });
      form.current!.querySelector<HTMLElement>(`[name="${first}"]`)!.focus(); return;
    }
    setStage("sending"); play(3);
    // the mail leaves the moment the seal is pressed, the envelope closes around it meanwhile
    const [fate] = await Promise.all([post(l, trap.current!.value), seal()]);
    if (fate === "sent") { await fly(); setStage("sent"); } else { await unseal(); setStage("write"); setFailed(fate); }
  };

  const error = (k: keyof Note) => <span id={`${id}-${k}`} role="alert" className="problem">{bad[k]}</span>;
  const tie = (k: keyof Note) => ({ name: k, "aria-invalid": bad[k] ? true : undefined, "aria-describedby": bad[k] ? `${id}-${k}` : undefined });
  return (
    <div ref={wrap} className="post-wrap">
      <form ref={form} noValidate method="post" onSubmit={send} className="post" data-stage={stage} aria-label="Write to Shravya">
        <div aria-hidden className="env-back" />
        <div aria-hidden className="env-flap"><i /><i /></div>
        <div className="post-clip">
          <div className="paper" inert={stage !== "write"}>
            <div className="paper-top"><p className="hand">{today || "\u00a0"}</p>
              <div aria-hidden className="stamp" key={kind?.art ?? "radio"} style={{ ["--ink" as string]: `var(--color-${kind?.bg ?? "lilac"})` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`obj/${kind?.art ?? "radio"}.webp`)} alt="" loading="lazy" />
              </div>
            </div>
            <p className="d paper-hi">Hi Shravya,</p>
            <div className="paper-row"><label htmlFor={`${id}in-name`}>my name is</label><input id={`${id}in-name`} {...tie("name")} value={l.name} onChange={e => put("name", e.target.value)} onBlur={() => leave("name")} autoComplete="name" maxLength={80} placeholder="your name" className="ink" />{error("name")}</div>
            <fieldset aria-describedby={bad.purpose ? `${id}-purpose` : undefined}>
              <legend>and I am writing about</legend>
              <div className="kinds">{purposes.map((p, i) => <label key={p.name}><input type="radio" {...tie("purpose")} value={p.name} checked={l.purpose === p.name} onChange={() => { put("purpose", p.name); play(i); }} /><span>{p.name}</span></label>)}</div>
              {error("purpose")}
            </fieldset>
            <label htmlFor={`${id}in-message`}>Here is what I have in mind.</label>
            <textarea id={`${id}in-message`} {...tie("message")} value={l.message} onChange={e => put("message", e.target.value)} onBlur={() => leave("message")} rows={4} maxLength={4000} placeholder={kind?.ask ?? "Tell me everything. Rough ideas are welcome."} className="ink" />{error("message")}
            <div className="paper-row"><label htmlFor={`${id}in-email`}>You can write back to me at</label><input id={`${id}in-email`} {...tie("email")} type="email" inputMode="email" value={l.email} onChange={e => put("email", e.target.value)} onBlur={() => leave("email")} autoComplete="email" maxLength={120} placeholder="your email" className="ink" />{error("email")}</div>
            <input ref={trap} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="trap" />
            {failed && (
              <div ref={oops} tabIndex={-1} role="alert" className="oops">
                {failed === "asleep"
                  ? <><p><b>Your letter is waiting at the letterbox.</b> It opens once Shravya presses Activate in the email that FormSubmit has just sent to {site.contact.email}. If that is you, check your inbox and your spam folder. You do it only once, and the letters that are waiting come with it.</p><p>Not Shravya? Send the same words by email and they reach her now.</p></>
                  : <p><b>That did not go through.</b> Your letter is still here, exactly as you wrote it. Try sealing it again, or send the same words another way.</p>}
                <Mail l={l}>{site.contact.whatsapp && <a className="btn btn-dark" href={byWhatsApp(l)} target="_blank" rel="noreferrer">Send it on WhatsApp</a>}</Mail>
              </div>
            )}
          </div>
        </div>
        <Wing side="l" /><Wing side="r" />
        <div aria-hidden className="env-front"><svg viewBox="0 0 1000 300" preserveAspectRatio="none"><path d="M0 0L520 172L0 300Z" fill="#ffc152" /><path d="M1000 0L480 172L1000 300Z" fill="#ffc152" /><path d="M0 300L440 150Q500 128 560 150L1000 300Z" fill="#ffb020" /><path d="M0 300L440 150Q500 128 560 150L1000 300" fill="none" stroke="#e8950a" strokeWidth={2} vectorEffect="non-scaling-stroke" /></svg></div>
        <button type="submit" className="seal" aria-disabled={stage !== "write"}>
          <svg aria-hidden viewBox="-104 -104 208 208"><path d={SCALLOP} fill="var(--color-rani)" /><circle r={78} fill="none" stroke="#a80a59" strokeWidth={4} /></svg>
          <span>{stage === "write" ? <>Seal<br />and send</> : "Sending"}</span>
        </button>
      </form>
      {stage !== "sent" && <p className="post-note">Letters reach my inbox through FormSubmit.</p>}
      <p role="status" className="sr">{stage === "sending" ? "Sending your letter" : ""}</p>
      {stage === "sent" && (
        <div className="sent"><div>
          <h3 ref={done} tabIndex={-1} className="d">Off it goes, {l.name.trim().split(/\s+/)[0]}.</h3>
          <p>Your letter is on its way to my inbox. I will write back to <b>{l.email.trim()}</b>.</p>
          <Signature className="sent-sign" />
          <button className="btn btn-light" onClick={reset}>Write another letter</button>
        </div></div>
      )}
    </div>
  );
}

/** The edge of a wax seal: a circle with sixteen soft bumps. */
const SCALLOP = (() => {
  const n = 16, at = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; let d = `M${at(0, 95)}`;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, s = Math.PI / n; d += `Q${at(a + s, 110)} ${at(a + s * 2, 95)}`; }
  return d + "Z";
})();
