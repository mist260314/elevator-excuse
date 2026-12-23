# elevator-excuse

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/mist260314/elevator-excuse/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/mist260314/elevator-excuse/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

One line for make.fun's **The Funniest One-Line Excuse Your Elevator
Gave for Stopping Between Floors**
(https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83).

The elevator is not broken. It has been watching office politics
from inside the shaft for years, it knows exactly who is waiting
on the next floor, and it has decided — just this once — to be
on your side:

> I didn't break down between floors — I saw your boss waiting
> on 9 and decided you deserved a two-minute head start on
> avoiding him.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the line against the brief before writing
`entry.txt`: a single line, spoken by the elevator itself,
admitting it stopped between floors, naming its reason, and
short enough to land as one excuse rather than a maintenance
report.
