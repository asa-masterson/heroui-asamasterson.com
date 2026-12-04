// vite-plugin-sitemap strips trailing slashes, but the site serves
// /about/, /projects/... (Workers "auto-trailing-slash"), so /about
// 307-redirects. Google flags redirecting sitemap URLs, so add the slash.
import { readFileSync, writeFileSync } from "node:fs";

const file = "dist/sitemap.xml";
const xml = readFileSync(file, "utf8").replace(
  /<loc>(https:\/\/asamasterson\.com\/[^<]*?[^/<])<\/loc>/g,
  "<loc>$1/</loc>",
);

writeFileSync(file, xml);
console.log("sitemap: trailing slashes added");
