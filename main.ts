import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "It works on my machine — it worked at 3:33 a.m. with three uncommitted fixes, I screenshotted it, and my team lead has been cross-examining that screenshot since 9:04.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");

// A private green check is only a rumor until someone else can repeat it.
