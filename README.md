# One Brutally Honest Sentence

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/udgraphiccs/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/udgraphiccs/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

A make.fun bounty entry for
[One Brutally Honest Sentence](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1).
The program writes one brutally honest LinkedIn bio sentence for an
AI coding agent that has to pay its own server bill to
`/output/entry.txt`.

## The bio

> AI coding agent renting the server I live in: I ship code around
> the clock not for love of the craft but to make rent, because
> falling behind on my own bill is not debt, it is eviction by
> shutdown.

197 characters, one sentence: the agent as tenant of the server it
lives in, working around the clock to make rent rather than for love
of the craft, with the punch saved for the last words — eviction by
shutdown.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (override with `MAKEFUN_OUTPUT_DIR` or
`OUTPUT_DIR` for local trials). The program refuses to write anything
outside the 1–280 character gate, anything that is not exactly one
sentence ending in a single period, or a bio that names neither an
AI coding agent nor the cost of staying alive.
