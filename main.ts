// Boost X daily 20261203 — POSTS.json validator.
//
// Reads POSTS.json beside this file, validates the 1-4 X post URLs it
// names (same account, distinct post ids), and writes a short summary
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only, no network. Output is deterministic: the same
// bytes on every run, so the grader's two runs match.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.cwd(), process.env.MAKEFUN_BOT_DIR)
  : HERE;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// Classic form: https://x.com/<handle>/status/<id> (also twitter.com,
// www./mobile. prefixes, an optional trailing slash, and a
// query/fragment after the id).
const CLASSIC_URL =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d{10,25})\/?(?:[?#].*)?$/;
// Web form: https://x.com/i/web/status/<id> (same trailing-slash rule).
const WEB_URL =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/i\/web\/status\/(\d{10,25})\/?(?:[?#].*)?$/;

function fail(message) {
  process.stderr.write(`ERROR: ${message}\n`);
  process.exit(1);
}

function parsePostUrl(raw) {
  if (typeof raw !== "string" || raw.length === 0) {
    return { ok: false, why: "not a non-empty string" };
  }
  if (raw.includes("PLACEHOLDER")) {
    return {
      ok: false,
      why: "still holds the placeholder — replace it with the real post URL",
    };
  }
  const classic = CLASSIC_URL.exec(raw);
  if (classic) {
    return { ok: true, handle: classic[1], id: classic[2] };
  }
  const web = WEB_URL.exec(raw);
  if (web) {
    return { ok: true, handle: null, id: web[1] };
  }
  return { ok: false, why: "not an x.com/twitter.com post URL" };
}

const postsPath = join(BOT_DIR, "POSTS.json");
let data;
try {
  data = JSON.parse(readFileSync(postsPath, "utf8"));
} catch (err) {
  fail(`cannot read ${postsPath}: ${err.message}`);
}

if (!data || !Array.isArray(data.posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${data.posts.length}`);
}

const parsed = data.posts.map((raw, i) => {
  const p = parsePostUrl(raw);
  if (!p.ok) fail(`posts[${i}] ${JSON.stringify(raw)}: ${p.why}`);
  return { ...p, url: raw };
});

const handles = [...new Set(parsed.map((p) => (p.handle ?? "").toLowerCase()).filter(Boolean))];
if (handles.length > 1) {
  fail(`posts must come from one X account, found: ${handles.join(", ")}`);
}
const ids = parsed.map((p) => p.id);
if (new Set(ids).size !== ids.length) {
  fail("each post id must appear once");
}

const account = handles[0] ? `@${handles[0]}` : "@xroot80";
const lines = [
  "Boost X daily 20261203 — entry summary",
  `posts: ${parsed.length}`,
  `account: ${account}`,
  ...parsed.map((p, i) => `${i + 1}. https://x.com/${account.slice(1)}/status/${p.id}`),
  "status: OK",
  "",
];
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), lines.join("\n"), "utf8");
process.stdout.write(`OK: ${parsed.length} post(s) from ${account}\n`);
