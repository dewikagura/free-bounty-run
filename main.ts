// free-bounty-run — make.fun entry program (Node 22, standard library only).
//
// The entry itself is the X post: this program's only job is to hand the
// gate the post's address. It reads POST.json from the repository root and
// writes an identical copy to the output directory the grader mounts.
// It never touches the network, never reads the clock, and never reads a
// file outside the repository: the two runs of an entry must write the
// same bytes, so this file does exactly one deterministic copy.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POST.json is byte for byte this directory's POST.json.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

function fail(message) {
  console.error(`free-bounty-run: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, POST_FILE);
let raw;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  fail(`could not read ${sourcePath}: ${err.message}`);
}

// The gate only accepts a JSON object with a url string, so check the
// shape here and fail loudly instead of shipping a broken copy.
let parsed;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${err.message}`);
}
if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POST.json must be a JSON object");
}
if (typeof parsed.url !== "string" || parsed.url.length === 0) {
  fail('POST.json must hold a "url" string naming the X post');
}
// A placeholder address is still copied through (the gate refuses it, as
// it should) — but warn loudly so nobody mistakes it for a real entry.
if (parsed.url.includes("<handle>") || parsed.url.includes("<id>")) {
  console.error("free-bounty-run: warning: POST.json still holds the placeholder address");
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, POST_FILE), raw, "utf8");
} catch (err) {
  fail(`could not write ${join(outputDir, POST_FILE)}: ${err.message}`);
}
