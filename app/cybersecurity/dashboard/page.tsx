import Link from "next/link";
import { Bread, breadSchema, container, cyberMeta, Hero, inline, JsonLd, Layout, primary } from "@/components/cyber-resources";
import { StatStrip } from "@/components/vic-cyber";
import { asdAlerts, asdStates, scamwatch } from "@/lib/vic-cyber";
const path="/cybersecurity/dashboard";
export const metadata=cyberMeta("Australia & Victoria Cybercrime Reports Dashboard","See ASD’s latest annual ReportCyber figures, Victoria’s share, and official links to current alerts and monthly Scamwatch reporting.",path);
const states=[["Victoria",27],["Queensland",26],["New South Wales",22],["Western Australia",12],["South Australia",7],["ACT",2],["Northern Territory",2],["Tasmania",2]] as const;

export default function Dashboard() {
  return <Layout><Bread label="Reporting dashboard" /><JsonLd content={breadSchema("Reporting dashboard",path)} />
    <Hero label="11i Cyber · Reporting dashboard" title="What Australia is reporting" description="See the latest published annual cybercrime figures, and where to find current official alerts. There is no verified live Melbourne incident count on this page."><Link href="/cybersecurity/victoria" className={primary}>Get the Victorian business guide</Link></Hero>
    <div className={`${container} space-y-7 py-8`}>
      <StatStrip />
      <section className="rounded-2xl border border-slate-200 p-5 sm:p-7"><h2 className="text-2xl font-semibold">Share of reports by state or territory</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">ASD ReportCyber, 1 July 2025 to 30 June 2026. These are reported shares, not a measure of risk per person or an estimate of attacks by city.</p>
        <dl className="mt-5 max-w-3xl space-y-3">{states.map(([name,share]) => <div key={name} className="grid grid-cols-[minmax(7.2rem,12rem)_minmax(3.5rem,1fr)] items-center gap-3 text-sm"><dt className="font-medium text-slate-800">{name}</dt><dd className="grid grid-cols-[minmax(2rem,1fr)_2.7rem] items-center gap-2 text-right font-bold tabular-nums"><span aria-hidden="true" className="block h-3 rounded bg-slate-100"><span className={`block h-full rounded ${name==="Victoria"?"bg-teal-700":"bg-blue-700"}`} style={{width:`${share/30*100}%`}} /></span>{share}%</dd></div>)}</dl>
        <p className="mt-4 text-sm text-slate-600"><a href={asdStates} className={inline}>Read ASD’s state breakdown</a>. Figures are rounded.</p>
      </section>
      <section><h2 className="text-2xl font-semibold">Where to check for updates</h2><div className="mt-3 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Updates as published</p><h3 className="mt-2 text-lg font-semibold">ASD cyber alerts</h3><p className="mt-2 text-sm leading-6 text-slate-700">Current advisories and prevention guidance. An alert isn’t a count of businesses attacked.</p><ul className="mt-3 space-y-3 border-t border-slate-200 pt-3 text-sm leading-6">
          <li><time dateTime="2026-12-17" className="font-semibold text-slate-700">17 Dec 2026</time> · <a className={inline} href="https://www.cyber.gov.au/news/get-cyber-ready-before-christmas">Prepare for holiday gaps in coverage</a></li>
          <li><time dateTime="2026-12-10" className="font-semibold text-slate-700">10 Dec 2026</time> · <a className={inline} href="https://www.cyber.gov.au/alert/australian-businesses-targeted-with-fake-it-support-calls">Verify unexpected IT support calls</a></li>
        </ul><a href={asdAlerts} className={`mt-3 inline-block ${inline}`}>Open official alerts</a></article>
        <article className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Updated monthly</p><h3 className="mt-2 text-lg font-semibold">Scamwatch reporting dashboard</h3><p className="mt-2 text-sm leading-6 text-slate-700">Filter public scam reports in the National Anti-Scam Centre’s own dashboard. Scamwatch and ReportCyber are different data sources; do not add them together.</p><a href={scamwatch} className={`mt-3 inline-block ${inline}`}>Explore official scam statistics</a></article>
      </div></section>
    </div>
  </Layout>;
}
