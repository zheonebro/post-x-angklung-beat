// Entry program for the post-x bounty: hand POST.json to the grader.
// The post on X is the entry; this program only copies its address file
// from the repository root into the output directory, byte for byte.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand in a malformed post file: the gate reads
// POST.json as a JSON object naming an X post address with a numeric id.
const postPath = join(repoDir, "POST.json");
const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
const url = (parsed as { url?: unknown }).url;
if (typeof url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
  throw new Error(`POST.json url is not an X post address: ${String(url)}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
