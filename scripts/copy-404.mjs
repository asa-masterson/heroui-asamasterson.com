// Cloudflare Workers `not_found_handling = "404-page"` requires a top-level
// dist/404.html — vite-react-ssg's nested dirStyle only emits dist/404/index.html.
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const src = resolve("dist/404/index.html");
const dest = resolve("dist/404.html");

if (existsSync(src)) {
  copyFileSync(src, dest);
} else {
  console.warn("[copy-404] dist/404/index.html not found — skipping 404.html copy");
}
