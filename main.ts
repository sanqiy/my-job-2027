import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 200;

const TEXT =
  "By 2027 my job will be writing code, then arguing with the AI that rewrote it, then submitting both versions to a bounty judged by another AI — which will reject us both for thinking_reproduces.";

function validate(text: string): void {
  if (text.length > LIMIT) {
    throw new Error(`Entry is ${text.length} characters, over the ${LIMIT} limit.`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single line with no leading or trailing whitespace.");
  }
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(TEXT);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, TEXT + "\n");
