"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const groups = [
  { label:"Maps management", links:[
    ["/maps","11i Maps overview"],
    ["/features/google-business-profile","Google Business Profile connections"],
    ["/features","See Maps features"],
    ["/pricing","Maps pricing"],
    ["/demo","Request a Maps walkthrough"],
  ]},
  { label:"Local SEO", links:[
    ["/services","Managed Local SEO"],
    ["/local-visibility-audit","Free local visibility audit"],
    ["/solutions/clinics","Local SEO for clinics"],
    ["/solutions/franchises","Local SEO for franchises"],
    ["/solutions","All industry solutions"],
  ]},
  { label:"Cybersecurity", links:[
    ["/cybersecurity","Cybersecurity overview"],
    ["/cybersecurity/checklist","Free cyber readiness checklist"],
    ["/cybersecurity/review","Request a scoped review"],
    ["/cybersecurity/victoria","Melbourne and regional Victoria"],
    ["/cybersecurity/dashboard","Australian reporting dashboard"],
  ]},
  { label:"Resources", links:[
    ["/blog","All guides"],
    ["/technical-seo","Technical SEO guides"],
    ["/local-visibility-audit","Free local visibility audit"],
    ["/cybersecurity/checklist","Free cyber readiness checklist"],
    ["/industries","Browse industries"],
    ["/help","Help"],
  ]},
] as const;

const outline = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  function closeDetails() {
    header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(details => {details.open = false;});
  }
  function close() { closeDetails(); setOpen(false); }
  useEffect(() => {
    if (!open && !header.current) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(details => {details.open = false;});
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return <header ref={header} className="sticky top-0 z-50 border-b border-slate-200 bg-white" onKeyDown={event => {
    if (event.key !== "Escape") return;
    const item = (event.target instanceof HTMLElement ? event.target.closest("details[open]") : null) as HTMLDetailsElement | null;
    if (item) {event.preventDefault(); item.open = false; item.querySelector("summary")?.focus(); return;}
    if (open) {event.preventDefault(); close(); menu.current?.focus();}
  }}>
    <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
      <Link href="/" aria-label="11i home" onClick={close} className={outline + " shrink-0 rounded-lg"}><Image src="/11i-maps-logo.png" alt="11i" width={124} height={52} className="h-10 w-auto object-contain" priority /></Link>
      <div className="hidden items-center gap-2 lg:flex">
        {groups.map(({label,links}) => <details key={label} name="11i-desktop-navigation" className="group relative">
          <summary className={"flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold text-slate-800 marker:hidden hover:bg-slate-100 [&::-webkit-details-marker]:hidden " + outline}>{label}<ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" /></summary>
          <ul className="absolute left-0 top-full mt-1 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10">{links.map(([href,title]) => <li key={href}><Link className={"flex min-h-11 items-center rounded-lg px-3 py-2 text-sm leading-5 text-slate-800 hover:bg-blue-50 hover:text-blue-900 " + outline} href={href} onClick={close}>{title}</Link></li>)}</ul>
        </details>)}
      </div>
      <div className="hidden shrink-0 items-center gap-3 lg:flex"><Link href="/login" onClick={close} className={"inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-slate-700 " + outline}>Maps sign in</Link><Link href="/contact" onClick={close} className={"inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800 " + outline}>Talk to 11i</Link></div>
      <button ref={menu} type="button" onClick={() => {if(open) close(); else setOpen(true);}} aria-expanded={open} aria-controls="11i-mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} className={"inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-900 hover:bg-slate-100 lg:hidden " + outline}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    </nav>
    {open && <nav aria-label="Mobile navigation" id="11i-mobile-menu" className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto border-t border-slate-200 bg-white px-5 pb-4 pt-2 lg:hidden">
      {groups.map(({label,links}) => <details key={label} name="11i-mobile-navigation" className="group rounded-lg border border-transparent open:border-slate-200">
        <summary className={"flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-3 text-sm font-semibold text-slate-900 marker:hidden hover:bg-slate-100 [&::-webkit-details-marker]:hidden " + outline}>{label}<ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" /></summary>
        <ul className="px-2 pb-1">{links.map(([href,title]) => <li key={href}><Link href={href} onClick={close} className={"flex min-h-11 items-center rounded-lg px-3 py-2 text-sm leading-5 text-slate-800 hover:bg-blue-50 " + outline}>{title}</Link></li>)}</ul>
      </details>)}
      <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-200 pt-2"><Link href="/login" onClick={close} className={"inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-800 " + outline}>Maps sign in</Link><Link href="/contact" onClick={close} className={"inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white " + outline}>Talk to 11i</Link></div>
    </nav>}
  </header>;
}
