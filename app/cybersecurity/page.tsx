import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cyberBase, cyberGroups } from "@/lib/cyber-content";
import { askReview } from "@/lib/vic-cyber";
import { IncidentNotice, PainCards, ScopePrompt, StatStrip } from "@/components/vic-cyber";
import { container, cyberMeta, Hero, inline, Layout, primary, secondary } from "@/components/cyber-resources";

export const metadata=cyberMeta("Cybersecurity Tools for Melbourne & Victoria Small Business","Find the next step for a suspicious invoice, locked business inbox or failed booking. Free defensive checklists, Victorian reporting and scoped reviews.",cyberBase);

export default function Hub() {
  return <Layout>
    <Hero label="11i Cyber · Melbourne and Victoria" title="A suspicious invoice. A locked inbox. What now?" description="Find the first action for a problem you’re facing, or use the free check to spot what could stop your business next.">
      <Link href="/cybersecurity/victoria#changed-bank-details" className={primary}>Find my next step <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link>
      <Link href={askReview} className={secondary}>Request a scoped review</Link>
    </Hero>
    <div className={`${container} space-y-8 py-7 sm:py-9`}>
      <IncidentNotice /><section><h2 className="mb-4 text-2xl font-semibold">What are you dealing with?</h2><PainCards /></section>
      <StatStrip />
      <div className="flex flex-wrap gap-3"><Link className={secondary} href="/cybersecurity/dashboard">See the reporting dashboard</Link><Link className={secondary} href="/cybersecurity/victoria#regions">Browse all Victorian regions</Link></div>
      <ScopePrompt />
      <section><h2 className="text-2xl font-semibold">Checklists to share with your team</h2><p className="mt-2 text-slate-700">Start with <Link className={inline} href="/cybersecurity/checklist">seven readiness questions</Link>, or jump to one problem below.</p>
        {cyberGroups.map(({slug,title,articles})=><section className="mt-6" key={slug}><h3 className="mb-3 text-xl font-semibold">{title}</h3><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{articles.map(article=><li key={article.slug}><Link href={`${cyberBase}/${article.slug}`} className="block h-full rounded-xl border border-slate-200 p-4 hover:border-teal-500 hover:bg-teal-50"><h4 className="font-semibold leading-6">{article.title}</h4><p className="mt-1 text-sm leading-6 text-slate-600">{article.description}</p></Link></li>)}</ul></section>)}
      </section>
    </div>
  </Layout>;
}
