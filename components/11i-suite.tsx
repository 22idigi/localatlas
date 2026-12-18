import Link from "next/link";
import { ArrowRight, BarChart3, MapPinned, Search, ShieldCheck } from "lucide-react";
import { products } from "@/lib/11i-products";
const icons = { maps:MapPinned, cyber:ShieldCheck, keywords:Search, value:BarChart3 };

export function ProductCards() {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{products.map((product) => {
    const Icon = icons[product.slug];
    return <li key={product.slug} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2"><Icon aria-hidden="true" className="h-6 w-6 text-slate-700" /><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${product.tone}`}>{product.status}</span></div>
      <h3 className="mt-5 text-xl font-bold tracking-tight">{product.name}</h3><p className="mt-2 font-semibold leading-6 text-slate-800">{product.job}</p><p className="mt-2 grow text-sm leading-6 text-slate-600">{product.detail}</p>
      <Link href={product.href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-800 underline-offset-4 hover:underline">{product.cta}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
    </li>;
  })}</ul>;
}
