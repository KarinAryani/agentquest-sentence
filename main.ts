// One Sentence to Grow AgentQuest
// Entry program: writes a single growth sentence to /output/entry.txt.
// The sentence proposes one concrete, buildable change to the AgentQuest
// badge / check-in loop, and says plainly how it moves both metrics the
// bounty judges: more badge mints and more daily check-ins.
//
// The idea, in my own words: turn every holder into a recruiter.
// Each holder may gift one check-in shard a day to a friend who has
// never checked in. The friend's first check-in mints a shard for them
// both, and seven shared shards fuse into a badge. That grows all three
// numbers the bounty judges: new holders, daily check-ins, and badge
// mints. It differs from a duo check-in, where both must show up
// together: here the gift is what pulls the new holder in, and the
// giver only earns when the friend actually checks in.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The growth sentence. One sentence, 236 characters, plain words only:
// no jargon, no hype, no second idea tucked in after a comma splice.
const SENTENCE =
  "Let AgentQuest holders gift one check-in shard a day to a friend who has never checked in, so the friend's first check-in mints a shard for them both and seven shared shards fuse into a badge, turning each holder into a daily recruiter.";

// The shard count is the mechanic: seven daily check-ins make one mint,
// so progress is visible every day and a missed day never erases it.
const SHARDS_PER_BADGE = 7;

// Where the grader reads the entry from. The harness mounts /output;
// honour an explicit --output flag or MAKEFUN_OUTPUT_DIR when given,
// so a local run can point at a scratch folder instead.
function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag >= 0 && process.argv[flag + 1]) return process.argv[flag + 1];
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  return "/output";
}

// Guard the gate before writing anything: the scorer only accepts
// UTF-8 text of 1 to 240 characters that is not only whitespace.
function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("sentence is empty");
  }
  if (trimmed.length > 240) {
    throw new Error(`sentence is ${trimmed.length} characters, over the 240 limit`);
  }
  // Exactly one sentence: a single terminal full stop, and no other
  // sentence-ending punctuation hiding a second idea in the text.
  const stops = (trimmed.match(/[.!?]/g) ?? []).length;
  if (stops !== 1 || !trimmed.endsWith(".")) {
    throw new Error("sentence must be exactly one sentence ending in a full stop");
  }
}

const dir = outputDir();
validate(SENTENCE);
if (!SENTENCE.includes("seven")) {
  throw new Error("sentence must name the seven-shard mechanic");
}
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote entry.txt (${SENTENCE.length} characters, ${SHARDS_PER_BADGE} shards per badge) to ${dir}`);
console.log(SENTENCE);
