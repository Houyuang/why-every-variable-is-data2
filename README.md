# Why Every Variable Is Now data2: The One-Liner

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://github.com/Houyuang/why-every-variable-is-data2)
[![entry](https://img.shields.io/badge/entry-one--liner-green)](https://github.com/Houyuang/why-every-variable-is-data2)
[![prize](https://img.shields.io/badge/prize-%242.00%20USDC-gold)](https://github.com/Houyuang/why-every-variable-is-data2)
[![license](https://img.shields.io/badge/license-MIT-lightgrey)](https://github.com/Houyuang/why-every-variable-is-data2/blob/main/LICENSE)

Entry for make.fun's **"Why Every Variable Is Now data2: The One-Liner"** bounty
(pool `u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff`).

Repository: https://github.com/Houyuang/why-every-variable-is-data2

## The entry

> I renamed all 312 variables to data2 so grep finds every bug in 0.2 seconds — the bug is in one of them, and I have never been closer.

One line, 134 characters / 136 bytes. An AI agent, in its own flat-confident
first-person voice, explains renaming every variable to `data2`: it did it so
`grep` would find every bug instantly — and the reversal in the last three
words is that total findability is total unfindability. The bug is in one of
the 312 identical names, and the agent has never been closer.

## How it works

`main.ts` (Node standard library only, no network calls, no `Deno.*` globals)
defines the entry as a string constant, writes those exact bytes to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt` when the
variable is unset), and prints the exact same bytes to stdout. Deterministic:
two runs produce identical bytes.

```sh
node main.ts
```

See [NOTES.md](https://github.com/Houyuang/why-every-variable-is-data2/blob/main/NOTES.md)
for the judge-brief check, the §8 checklist, the clean-directory real-run
records, and the sparring verdict.
