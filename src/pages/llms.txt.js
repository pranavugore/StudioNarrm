import { SERVICES } from "../data/services.js";
import { SITE } from "../data/site.js";
import { PILLARS } from "../data/problems.js";
import { SHOW_GP, SHOW_QUANTUM } from "../data/flags.js";
import { PQ, pqPrice } from "../data/quantum.js";
import { GP, PACKAGES, CARE_PLAN, FOUNDING } from "../data/gp.js";
import { priceLine, CHECK } from "../data/automation.js";
import { originOf } from "../lib/schema.js";
import { money, numberWord } from "../lib/format.js";
import { getArticles, articleHref, isoDate, ARTICLES_HREF } from "../lib/articles.js";

const [ESSENTIAL, TURNKEY] = PACKAGES;
const gpPrices = `Two fixed-fee packages for practices with 1 to 5 GPs: ${ESSENTIAL.name} ${money(ESSENTIAL.price)} + GST, ${TURNKEY.name} ${money(TURNKEY.price)} + GST (founding price for the first ${numberWord(FOUNDING.places)} clinics ${money(ESSENTIAL.founding)} / ${money(TURNKEY.founding)} + GST), optional ${CARE_PLAN.name.toLowerCase()} ${money(CARE_PLAN.price)} + GST.`;

// Each link points at the page's Markdown copy (built by integrations/agent-files.mjs); the HTML page is the same URL without index.md.
export async function GET({ site }) {
  const origin = originOf(site);
  const articles = await getArticles();
  const md = (path) => `${origin}${path}index.md`;
  const articleLines = articles.map((a) => `- [${a.data.title}](${md(articleHref(a))}) (${isoDate(a.data.date)}): ${a.data.description}\n`).join("");
  const problems = PILLARS.map((p) => `### ${p.name}\n` + p.problems.map((x) => `- "${x.q}" ${x.fix}${x.service ? ` See [${SERVICES.find((sv) => sv.slug === x.service)?.eyebrow}](${md(`/${x.service}/`)}).` : ""}\n`).join("")).join("\n");
  const services = SERVICES.map((sv) => `- [${sv.eyebrow}](${md(sv.href)}): ${sv.blurb}\n`).join("");
  return new Response(`# ${SITE.brand}

> ${SITE.brand} (${origin}) is a Melbourne studio that designs and builds data dashboards, workflow automation, AI agents, custom apps and websites, and helps businesses get ready for AI search and AI agents. It was founded by ${SITE.name}, a Melbourne-based Solution Designer and Architect with two decades of experience in enterprise integration, data analytics dashboards and AI agents and workflow automation (50+ production n8n workflows, ETL into PostgreSQL, LLM agents with Claude, RPA, low-code), across banking, telecommunications, retail and non-profit organisations. AWS Certified Solutions Architect – Associate.

Last updated: ${SITE.updated}. Every page below is linked as Markdown; drop "index.md" for the HTML page.

## Who we work with

- Small and medium businesses in Melbourne, Victoria and across Australia that want to stop doing repetitive admin by hand: workflow automation with n8n and AI agents that connects the tools they already use (Xero, MYOB, HubSpot, Google Workspace, Microsoft 365, Shopify and more), at a fixed price agreed before work starts. Prices: ${CHECK.name} first, then ${priceLine()}. Details: [Automation](${md("/automation/")}).
- Teams and non-profits that want to see their numbers clearly.
- Larger organisations that need solution architecture and design for integration, data and automation.
${SHOW_QUANTUM ? `- Small and medium businesses that want to start moving to post-quantum (quantum-safe) encryption, especially those holding data that must stay private for years (health practices, accountants, lawyers, conveyancers, suppliers to government): the ${PQ.name} lists where the business uses encryption, triages data by how long it must stay private, switches on post-quantum key exchange for the website, domain and CDN where available, sends the Australian Signals Directorate's post-quantum questions to suppliers and leaves a written plan; larger update work (VPN, custom apps, automations, device replacements) is quoted separately. Price: ${pqPrice()}. "Quantum-ready", never "quantum-proof". Details: [${PQ.name}](${md(PQ.href)}).
` : ""}${SHOW_GP ? `- General practices in Victoria, especially regional and rural clinics: putting the My Health Record Security and Access Policy (Rule 21) in place, and replacing fax and email referrals with secure messaging inside their existing practice software. ${gpPrices} Details: [GP clinics](${md(GP.href)}).
` : ""}
Based in Melbourne, Victoria, Australia. Works across Australia, remotely or in person.

## Problems we solve

${problems}
## How a project works

1. Understand: a short call to learn what's needed, who it's for and what good looks like.
2. Plan: a written plan with scope, timeline and a fixed price where possible, agreed before work starts.
3. Build: working pieces early and often.
4. Hand over: documentation, a walkthrough and support while it beds in, with optional ongoing improvements.

To start: ${SITE.bookingUrl ? `book the ${CHECK.name.toLowerCase()} at ${SITE.bookingUrl}, ` : ""}email ${SITE.email}${SITE.phone ? `, call ${SITE.phoneDisplay}` : ""} with a line on what you're trying to do, or use the form at ${origin}/#contact. LinkedIn: ${SITE.linkedin}

Recent and current work: an operational analytics web app, n8n data pipelines and AI agents, Google AppSheet apps, moving a fleet of 100+ RPA robots in-house at a national telco, and the Stolen Minutes app (in progress). From technical advisor Mithun Gokarn's career: an enterprise contact centre on Amazon Connect, an MCP server connecting a business application to an AI assistant, shared cloud platform tooling (Terraform, Helm, Kubernetes, Kafka) and a real-time IoT data platform.

## Services
${services}
## Pages
- [Home](${md("/")}): overview, services, approach, FAQ, contact
- [Work](${md("/work/")}): case studies in AI agents, n8n data pipelines, analytics, banking integration and migration, RPA and telecom fulfilment
${SHOW_QUANTUM ? `- [${PQ.name}](${md(PQ.href)}): moving a small business to post-quantum encryption: why now, what the check includes, what we update vs. what suppliers update, five steps based on ASD guidance, self-check, FAQ
` : ""}${SHOW_GP ? `- [GP clinics](${md(GP.href)}): Rule 21 and fax-free packages for GP clinics, prices, funding, Rule 21 self-check, FAQ
- [Rule 21 guide](${md(GP.guideHref)}): plain-English guide to the My Health Record Security and Access Policy for small practices, with official sources
` : ""}- [About](${md("/about/")}): career timeline, certifications, education
${articles.length ? `- [Articles](${md(ARTICLES_HREF)}): practical articles on data, automation and AI agents

## Articles
${articleLines}` : ""}
## Optional
- [Full site text](${origin}/llms-full.txt): every page above as Markdown in one file
- [Sitemap](${origin}/sitemap-index.xml)
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
