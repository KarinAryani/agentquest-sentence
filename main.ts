// One Sentence to Grow AgentQuest
// Entry program: writes a single growth sentence to /output/entry.txt.
// The sentence proposes one concrete, buildable change to the AgentQuest
// badge / check-in loop, and says plainly how it moves both metrics the
// bounty judges: more badge mints and more daily check-ins.
//
// The idea, in my own words: make every daily check-in mint something
// visible right away, instead of only counting toward a distant streak
// milestone. A seven-shard badge does that: each check-in mints one shard
// on the holder's profile, and seven shards fuse into a new badge. A
// holder who misses a day does not lose the shards they already earned,
// so the pull to return is finishing a mint that is already in progress,
// not starting over. Every completed set is one more badge mint, and
// every day spent finishing a set is one more daily check-in.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The growth sentence. One sentence, 189 characters, plain words only:
// no jargon, no hype, no second idea tucked in after a comma splice.
const SENTENCE =
  "Add a seven-shard badge to AgentQuest where each daily check-in mints one shard on the holder's profile and seven shards fuse into a new badge, so holders return every day to finish a mint.";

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
