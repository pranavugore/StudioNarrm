// Quantum-ready check: one source for the /quantum-ready/ landing page (the paid-ads target), its structured data,
// the home feature band, the home FAQ answer and llms.txt.
// Wording matches the promotion plan (/mnt/project-files/copy/quantum-ready-promotion-plan-2026-12-04.md) and the article:
// "get quantum-ready", "move to post-quantum encryption"; "quantum-safe" only as the plain-English search term.
// Never "quantum-proof", "mandatory", "required by law" or deadlines; nothing in use today is broken.
import { money } from "../lib/format.js";

export const PQ = {
  href: "/quantum-ready/",
  name: "Quantum-ready check",
  articleHref: "/articles/post-quantum-encryption-australian-small-business/",
  // The free first call. Uses the same booking page as every other "book" button (SITE.bookingUrl).
  // Call length shown on the page. The booking link (SITE.bookingUrl) is the same 20-minute booking page as the automation check.
  call: "Book a free 20-minute call",
  checkSubject: "Quantum-ready check",
  reviewed: "2026-12-04",
  // PRICE PLACEHOLDER. Not decided yet. Set a number (ex GST), e.g. price: 1900, and the page, structured data
  // and llms.txt show it. While null, they say "fixed price, agreed on the free call" and show no number.
  price: null,
  // Optional founding price for the first few businesses (null = not offered).
  founding: null,
  foundingPlaces: 3,
};

// How the price reads everywhere. One place, so the placeholder can't leak a made-up number.
export const pqPrice = () => (PQ.price ? `${money(PQ.price)} + GST, fixed price` : "Fixed price, agreed on the free call before any work starts");

// What the Quantum-ready check delivers (promotion plan, section 3).
export const DELIVERABLES = [
  ["Encryption inventory", "Every place your business uses encryption: website, domain, email, cloud apps, remote access, devices, backups, and custom apps and automations."],
  ["Data-lifetime triage", "Which data must stay private for years, which systems hold it, and what to fix first."],
  ["Website, domain and CDN fixes", "TLS 1.3 checked, and post-quantum key exchange switched on where your host or CDN offers it. Fixes in reach are done during the check."],
  ["Supplier questions sent", "The Australian Signals Directorate's post-quantum questions put to your key suppliers, with their answers recorded."],
  ["A short written plan", "What's done, what's next, what your suppliers will handle, and a quote for any update work. In plain English."],
];

// Honest scope: what we change vs. what arrives through your suppliers' updates.
export const SPLIT = {
  us: [
    "Your website, domain and CDN settings",
    "Custom apps, APIs, integrations and n8n automations",
    "VPN and remote access, where it can be updated",
    "A replacement plan for routers, firewalls and devices out of support",
    "Encryption of your stored backups and archives",
    "A register of your certificates and keys",
  ],
  suppliers: [
    "Microsoft 365 and Google Workspace",
    "Xero, MYOB and other cloud accounting",
    "Your CRM, booking and practice software",
    "Card payments and banking",
    "Browsers and operating systems, through normal updates",
  ],
};

// Primary sources, the same ones the article cites.
export const PQ_SOURCES = [
  ["NSA urges immediate post-quantum migration (The Hacker News)", "https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html"],
  ["Preparing for the Post-Quantum Era: A Call to Action (CISA and G7 partners)", "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4284027"],
  ["Planning for post-quantum cryptography (Australian Signals Directorate)", "https://www.cyber.gov.au/business-government/secure-design/planning-post-quantum-cryptography"],
  ["Post-quantum questions to ask your vendors (Australian Signals Directorate)", "https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors"],
  ["Anthropic research on post-quantum standards (iTnews)", "https://itnews.com.au/news/anthropic-says-mathematical-find-raises-questions-about-some-forms-of-post-quantum-encryption-630775"],
];

// "Why now": three short reasons, each backed by a source above (index into PQ_SOURCES).
export const WHY = [
  ["Security agencies said start now", "In December 2026 the US NSA, CISA and the White House's cyber office urged organisations to speed up the move to post-quantum encryption, and Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle backed the call.", 0],
  ["Data stolen today can be read later", "Attackers can copy encrypted data now and unlock it once a large enough quantum computer exists. CISA and its G7 partners call it “harvest now, decrypt later” and say it is already happening. Records that must stay private for years are the ones at risk.", 1],
  ["No immediate threat. Start now.", "The agencies say there is no immediate, widespread threat to the encryption you use today. But finding every place your business uses it, waiting on suppliers and replacing old equipment takes time, so the advice is to start now, calmly.", 2],
];

// How it works, following the Australian Signals Directorate's five steps.
export const PQ_STEPS = [
  ["Locate", "We list every place your business uses encryption: website, email, cloud apps, remote access, devices, backups and custom software.", "Your encryption inventory"],
  ["Assess", "For each one, what data passes through it and how long that data must stay private.", "A plain-English risk ranking"],
  ["Triage", "Long-lived sensitive data and systems that can't update themselves go first. Low-risk, auto-updating tools go last.", "Your written plan"],
  ["Implement", "We make the fixes in reach, test that everything still connects, and quote any larger update work.", "Post-quantum key exchange switched on where available"],
  ["Communicate and review", "Supplier questions sent, a short note for staff, and a check-in every six months while the guidance moves.", "Supplier tracker and review dates"],
];

// What we will and won't promise, shown as the "honest version" section.
export const PROMISES = [
  ["Hybrid, not a gamble", "We use hybrid encryption wherever it's available: today's proven method and a post-quantum one together, so a connection is never weaker than it is now, even if one of the new standards turns out to have a flaw."],
  ["Quantum-ready, not “quantum-proof”", "Nobody can honestly promise “quantum-proof”. New research in December 2026 questioned some of the new standards over the long term. The realistic goal is knowing where your encryption is, updating what you can, and being able to change again quickly."],
  ["Nothing is broken today", "The agencies themselves say there's no immediate, widespread threat to the encryption in use now. This is about starting early, not panic-buying."],
  ["Most of it comes through updates", "Large cloud providers are updating their own services. We focus on the parts you control and chase the suppliers for the rest, so you don't pay to replace what an update will fix."],
];

export const WHO_FIRST = [
  ["Health practices", "GP clinics, allied health and dental: patient records stay sensitive for decades."],
  ["Accountants, lawyers and conveyancers", "Client files, tax records and identity documents that must stay private for years."],
  ["Suppliers to government and large companies", "Your customers will start asking about post-quantum plans in contracts and security questionnaires."],
  ["Anyone with older on-site servers or devices", "Equipment that no longer gets updates can't be fixed by a supplier's next release."],
];

// Self-check: [question, the gap it shows when the answer isn't "yes"]. Runs in the browser only.
export const PQ_CHECK = [
  ["Do you have a list of every system your business uses that relies on encryption?", "No encryption inventory yet: start by listing your website, email, cloud apps, remote access, devices and backups."],
  ["Do you know which of your data must stay private for five years or more?", "Long-lived sensitive data isn't identified: that is the data most exposed to harvest now, decrypt later."],
  ["Does your website use TLS 1.3, with post-quantum key exchange switched on at your host or CDN?", "Website connections may not use post-quantum key exchange yet: often a single setting at your host or CDN."],
  ["Are all your routers, firewalls and VPN devices still getting firmware updates?", "Some network equipment may be out of support: it can't receive post-quantum updates and needs a replacement plan."],
  ["Is the software built for you (apps, integrations, automations) on current, supported libraries?", "Custom software may be on outdated libraries: check and update the encryption it uses to connect to other services."],
  ["Have you asked your key suppliers about their post-quantum plans?", "Supplier plans unknown: ask your email, accounting, CRM and IT suppliers when post-quantum support arrives and what it costs."],
  ["Do you know where your certificates and encryption keys are, and when they renew?", "No register of certificates and keys: without one, the next change becomes a hunt."],
  ["Is someone responsible for reviewing your encryption at least once a year?", "Nobody owns encryption reviews: the standards are still moving, so put a review in the calendar."],
];

export const PQ_FAQ = [
  ["What is quantum-safe encryption?", "Encryption designed to stay secure even against a large quantum computer, also called post-quantum cryptography. The US standards body NIST has published standards for it, and browsers, cloud providers and software libraries are building it in. In practice, a quantum-safe setup uses these new methods alongside today's proven ones."],
  ["Why move now if quantum computers can't break encryption yet?", "Because data copied today can be unlocked later (harvest now, decrypt later), and because finding and updating every place your business uses encryption takes time. US security agencies have urged organisations to start immediately for both reasons."],
  ["Is my current encryption broken?", "No. The agencies and independent cryptographers say there's no immediate, widespread threat to the encryption in use today. Migrating now protects data that has to stay private for years."],
  ["What does moving to post-quantum encryption involve for a small business?", "Five steps: list where you use encryption, work out which data must stay private longest, decide what to fix first, make the changes (website, custom software, remote access, devices, backups) and ask your suppliers about their plans. Much of it is configuration and updates rather than new systems."],
  ["Can you make my business quantum-proof?", "No one can honestly promise that, and new research in December 2026 questioned some of the new standards over the long term. We help your business get quantum-ready: hybrid encryption wherever it's available, so you're never weaker than today, set up so it can be changed again as the standards settle."],
  ["Do Microsoft 365, Google Workspace or Xero handle this for me?", "Large cloud providers are updating their own services, and we check their plans for you. You still need to handle the parts you control: your website and domain, remote access, network devices, backups, and any custom software or automations that connect to those services."],
  ["How much does the Quantum-ready check cost?", "The check is a fixed price, agreed in writing on a free 20-minute call before any work starts. Any larger update work it finds, such as VPN, custom apps or device replacements, is quoted separately so you can decide what to do and when."],
  ["Is this required by law?", "No. There is no law requiring an Australian small business to move to post-quantum encryption. The Australian Signals Directorate publishes guidance for organisations, and larger customers may start asking about it in contracts. We follow ASD's published approach; we aren't accredited by it."],
  ["Do you work outside Melbourne?", "Yes. We're based in Melbourne and work remotely with businesses across Victoria and the rest of Australia."],
];
