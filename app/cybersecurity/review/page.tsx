import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Bread, breadSchema, container, cyberMeta, inline, JsonLd, Layout, primary, secondary } from "@/components/cyber-resources";
import { IncidentNotice } from "@/components/vic-cyber";
import Enquiry from "./enquiry";

const path="/cybersecurity/review";
export const metadata=cyberMeta("Cybersecurity Readiness Review Melbourne & Victoria","Get a practical cybersecurity fix list for your Melbourne or regional Victorian small business. Scope and quote before paid work.",path);
const timing="We respond to enquiries within 24 hours. For eligible work, initial results can also be available within 24 hours of the agreed start. We confirm eligibility, scope and the final delivery timeline after the initial audit.";
const sample=[
  ["Payments","Supplier bank details can be changed by one person.","Require a callback to the known number and a separate approver.","Finance lead"],
  ["Recovery","Only one person knows how to restore the site.","Have the deputy recover a non-sensitive sample in a test environment.","Website owner"],
  ["Access","A previous contractor still has store access.","List owners, remove unneeded access and confirm who can recover the account.","Store owner"],
];
export default function CyberReview() {
  return <Layout>
    <Bread label="Readiness review" /><JsonLd content={breadSchema("Readiness review",path)} />
    <section className="border-y border-teal-100 bg-teal-50"><div className={`${container} grid items-center gap-7 py-8 sm:py-12 lg:grid-cols-[1fr_.9fr]`}>
      <div><p className="text-xs font-bold normal-case tracking-widest text-teal-800">11i Cyber · Melbourne & regional Victoria</p><h1 className="mt-3 text-[clamp(2.2rem,5.2vw,4.4rem)] font-semibold leading-[1.05] tracking-tight">Know what to fix before the next scare.</h1><p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">If you’re not sure who can recover your email, change supplier bank details or get bookings working again, start there. Get a short fix list with what to do first and who should own it.</p>
      <div className="mt-5 flex flex-wrap gap-3"><a className={primary} href="#scope">Request a scoped review <ArrowRight aria-hidden="true" className="h-4 w-4" /></a><Link href="/cybersecurity/checklist" className={secondary}>Try the free checklist</Link></div>
      <p className="mt-3 text-sm text-slate-700">24-hour enquiry reply · Scope and fee agreed before work starts</p></div>
      <figure><Image src="/victoria/vic-business.webp" alt="Illustration of two small-business colleagues reviewing supplier paperwork" width={1152} height={768} sizes="(max-width:1023px) 92vw, 500px" priority className="aspect-[3/2] w-full rounded-2xl object-cover shadow-sm" /><figcaption className="mt-2 text-xs leading-5 text-slate-600">Illustrative scene, not a client photograph.</figcaption></figure>
    </div></section>
    <div className={`${container} space-y-8 py-7 sm:py-9`}>
      <IncidentNotice />
      <section><h2 className="text-2xl font-semibold">What lands on your desk?</h2><p className="mt-2 max-w-3xl leading-7 text-slate-700">A short list of risks ranked by what could disrupt the business. Each item has an owner, a first action and a way to tell whether it’s fixed. This is what a sample handover looks like:</p><ul className="mt-4 grid gap-4 md:grid-cols-3">{sample.map(([name,risk,action,owner])=><li className="rounded-2xl border border-slate-200 p-4 sm:p-5" key={name}><h3 className="font-semibold text-teal-800">{name}</h3><p className="mt-2 leading-6 text-slate-700">{risk}</p><p className="mt-2 text-sm leading-6 text-slate-700"><strong>First fix:</strong> {action}</p><p className="mt-2 text-xs font-semibold text-slate-600">Suggested owner: {owner}</p></li>)}</ul></section>
      <section id="scope" className="grid scroll-mt-24 grid-cols-1 gap-6 rounded-2xl border border-teal-200 bg-teal-50/40 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]">
        <div className="min-w-0"><h2 className="text-2xl font-semibold">Tell us what you can’t afford to lose.</h2><p className="mt-2 max-w-xl leading-7 text-slate-700">Pick your area and biggest risk. Get a draft you can email without sharing confidential details.</p><Enquiry /></div>
        <aside className="self-start rounded-xl bg-white p-5"><h3 className="text-lg font-semibold">Open through Christmas and New Year</h3><p className="mt-2 text-sm leading-6 text-slate-700">{timing}</p><p className="mt-3 text-sm leading-6 text-slate-700">We’ll discuss whether it’s a fit, what we can check and the fee. There’s no work order or payment when you enquire.</p></aside>
      </section>
      <section className="space-y-3"><h2 className="text-2xl font-semibold">Before you ask for a quote</h2>
        <details className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">How are fees decided?</summary><p className="mt-2 leading-7 text-slate-700">Fees depend on systems, locations and whether you want a review or implementation. Get a written scope, exclusions and quote before committing.</p></details>
        <details className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">Do you cover regional Victoria?</summary><p className="mt-2 leading-7 text-slate-700">We offer remote readiness reviews across Melbourne and regional Victoria. <Link href="/cybersecurity/victoria#regions" className={inline}>See region-specific examples</Link>.</p></details>
        <details className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">Is it incident response or a penetration test?</summary><p className="mt-2 leading-7 text-slate-700">No. This is a defensive readiness review, not emergency support, certification or a penetration test. Specialist work is separate and requires its own agreement and written authorisation.</p></details></section>
    </div>
  </Layout>;
}
