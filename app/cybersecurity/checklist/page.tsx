import Link from "next/link";
import { cyberBase, cyberChecks } from "@/lib/cyber-content";
import { Bread, breadSchema, container, cyberMeta, Hero, JsonLd, Layout, secondary } from "@/components/cyber-resources";
import { Assessment } from "./assessment";

const path = `${cyberBase}/checklist`;
export const metadata = cyberMeta("Free Cyber Readiness Self-Assessment", "Answer seven questions about access, backups and payments to get a practical cybersecurity fix list. No email and no website scan.", path);
export default function CyberChecklist() {
  return <Layout><Bread label="Free checklist" /><JsonLd content={breadSchema("Free checklist",path)} />
    <Hero label="Free tool · No signup" title="Seven questions to check your cyber readiness" description="See what’s already in place and what to fix next. Your answers stay in this page while it’s open. We don’t collect or store your responses." />
    <div className={`${container} py-8`}><div className="max-w-3xl"><Assessment items={cyberChecks} /><p className="mb-3 mt-7 text-sm leading-6 text-slate-700">Need help turning these answers into an implementation plan?</p><Link href={`${cyberBase}/review`} className={secondary}>See the scoped review</Link></div></div>
  </Layout>;
}
