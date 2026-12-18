import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { cyberBase, cyberImage, cyberOrigin } from "@/lib/cyber-content";

export const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
export const secondary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
export const inline = "font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900";
export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function cyberMeta(title: string, description: string, path: string, article = false): Metadata {
  return {
    title: { absolute: `${title} | 11i` },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, siteName: "11i Resources", type: article ? "article" : "website", url: cyberOrigin + path, locale: "en_IN", images: [{url: cyberImage, width: 1200, height: 630, alt: "11i Resources: Cybersecurity for small businesses"}] },
    twitter: { card: "summary_large_image", title, description, images: [cyberImage] },
  };
}

export function Layout({children}: {children: React.ReactNode}) {
  return <><SiteHeader /><main id="main-content" className="bg-white text-slate-950">{children}</main><SiteFooter /></>;
}

export function Hero({label, title, description, children}: {label: string; title: string; description: string; children?: React.ReactNode}) {
  return <section className="border-b border-blue-100 bg-gradient-to-br from-slate-50 via-blue-50 to-white"><div className={`${container} py-9 sm:py-14 lg:py-16`}><p className={`flex items-center gap-2 text-xs font-bold tracking-widest text-blue-800 ${label.includes("11i") ? "normal-case" : "uppercase"}`}><ShieldCheck aria-hidden="true" className="h-4 w-4" />{label}</p><h1 className="mt-4 max-w-4xl text-[clamp(2rem,5.7vw,4.25rem)] font-semibold leading-[1.06] tracking-tight">{title}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">{description}</p>{children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}</div></section>;
}

export function Bread({label}: {label: string}) {
  return <nav aria-label="Breadcrumb" className={`${container} py-5 text-sm text-slate-600`}><ol className="flex flex-wrap gap-2"><li><Link href="/blog" className={inline}>Resources</Link></li><li aria-hidden="true">/</li><li><Link href={cyberBase} className={inline}>Cybersecurity</Link></li><li aria-hidden="true">/</li><li aria-current="page">{label}</li></ol></nav>;
}

export function ReadinessCta() {
  return <aside className="rounded-2xl bg-slate-950 p-5 text-white sm:p-7"><h2 className="text-xl font-semibold">Find your next fix</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-200">Run seven checks on your own, or ask 22i Solutions LLP for a scoped review. The free tool does not scan websites or ask for an email.</p><div className="mt-4 flex flex-wrap gap-3"><Link href={`${cyberBase}/checklist`} className={secondary}>Run the free checklist <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link><Link href={`${cyberBase}/review`} className={primary}>See the paid review <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link></div></aside>;
}

export function JsonLd({content}: {content: unknown}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(content).replace(/</g, "\\u003c")}} />;
}

export function breadSchema(label: string, path: string) {
  return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Resources",item:cyberOrigin+"/blog"},
    {"@type":"ListItem",position:2,name:"Cybersecurity",item:cyberOrigin+cyberBase},
    {"@type":"ListItem",position:3,name:label,item:cyberOrigin+path},
  ]};
}
