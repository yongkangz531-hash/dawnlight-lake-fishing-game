// Dawnlight Lake — entry point.
// The game itself is a single self-contained file at index.html and
// plays offline in a desktop browser. Running this file with Node
// (>= 22.18) verifies the bundle is complete and prints a summary.
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const required: string[] = [
  "index.html",
  "01-cast-at-dawn.png",
  "02-reeling-sunset-koi.png",
  "03-catch-counted.png",
  "04-shop-and-catch-log.png",
  "README.md",
  "DOSSIER.md",
  "LICENSE",
];

let ok = true;
for (const rel of required) {
  const p = join(root, rel);
  if (existsSync(p)) {
    console.log("  ok  " + rel + " (" + statSync(p).size + " bytes)");
  } else {
    ok = false;
    console.log("  MISSING  " + rel);
  }
}

console.log("");
console.log("Dawnlight Lake — a tiny fishing game");
console.log("Cast with a power meter, react to the bite, reel against surging");
console.log("fish without snapping the line, count every catch, spend coins in");
console.log("the dock shop, and see what the day was worth in the catch log.");
console.log("Play: open index.html in a desktop browser (offline, no assets).");
console.log("Demo scenes: index.html?demo=cast|bite|reel|catch|shop|dayend");
if (!ok) {
  console.error("Bundle incomplete.");
  process.exit(1);
}
console.log("Bundle complete.");
