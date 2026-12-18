import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { ReactNode } from "react";

export default function TechnicalLayout({ children }: { children: ReactNode }) {
  return <><SiteHeader/><main className="min-h-[60vh] bg-slate-50 text-slate-950">{children}</main><SiteFooter/></>;
}
