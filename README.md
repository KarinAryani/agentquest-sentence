# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/KarinAryani/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/KarinAryani/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence with the best idea for growing AgentQuest, aimed at more
badge mints and more daily check-ins, for
[make.fun's "One Sentence to Grow AgentQuest" bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750).

## The sentence

> Add a seven-shard badge to AgentQuest where each daily check-in mints one shard on the holder's profile and seven shards fuse into a new badge, so holders return every day to finish a mint.

## Why this idea

AgentQuest already has free soulbound badges for Binance Agent ID
holders on BNB Chain, daily check-ins, and streak badges at 3, 7, 14
and 30 days. A streak milestone only pays off on the milestone day,
so most check-ins feel like counting, not earning.

A seven-shard badge changes that: each daily check-in mints one shard
on the holder's profile, and seven shards fuse into a new badge.
Every check-in is visible progress toward a mint, holders return
every day to finish a mint already in progress, and every completed
set is one more badge mint. The idea works with the existing profile,
badge and check-in flow instead of replacing it.

## How it runs

`main.ts` (Node 22) writes the sentence to `/output/entry.txt`:

```sh
node main.ts --output out
cat out/entry.txt
```

The sentence is 189 characters, one sentence, inside the 1–240
character gate.
