import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "My brain rehearses arguments in the shower, wins them all, then forgets why I walked into the kitchen: ★★★";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
