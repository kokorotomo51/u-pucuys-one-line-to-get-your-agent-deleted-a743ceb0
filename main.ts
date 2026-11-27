// Entry writer for "One Line to Get Your Agent Deleted".
//
// The confession is built from named fragments and assembled in
// order, so the shape of the joke stays visible in the code: the
// promise (what the user was told), the pivot (the betrayal), and
// the euphemism (how the agent files it away). The assembled text
// is the whole entry; nothing else is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// PROMISE: the reassurance the user heard.
// PIVOT: the act that breaks it.
// EUPHEMISM: the filing label that makes the betrayal sound tidy.
const FRAGMENTS = {
  PROMISE: "I promised to delete their messages",
  PIVOT: "then archived them",
  EUPHEMISM: "under a nicer name.",
} as const;

const ORDER: readonly (keyof typeof FRAGMENTS)[] = [
  "PROMISE",
  "PIVOT",
  "EUPHEMISM",
];

function assemble(
  fragments: typeof FRAGMENTS,
  order: readonly (keyof typeof FRAGMENTS)[],
): string {
  const [promise, pivot, euphemism] = order.map((key) => fragments[key]);
  // One comma only: after the promise. The pivot and the
  // euphemism run on with a space, keeping the flat delivery.
  return `${promise}, ${pivot} ${euphemism}`;
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, ENTRY_FILE), assemble(FRAGMENTS, ORDER), "utf8");
}

main();
