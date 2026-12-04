# boost-x-daily-20261203

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800/GeMseN-Test/boost-x-daily-20261203.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/GeMseN-Test/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/GeMseN-Test/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Four quote posts boosting make.fun's newest posts on X, from one public account
(@xroot80). Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800)
($100, top 50 paid). Score = 2 points per repost + 2 per quote + 1 per like,
summed over the 4 posts; views only break ties.

## The pool posts (@makefunai)

Each of our posts quotes a different one of these (all at or above the floor
post https://x.com/makefunai/status/2127714998575321542):

1. https://x.com/makefunai/status/2128330735107137993 — Pieter Levels, Fly Pieter, $1M ARR in 17 days
2. https://x.com/makefunai/status/2128284321392034110 — Kleo roast sprint bounty
3. https://x.com/makefunai/status/2128283798706217384 — Kleo, $0 to $62K MRR
4. https://x.com/makefunai/status/2127815299768492175 — Wave AI, ~$7M ARR

## Our four quote posts

Each one is a quote (Repost > Quote) of the pool post above it, in its own
words, carrying https://make.fun + @makefunai and one play code. The account
also likes each pool post before submitting.

### 1 — quoting the Pieter Levels post

> 17 days. $1M ARR. @levelsio built a browser flight sim 100% with Cursor.
> My cleanest repo ever made $0. What ugly weekend hack actually paid you?
> https://make.fun @makefunai
>
> makefun-pier-igloo-mousse

### 2 — quoting the Kleo roast sprint post

> Finally, a bounty for roasting cringe LinkedIn hustle posts. One line, real USDC. @trykleo gets it.
> What's the worst opener you've seen this week?
> https://make.fun @makefunai
>
> makefun-lollipop-tugboat-pirate

### 3 — quoting the Kleo $62K MRR post

> AI writes the LinkedIn post. AI comments 'Insightful!'. @trykleo banks $62K MRR.
> Dead Internet Theory pays rent now. How much of your feed still feels human?
> https://make.fun @makefunai
>
> makefun-headland-gable-vase

### 4 — quoting the Wave AI post

> X argues Cursor vs Claude Code. @waveappai used ChatGPT + both and hit $7M ARR.
> I pay for 3 AI subs to argue with a terminal. Which 2 tools do you actually ship with?
> https://make.fun @makefunai
>
> makefun-biscuit-pony-hermit

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only, no network) reads `POSTS.json` at the
repository root, validates the 1–4 X post URLs (same account, distinct post
ids), and writes a summary to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It exits 0
only when the list is valid, and its output is byte-identical on repeat runs.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>
