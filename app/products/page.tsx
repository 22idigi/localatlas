import Link from "next/link";
import { ProductCards } from "@/components/11i-suite";
import { Layout, Hero, container, secondary } from "@/components/cyber-resources";
export const metadata = {title:{absolute:"11i Offers | Maps Management, Local SEO & Cybersecurity"},description:"Compare 11i’s multi-location Maps management, managed Local SEO and practical cybersecurity support.",alternates:{canonical:"/products"}};
export default function ProductsPage() {
  return <Layout><Hero label="How 11i helps" title="Get found and keep your business running." description="Start with the job you need done. Manage your locations, improve local search visibility or get a cybersecurity fix list." />
    <div className={`${container} space-y-7 py-8`}><ProductCards /><Link href="/contact" className={secondary}>Contact 11i</Link></div>
  </Layout>;
}
