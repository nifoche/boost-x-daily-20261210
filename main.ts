// This little program is only a courier. The real entry for this bounty
// lives on X itself: the posts listed in POSTS.json, each one quoting a
// different @makefunai post and carrying the play code. Nothing here
// creates those posts or changes them. All this file does is pick up
// POSTS.json from the input directory and place an exact copy in the
// output directory, so the checker can read the same list we published.
// Running it twice writes the identical bytes both times.

import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

async function main(): Promise<void> {
  const inputDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(inputDir, "POSTS.json");
  const destination = join(outputDir, "POSTS.json");

  await mkdir(outputDir, { recursive: true });
  await copyFile(source, destination);
}

main().then(
  () => {
    process.exit(0);
  },
  (error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Failed to copy POSTS.json: ${message}`);
    process.exit(1);
  },
);
