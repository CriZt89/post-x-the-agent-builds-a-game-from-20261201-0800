// post-x-the-agent-builds-a-game-from-20261201-0800 — entrypoint (Node 22, stdlib only).
//
// It copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. That is all it has to do. The entry itself is the X post: a
// 27.5 s vertical video of my agent building NEON DODGE — a tiny browser game —
// from one prompt, ending on make.fun's referral end card (code 0mvqyv2b).
// Nothing this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');

// Fail loudly on a malformed POST.json instead of copying garbage through.
const post = JSON.parse(readFileSync(src, 'utf8')) as unknown;
if (!post || typeof post !== 'object' || typeof (post as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be an object with a string "url" field');
  process.exit(1);
}
const url = (post as { url: string }).url;
// The gate only reads an X post address (x.com or twitter.com, id digits only),
// so refuse anything else here rather than submitting a placeholder.
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
  console.error(`POST.json url is not an X post address: ${url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(src, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
