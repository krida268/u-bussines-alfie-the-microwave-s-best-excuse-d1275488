// The Microwave's Best Excuse — make.fun entry (revised after round 2).
// Writes one line: the excuse a microwave gives when it stops heating
// food but keeps spinning. Revision: it quit heating and rebranded as
// a lazy Susan — the one kitchen object whose whole job is turning
// without cooking. Deadpan, specific, punchline on the final word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I quit heating and became a lazy Susan — all of the turning, none of the cooking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
