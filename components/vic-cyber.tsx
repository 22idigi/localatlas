import Link from "next/link";
import { ArrowRight, CircleHelp, FileCheck2, Mail, ShieldCheck } from "lucide-react";
import { askReview, asdNotes, asdReport, asdStates, painPoints, reportCyber } from "@/lib/vic-cyber";
import { inline, primary, secondary } from "@/components/cyber-resources";

export function IncidentNotice() {
  return <aside className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950"><strong>Something happening now?</strong> If money moved, call your bank immediately. If an account or system may be compromised, contact your IT provider and <a href={reportCyber} className="font-semibold underline underline-offset-4">ReportCyber</a>. Don’t wait for a sales reply.</aside>;
}
export function PainCards() {
  const icons=[FileCheck2,Mail,CircleHelp];
  return <ul className="grid gap-4 md:grid-cols-3">{painPoints.map((x,i) => {
    const Icon=icons[i];
    return <li id={x.id} key={x.id} className="flex scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-5"><Icon aria-hidden="true" className="h-6 w-6 text-teal-700" /><h3 className="mt-3 text-xl font-semibold tracking-tight">{x.title}</h3><p className="mt-2 grow text-sm leading-6 text-slate-700">{x.detail}</p><Link href={x.href} className={`mt-4 inline-flex min-h-11 items-center gap-2 text-sm ${inline}`}>{x.cta}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0"/></Link></li>;
  })}</ul>;
}
export function StatStrip() {
  return <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6"><p className="text-xs font-bold uppercase tracking-widest text-slate-700">Published reporting · Australia · FY 2025–26</p><dl className="mt-3 grid gap-3 sm:grid-cols-3">
    <div className="rounded-xl bg-white p-4"><dt className="text-sm font-semibold text-slate-700">National reports</dt><dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">82,000+</dd><p className="text-sm text-slate-600">Submitted to ReportCyber</p></div>
    <div className="rounded-xl bg-white p-4"><dt className="text-sm font-semibold text-slate-700">Victoria’s share</dt><dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">27%</dd><p className="text-sm text-slate-600">Of reports in ASD’s state breakdown</p></div>
    <div className="rounded-xl bg-white p-4"><dt className="text-sm font-semibold text-slate-700">Reported small-business cost</dt><dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">A$55,400</dd><p className="text-sm text-slate-600">National self-reported average per report</p></div>
  </dl><p className="mt-3 text-sm leading-6 text-slate-700">Historical reports, not total attacks or a live Melbourne count. These figures do not predict any individual business’s loss. <a href={asdReport} className={inline}>ASD annual figures</a> · <a href={asdStates} className={inline}>State breakdown</a> · <a href={asdNotes} className={inline}>Source notes</a></p></div>;
}
export function ScopePrompt({label = "Request a scoped review"}: {label?:string}) {
  return <aside className="rounded-2xl bg-slate-950 p-5 text-white sm:p-7"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-200"><ShieldCheck aria-hidden="true" className="h-4 w-4" /> Prevention, not emergency response</p><h2 className="mt-3 text-2xl font-semibold">Sort out the risk before it becomes the next urgent thing.</h2><p className="mt-2 max-w-2xl leading-7 text-slate-200">Tell us what you can’t afford to lose access to. If a review fits, we’ll scope what to check, what you’ll get back and when.</p><div className="mt-5 flex flex-wrap gap-3"><Link href={askReview} className={primary}>{label}</Link><Link href="/cybersecurity/checklist" className={secondary}>Try the free readiness check</Link></div></aside>;
}
