// @astrojs/sitemap writes /sitemap-index.xml and /sitemap-0.xml. Many SEO checkers only look at
// /sitemap.xml and don't follow redirects, so after the build write a real file there too:
// - one sitemap file (the usual case): copy its <urlset> so /sitemap.xml lists every page itself;
// - several: copy the index, which points to all of them.
// Runs after sitemap() in astro.config.mjs, so it uses the same page filter.
import { copyFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export default function sitemapAlias() {
  return {
    name: "sitemap-alias",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const files = await readdir(out);
        if (!files.includes("sitemap-index.xml")) return logger.warn("sitemap-index.xml not found, /sitemap.xml not written");
        const parts = files.filter((f) => /^sitemap-\d+\.xml$/.test(f));
        const from = parts.length === 1 ? parts[0] : "sitemap-index.xml";
        await copyFile(join(out, from), join(out, "sitemap.xml"));
        logger.info(`sitemap.xml written (copy of ${from})`);
      },
    },
  };
}
