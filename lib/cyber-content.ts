import { controlsArticles, opsArticles } from "./cyber-articles";

export const cyberBase = "/cybersecurity";
export const cyberOrigin = "https://11i.co";
export const cyberPublished = "2026-12-18";
export const cyberImage = "/cyber/readiness-preview.png";

export type CyberArticle = {
  slug: string;
  title: string;
  keyword: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  question: string;
  answer: string;
  source: { label: string; url: string };
};

export const cyberGroups = [
  { slug: "business", title: "Business continuity & planning", articles: opsArticles as CyberArticle[] },
  { slug: "controls", title: "Protect accounts, payments & websites", articles: controlsArticles as CyberArticle[] },
];

export const cyberArticles = cyberGroups.flatMap((group) => group.articles);

export const cyberPaths = [
  cyberBase,
  `${cyberBase}/checklist`,
  `${cyberBase}/review`,
  `${cyberBase}/victoria`,
  `${cyberBase}/dashboard`,
  ...cyberArticles.map(({slug}) => `${cyberBase}/${slug}`),
];

export const cyberChecks = [
  { question: "Can every critical account be recovered by the right person?", detail: "Check the accounts that control your email, domain, storefront and business listings.", action: "Name the primary and backup owners for email, domain, hosting and store access. Verify recovery access without sharing a password." },
  { question: "Is MFA on for administrators and finance accounts?", detail: "Start with email, cloud administration, payments and store owners.", action: "Require multifactor authentication for key accounts and document who handles recovery. Prefer phishing-resistant options when supported." },
  { question: "Has someone restored an important file or site backup recently?", detail: "A backup notification does not confirm you can recover.", action: "Ask your authorised IT owner to restore a non-sensitive sample in a separate environment and record how long it took." },
  { question: "Does someone own software updates and third-party apps?", detail: "Include connected apps, plugins and systems your staff use.", action: "Assign an update owner, agree a review date and remove unused access or extensions after confirming dependencies." },
  { question: "Are supplier bank changes verified outside the original message?", detail: "Use the trusted number you already have, not one in the request.", action: "Require a callback and a second approver before editing beneficiary details or releasing payment." },
  { question: "Do staff know how to flag a suspected incident?", detail: "The contact card should be reachable even if work email is down.", action: "Write down the IT lead, payment escalation contact and a backup contact. Test the contact route without simulating an attack." },
  { question: "Is someone covering the business while key staff are away?", detail: "Plan cover for orders, payouts, customer messages and urgent approvals.", action: "Set a primary and backup owner for each critical workflow and confirm coverage before the break." },
];
