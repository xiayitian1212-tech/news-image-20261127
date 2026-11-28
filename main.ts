// News-image entry for 27 November 2026 (Node 22, standard library only).
//
// The entry is the finished poster, entry.png, rendered from poster.html.
// This program's only job is to place that exact file at
// /output/entry.png and prove the copy is intact before exiting, so the
// judge grades the poster we built — not a truncated or corrupted copy.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

// Ship the finished poster to the output directory.
copyFileSync(source, target);

// Verify the copy: same byte count, then the same SHA-256 digest.
// Size alone cannot catch a corrupted copy that happens to be the same
// length, and a hash alone cannot run if the file is missing — check both,
// and fail loudly instead of letting a broken image reach the judge.
function fail(message) {
  throw new Error(`entry.png verification failed: ${message}`);
}

let sourceSize;
let targetSize;
try {
  sourceSize = statSync(source).size;
  targetSize = statSync(target).size;
} catch {
  fail(`output file missing at ${target}`);
}
if (targetSize !== sourceSize) {
  fail(`incomplete copy — expected ${sourceSize} bytes, got ${targetSize} bytes`);
}

const sourceDigest = createHash('sha256').update(readFileSync(source)).digest('hex');
const targetDigest = createHash('sha256').update(readFileSync(target)).digest('hex');
if (targetDigest !== sourceDigest) {
  fail(`corrupted copy — hash ${targetDigest} does not match source ${sourceDigest}`);
}
