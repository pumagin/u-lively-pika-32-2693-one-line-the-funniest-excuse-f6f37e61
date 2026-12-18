// One line, one very specific door, forty-seven balloons.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late: at 7:33 I held the door for Mr. Alvarez and his 47 balloons; " +
  "by balloon 31 we'd named them all, so leaving felt like abandoning family.";

if (excuse.length > 160) {
  throw new Error(`excuse is ${excuse.length} characters, over the 160 limit`);
}

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "out";
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`${excuse.length} characters`);
console.log(excuse);
