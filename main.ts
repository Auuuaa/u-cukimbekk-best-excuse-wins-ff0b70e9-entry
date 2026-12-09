import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "A goose claimed the office doorway at 9 a.m., and I spent the whole deadline as its unpaid emotional-support traffic cone.";

const outputDir = "/output";
const outputPath = outputDir + "/entry.txt";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, excuse + "\n", "utf8");
