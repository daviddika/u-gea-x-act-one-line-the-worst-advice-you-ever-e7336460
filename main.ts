// Worst advice actually followed, in one line. Drafted 25 candidates and
// kept the most specific: quoted advice, a vivid visual cost, and a
// ten-year sentence in the passport. Runners-up: blocked on four apps
// for "persistence is romantic", and a YouTube-taught plumbing flood.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text: string =
  "\"Cut your own hair, it's just hair.\" My passport now shows a man " +
  "who lost a fight with a lawnmower, valid for ten years.";

// Bounty gate: one line, 1..140 characters.
if (text.length < 1 || text.length > 140 || text.includes("\n")) {
  throw new Error("line of " + text.length + " chars fails the gate");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
