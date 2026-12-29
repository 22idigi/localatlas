import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
 title: "Google Maps Holiday Hours for Multiple Locations: A 10-Minute Checklist",
 description: "Check every branch's holiday hours, get sign-off and verify special hours and booking links on Google Maps before the holiday.",
 alternates: { canonical: "/blog/google-maps-holiday-hours-multiple-locations" },
};

const guide = [
 {title:"Which branches change hours? (2 minutes)", body:"Open your approved location list. For each branch, record the date, time zone, exact opening and closing times, whether it is closed, responsible manager and booking URL. For New Year’s Eve and New Year’s Day, record each date separately. Include branches whose regular hours will remain unchanged."},
 {title:"Who approves updates? (2 minutes)", body:"Ask the named location owner to sign off on the actual staffing schedule. Check catering, clinic, delivery and appointment availability separately when their hours differ from the storefront. Do not assume all branches follow one timetable."},
 {title:"How do I set special hours? (3 minutes)", body:"An authorised owner or manager can open each Google Business Profile, choose Edit profile, then Business information and Hours. Open Special hours, review the date or add it, enter the confirmed opening times or mark it closed for that date, and save. Leave normal weekly hours intact. Google recommends confirming holiday hours even when they match the usual schedule."},
 {title:"What must staff verify afterwards? (3 minutes)", body:"Compare the public Google listing against the signed-off record. Open the location page and booking link as a customer and confirm the advertised availability. Log the date, person responsible, public result and unresolved issues. Recheck pending edits rather than assuming a saved change is already visible."},
];
const example = [
 ["Branch A", "31 Dec 09:00–15:00", "1 Jan closed", "Manager A"],
 ["Branch B", "31 Dec regular hours", "1 Jan 10:00–14:00", "Manager B"],
 ["Branch C", "31 Dec closed", "1 Jan regular hours", "Manager C"],
];

export default function HolidayHoursPage(){
 return <><SiteHeader/><main id="main-content"><article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
 <Link href="/blog" className="font-semibold text-blue-800 underline underline-offset-4">All local growth guides</Link>
 <p className="mt-6 text-sm font-bold uppercase tracking-widest text-blue-800">Branch operations · Checklist</p>
 <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Google Maps holiday hours for multiple locations: a 10-minute checklist</h1>
 <p className="mt-5 text-lg leading-8 text-slate-700">Holiday hours are a customer-service commitment. Verify every location's actual schedule before you change Google Maps or invite customers to book. Allow extra time for multi-branch approvals and pending edits; ten minutes is a starting checklist, not a publishing promise.</p>
 <ol className="mt-8 space-y-5">{guide.map((item,i)=><li key={item.title} className="rounded-2xl border border-slate-200 p-5 sm:p-6"><p className="text-sm font-bold text-blue-800">Step {i+1}</p><h2 className="mt-2 text-2xl font-semibold">{item.title}</h2><p className="mt-3 leading-7 text-slate-700">{item.body}</p></li>)}</ol>
 <section className="mt-9"><h2 className="text-2xl font-semibold">Example: one shared branch record</h2><p className="mt-3 leading-7 text-slate-700">Illustrative only. Copy this into your own list; add a booking URL, approval time and verification result for each location.</p>
 <div className="mt-4 space-y-3">{example.map(([branch,dec,jan,owner])=><div key={branch} className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">{branch}</h3><p className="mt-1 text-sm text-slate-700">{dec} · {jan}</p><p className="mt-2 text-sm text-slate-600">Owner: {owner} · Verification pending</p></div>)}</div>
 <p className="mt-5 leading-7 text-slate-700">For longer temporary closures or overnight hours, check Google’s specific instructions rather than guessing. Its bulk-upload rules also warn that including empty columns can erase existing information. Use the official <a className="font-semibold text-blue-800 underline" href="https://support.google.com/business/answer/6303076">Google Business Profile special-hours guide</a> and inspect the public profile when changes are visible.</p></section>
 <section className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6"><h2 className="text-2xl font-semibold">Start with one location</h2><p className="mt-3 leading-7 text-slate-700">11i Maps helps structure approved branch facts, responsibilities and checks. Start with a free self-assessment; request a one-location read-only walkthrough if you need help. Available connections depend on authorisation and platform support.</p><div className="mt-4 flex flex-wrap gap-3"><Link href="/local-visibility-audit" className="inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white">Check branch readiness</Link><Link href="/demo" className="inline-flex min-h-11 items-center rounded-lg border border-blue-300 px-4 py-2 font-semibold text-blue-800">See a walkthrough</Link></div><p className="mt-4 text-sm"><Link href="/maps" className="text-blue-800 underline">Explore 11i Maps</Link> · <Link href="/features/google-business-profile" className="text-blue-800 underline">Google Business Profile connections</Link></p></section>
 <p className="mt-6 text-sm text-slate-600">Source: Google Business Profile Help, checked 29 December 2026.</p>
 </article></main><SiteFooter/></>;
}
