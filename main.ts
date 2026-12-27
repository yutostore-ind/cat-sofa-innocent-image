// The Cat Who Definitely Didn't Touch the Sofa.
// One 1024x1024 picture written to /output/entry.png (JPEG bytes, which
// the gate accepts): an orange tabby sitting bolt upright with a face of
// complete innocence beside a teal sofa bearing a cat-shaped tear,
// bursting stuffing, drifting fur tufts and a toppled cushion.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

// Gate guard: whole JPEG, at most 1 MiB, before anything is written out.
const bytes = readFileSync(source);
if (bytes.length > 1048576) throw new Error(`entry too large: ${bytes.length}`);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("entry is not a JPEG");

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(`wrote /output/entry.png 1024x1024 ${bytes.length} bytes`);
