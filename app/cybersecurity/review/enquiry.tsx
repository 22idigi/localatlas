"use client";
import { useState } from "react";
import { regions, reviewEmail } from "@/lib/vic-cyber";

const concerns = ["Unexpected payment or supplier details", "Email, accounts or staff access", "Website enquiries, checkout or bookings", "Backups and recovery", "Several locations or systems", "Something else"];

export default function Enquiry() {
  const [area,setArea]=useState("");
  const [priority,setPriority]=useState("");
  const [ready,setReady]=useState(false);
  const generated=`${reviewEmail}?subject=${encodeURIComponent("11i Cyber: Victorian business review")}&body=${encodeURIComponent(`Hi 11i,\n\nI'd like to scope a cyber readiness review.\nArea: ${area}\nPriority: ${priority}\nBusiness name:\nPublic website (optional):\n\nPlease let me know what you’d check, what you’d need from us and the estimated fee.\n`)}`;
  return <form className="mt-4 grid min-w-0 max-w-xl grid-cols-1 gap-4" onSubmit={e=>{e.preventDefault();setReady(true)}}>
    <label htmlFor="review-area" className="grid min-w-0 grid-cols-1 gap-2 text-sm font-semibold">Where is the business?<select id="review-area" value={area} onChange={e=>{setArea(e.target.value);setReady(false)}} required className="min-h-12 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 text-base font-normal text-slate-900"><option value="">Choose an area</option>{regions.map(x=><option key={x.id}>{x.name}</option>)}<option>Elsewhere in Australia</option><option>Outside Australia</option></select></label>
    <label htmlFor="review-priority" className="grid min-w-0 grid-cols-1 gap-2 text-sm font-semibold">Which risk should we start with?<select id="review-priority" value={priority} onChange={e=>{setPriority(e.target.value);setReady(false)}} required className="min-h-12 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 text-base font-normal text-slate-900"><option value="">Choose a priority</option>{concerns.map(x=><option key={x}>{x}</option>)}</select></label>
    {!ready ? <button type="submit" className="w-fit rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">Prepare my enquiry</button> : <div aria-live="polite" className="rounded-xl border border-teal-200 bg-teal-50 p-4"><p className="mb-2 text-sm text-teal-950">Your draft is ready. Nothing has been sent.</p><a href={generated} className="inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800">Open email draft</a></div>}
    <p className="text-sm leading-6 text-slate-700">Your selections stay in this tab unless you send the email. Prefer to email directly? <a className="font-semibold text-blue-800 underline" href={reviewEmail}>hi@11i.co</a>. Don’t send passwords, incident logs or confidential records.</p>
  </form>;
}
