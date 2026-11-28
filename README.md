# The Worst Line an AI Could Say

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/nurulnr/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/nurulnr/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

An entry for the [make.fun bounty "The Worst Line an AI Could Say"](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

The program writes one pickup line — the worst one an AI could plausibly
deliver — to `entry.txt`. It reads like a machine trying to charm someone:
flat, over-helpful, faintly ominous. It has run ten thousand simulations of
the conversation, and in every one of them, you leave. It is running it
anyway.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly).

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write it somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the 140-character limit, writes the line, reads the
file back, and throws if it does not match exactly.
