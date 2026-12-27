"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { apps, education, finsightStages, interview, marks, payments, placeKinds, placeRatings, places, tools } from "@/lib/content";
import { play } from "@/lib/sound";
import { reduced } from "@/lib/util";
import { Arrow, Rise, Seam } from "./bits";
import { Coach, Pin, Town } from "./Drawn";

const Words = ({ text }: { text: string }) => <>{text.split(" ").map((w, i) => <span key={i} className="word" style={{ ["--k" as string]: i }}>{w} </span>)}</>;

/** PrepWise in your pocket: one question, three answers, five marks. */
function Interview() {
  const [n, setN] = useState(0), [pick, setPick] = useState(-1), [graded, setGraded] = useState(false), [mood, setMood] = useState<"" | "talk" | "think">(""), [voice, setVoice] = useState(false);
  const ref = useRef<HTMLDivElement>(null), timer = useRef(0), mark = useRef(0), q = interview[n], a = q.answers[Math.max(0, pick)], line = graded ? a.back : q.ask;
  const talk = useCallback((t: string) => { clearTimeout(timer.current); setMood("talk"); timer.current = window.setTimeout(() => setMood(""), 700 + t.length * 34); }, []);
  useEffect(() => {
    setVoice("speechSynthesis" in window);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); talk(interview[0].ask); } }, { threshold: 0.5 }); io.observe(ref.current!);
    return () => { io.disconnect(); clearTimeout(timer.current); clearTimeout(mark.current); window.speechSynthesis?.cancel(); };
  }, [talk]);
  const hush = () => window.speechSynthesis?.cancel();
  const answer = (i: number) => { hush(); setPick(i); clearTimeout(timer.current); setMood("think"); play(i + 1); mark.current = window.setTimeout(() => { setGraded(true); play(5); talk(q.answers[i].back); }, 620); };
  const ask = (k: number) => { hush(); setGraded(false); setPick(-1); setN(k); talk(interview[k].ask); };
  const speak = () => {
    const s = window.speechSynthesis, u = new SpeechSynthesisUtterance(line), all = s.getVoices(); s.cancel(); clearTimeout(timer.current);
    u.lang = "en-IN"; const v = all.find(v => v.lang.replace("_", "-") === "en-IN") ?? all.find(v => v.lang.startsWith("en")); if (v) u.voice = v;
    u.onstart = () => setMood("talk"); u.onend = u.onerror = () => setMood(""); s.speak(u);
  };
  const total = Math.round(a.marks.reduce((s, x) => s + x, 0) / a.marks.length);
  return (
    <div ref={ref} className="toy room">
      <Coach mood={mood} />
      <div className="room-says">
        <p className="room-role">{graded ? "The interviewer says" : `Interview for: ${q.role}`}</p>
        <p key={line} aria-live="polite" className="d room-line" data-long={line.length > 42 || undefined}><Words text={line} /></p>
        {voice && <button className="room-hear" onClick={speak}>Hear it out loud</button>}
      </div>
      <div className="room-low">
        <div role="group" aria-label="Pick an answer" className="room-answers" inert={graded}>
          <p>Pick your answer</p>
          {q.answers.map((x, i) => <button key={x.say} data-on={i === pick || undefined} disabled={pick >= 0} onClick={() => answer(i)}>{x.say}</button>)}
        </div>
        <div className="room-marks" inert={!graded}>
          <p className="d room-total"><b style={{ ["--n" as string]: graded ? total : 0 }}><span className="sr">{total}</span></b><small>out of 100</small></p>
          <ul>{marks.map((m, i) => <li key={m}><span>{m}</span><i style={{ ["--v" as string]: graded ? a.marks[i] / 100 : 0, ["--i" as string]: i }} /><b>{a.marks[i]}</b></li>)}</ul>
          <div className="pair"><button className="btn room-next" onClick={() => ask((n + 1) % interview.length)}>Next question<Arrow /></button><button className="btn room-again" onClick={() => ask(n)}>Answer again</button></div>
        </div>
      </div>
    </div>
  );
}

/** Travel Advisor in your pocket: pick what you want and how good it has to be, and the pins drop. */
const TINT = ["var(--color-rani)", "var(--color-violet)", "var(--color-genda)"];
function Around() {
  const [kind, setKind] = useState(0), [over, setOver] = useState(0), [at, setAt] = useState("");
  const list = places.filter(p => p.kind === kind && p.rate > over), here = list.find(p => p.name === at) ?? list.reduce((a, b) => (b.rate > a.rate ? b : a));
  return (
    <div className="around">
      <div className="around-bar">
        <div role="group" aria-label="What are you looking for" className="around-kinds">{placeKinds.map((k, i) => <button key={k} aria-pressed={i === kind} onClick={() => { setKind(i); setAt(""); play(i * 2); }} className="d">{k}</button>)}</div>
        <div role="group" aria-label="Rated above" className="around-stars"><span>Rated above</span>{placeRatings.map((r, i) => <button key={r.name} aria-pressed={r.over === over} onClick={() => { setOver(r.over); play(i + 2); }}>{r.name}</button>)}</div>
      </div>
      <div className="toy map">
        <Town className="map-town" />
        <span className="map-you"><i />You</span>
        <ul>
          {list.map((p, i) => (
            <li key={p.name} style={{ left: p.x + "%", top: p.y + "%", ["--i" as string]: i, zIndex: p === here ? 40 : Math.round(p.y / 4) }}>
              <button aria-label={`${p.name}, rated ${p.rate}`} aria-pressed={p === here} onClick={() => { setAt(p.name); play(i + 1); }} onPointerEnter={e => { if (e.pointerType === "mouse") setAt(p.name); }}><Pin color={TINT[kind]} mark={kind} /><b>{p.rate.toFixed(1)}</b></button>
            </li>
          ))}
        </ul>
      </div>
      <div className="map-card" aria-live="polite" key={here.name}><b className="d">{here.name}</b><span className="stars" style={{ ["--r" as string]: here.rate / 5 }}>{here.rate.toFixed(1)}</span><p>{here.note}</p></div>
    </div>
  );
}

/** FinSight in your pocket: four payments, one of them wrong. */
const TILT = [-3, 2, -1.5, 3.5];
function Suspicious() {
  const [n, setN] = useState(0), [seen, see] = useState<number[]>([]), [caught, setCaught] = useState(false), [first, setFirst] = useState(0), [say, setSay] = useState("");
  const r = payments[n], odd = r.slips.reduce((b, s, i) => (s.risk > r.slips[b].risk ? i : b), 0), last = n === payments.length - 1;
  const press = (i: number, el: HTMLElement) => {
    if (caught || seen.includes(i)) return;
    if (i === odd) { setCaught(true); if (!seen.length) setFirst(first + 1); setSay(r.why); [0, 2, 4, 7].forEach((k, j) => setTimeout(() => play(k), j * 80)); return; }
    see([...seen, i]); play(1); if (!reduced()) el.animate({ translate: ["0 0", "-8px 0", "7px 0", "-4px 0", "0 0"] }, { duration: 340 });
    const s = r.slips[i]; setSay(s.risk > 25 ? "Close. Something starts there, but the trouble comes after it." : `That one is just ${s.what[0].toLowerCase() + s.what.slice(1)}. Look again.`);
  };
  const next = () => { if (last) setFirst(0); setN(last ? 0 : n + 1); see([]); setCaught(false); setSay(""); play(3); };
  return (
    <div className="desk">
      <p aria-live="polite" className="d desk-say">{say || "Four payments. One of them is trouble. Press it."}</p>
      <ul key={n} className="slips" data-caught={caught || undefined}>
        {r.slips.map((s, i) => {
          const show = caught || seen.includes(i), bad = caught && i === odd;
          return (
            <li key={s.at} style={{ ["--i" as string]: i, rotate: TILT[i] + "deg" }}>
              <button className="slip" data-bad={bad || undefined} data-ok={(show && !bad) || undefined} onClick={e => press(i, e.currentTarget)} aria-label={`${s.at}, ${s.what}, ${s.sum}`}>
                <span>{s.at}</span><b className="d">{s.what}</b><strong className="d">{s.sum}</strong>
                <span className="slip-risk" style={{ ["--v" as string]: show ? s.risk / 100 : 0 }}><i />{show ? `Risk ${s.risk}` : "Risk ?"}</span>
                {bad && <em aria-hidden className="d">Caught</em>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="desk-next"><span>{caught && last ? (first === 3 ? "Three out of three at first sight. Banks need you." : `${first} of ${payments.length} caught at first sight.`) : `Round ${n + 1} of ${payments.length}`}</span><button className="btn desk-btn" inert={!caught} onClick={next}>{last ? "Play again" : "Next four"}<Arrow /></button></div>
    </div>
  );
}

const TOY: Record<string, [ReactNode, string]> = {
  prepwise: [<Interview key="i" />, "A pocket version, to play with. The real one listens to your voice and writes its questions for the job you pick."],
  "travel-advisor": [<Around key="a" />, "Made up places, so you can play with it here. The real app looks up live ones around you."],
  finsight: [<Suspicious key="s" />, ""],
};

/** Her engineering side: three apps, the tools behind them, and where she learnt it. */
export default function Apps() {
  return (
    <section id="data" className="relative overflow-clip bg-jamun text-malai">
      <div className="wrap grid items-end gap-4 pb-8 pt-(--air) lg:grid-cols-[1.4fr_1fr] lg:pb-10">
        <Rise className="d h2">I also speak fluent computer</Rise>
        <p className="max-w-[27rem] text-[19px] lg:pb-3">Three apps from my engineering side. Each has a small version right here, so go on and press things.</p>
      </div>
      {apps.map(a => (
        <article key={a.slug} id={`app-${a.slug}`} className={`app app-${a.slug} bg-c-${a.bg} fg-${a.fg}`}>
          <div className="app-in">
            <div className="app-say"><p className="app-kind">{a.name}, {a.kind.startsWith("Big") ? a.kind : a.kind[0].toLowerCase() + a.kind.slice(1)}</p><h3 className="d">{a.title}</h3><p>{a.intro}</p></div>
            <div className="app-toy min-w-0">{TOY[a.slug][0]}{TOY[a.slug][1] && <p className="app-small">{TOY[a.slug][1]}</p>}</div>
            {a.slug === "finsight"
              ? <div className="app-more stages"><p>What FinSight does with every payment. The four above are made up, for play.</p><ol>{finsightStages.map(s => <li key={s} className="d">{s}<Arrow /></li>)}</ol></div>
              : <div className="app-more">
                  <p>{a.story}</p><p className="font-semibold">Made with {a.made}.</p>
                  <div className="pair">{a.live && <a className="btn btn-dark" href={a.live} target="_blank" rel="noreferrer">Open {a.name}</a>}{a.code && <a className={`btn ${a.live ? "btn-light" : "btn-dark"}`} href={a.code} target="_blank" rel="noreferrer">See the code</a>}</div>
                </div>}
          </div>
        </article>
      ))}
      <div className="wrap grid gap-9 border-t-2 border-malai/30 pb-(--out) pt-(--gap) lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="text-[19px] font-semibold">My technical toolkit</h3>
          <ul className="stretchy mt-3 flex flex-wrap gap-x-[.42em]">{tools.map((t, i) => <li key={t} className="d text-[clamp(2.1rem,4.4vw,4.1rem)] leading-[1.02]" style={{ color: ["var(--color-lilac)", "var(--color-malai)", "var(--color-pista)", "var(--color-blush)"][i % 4] }}><span>{t}</span></li>)}</ul>
        </div>
        <div>
          <h3 className="text-[19px] font-semibold">Where I studied</h3>
          <ul className="mt-3">{education.map(e => (
            <li key={e.what} className="grid grid-cols-[minmax(7.4rem,.8fr)_1.4fr] items-center gap-6 border-t-2 border-malai/40 py-3 last:border-b-2 lg:py-4">
              <p className="d text-[clamp(2.5rem,4.4vw,4rem)] text-genda">{e.mark}{e.unit && <span className="ml-2 align-baseline text-[18px] text-malai" style={{ fontStretch: "85%" }}>{e.unit}</span>}</p>
              <div><p className="text-[18px] font-semibold leading-snug">{e.what}</p>{e.where && <p className="mt-1">{e.where}</p>}</div>
            </li>))}</ul>
        </div>
      </div>
      <Seam color="genda" />
    </section>
  );
}
