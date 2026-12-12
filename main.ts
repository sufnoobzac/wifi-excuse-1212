import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "The neighbour's microwave asked for three minutes, and I said yes, because popcorn has a deadline and you do not.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
