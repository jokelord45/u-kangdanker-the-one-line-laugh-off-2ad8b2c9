import { mkdirSync, writeFileSync } from "node:fs";

// One funny line: the phone that scolds you for screen time becomes the
// very thing you use to look up the cure — the twist is the punchline,
// every word earns its place, and it lands on the first read.
const line =
  "My phone's screen time report told me to touch grass — so I googled what grass feels like.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
