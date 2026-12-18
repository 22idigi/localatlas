import Link from "next/link";
import { Mail } from "lucide-react";
import { cyberBase } from "@/lib/cyber-content";
import { Bread, breadSchema, container, cyberMeta, Hero, inline, JsonLd, Layout, primary, secondary } from "@/components/cyber-resources";

const path = `${cyberBase}/review`;
export const metadata = cyberMeta("Small Business Cybersecurity Readiness Review", "Request a scoped cybersecurity review for your business website, store or office. Open through Christmas and New Year, with a reply within 24 hours.", path);
const email = `mailto:hi@11i.co?subject=${encodeURIComponent("Cyber readiness review enquiry")}&body=${encodeURIComponent("Business name:\nPublic website (optional):\nWhat would you like reviewed?\nBest time for a call (optional):\n\nPlease do not include passwords, logs, payment details or confidential files.")}`;

export default function CyberReview() {
  return <Layout>
    <Bread label="Readiness review" />
    <JsonLd content={breadSchema("Readiness review",path)} />
    <Hero label="A 22i Solutions LLP service" title="Small business cybersecurity readiness review" description="Find the problems most likely to interrupt orders, invoices or customer enquiries. Start with a scoped review and get a fix list your team can use.">
      <a href={email} className={primary}><Mail aria-hidden="true" className="h-4 w-4" /> Request a scoped quote</a>
      <Link href={`${cyberBase}/checklist`} className={secondary}>Try the free checklist first</Link>
    </Hero>
    <div className={`${container} grid gap-7 py-9 lg:grid-cols-[1.6fr_1fr]`}>
      <div className="space-y-8">
        <section><h2 className="text-2xl font-semibold">What will the review cover?</h2><p className="mt-3 leading-7 text-slate-700">We agree on the systems to review with you first. Typical areas include account ownership and recovery, backups and restore evidence, software update responsibilities, and sign-off for payment changes. We focus on business impact: what stops working, who can act, and which fix comes first.</p></section>
        <section><h2 className="text-2xl font-semibold">What will you get back?</h2><ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-slate-700"><li>A short written list of gaps, ordered by operational impact.</li><li>A recommended next action, suggested owner and evidence of completion for each priority.</li><li>A separate estimate for any agreed implementation or specialist work.</li></ol></section>
        <section><h2 className="text-2xl font-semibold">How much does it cost?</h2><p className="mt-3 leading-7 text-slate-700">Pricing depends on the number of systems or locations, platform complexity, the quality of existing records and whether you need review only or implementation. We confirm the scope, fee and delivery timeline before paid work starts.</p></section>
        <section><h2 className="text-2xl font-semibold">Is this a penetration test or emergency response?</h2><p className="mt-3 leading-7 text-slate-700">No. This is a readiness review, not a penetration test, certification or emergency response service. If a specialist assessment is appropriate, its scope, authorisation, fees and dates are agreed separately. Suspect an active incident? Contact your IT or incident-response provider and your bank if payments may be affected; don’t wait for a quote.</p></section>
      </div>
      <aside className="h-fit rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6"><h2 className="text-xl font-semibold">Open through Christmas and New Year</h2><p className="mt-3 leading-7 text-slate-800">We respond to enquiries within 24 hours. For eligible work, initial results can also be available within 24 hours of the agreed start. We confirm eligibility, scope and the final delivery timeline after the initial audit.</p><p className="mt-4 text-sm leading-6 text-slate-700">Email <a href={email} className={inline}>hi@11i.co</a> with your business name and what you need help with. Please don’t send passwords, logs or confidential records.</p></aside>
    </div>
  </Layout>;
}
