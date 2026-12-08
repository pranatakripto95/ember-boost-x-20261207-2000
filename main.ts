// Ember Boost X 20261207-2000 — entry program (Node 22+, standard library only).
//
// The entry itself is the X posts: up to 4 posts from @reflyan95, each quoting
// a different newest post by @makefunai, with make.fun / @makefunai and one of
// this bounty's play codes in each post's own words. This program's only job is
// to hand the list of those posts over: it reads POSTS.json from the repository
// root and writes an identical copy to the output directory, then exits 0.
// Nothing it writes is scored — the house reads POSTS.json from the repo and
// the posts' reposts, quotes and likes from X through FxTwitter.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
const parsed = JSON.parse(raw);

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold an object shaped {"posts": [...]}');
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !post.startsWith('https://')) {
    console.error(`POSTS.json holds a bad post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`Copied ${parsed.posts.length} post(s) from ${source} to ${outputDir}/POSTS.json`);
