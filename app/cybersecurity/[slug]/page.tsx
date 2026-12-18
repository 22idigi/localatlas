import Link from "next/link";
import { notFound } from "next/navigation";
import { cyberArticles, cyberBase, cyberGroups, cyberImage, cyberOrigin, cyberPublished } from "@/lib/cyber-content";
import victoriaCopy from "@/lib/vic-article-conversion.json";
import { ScopePrompt } from "@/components/vic-cyber";
import { Bread, breadSchema, container, cyberMeta, inline, JsonLd, Layout } from "@/components/cyber-resources";

type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return cyberArticles.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const article = cyberArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return cyberMeta(article.title,article.description,`${cyberBase}/${slug}`,true);
}

export default async function CyberArticlePage({params}: Props) {
  const {slug} = await params;
  const article = cyberArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const local = slug === "website-security-audit-cost-india" ? undefined : (victoriaCopy as Record<string,{scenario:string; action:string; cta:string}>)[slug];
  const group = cyberGroups.find((item) => item.articles.some((item) => item.slug === slug))!;
  const i = group.articles.findIndex((item) => item.slug === slug);
  const related = [1,2].map((offset) => group.articles[(i+offset)%group.articles.length]).filter((item) => item && item.slug !== slug);
  const path = `${cyberBase}/${slug}`;
  return <Layout><Bread label={article.title} />
    <JsonLd content={breadSchema(article.title,path)} />
    <JsonLd content={{"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.description,mainEntityOfPage:cyberOrigin+path,image:cyberOrigin+cyberImage,datePublished:cyberPublished,author:{"@type":"Organization",name:"11i Resources",url:cyberOrigin+cyberBase},publisher:{"@type":"Organization",name:"22i Solutions LLP",url:cyberOrigin}}} />
    <div className={`${container} pb-10 pt-1`}><div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <article className="max-w-3xl"><header className="border-b border-slate-200 pb-6"><p className="text-xs font-bold uppercase tracking-widest text-blue-800">{group.title}</p><h1 className="mt-3 text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.11] tracking-tight">{article.title}</h1><p className="mt-4 text-lg leading-8 text-slate-700">{local?.scenario ?? article.intro}</p><p className="mt-4 text-sm text-slate-600">11i Resources · <time dateTime={cyberPublished}>18 Dec 2026</time></p></header>{local && <aside className="mt-5 rounded-xl border border-teal-200 bg-teal-50 p-4"><p className="mb-1 text-xs font-bold uppercase tracking-widest text-teal-800">What to do first</p><p className="leading-7 text-slate-800">{local.action}</p><Link className={`mt-2 inline-block text-sm ${inline}`} href="/cybersecurity/victoria#regions">Explore guides for your part of Victoria</Link></aside>}
        {article.sections.map((section,index) => <section id={`section-${index+1}`} key={section.heading} className="scroll-mt-24 pt-7"><h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>{section.paragraphs.map((paragraph,index) => <p key={index} className="mt-3 leading-7 text-slate-700">{paragraph}</p>)}</section>)}
        <section id="common-question" className="mt-7 scroll-mt-24 rounded-xl border border-blue-100 bg-blue-50 p-5"><h2 className="text-xl font-semibold">{article.question}</h2><p className="mt-2 leading-7 text-slate-700">{article.answer}</p></section>
        <p className="mt-5 break-words text-sm leading-6 text-slate-600">Further reading: <a href={article.source.url} className={inline}>{article.source.label}</a></p>
        <div className="mt-8"><ScopePrompt label={local?.cta} /></div>
      </article>
      <aside className="space-y-6 lg:border-l lg:border-slate-200 lg:pl-5">
        <nav aria-label="On this page" className="rounded-xl border border-slate-200 p-4"><p className="font-semibold">On this page</p><ol className="mt-3 list-decimal space-y-3 pl-4 text-sm leading-5">{article.sections.map(({heading}, index) => <li key={heading}><a href={`#section-${index+1}`} className={inline}>{heading}</a></li>)}</ol></nav>
        {related.length>0 && <div><h2 className="font-semibold">Related guides</h2><ul className="mt-2 space-y-3 text-sm leading-5">{related.map((item) => <li key={item.slug}><Link className={inline} href={`${cyberBase}/${item.slug}`}>{item.title}</Link></li>)}</ul></div>}
      </aside>
    </div></div>
  </Layout>;
}
