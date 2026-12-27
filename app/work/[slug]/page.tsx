import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/bits";
import CaseStudy from "@/components/CaseStudy";
import Write from "@/components/Write";
import { projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  return p ? { title: p.name, description: p.intro, alternates: { canonical: `/work/${p.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params, i = projects.findIndex(x => x.slug === slug);
  if (i < 0) notFound();
  const next = projects[(i + 1) % projects.length], prev = projects[(i - 1 + projects.length) % projects.length];
  return <main><CaseStudy p={projects[i]} close={<><div className="mr-auto flex gap-2"><Link className="btn btn-dark btn-icon" href={`/work/${prev.slug}`} aria-label={`Previous website, ${prev.name}`}><Arrow to="left" /></Link><Link className="btn btn-dark btn-icon" href={`/work/${next.slug}`} aria-label={`Next website, ${next.name}`}><Arrow /></Link></div><a className="btn btn-light" href="/#letter" data-write>Write to me</a><Link className="btn btn-dark" href="/#work">All work</Link></>} next={<p className="mt-24"><Link className="d text-[clamp(2rem,5vw,4.6rem)]" href={`/work/${next.slug}`}>Next, {next.name}</Link></p>} /><Write /></main>;
}
