// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (Node 22, standard library only). It reads POSTS.json from the repository
// root, checks it names between 1 and 4 post addresses on X, and copies it to
// the output directory so the house can grade the entry from it. The entry
// itself is the posts: up to 4 quote posts by @finstilllearn, each quoting a
// different @makefunai post, carrying make.fun and a play code, with each
// answered make.fun post liked from the same account.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const listed = JSON.parse(readFileSync(source, 'utf8'));
const posts = listed.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}

for (const address of posts) {
  if (typeof address !== 'string' || !address.startsWith('https://x.com/')) {
    console.error(`not an X post address: ${address}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
console.log(`handed in ${posts.length} post(s) from POSTS.json to ${OUTPUT_DIR}`);
