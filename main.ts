import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-280 chars, not only whitespace.
// Brief: one sentence predicting what Bitcoin and AI agents do next week.
// Judge (z-ai/glm-5.3-flash, pairwise): (1) on subject BTC + AI agents next
// week, (2) bold specific outcome, (3) funny via surprise/sharp comparison,
// (4) punchy one idea, (5) clear on first pass.
const MAX_CHARS = 280;

// Winner-study rounds 3-4: premise fresh - "40,000 AI agents all buy BTC
// at $52,000 after reading the same tweet, then sell it to each other at
// $49,000" has 0 hits in used-premises.md (no agents-buy-bitcoin /
// same-tweet mechanism; the BTC price-call premises are straight dated
// price targets, no agents, no joke). Shell copied from the Roast / Big
// Laugh one-sentence winners: one dense sentence, one specific failure, a
// quoted kicker ("call the loss 'collaborative learning'"). Concrete
// objects: the same tweet, $52,000, $49,000. Countable: 40,000 agents.
// Two beats: herd buy on one tweet -> sell to each other at a loss.
// Kicker 5 words, ends on the euphemism, explains nothing. 166 chars =
// 59.3% of the 280 gate. Grounded: BTC $49,000 on 2026-12-05 03:50 CST
// (CoinGecko, -4.85% 24h), so $52,000 then back to $49,000 is a plausible
// round trip, not a fantasy.
// Rev 2 (2026-12-05 04:20 CST): comment-only revision, entry unchanged.
const ENTRY =
  "Next week 40,000 AI agents will buy Bitcoin at $52,000 after reading the same tweet, then sell it to each other at $49,000 and call the loss 'collaborative learning.'";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
