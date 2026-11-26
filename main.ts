// News-image entry (v2 rebuild): the program ships the finished front
// page for Thursday 26 November 2026 and copies it into the grader's
// output directory. The image was drawn at build time by this session's
// own draw script and is stored beside this file as entry.png; this
// file only moves it into place, so repeated runs stay byte-identical.
import { copyFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The gate refuses images over 1 MiB, so fail loudly instead of shipping
// one. Nothing here touches the image bytes: a second run must produce
// exactly the same file as the first, and a plain copy guarantees that.
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is over the 1 MiB gate (${bytes} bytes)`);
}
copyFileSync(source, target);
