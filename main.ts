const fs = require("fs");
const path = require("path");

const ENTRY_LINE = "The baby monitor took channel 11, and you can complain, so I dropped you.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "out";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), ENTRY_LINE, "utf8");
