import Link from "next/link";
import { Bread, breadSchema, container, cyberMeta, Hero, inline, JsonLd, Layout, primary, secondary } from "@/components/cyber-resources";
import { IncidentNotice, PainCards, ScopePrompt, StatStrip } from "@/components/vic-cyber";
import { askReview, regions } from "@/lib/vic-cyber";
const path="/cybersecurity/victoria";
export const metadata=cyberMeta("Small Business Cybersecurity in Melbourne & Victoria","Practical steps for fake invoices, lost inbox access or failed bookings. Advice for Melbourne, Geelong, Ballarat, Bendigo and all five Victorian regions.",path);

const checks: Record<string, {proof:string; owner:string}> = {
  "melbourne":{owner:"Accounts payable",proof:"Pull the next changed supplier record. Both approvers should be able to say which trusted number was used and where the approval was recorded."},
  "barwon-south-west":{owner:"Booking or reception lead",proof:"Use a labelled test booking and check that the team can see it in the inbox and booking system. Record who covers the mailbox on weekends."},
  "gippsland":{owner:"Office manager",proof:"Run a five-minute handover with a field supervisor. They should know who to call from a separate device and who can authorise an urgent purchase."},
  "grampians":{owner:"Operations lead",proof:"Record the restored file’s date and the elapsed time. Ask dispatch to confirm the schedule is usable before claiming your recovery plan works."},
  "hume":{owner:"Store or systems owner",proof:"Compare approved users with actual access. Remove a sample former contractor and confirm the remaining manager can still dispatch orders and recover the account."},
  "loddon-mallee":{owner:"Regional manager",proof:"Ask one nominated person at every site for the same three items: a named account owner, last restore date and an escalation contact. Escalate exceptions rather than averaging them away."},
};

export default function Victoria() {
  return <Layout><Bread label="Melbourne and Victoria" /><JsonLd content={breadSchema("Melbourne and Victoria",path)} />
    <Hero label="For Melbourne and regional Victoria" title="If your inbox stopped today, could business carry on?" description="Find the first step for the problems Victorian operators can recognise: an unexpected bank detail change, a locked account or a booking form that quietly stops working."><Link href="#changed-bank-details" className={primary}>Find my next step</Link><Link href={askReview} className={secondary}>Request a scoped review</Link></Hero>
    <div className={`${container} space-y-8 py-8`}>
      <IncidentNotice />
      <section><h2 className="mb-4 text-2xl font-semibold">Start with what changed</h2><PainCards /></section>
      <section id="regions" className="scroll-mt-24"><h2 className="text-2xl font-semibold">Pick your part of Victoria</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">These are example workflows and not a report of actual incidents. Geography follows <a href="https://www.rdv.vic.gov.au/regional-development-australia/about" className={inline}>Regional Development Victoria</a>. Support is remote; no claim of a local 11i office.</p>
        <nav aria-label="Victorian regions" className="mt-3 flex flex-wrap gap-2">{regions.map((x) => <a key={x.id} href={`#${x.id}`} className="rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-blue-600">{x.name}</a>)}</nav>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{regions.map((x) => <article id={x.id} key={x.id} className="scroll-mt-24 rounded-2xl border border-slate-200 p-5"><h3 className="text-xl font-semibold">{x.name}</h3><p className="mt-1 text-sm font-medium text-teal-800">{x.towns}</p><p className="mt-3 leading-7 text-slate-700">{x.scenario}</p><p className="mt-2 leading-7 text-slate-700"><strong>First move:</strong> {x.fix}</p><p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700"><strong>{checks[x.id].owner}:</strong> {checks[x.id].proof}</p><Link href={`/cybersecurity/${x.related}`} className={`mt-3 inline-flex min-h-11 items-center text-sm ${inline}`}>Open the matching checklist</Link></article>)}</div>
      </section>
      <StatStrip /><Link href="/cybersecurity/dashboard" className={secondary}>See the Australia & Victoria dashboard</Link>
      <ScopePrompt />
    </div>
  </Layout>;
}
