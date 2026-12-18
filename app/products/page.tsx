import Link from "next/link";
import { ProductCards } from "@/components/11i-suite";
import { Layout, Hero, container, secondary } from "@/components/cyber-resources";
export const metadata = {title:{absolute:"11i Products | Maps, Cyber, Keywords and Value"},description:"Compare what you can use now, and what’s in development at 11i.",alternates:{canonical:"/products"}};
export default function ProductsPage() {
  return <Layout><Hero label="11i Products" title="Tools you can use. Projects in development." description="Start with Maps or Cyber today. The keyword and commerce workspaces are not yet open for public use." />
    <div className={`${container} space-y-8 py-8`}><ProductCards />
      <section id="keywords" className="scroll-mt-24 rounded-2xl border border-violet-200 bg-violet-50 p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-violet-800">In development</p><h2 className="mt-2 text-2xl font-semibold">11i Keywords</h2><p className="mt-2 max-w-3xl leading-7 text-slate-700">The workflow starts with a site and a brief: group queries by the job the visitor wants done, match each group to an existing page or a new brief, and track what ships. Built from the open-source OpenSEO project. Live keyword data requires a configured provider; this workspace is not publicly available.</p></section>
      <section id="value" className="scroll-mt-24 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-amber-900">Prototype</p><h2 className="mt-2 text-2xl font-semibold">11i Value</h2><p className="mt-2 max-w-3xl leading-7 text-slate-700">Compare a product’s effective price, what’s included and the trade-offs behind the score. The prototype uses example data, not verified live retailer prices. Merchant feeds and Shopify integration are not available here.</p></section>
      <Link href="/contact" className={secondary}>Contact 11i about a product</Link>
    </div></Layout>;
}
