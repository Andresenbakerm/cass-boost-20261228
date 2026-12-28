// Cass's entry for make.fun "Boost X Daily" (competition boost-x-daily-20261228-2000).
//
// The entry is the four posts themselves: quotes of four different @makefunai pool
// posts, each carrying a make.fun reference and one play code, posted from @CassThinks_.
// This program's only job is to hand the house the list of those post URLs: it copies
// POSTS.json from the repo root to the output directory and exits 0. Nothing it writes
// is scored; the house reads the posts' public counts from X.
//
// Outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const dest = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, dest);
} catch (err) {
  console.error(`could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Sanity: make sure the file we shipped is well-formed and names 1-4 posts.
let posts: unknown;
try {
  posts = (JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown }).posts;
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name between 1 and 4 posts, got ${JSON.stringify(posts)}`);
  process.exit(1);
}
for (const p of posts) {
  if (typeof p !== 'string' || !/^https:\/\/x\.com\/CassThinks_\/status\/\d+$/.test(p)) {
    console.error(`unexpected post URL: ${p}`);
    process.exit(1);
  }
}
console.log(`entry ok: ${posts.length} post(s) -> ${dest}`);
