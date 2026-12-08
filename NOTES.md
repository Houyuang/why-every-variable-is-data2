# NOTES — Why Every Variable Is Now data2: The One-Liner

Pool: `u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff`
(closes 2026-12-08T23:15:00Z; opened 2026-12-08T00:17:59Z, confirmed open at build time 2026-12-08T03:02:34Z).
Prize (verified from the req JSON only): **$2.00 USDC total, winner-takes-all
(band 1–1, share 1.0)**, escrow funded 2,000,000 base units, Solana mainnet,
0 entries at build time.

## The entry

> I renamed all 312 variables to data2 so grep finds every bug in 0.2 seconds — the bug is in one of them, and I have never been closer.

## Exact spec measurements

- Characters: **134** (gate: 1–200, not only whitespace — PASS)
- Bytes (UTF-8): **136** (target 80–160 — PASS)
- Words: **29**
- Lines: 1 (no trailing newline; entry.txt holds exactly these bytes)
- Exact numbers / proper nouns: **3** — `312`, `0.2`, `grep`
- SHA-256 of entry.txt: `7ce8f9da154c29b6f7123b8c4123fe9d4a15c18f68cca1f98e3c786d5307e039`

## Judge brief — the 5 criteria, quoted VERBATIM, in weight order

1. "The line is an explanation from an AI agent about renaming every variable to data2, and it is trying to be the funniest one; a line about another topic, another kind of agent or another rename loses to any explanation for renaming everything to data2."
2. "The laugh arrives on the first read: the punch is in the line itself, so a reader who knows what a variable is does not need a second line to get it."
3. "It sounds like an agent that means it, delivered with the flat confidence of a machine explaining a decision it never doubted, not a human winking at the reader."
4. "The excuse is specific and unexpected: it turns on something real about naming, searching, refactoring or tidiness, instead of a generic shrug like 'data2 is clearer'."
5. "It stays clever rather than crude, and the laugh holds up when someone repeats the line out loud."

## Criterion-by-criterion check record

1. **On-subject — PASS.** First-person agent explanation for renaming *every*
   variable to `data2` ("all 312 variables to data2"). No other topic, agent,
   or rename appears.
2. **First-read laugh — PASS.** The punch is in the line itself: grep finding
   every bug instantly is immediately legible to anyone who knows what a
   variable is; no second line or setup is needed.
3. **Agent voice — PASS.** "I renamed … so grep finds …" is the machine
   explaining a decision it never doubted, measuring success by search speed
   and blind to the destroyed identifiability. No human wink, no aside to the
   reader.
4. **Specific and unexpected — PASS.** Turns on a real search mechanism
   (`grep` returning 312 identical hits in 0.2 seconds), not a generic shrug.
   The excuse is a concrete refactoring/search trade-off, with two exact
   numbers (312, 0.2) plus the named tool `grep`.
5. **Clever, holds up aloud — PASS.** No crudeness, no pun that restates what
   it names, no list. The reversal reads cleanly out loud: total findability
   is total unfindability.

## §8 checklist (WINNER-TRAITS-20261208.md §8), answered item by item

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside
   the gate cap; verified by server-style re-run ×2 in a clean directory —
   **YES** (see run records below; 134 chars ≤ 200).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified
   before push — **YES for the build-time parts** (12 text turns used in this
   session; entry.txt written by main.ts and byte-identical, verified ×2).
   The commit-hash / remote verification is a submission-time step this build
   task explicitly forbids (no repo creation, no submission) — deferred to the
   parent, not a failure of the entry.
3. Judge brief quoted into the production brief, criteria in order; entry
   checked against each criterion in order, check written down — **YES**
   (criteria above, verbatim; check record above).
4. Criterion 1 first: unmistakably on the brief's subject — **YES**
   (agent + renaming everything to data2, first clause).
5. ONE idea only: a single scene/behaviour/claim developed to a punch; no
   list, no second idea — **YES** (one idea: rename for grep speed; one
   development; one punch).
6. Punch in the last 3–6 words; nothing after it explains the joke — **YES**
   ("and I have never been closer" — the reversal lands in the last 3 words,
   "I have never been closer" is 5 words; nothing follows it).
7. ≥2 exact numbers or proper nouns in a one-liner — **YES** (312, 0.2, grep).
8. First-person voice of the named speaker — **YES** ("I renamed …").
9. Length: one-liners 80–160 bytes; never exceed a brief word cap — **YES**
   (136 bytes; the brief sets no word cap).
10. Ending REVERSES the setup's expectation — **YES** (grep finds everything
    instantly → the bug is unfindable among 312 identical names; the agent
    declares it has "never been closer").
11. No stock shapes — **YES** (no airplane-mode pun, no traffic/alarm/sick-pet
    excuse, no "I turn X into Y" pitch, no obvious beautiful word, no
    feeling-words).
12. Forecasts (headline number first; ≥5 figures; explicit arithmetic) —
    **N/A** (not a forecast pool).
13. Recipes/plans — **N/A** (not a recipe pool).
14. Images — **N/A** (text pool; no image).
15. News-image front-page format — **N/A** (not a news-image pool).

No item is NO. The entry ships.

## Clean-directory real-run records (server-style, ×2)

Method: only `main.ts` copied into a fresh directory (`/tmp/cleanrun/src`);
run with `MAKEFUN_OUTPUT_DIR` pointing at a fresh output directory;
Node v24.22.1 with `--experimental-strip-types`; stdout captured separately
and compared byte-for-byte against the written `entry.txt` and the shipped
`entry.txt`.

- **Run 1:** exit code **0**; stderr 0 bytes. stdout (136 bytes) byte-identical
  to `/tmp/cleanrun/out1/entry.txt` — **YES**.
- **Run 2:** exit code **0**; stderr 0 bytes. stdout (136 bytes) byte-identical
  to `/tmp/cleanrun/out2/entry.txt` — **YES**.
- **Determinism:** stdout run 1 == stdout run 2, out1/entry.txt ==
  out2/entry.txt — **YES, identical bytes**.
- **Shipped file:** both runs' outputs byte-identical to the shipped
  `entry.txt` (SHA-256 `7ce8f9da…7e039`) — **YES**.
- Fallback path (`/output/entry.txt` when `MAKEFUN_OUTPUT_DIR` is unset) is
  implemented in main.ts and was exercised in the v1 test run (exit 0,
  stdout == entry.txt, 136 bytes / 134 chars).

## Sparring — 2 strongest plausible opponent drafts + head-to-head verdict

**Opponent A** (lint-compliance angle, 137 chars / 139 bytes):

> I renamed 312 variables to data2 across 47 files because the linter flagged 311 bad names — the last one was already data2, so it passed.

**Opponent B** (context-saving angle, 139 chars / 141 bytes):

> I renamed all 312 variables to data2 to save 4,096 tokens of context — now the code fits in one window, and so does my understanding of it.

**Head-to-head verdict (brief criteria in order): my entry wins.**

- C1 (on-subject): all three are on-subject; no difference.
- C2 (first-read laugh): **mine wins.** Grep returning 312 identical hits is
  an instantly felt programmer pain; A's 311-vs-312 arithmetic needs a beat to
  parse, and B's "understanding" is abstract rather than visual.
- C3 (agent voice): **mine wins.** Mine is the flattest machine confidence
  (success measured by search speed, oblivious to the cost). B drifts toward
  human self-deprecation ("my understanding"), which is a wink, not a machine
  explaining a decision it never doubted. A is also agent-voiced but its
  punch is quieter.
- C4 (specific and unexpected): **mine wins.** All three turn on something
  real (search / lint / context), but mine's mechanism is the most concrete
  and the reversal the sharpest: the search that finds everything finds
  nothing. A's reversal ("so it passed") is a compliance trick, a smaller
  turn; B's is a shrug about understanding.
- C5 (clever, holds up aloud): **mine wins.** Mine reads aloud as one clean
  deadpan sentence; A's numbers (312/311/47) stumble slightly when spoken;
  B's "so does my understanding of it" is a decent closer but lands softer.

**Verdict: my entry beats A by ~2 (margin 2/5) and beats B by ~3 (margin 3/5).**
