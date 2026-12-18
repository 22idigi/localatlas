import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { technicalBase, technicalGuides } from "@/lib/technical-seo-content";

type Props = { params: Promise<{ slug: string }> };
const googleLinks = {
  "Google’s price mismatch guidance": "https://support.google.com/merchants/answer/9773429?hl=en",
  "availability guidance": "https://support.google.com/merchants/answer/9773127?hl=en",
  "Google’s temporary availability guidance": "https://developers.google.com/search/docs/crawling-indexing/pause-online-business",
  "Google’s crawling error guidance": "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors",
  "ask 22i Digital to scope the feed-to-storefront handoff": "https://22idigital.com/technical-seo",
  "22i Digital can scope the template and feed fixes": "https://22idigital.com/technical-seo",
} as const;
function linked(text: string) {
  return text.split(/(Google’s price mismatch guidance|availability guidance|Google’s temporary availability guidance|Google’s crawling error guidance|ask 22i Digital to scope the feed-to-storefront handoff|22i Digital can scope the template and feed fixes)/g).map((part,i) => part in googleLinks ? <a key={i} href={googleLinks[part as keyof typeof googleLinks]} className="font-medium text-blue-800 underline">{part}</a> : part);
}

export const dynamicParams = false;
export function generateStaticParams() {
  return technicalGuides.map(({slug})=>({slug}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const guide = technicalGuides.find(item=>item.slug===slug);
  if(!guide) notFound();
  const canonical = "https://11i.co"+technicalBase+"/"+slug;
  return {title: guide.title, description: guide.description, alternates: {canonical},
    openGraph: { type: "article", title: guide.title, description: guide.description, url: canonical },
    twitter: { card: "summary", title: guide.title, description: guide.description },
  };
}
export default async function TechnicalGuide({params}: Props) {
  const {slug} = await params;
  const guide = technicalGuides.find(item=>item.slug===slug);
  if(!guide) notFound();
  return <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
    <nav aria-label="Breadcrumb"><Link className="font-medium text-blue-800 underline" href={technicalBase}>Technical SEO guides</Link></nav>
    <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{guide.title}</h1>
    <div className="mt-7 space-y-4 text-lg leading-8">{guide.body.map(([heading, text],i) => heading
      ? <h2 key={i} className="pt-4 text-2xl font-semibold leading-tight">{text}</h2>
      : <p key={i} className="text-slate-700">{linked(text)}</p>)}</div>
    <aside className="mt-9 rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-semibold">Related guide</h2>{technicalGuides.filter(item=>item.slug!==slug).map(item=><Link key={item.slug} className="mt-2 block font-medium text-blue-800 underline" href={technicalBase+"/"+item.slug}>{item.title}</Link>)}</aside>
  </article>;
}
