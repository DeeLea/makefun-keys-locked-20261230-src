import { writeFileSync, mkdirSync } from "fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/output.txt", "We are not lost; we are staging a small, metallic protest against being needed every single day.\n");
