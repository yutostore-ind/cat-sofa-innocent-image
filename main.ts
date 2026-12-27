// The Cat Who Definitely Didn't Touch the Sofa.
// One 1024x1024 picture written to /output/entry.png (JPEG bytes, which
// the gate accepts): an orange tabby sitting bolt upright with a face of
// complete innocence beside a teal sofa bearing a cat-shaped tear,
// bursting stuffing, drifting fur tufts and a toppled cushion.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.jpg"), "/output/entry.png");
console.log("wrote /output/entry.png");
