import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Three weeks on vibes and one drop of condensation, and you still call ME dramatic?";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside gate 1-140`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}/entry.txt`);
