import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductCards } from "@/components/11i-suite";
import { primary, secondary } from "@/components/cyber-resources";

export const metadata = {
  title: { absolute: "11i | Multi-location Maps Management, Local SEO & Cybersecurity" },
  description: "Manage multiple locations on Google Maps, improve local search visibility and protect your business with practical cybersecurity tools.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "11i", title: "11i | Maps management, Local SEO & Cybersecurity", description: "Manage location listings, get found in local search and protect daily business operations.", url: "/", images: [{url:"/victoria/11i-offers.png",width:1200,height:630,alt:"11i: multi-location Maps management, Local SEO and cybersecurity"}] },
  twitter: {card:"summary_large_image",title:"11i | Maps management, Local SEO & Cybersecurity", images:["/victoria/11i-offers.png"]},
};

export default function HomePage() {
  return <><SiteHeader /><main id="main-content">
    <section className="bg-slate-950 text-white"><div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-11 sm:px-8 sm:py-16 lg:grid-cols-[1fr_.9fr]">
      <div><p className="text-xs font-bold uppercase tracking-widest text-blue-300">11i · Maps, Local SEO & Cybersecurity</p><h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1.02] tracking-tight">Get found locally.<br />Keep your business running.</h1><p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">Manage Google Maps for multiple locations, earn visibility in local search and protect the accounts, payments and backups that keep your business moving.</p><div className="mt-6 flex flex-wrap gap-3"><a href="#products" className={primary}>Find the right tool <ArrowRight aria-hidden="true" className="h-4 w-4" /></a><Link href="/maps" className={secondary}>Go to 11i Maps</Link></div></div>
      <Image src="/victoria/11i-offers.png" alt="11i offers: Maps management, Local SEO and cybersecurity" width={1200} height={630} sizes="(max-width:1023px) calc(100vw - 3rem), 525px" priority className="w-full rounded-2xl border border-white/10" />
    </div></section>
    <section id="products" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-9 sm:px-8 sm:py-12"><p className="text-xs font-bold uppercase tracking-widest text-blue-800">Three ways 11i can help</p><h2 className="mb-5 mt-2 text-3xl font-semibold tracking-tight">What are you trying to fix?</h2><ProductCards /></section>
    <section className="border-y border-slate-200 bg-slate-50"><div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-8 md:grid-cols-[1.5fr_1fr] md:items-center"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-800">For Victorian businesses</p><h2 className="mt-2 text-2xl font-semibold">Would your team spot a fake supplier invoice?</h2><p className="mt-2 text-slate-700">Start with one verification rule your accounts team can use before the next payment run.</p></div><Link href="/cybersecurity/victoria#changed-bank-details" className={secondary}>See the Victorian business guide</Link></div></section>
  </main><SiteFooter /></>;
}
