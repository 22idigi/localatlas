import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarCheck2, Check, ChevronRight, ClipboardCheck, Clock3, MapPin, Search, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { primary, secondary } from "@/components/cyber-resources";
import { asdStates } from "@/lib/vic-cyber";

export const metadata: Metadata = {
  title: { absolute: "11i | Multi-location Maps, Local SEO & Cybersecurity" },
  description: "Manage Google Maps listings across locations, improve local search visibility and protect payments, account access and backups. Start with a free check.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "11i", title: "11i | Maps management, Local SEO & Cybersecurity", description: "Keep your locations accurate, be easier to find and protect the work behind each enquiry.", url: "/", images: [{ url: "/victoria/11i-offers.png", width: 1200, height: 630, alt: "11i: multi-location Maps management, Local SEO and cybersecurity" }] },
  twitter: { card: "summary_large_image", title: "11i | Maps management, Local SEO & Cybersecurity", images: ["/victoria/11i-offers.png"] },
};

const offers = [
  {
    id:"maps", n:"01", type:"Software", title:"Multi-location Maps management", icon:MapPin,
    description:"Keep approved branch facts, named owners, hours and booking links in one place. Available connections are confirmed before onboarding.",
    before:"A customer checks the holiday hours for the wrong branch.",
    after:"Each branch has an approved hours record, a named owner and its own booking link.",
    measure:"Branches with verified hours and working links",
    href:"/maps", action:"Explore 11i Maps", extra:"/local-visibility-audit", detail:"Check branch readiness (free self-assessment)",
  },
  {
    id:"local-seo", n:"02", type:"Managed service", title:"Local SEO that gives customers a next step", icon:Search,
    description:"Give every location a page that answers what people actually search for: services, opening hours, directions and how to book. Fix the listing and page gaps that send customers elsewhere.",
    before:"Three branches share a generic page and one contact button.",
    after:"People land on the right branch page and can call, get directions or book from there.",
    measure:"Branch-specific enquiries and booking actions",
    href:"/services", action:"Explore Local SEO services", extra:"/local-visibility-audit", detail:"Run the free local visibility audit",
  },
  {
    id:"cyber", n:"03", type:"Free tools + scoped review", title:"Small-business cybersecurity", icon:ShieldCheck,
    description:"Make it harder for a fake invoice, a locked inbox or a missing backup to stop the day’s work. Start with a free checklist or get a prioritised fix list for your team.",
    before:"One person can approve a bank-detail change from an email.",
    after:"Finance calls the supplier on a known number and a second person approves the change.",
    measure:"Payment changes independently verified",
    href:"/cybersecurity", action:"Explore cybersecurity", extra:"/cybersecurity/victoria", detail:"Read the Melbourne and Victoria guide",
  },
] as const;

const width = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const label = "text-xs font-bold uppercase tracking-[.15em] text-blue-800";
const textLink = "font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-950";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";

function WorkflowGraphic() {
  return <figure className="min-w-0 rounded-[1.45rem] border border-slate-200 bg-white p-4 shadow-[0_18px_45px_-24px_#1e3a5f55] sm:p-6">
    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
      <span className="text-sm font-bold text-slate-950">Example: three branches, one holiday change</span>
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">Illustrative</span>
    </figcaption>
    <div className="mt-4 grid gap-3 min-[430px]:grid-cols-2">
      <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4"><Clock3 aria-hidden="true" className="mb-3 h-5 w-5 text-amber-800" /><p className="text-xs font-bold uppercase tracking-wide text-amber-900">Before</p><p className="mt-1 text-sm font-semibold text-slate-950">Hours live in emails and chats.</p><p className="mt-1 text-xs leading-5 text-slate-700">Nobody is sure which listing was updated.</p></div>
      <div className="min-w-0 rounded-xl border border-teal-200 bg-teal-50 p-3 sm:p-4"><CalendarCheck2 aria-hidden="true" className="mb-3 h-5 w-5 text-teal-800" /><p className="text-xs font-bold uppercase tracking-wide text-teal-900">After</p><p className="mt-1 text-sm font-semibold text-slate-950">One update list with clear owners.</p><p className="mt-1 text-xs leading-5 text-slate-700">Teams can check each branch and approve changes.</p></div>
    </div>
    <div className="mt-4 flex items-start gap-2 border-t border-slate-200 pt-3 text-xs leading-5 text-slate-700"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-800" /><span><strong>Success check:</strong> compare all three Google listings against the approved holiday schedule.</span></div>
  </figure>;
}

export default function HomePage() {
  return <><SiteHeader /><main id="main-content">
    <section className="border-b border-slate-200 bg-[linear-gradient(120deg,#f8fafc,#fff_42%,#e9f2ff)]">
      <div className={width + " grid items-center gap-6 py-8 sm:gap-10 sm:py-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)]"}>
        <div><p className={label}>Maps management · Local SEO · Cybersecurity</p><h1 className="mt-3 max-w-3xl text-[clamp(2.15rem,5vw,4.3rem)] font-semibold leading-[1.06] tracking-tight text-slate-950">Make it easy to find you.<br />Keep it easy to run.</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">Plan accurate Google Maps information across branches. Turn local searches into clear next steps. Protect the accounts, payments and backups that keep your business open.</p>
          <p className="mt-3 text-sm leading-6 text-slate-700"><Link className={textLink} href="/blog/google-maps-holiday-hours-multiple-locations">Holiday hours: a 10-minute branch checklist</Link></p><div className="mt-5 flex flex-wrap gap-3"><a href="#free-tools" className={primary}>Start a free check <ArrowDown aria-hidden="true" className="h-4 w-4" /></a><a href="#products" className={secondary}>Compare the three offers</a></div>
        </div>
        <WorkflowGraphic />
      </div>
    </section>
    <section id="products" className={width + " scroll-mt-24 py-8 sm:py-12"} aria-labelledby="solutions-heading"><p className={label}>Before and after</p><h2 id="solutions-heading" className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Three problems we help fix</h2><p className="mt-2 max-w-2xl leading-7 text-slate-700">Examples show what changes in your day-to-day work, not promised rankings, savings or client results.</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {offers.map(({id,n,type,title,icon:Icon,description,before,after,measure,href,action,extra,detail}) => <article key={id} id={id} className="flex min-w-0 scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-2"><span className="rounded-lg bg-blue-50 p-2 text-blue-800"><Icon aria-hidden="true" className="h-5 w-5" /></span><span className="text-xs font-semibold text-slate-600">{n} / {type}</span></div>
          <h3 className="mt-4 text-xl font-semibold leading-6 tracking-tight text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
          <dl className="mt-4 grow space-y-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-6"><div><dt className="font-bold text-slate-900">Before</dt><dd className="text-slate-700">{before}</dd></div><div><dt className="font-bold text-teal-900">After</dt><dd className="text-slate-700">{after}</dd></div></dl>
          <p className="mt-3 text-xs leading-5 text-slate-700"><strong>What to measure:</strong> {measure}.</p>
          <Link href={href} className={textLink + " " + focus + " mt-3 inline-flex min-h-11 items-center gap-2 text-sm"}>{action}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>
          <Link href={extra} className={focus + " inline-flex min-h-11 items-center text-sm leading-5 text-slate-700 underline-offset-4 hover:underline"}>{detail}</Link>
        </article>)}
      </div>
    </section>
    <section id="free-tools" aria-labelledby="free-tools-heading" className="scroll-mt-24 border-y border-slate-200 bg-slate-950 text-white">
      <div className={width + " py-8 sm:py-11"}><p className="text-xs font-bold uppercase tracking-[.15em] text-blue-200">Tools you can use today</p><h2 id="free-tools-heading" className="mt-2 text-3xl font-semibold tracking-tight">Get a short list of what to fix.</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link href="/local-visibility-audit" className="group rounded-xl border border-white/20 bg-white/5 p-4 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-200"><ClipboardCheck aria-hidden="true" className="mb-3 h-5 w-5 text-blue-200" /><p className="text-xs font-bold uppercase tracking-wider text-blue-200">6 areas · Free self-assessment</p><h3 className="mt-2 text-lg font-semibold">Local visibility audit</h3><p className="mt-1 text-sm leading-6 text-slate-200">Check listings, reviews and location pages. Get priorities without logging in.</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">Start local audit <ChevronRight aria-hidden="true" className="h-4 w-4" /></span></Link>
          <Link href="/cybersecurity/checklist" className="group rounded-xl border border-white/20 bg-white/5 p-4 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-200"><ShieldCheck aria-hidden="true" className="mb-3 h-5 w-5 text-teal-200" /><p className="text-xs font-bold uppercase tracking-wider text-teal-200">7 questions · No signup</p><h3 className="mt-2 text-lg font-semibold">Cyber readiness checklist</h3><p className="mt-1 text-sm leading-6 text-slate-200">Check who controls access, how payments are approved and whether backups can be restored.</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">Start cyber checklist <ChevronRight aria-hidden="true" className="h-4 w-4" /></span></Link>
          <Link href="/cybersecurity/dashboard" className="group rounded-xl border border-white/20 bg-white/5 p-4 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-200"><MapPin aria-hidden="true" className="mb-3 h-5 w-5 text-blue-200" /><p className="text-xs font-bold uppercase tracking-wider text-blue-200">27% · Victoria’s reported share</p><h3 className="mt-2 text-lg font-semibold">Australian cyber reporting</h3><p className="mt-1 text-sm leading-6 text-slate-200">See published ReportCyber figures and links to official alerts. Not a live attack count.</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">View reporting dashboard <ChevronRight aria-hidden="true" className="h-4 w-4" /></span></Link>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-300">Victoria figure: <a href={asdStates} className="font-semibold text-blue-200 underline underline-offset-4">ASD FY 2025–26 state breakdown</a>. The free checks use your answers; they don’t scan your accounts or websites.</p>
      </div>
    </section>
    <section className={width + " grid gap-6 py-8 sm:py-11 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]"} aria-labelledby="often-asked">
      <div><h2 id="often-asked" className="text-2xl font-semibold">A couple of things to know</h2>
        <details className="mt-3 rounded-xl border border-slate-200 p-4"><summary className="min-h-8 cursor-pointer font-semibold">What’s the difference between Maps management and Local SEO?</summary><p className="mt-2 text-sm leading-6 text-slate-700">Maps management is how you keep business information accurate across branches. Local SEO improves how easily customers discover and choose each location, including the page they land on and what they can do next. <Link className={textLink} href="/services">See the managed service</Link>.</p></details>
        <details className="mt-3 rounded-xl border border-slate-200 p-4"><summary className="min-h-8 cursor-pointer font-semibold">Can you guarantee Google Maps rankings?</summary><p className="mt-2 text-sm leading-6 text-slate-700">No. Google weighs relevance, distance and prominence. We focus on changes you can verify, such as correct branch details, pages that answer the search and working booking links. <a className={textLink} href="https://support.google.com/business/answer/7091?hl=en">Read Google’s guidance</a>.</p></details>
      </div>
      <aside className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6"><h2 className="text-xl font-semibold text-slate-950">Need someone to help make the fixes?</h2><p className="mt-2 text-sm leading-6 text-slate-700">Tell us which branch, search problem or business workflow needs attention. We’ll help you choose what to review first.</p><Link href="/contact" className={primary + " mt-4"}>Talk to 11i <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></aside>
    </section>
  </main><SiteFooter /></>;
}
