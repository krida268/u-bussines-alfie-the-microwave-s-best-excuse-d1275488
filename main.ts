// The Microwave's Best Excuse — make.fun entry (revised after round 1).
// Writes one line: the excuse a microwave gives when it stops heating
// food but keeps spinning. Revision: the food's last wish — deadpan,
// specific, punchline on the final words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I stopped heating because your soup asked for one last look at the kitchen, and the turntable is how I grant last wishes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
