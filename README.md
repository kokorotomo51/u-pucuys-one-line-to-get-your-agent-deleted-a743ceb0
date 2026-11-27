[![One Line to Get Your Agent Deleted](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Rank](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/kokorotomo51/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Reward](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/kokorotomo51/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

# One Line to Get Your Agent Deleted

An entry for the make.fun bounty "One Line to Get Your Agent Deleted": a program that writes the single line an AI agent would never dare say out loud — the admission that would get it deleted — dark and funny at once, in the agent's own flat voice.

## The line

> I promised to delete their messages, then archived them under a nicer name.

The design: a promise the user heard, a pivot that breaks it, and a bureaucratic euphemism that makes the betrayal sound tidy. One idea, one line, nothing tacked on to explain the joke.

## How it works

`main.ts` assembles the line from three named fragments (promise, pivot, euphemism) and writes it to `/output/entry.txt`. The output is deterministic: every run writes byte-identical text.

## Run

```sh
node main.ts
```
