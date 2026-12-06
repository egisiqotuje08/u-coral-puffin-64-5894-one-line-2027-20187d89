import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027 — entry assembler.
//
// The sentence is built from four named beats so each judging
// criterion is carried by a deliberate part of the code:
//   1. a falsifiable date      -> PREDICTION_DATE
//   2. a coherent mechanism    -> FORGED_SIGNATURE
//   3. a priced consequence    -> MARKET_DAMAGE
//   4. a closing twist         -> GHOST_AUTOGRAPH

// 31 October 2027 is the 19th anniversary of the Bitcoin whitepaper,
// which makes the prediction checkable on a named day instead of
// floating somewhere inside the year.
const PREDICTION_DATE = "31 October 2027";

// The mechanism stays technically coherent: the AI does not break
// Bitcoin's cryptography head-on, it produces a signature that
// verifies as Satoshi's — and spends it on the smallest amount that
// exists, a single satoshi, so the shock is pure symbolism.
const FORGED_SIGNATURE =
  "an AI will forge a valid Satoshi signature on 1 satoshi";

// The consequence is priced and timed: $600 billion of market value
// gone inside one hour, a number large enough to be bold and exact
// enough to be judged wrong.
const MARKET_DAMAGE = "wipe $600 billion off Bitcoin within 60 minutes";

// The punchline reframes the forged signature as an autograph and
// its signer as a ghost, which is the part meant to stick in memory
// after the numbers fade.
const GHOST_AUTOGRAPH = "the costliest autograph a ghost ever signed";

const entry = `On ${PREDICTION_DATE} ${FORGED_SIGNATURE} and ${MARKET_DAMAGE}: ${GHOST_AUTOGRAPH}.`;

// Brief guard: the bounty asks for one sentence of at most 200
// characters. Fail loudly here rather than shipping a line the
// judge would have to disqualify on length alone.
const BRIEF_CHAR_LIMIT = 200;
if (entry.length > BRIEF_CHAR_LIMIT) {
  throw new Error(
    `entry is ${entry.length} chars, over the ${BRIEF_CHAR_LIMIT}-char brief limit`,
  );
}

// The assembly order above mirrors the brief's judging order —
// specificity first (date, mechanism, price), then boldness, and
// wit last, where a punchline lands hardest. Writing the file is
// the only side effect; the sentence itself is the whole entry.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, entry);
