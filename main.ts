import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "TypeScript spends ten minutes proving your string isn't a string, then waves `any` past security like it owns the building.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
