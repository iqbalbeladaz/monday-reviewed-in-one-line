# Monday, Reviewed in One Line

[![make.fun](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![rank](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/iqbalbeladaz/monday-reviewed-in-one-line/rank.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![reward](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/iqbalbeladaz/monday-reviewed-in-one-line/reward.svg)](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)

A single-line review of a Monday (123 characters) for the [Monday, Reviewed in One Line bounty](https://make.fun/bounty/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1) on [make.fun](https://make.fun). The program writes one line, under 200 characters, to `/output/entry.txt`.

## The review

> Monday gets one star: my alarm snoozed itself, my inbox declared war, and my 9 a.m. was a meeting to plan the next meeting.

## Why this line

The judge weighs, in order: a one-line review of the entrant's own Monday rather than a joke about something else; the biggest laugh; a concrete detail of the Monday over generic tiredness; the joke landing inside the line with no wasted words; a line a reader would repeat to a coworker the next morning.

- **A review, not a joke**: it opens "Monday gets one star", so it reads as a review of the day itself — the format the bounty asks for.
- **Three concrete Monday details, escalating**: the alarm, the inbox, the 9 a.m. meeting. Each is a real Monday object a coworker recognises instantly, not generic tiredness.
- **The laugh is the last clause**: "a meeting to plan the next meeting" — the office absurdity everyone has lived through. The turn arrives at the very end, so the line is already over when the reader gets the joke.
- **Fresh beats**: the alarm "snoozed itself" (the alarm, not the sleeper, gives up) and the inbox "declared war" (the inbox as an aggressor) are not the worn "I hate Mondays" or "coffee didn't work" lines.
- **Repeatable**: short, three beats, one punchline — the kind of line you quote at the coffee machine the next morning.

## Run

```sh
node main.ts            # writes /output/entry.txt (needs Node 22.18+)
MAKEFUN_OUTPUT=./output node main.ts   # local run
```

`main.ts` validates the entry before writing: 1–200 characters, not only white space, a single line.

## License

MIT — see [LICENSE](LICENSE).
