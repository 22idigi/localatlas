import type { Metadata } from "next";
import Link from "next/link";
import { technicalBase, technicalGuides } from "@/lib/technical-seo-content";

export const metadata: Metadata = {
  title: "Technical SEO Guides for Ecommerce",
  description: "Fix ecommerce search problems with practical checks for Merchant Center prices, stock, product URLs and broken links.",
  openGraph: { type: "website", title: "Technical SEO guides for ecommerce", description: "Practical checks for Merchant Center prices, stock, product URLs and broken links.", url: "https://11i.co/technical-seo" },
  twitter: { card: "summary", title: "Technical SEO guides for ecommerce", description: "Practical checks for Merchant Center prices, stock, product URLs and broken links." },
  alternates: { canonical: "https://11i.co/technical-seo" },
};

export default function TechnicalSeoHub() {
  return <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
    <p className="mb-4 font-semibold text-blue-800">11i Technical SEO</p>
    <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Find what’s holding your store back in Search</h1>
    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">Start with what you can see: a feed rejecting a price you know is right, or a buying guide sending shoppers to a product you no longer sell. Find what to test, how to fix it and how to tell it worked.</p>
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">{technicalGuides.map(guide=><li key={guide.slug}><Link href={technicalBase+"/"+guide.slug} className="block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"><h2 className="text-xl font-semibold text-blue-900">{guide.title}</h2><p className="mt-2 leading-7 text-slate-700">{guide.description}</p><span aria-hidden="true" className="mt-4 inline-block font-semibold text-blue-800">Read the guide →</span></Link></li>)}</ul>
    <p className="mt-8 text-slate-700">Need someone to implement the fix? <a className="font-semibold text-blue-800 underline" href="https://22idigital.com/technical-seo">Talk to 22i Digital about technical SEO</a>.</p>
  </div>;
}
