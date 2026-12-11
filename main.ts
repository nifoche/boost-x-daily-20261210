// Entry program for the make.fun boost-posts bounty
// boost-x-daily-20261210-2000.
//
// The entry itself is the four public X posts listed in POSTS.json:
// quote posts of the newest @makefunai pool posts, made from the
// public account @fukugyouda on 2026-12-11. This program only copies
// that list into the output directory so the checker can read it,
// then exits successfully. It writes the same bytes on every run.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`could not copy POSTS.json: ${message}`);
  process.exit(1);
}

process.exit(0);
