"use client";
import { useEffect, useRef, useState } from "react";
import { apps, projects, type Shot } from "@/lib/content";
import { asset } from "@/lib/util";
import { play } from "@/lib/sound";
import { Arrow, Pic } from "./bits";
import { Coach, Mark, Pin, Town } from "./Drawn";

type Book = { slug: string; name: string; kind: string; line: string; bg: string; fg: string; shot?: Shot; link?: [string, string] };
const BOOKS: Book[] = [
  ...projects.map(p => ({ slug: p.slug, name: p.name, kind: p.kind, line: p.intro, bg: p.bg, fg: p.fg, shot: p.shots[0], link: ["Visit the site", p.url] as [string, string] })),
  ...apps.map(a => ({ slug: a.slug, name: a.name, kind: a.kind, line: a.title, bg: a.slug === "travel-advisor" ? "violet" : a.bg, fg: a.slug === "travel-advisor" ? "malai" : a.slug === "finsight" ? "genda" : a.fg, link: (a.live ? ["Open the app", a.live] : a.code ? ["See the code", a.code] : undefined) as [string, string] | undefined })),
];
/** How tall and how thick each book is, so the row looks collected rather than printed. */
const TALL = [1, 0.92, 0.97, 0.88, 0.95, 1, 0.9], THICK = [1.12, 0.9, 1.06, 0.94, 0.9, 1, 1.1];

const Cover = ({ b, near }: { b: Book; near: boolean }) => (
  <span className="book-art">
    {b.shot ? <Pic shot={b.shot} wide="36vw" eager={near} />
      : b.slug === "prepwise" ? <Coach />
      : b.slug === "travel-advisor" ? <><Town /><Pin /></>
      : <span className="book-slips">{["₹30", "₹460", "₹96,000", "₹150"].map((s, i) => <i key={s} data-odd={i === 2 || undefined}>{s}</i>)}</span>}
  </span>
);

/** Her projects as books on a shelf. Press a spine and the book comes out and turns to show its cover. Press the cover to go to the project. */
export default function Books({ go }: { go: (slug: string) => void }) {
  const [open, set] = useState(-1), [near, setNear] = useState(false), ref = useRef<HTMLDivElement>(null), touched = useRef(false), b = BOOKS[Math.max(0, open)];
  // the first book comes out by itself, which shows how the shelf works
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); setTimeout(() => { if (!touched.current) set(0); }, 450); }, { threshold: 0.45 });
    io.observe(ref.current!);
    // covers are fetched as the shelf gets close, so none of them opens blank
    const early = new IntersectionObserver(([e]) => { if (e.isIntersecting) { early.disconnect(); setNear(true); } }, { rootMargin: "70% 0px" }); early.observe(ref.current!);
    return () => { io.disconnect(); early.disconnect(); };
  }, []);
  const press = (i: number) => { touched.current = true; play(i, 0.12); if (i === open) go(BOOKS[i].slug); else set(i); };
  const row = (from: number, to: number) => (
    <ol className="books-row">
      {BOOKS.slice(from, to).map((k, j) => {
        const i = from + j, on = i === open;
        return (
          <li key={k.slug} className={`book fg-${k.fg}`} data-of={k.slug} data-open={on || undefined} style={{ ["--bg" as string]: `var(--color-${k.bg})`, ["--tall" as string]: TALL[i], ["--thick" as string]: THICK[i], ["--len" as string]: k.name.length, ["--word" as string]: Math.max(...k.name.split(" ").map(w => w.length)) }}>
            <button className="book-body" onClick={() => press(i)} aria-pressed={on} aria-label={on ? `Go to ${k.name}` : `Take out ${k.name}`} data-cursor={on ? "Go to it" : undefined}>
              <span className="book-back" /><span className="book-top" />
              <span className="book-spine"><Mark of={k.slug} /><b className="d">{k.name}</b></span>
              <span className="book-cover"><b className="d">{k.name}</b><small>{k.kind}</small><Cover b={k} near={near} /></span>
            </button>
          </li>
        );
      })}
    </ol>
  );
  return (
    <div className="books wrap" ref={ref}>
      <div className="books-shelf">
        <div className="books-half">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("obj/radio.webp")} alt="" loading="lazy" className="books-toy hide-sm" />
          {row(0, 4)}
        </div>
        <div className="books-half">
          {row(4, 7)}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("obj/chai.webp")} alt="" loading="lazy" className="books-toy books-chai" />
        </div>
      </div>
      <div className="books-note" aria-live="polite">
        <p><b className="d">{b.name}</b><span>{b.kind}</span></p>
        <p>{b.line}</p>
        <div className="pair">
          <button className="btn btn-dark" onClick={() => go(b.slug)}>Take me to it<Arrow to="down" /></button>
          {b.link && <a className="btn books-out" href={b.link[1]} target="_blank" rel="noreferrer">{b.link[0]}</a>}
        </div>
      </div>
    </div>
  );
}
