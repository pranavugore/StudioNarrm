// The problems a small business owner recognises, grouped by what they want (pillars).
// Shown as cards on the home page ("Sound familiar?") and as "Problems this fixes" on service pages.
// Write each problem in the owner's own words. Describe what we do, never results we've had.
// `service` is the slug of the service that fixes it (or "" when there's no page yet: the card links to the contact form).

export const PILLARS = [
  {
    slug: "see-clearly",
    tone: "t-data",
    name: "See your business clearly",
    ask: "Your questions, answered from your own data",
    problems: [
      {
        q: "I have questions my reports can't answer.",
        cost: "Was it the weather, the new ad or the price change? The answer is in your data, just spread across different systems.",
        fix: "You tell us what you want to compare, and we connect your sales, bookings, costs and marketing so you can see how they relate. We build it with you, one question at a time.",
        tools: "Xero · MYOB · Shopify · your CRM",
        service: "data-viz",
        link: "See insight dashboards",
      },
      {
        q: "My numbers live in ten spreadsheets.",
        cost: "Every question means an afternoon of copying, and the answer is out of date by the time you have it.",
        fix: "Your data loads into one place on a schedule, with checks that catch bad data early, so the numbers are always current.",
        tools: "Google Sheets · Excel · Airtable",
        service: "data-viz",
        link: "See how we bring data together",
      },
      {
        q: "I'd like an earlier view of cash flow.",
        cost: "Wages, super and suppliers can all land in the same week.",
        fix: "A rolling forecast built from your invoices, bills and pay runs, with a heads-up before a tight week. You decide what counts as tight and what goes in the weekly summary.",
        tools: "Xero · MYOB · your bank feed",
        service: "data-viz",
        link: "See cash and profit dashboards",
      },
    ],
  },
  {
    slug: "admin",
    tone: "t-rpa",
    name: "Take the admin off your plate",
    ask: "Where did my week go?",
    problems: [
      {
        q: "I'm still doing admin at 10pm.",
        cost: "Quotes, job notes and follow-ups pile up after the real work is done.",
        fix: "We find the one job eating the most hours and automate it end to end, usually live in about two weeks, at a fixed price.",
        tools: "Starter automation",
        service: "automation",
        hash: "#pricing",
        link: "See the Starter automation",
      },
      {
        q: "I'm always chasing unpaid invoices.",
        cost: "Cash sits in other people's accounts while you write awkward reminder emails.",
        fix: "Invoices go out the moment a job is done, and polite reminders follow on a schedule. You only step in when someone still hasn't paid.",
        tools: "Xero · MYOB · Gmail · Outlook",
        service: "automation",
        link: "See how invoice automation works",
      },
      {
        q: "The inbox runs my day.",
        cost: "Real work waits while you sort, forward and answer the same questions again.",
        fix: "An AI assistant sorts incoming email, pulls out the details and drafts replies for you to check and send.",
        tools: "Gmail · Outlook · Claude",
        service: "automation",
        link: "See AI agents for email",
      },
    ],
  },
  {
    slug: "customers",
    tone: "t-flow",
    name: "Never miss a customer",
    ask: "Why are jobs slipping away?",
    problems: [
      {
        q: "We miss calls when we're busy.",
        cost: "A missed call is often a job that goes to whoever picks up next.",
        fix: "Missed calls get an instant text with a booking link, calls route to whoever is free, and voicemails arrive as text in your inbox, all logged against the customer.",
        tools: "Your phone system · SMS · your CRM",
        service: "",
        link: "Ask us about call handling",
      },
      {
        q: "New enquiries slip through the cracks.",
        cost: "A form lands in one inbox, a call goes in a notebook, and by Monday they've booked someone else.",
        fix: "Every enquiry lands in your CRM with the details filled in, gets a reply within minutes, and you get a nudge if nobody follows up.",
        tools: "HubSpot · Pipedrive · Calendly",
        service: "automation",
        link: "See how enquiry automation works",
      },
      {
        q: "Customers ask ChatGPT, and it doesn't mention us.",
        cost: "More people ask an AI assistant who to call before they ever search.",
        fix: "We check what AI assistants say about you today, then make your business easy for them to find, understand and recommend.",
        tools: "ChatGPT · Claude · Gemini · Perplexity",
        service: "agent-ready",
        link: "See how to get recommended by AI",
      },
    ],
  },
  {
    slug: "safe",
    tone: "t-apps",
    name: "Run safe and steady",
    ask: "What if something goes wrong?",
    problems: [
      {
        q: "I'm worried about getting hacked.",
        cost: "One stolen password or fake invoice can cost more than a year of IT.",
        fix: "Two-step login everywhere, a password manager, automatic updates, backups we test, and a short session that helps your team spot a scam.",
        tools: "Microsoft 365 · Google Workspace",
        service: "",
        link: "Ask us about a security check",
      },
      {
        q: "If one person leaves, everything stops.",
        cost: "How things get done lives in someone's head, or their inbox.",
        fix: "We write down how the key jobs run, automate the steps that live in one person's head, and set up shared accounts so nothing is locked to one login.",
        tools: "Run sheets · shared drives · automations",
        service: "automation",
        link: "See how we document and automate",
      },
      {
        q: "Our software doesn't fit how we work.",
        cost: "So the business runs on a spreadsheet held together with tape.",
        fix: "A simple app on top of your spreadsheet, a better website, or a proper tool built around how your team actually works.",
        tools: "Apps · websites · portals",
        service: "custom-apps",
        link: "See custom apps and websites",
      },
    ],
  },
];

// Every problem, flat, with its pillar's tone and a resolved href.
export const PROBLEMS = PILLARS.flatMap((p) =>
  p.problems.map((x) => ({ ...x, pillar: p.slug, tone: p.tone, href: x.service ? `/${x.service}/${x.hash || ""}` : "/#contact" })),
);

export const problemsFor = (slug) => PROBLEMS.filter((x) => x.service === slug);
