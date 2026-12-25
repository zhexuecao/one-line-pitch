// The One-Line Pitch entry: writes one witty tagline to /output/entry.txt.
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tagline =
  'While you sleep, it codes for cash: the agent that wins make.fun bounties and wakes you richer.';

if (tagline.length > 140) throw new Error(`tagline is ${tagline.length} characters, over the 140 gate`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), tagline + '\n', 'utf8');
console.log(`wrote ${tagline.length}-character tagline to ${join(out, 'entry.txt')}`);
