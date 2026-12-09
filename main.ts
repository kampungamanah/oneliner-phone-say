import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I've seen your 3 a.m. search history and your camera roll — and somehow YOU'RE the one worried about ME listening.";

if (line.length > 200) {
  throw new Error(`Entry is ${line.length} characters; the limit is 200.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
