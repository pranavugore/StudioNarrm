import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import agentFiles from "./integrations/agent-files.mjs";
import { SERVICES } from "./src/data/services.js";
import { SHOW_GP, SHOW_QUANTUM } from "./src/data/flags.js";
import hideGp from "./integrations/hide-gp.mjs";
import sitemapAlias from "./integrations/sitemap-alias.mjs";
import { readdirSync, readFileSync } from "node:fs";

// True once any article in src/content/articles is not a draft. Until then /articles/ is noindex and kept out of the sitemap.
const hasArticles = readdirSync("./src/content/articles").some((f) => f.endsWith(".md") && !/^draft:\s*true\b/m.test(readFileSync(`./src/content/articles/${f}`, "utf8")));

// Override with SITE_URL (e.g. a *.pages.dev preview URL) if you need to.
const site = process.env.SITE_URL || "https://studionaarm.com";

export default defineConfig({
  site,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    // While SHOW_GP is off, drop the GP clinic pages and PDF from the output (runs first so nothing below sees them).
    ...(SHOW_GP ? [] : [hideGp()]),
    ...(SHOW_QUANTUM ? [] : [hideGp(["quantum-ready/"], "SHOW_QUANTUM")]),
    sitemap({ filter: (page) => !page.includes("/404") && (SHOW_GP || !page.includes("/gp-clinics/")) && (SHOW_QUANTUM || !page.includes("/quantum-ready/")) && (hasArticles || !page.includes("/articles/")) }),
    // Real /sitemap.xml at the standard path (same pages as above), for checkers that look only there.
    sitemapAlias(),
    // Markdown copy of every page, llms-full.txt and _headers rules for them, in reading order.
    agentFiles({ order: ["/", ...SERVICES.map((s) => s.href), ...(SHOW_QUANTUM ? ["/quantum-ready/"] : []), ...(SHOW_GP ? ["/gp-clinics/", "/gp-clinics/rule-21-guide/"] : []), "/work/", "/articles/", "/about/"] }),
  ],
});
