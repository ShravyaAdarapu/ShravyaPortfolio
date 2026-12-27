import type { ReactNode } from "react";
import type { Project } from "@/lib/content";
import { Art, Browser, Pic } from "./bits";

const Block = ({ title, items, text }: { title: string; items?: string[]; text?: string }) =>
  !text && !items?.length ? null : (
    <div><h3 className="d h3">{title}</h3>{text ? <p className="mt-4 text-[19px]">{text}</p> : <ul className="mt-4 text-[19px]">{items!.map(t => <li key={t} className="border-t-2 border-current py-3">{t}</li>)}</ul>}</div>
  );

/** One layout for every project. Sections with nothing in them stay hidden, so add details in lib/content.ts as they are ready. */
export default function CaseStudy({ p, close, next }: { p: Project; close: ReactNode; next?: ReactNode }) {
  const desk = p.shots.filter(s => !s.phone), phone = p.shots.find(s => s.phone);
  const full = p.problem || p.execution.length;
  return (
    <article className={`min-h-full bg-c-${p.bg} fg-${p.fg} pb-28`}>
      <div className="sticky top-0 z-20 flex justify-end gap-2 p-4 lg:p-6">{close}</div>
      <div className="wrap mt-1 lg:mt-3">
        <p className="text-[19px] font-semibold">{p.kind}</p>
        <h2 className="d mt-2 text-[clamp(3.2rem,12vw,11.5rem)]" style={{ fontStretch: "66%" }}>{p.name}</h2>
        <div className="mt-6 grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <p className="max-w-[36rem] text-[clamp(1.3rem,2.1vw,1.9rem)] font-medium leading-snug">{p.intro}</p>
          {p.url && <div className="lg:text-right"><a className="btn btn-dark" href={p.url} target="_blank" rel="noreferrer">Visit the live site</a></div>}
        </div>
        {desk[0]
          ? <div className="relative mt-14"><Browser url={p.url}><div className="max-h-[78vh] overflow-y-auto" tabIndex={0} role="region" aria-label={`${p.name} page, scrollable`}><Pic shot={desk[0]} eager /></div></Browser></div>
          : <Art name={p.art} className="mx-auto mt-10 h-[min(56vh,560px)] w-full" />}
        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <Block title="The problem" text={p.problem} />
          <Block title="My role" items={p.role} />
          <Block title="What it does" items={p.execution} />
          <Block title="Outcomes" items={p.outcomes} />
          {phone && <div className="phone mx-auto w-[min(70%,300px)] rotate-3"><Pic shot={phone} /></div>}
          {!full && <p className="max-w-[30rem] self-end text-[19px]">The full story of this one is being written up. Ask me about it in the meantime.</p>}
        </div>
        {desk[1] && <div className="mt-20"><Browser url={p.url}><Pic shot={desk[1]} /></Browser></div>}
        {next}
      </div>
    </article>
  );
}
