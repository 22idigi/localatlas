export const asdReport = "https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26/year-in-review";
export const asdStates = "https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26/australian-cyber-threat-landscape/what-malicious-actors-are-targeting";
export const asdNotes = "https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26/notes";
export const scamwatch = "https://www.scamwatch.gov.au/research-and-resources/scam-statistics";
export const asdAlerts = "https://www.cyber.gov.au/alerts-and-advisories";
export const reportCyber = "https://www.cyber.gov.au/submit-a-report";
export const askReview = "/cybersecurity/review#scope";
export const reviewEmail = "mailto:hi@11i.co";
export const regions = [
  {id:"melbourne", name:"Metropolitan Melbourne", towns:"CBD, Dandenong, Footscray, Preston and nearby suburbs", scenario:"The bookkeeper who approves payments is working from home. A supplier’s email asks to switch accounts before the next batch.", fix:"Make finance use the supplier number already on file and require a second approver for the bank-detail change.", related:"vendor-bank-details-verification"},
  {id:"barwon-south-west", name:"Barwon South West", towns:"Geelong, Surf Coast and Warrnambool", scenario:"A holiday accommodation operator can still see the website, but enquiry emails stop after an update.", fix:"Send a test booking from a phone after each site change and confirm it reaches the right inbox.", related:"wordpress-maintenance-checklist"},
  {id:"gippsland", name:"Gippsland", towns:"Warragul, Latrobe Valley, Sale and Bairnsdale", scenario:"An office handles invoices centrally while jobs are run from mobile phones at dispersed sites.", fix:"Name a backup approver, put supplier callbacks on trusted numbers and keep the escalation list available offline.", related:"incident-response-plan-template"},
  {id:"grampians", name:"Grampians", towns:"Ballarat, Ararat and Horsham", scenario:"A manufacturer gets jobs out each morning using an order schedule only one team member knows how to restore.", fix:"Have the deputy restore a harmless sample outside production. Check if it opens and record how long recovery took.", related:"website-backup-restore-checklist"},
  {id:"hume", name:"Hume", towns:"Shepparton, Benalla, Wangaratta and Wodonga", scenario:"A wholesaler’s agencies and staff share accounts for stock, storefront changes and order handling.", fix:"Give each person named access, document who can change payouts, and revoke accounts when work ends.", related:"shopify-security-checklist"},
  {id:"loddon-mallee", name:"Loddon Mallee", towns:"Bendigo, Echuca, Swan Hill and Mildura", scenario:"A multi-site business assumes each location follows the head office’s access and backup rules.", fix:"Use one checklist for every branch, assign a local owner and track exceptions centrally until fixed.", related:"multi-location-business-cybersecurity-checklist"},
] as const;

export const painPoints = [
  {id:"changed-bank-details", title:"A supplier changed their bank details", detail:"Pause the payment. Call the supplier on the number you already had on file, not the number in the email. If you’ve already paid, call your bank now.", href:"/cybersecurity/vendor-bank-details-verification", cta:"Use the supplier verification checklist"},
  {id:"business-email-lockout", title:"Someone may be in your business inbox", detail:"Use another trusted channel to contact your IT administrator. Don’t rely on the affected inbox for instructions or urgent approvals.", href:"/cybersecurity/business-email-compromise-checklist", cta:"Read the first-hour checklist"},
  {id:"bookings-stopped", title:"Your website works, but leads stopped", detail:"Send yourself a test booking or enquiry and verify it arrives. If it doesn’t, start with the last changes and your known-good backups.", href:"/cybersecurity/wordpress-maintenance-checklist",cta:"Work through the website checklist"},
] as const;
