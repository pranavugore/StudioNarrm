// Site-wide switches. Flip one and rebuild; nothing is deleted while a switch is off.
//
// SHOW_GP: the GP clinics offer (Rule 21 and fax-free package). When false:
// - /gp-clinics/, the Rule 21 guide and the offer PDF are removed from the build output
//   (they still build and show in `npm run dev`), and kept out of the sitemap,
//   the Markdown copies and llms-full.txt
// - the menu and footer links, home banner, hero slide, contact-form clinic fields,
//   home FAQ answer, Automation page items, llms.txt lines and structured data are left out
// Set to true to bring it all back.
export const SHOW_GP = true;

// SHOW_QUANTUM: the Quantum-ready check (/quantum-ready/, the paid-ads landing page for moving to post-quantum encryption). When false:
// - /quantum-ready/ is removed from the build output and the sitemap (it still shows in `npm run dev`)
// - the home feature band, menu and footer links, contact-form option, home FAQ answer,
//   llms.txt lines and structured data are left out
// The post-quantum article stays either way. Set to true to bring it all back.
export const SHOW_QUANTUM = true;
