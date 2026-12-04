// Used while an offer switch (src/data/flags.js) is off: after the build, remove that offer's folders
// from dist so they are not deployed. The source files stay where they are.
// hideGp() drops the GP clinic pages and offer PDF (SHOW_GP); hideGp(["quantum-safe/"], "SHOW_QUANTUM") the quantum-safe page.
import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export default function hideGp(folders = ["gp-clinics/"], flag = "SHOW_GP") {
  return {
    name: "hide-" + flag.toLowerCase(),
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        for (const f of folders) {
          await rm(new URL(f, dir), { recursive: true, force: true });
          logger.info(`removed ${fileURLToPath(new URL(f, dir))} (${flag} is off)`);
        }
      },
    },
  };
}
