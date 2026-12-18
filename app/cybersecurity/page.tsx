import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cyberBase, cyberGroups } from "@/lib/cyber-content";
import { container, cyberMeta, Hero, Layout, primary, secondary, ReadinessCta } from "@/components/cyber-resources";

export const metadata = cyberMeta("Cybersecurity Resources for Small Businesses", "Use free cybersecurity guides and a seven-question readiness check to protect your small business accounts, website, payments and backups.", cyberBase);

export default function CyberHub() {
  return <Layout>
    <Hero label="11i Resources · Cybersecurity" title="Could your business keep running if a key login stopped working?" description="Start with the systems that take orders, send invoices and receive payments. These guides are for small business owners who need to know what to fix and who should own it.">
      <Link href={`${cyberBase}/checklist`} className={primary}>Run the free checklist <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
      <Link href={`${cyberBase}/review`} className={secondary}>Explore the paid review</Link>
    </Hero>
    <div className={`${container} space-y-10 py-9 sm:py-12`}>
      <section aria-labelledby="start-here"><h2 id="start-here" className="text-2xl font-semibold tracking-tight sm:text-3xl">What should you check first?</h2><p className="mt-3 max-w-3xl leading-7 text-slate-700">Look at four things first: who owns your critical accounts, whether payment changes are independently checked, whether you can restore key files, and who takes over when your usual person is away.</p></section>
      {cyberGroups.map(({slug,title,articles}) => <section key={slug} aria-labelledby={slug}><h2 id={slug} className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{articles.map((article) => <li key={article.slug}><Link className="group block h-full rounded-xl border border-slate-200 p-4 hover:border-blue-400 hover:bg-blue-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" href={`${cyberBase}/${article.slug}`}><h3 className="font-semibold leading-6 group-hover:text-blue-800">{article.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{article.description}</p></Link></li>)}</ul></section>)}
      <ReadinessCta />
    </div>
  </Layout>;
}
