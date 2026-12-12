#!/usr/bin/env node
// Fail if a file git would publish looks private.
//
//   node scripts/check-public.mjs             # files in the index (what a commit would publish)
//   node scripts/check-public.mjs --history   # also every commit reachable from HEAD
//
// Your own private words (names, street, project names) go in private/blocked-terms.txt, one per
// line. That file is gitignored, so the list itself never ships. Zero dependencies (Node 18+).

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });

const LOCAL_PATHS = [
  /^(private|storage|Plans|notes|\.users|\.memory)\//i,
  /^registry\.json$/,
  /^characters\/(?![^/]+\.example\.md$)/,
  /\.local\./,
  /(^|\/)\.env(?!\.example$)/,
  /\.(wav|mp3|m4a|flac|ogg|pem|key|db)$/i,
];
const CONTENT = [
  ["full computer path", /\b[A-Z]:[\\/](?![\\/])[\w.]|\/(?:Users|home)\/\w+/],
  ["email address", /[\w.+-]+@(?!users\.noreply\.github\.com|example\.)[\w-]+\.[a-z]{2,}/i],
  ["webhook URL", /discord(?:app)?\.com\/api\/webhooks\/\d+/i],
  ["secret", /\b(?:ghp_|github_pat_|sk-|xox[abp]-|AKIA)[\w-]{12,}/],
  ["phone number", /\(\d{3}\)\s?\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b/],
];
const termsFile = join(root, "private", "blocked-terms.txt");
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const terms = existsSync(termsFile)
  ? readFileSync(termsFile, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
  : [];
for (const t of terms) CONTENT.push(["blocked term", new RegExp(`(?<![a-z0-9])${escape(t)}(?![a-z0-9])`, "i")]);

const problems = new Set();
function scanText(where, text) {
  text.split("\n").forEach((line, i) => {
    for (const [label, re] of CONTENT) if (re.test(line)) problems.add(`${where}:${i + 1}  ${label}`);
  });
}
function scanFiles(prefix, spec, files) {
  for (const f of files) {
    if (LOCAL_PATHS.some((re) => re.test(f))) problems.add(`${prefix}${f}  local-only file`);
    const text = git("show", `${spec}:${f}`);
    if (!text.includes("\0")) scanText(prefix + f, text);
  }
}
const list = (out) => out.split("\0").filter(Boolean);

scanFiles("", "", list(git("ls-files", "-z")));
if (process.argv.includes("--history")) {
  for (const sha of git("rev-list", "HEAD").split("\n").filter(Boolean)) {
    const at = sha.slice(0, 7);
    scanText(`${at} message`, git("log", "-1", "--format=%an%n%ae%n%B", sha));
    scanFiles(`${at} `, sha, list(git("ls-tree", "-r", "-z", "--name-only", sha)));
  }
}

for (const p of problems) console.log(`PRIVATE  ${p}`);
console.log(`\n${problems.size ? `${problems.size} problem(s). Do not push.` : "Clean."} (${terms.length} private term(s) loaded)`);
process.exit(problems.size ? 1 : 0);
