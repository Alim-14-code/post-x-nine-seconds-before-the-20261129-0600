// Entry for "Nine seconds before the deadline"
// (make.fun bounty post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a post on X: a 26-second video about the final ten
// seconds before a contest closes — the countdown, entries landing, the
// leaderboard locking — ending on make.fun's referral end card with the
// entrant's referral code typed in. The post is made from a public X
// account, carries make.fun / @makefunai and a play code in its text, and
// its address goes in POST.json at this repository's root.
//
// This program is all the grader runs (Node 22, standard library only):
// it copies POST.json from the repository into /output, where the house
// reads it and scores the post's views and interactions. It does no
// network, reads no clock and writes nothing else, so two runs of it
// produce the same bytes.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

// Revision: validate POST.json before copying it. A file that is not a
// JSON object with a string url would fail the gate anyway, so fail loudly
// here with the reason instead of shipping broken bytes. A url that does
// not look like an X status address only warns: the placeholder ships in
// this repository until the real post replaces it, and the copy must still
// succeed so the local check can run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postPath = join(botDir, "POST.json");

let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (error) {
  console.error(`POST.json at ${postPath} is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}

if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  console.error("POST.json must be a JSON object with a string \"url\" field.");
  process.exit(1);
}

const url = (post as { url: string }).url;
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url)) {
  console.error(`warning: POST.json url does not look like an X post address yet: ${url}`);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(postPath, join(outputDir, "POST.json"));
} catch (error) {
  console.error(`could not copy POST.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
