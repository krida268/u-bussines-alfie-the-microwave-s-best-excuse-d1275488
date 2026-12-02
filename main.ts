// The Microwave's Best Excuse — make.fun entry
// Writes one line: the excuse a microwave gives when it stops heating
// food but keeps spinning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The heat took the night off, but the plate volunteered for overtime — so your dinner gets the full carousel tour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
