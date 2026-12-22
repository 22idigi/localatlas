import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { WhatsAppFloater } from "@/components/whatsapp-floater";

export const metadata: Metadata = {
  metadataBase: new URL("https://11i.co"),
  title: { default: "11i | Multi-location Maps, Local SEO & Cybersecurity", template: "%s | 11i" },
  description: "Manage multi-location listings, improve local search visibility and protect business accounts, payments and backups.",
  verification: {
    google: "pkoBRPBjOLu5hPCITtWdLPMM2ChmD-HkRUHmR7pvSdw",
    other: { "msvalidate.01": "B0A3B722470362A440D1286C188BF37C" },
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", locale: "en_IN", url: "https://11i.co", siteName: "11i", title: "11i | Maps management, Local SEO & Cybersecurity", description: "Keep business listings accurate, improve local visibility and protect everyday operations.", images: [{ url: "/victoria/11i-offers.png", width: 1200, height: 630, alt: "11i: Maps management, Local SEO and cybersecurity" }] },
  twitter: { card: "summary_large_image", title: "11i | Maps management, Local SEO & Cybersecurity", description: "Keep business listings accurate, improve local visibility and protect everyday operations.", images: ["/victoria/11i-offers.png"] },
};
const organization = { "@context": "https://schema.org", "@type": "Organization", "@id": "https://11i.co/#organization", name: "11i", url: "https://11i.co", logo: "https://11i.co/11i-maps-logo.png", email: "hi@11i.co", contactPoint: [{ "@type": "ContactPoint", telephone: "+91-9885111101", contactType: "sales", availableLanguage: ["English"] }] };
const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": "https://11i.co/#website", publisher: { "@id": "https://11i.co/#organization" }, name: "11i", url: "https://11i.co", description: "Multi-location Maps management, local SEO and cybersecurity readiness." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body>{children}<WhatsAppFloater /><Analytics /><SpeedInsights /><script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} /><script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} /></body></html>; }
