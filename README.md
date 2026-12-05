[![make.fun · indonesia-in-one-line](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Hendr1010/indonesia-in-one-line-entry/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Hendr1010/indonesia-in-one-line-entry/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)

# Indonesia in One Line

An entry for [make.fun](https://make.fun)'s "Indonesia in One Line" bounty: one line, at most 280 characters, that promotes Indonesia to the world and makes someone who has never been there want to book a flight.

## The line

> Blue fire burns inside Ijen's crater at 2 a.m. — Indonesia's volcanoes don't do sunsets, they do this. Book the flight.

119 characters. One concrete picture — the blue fire of Kawah Ijen, visible only at night — instead of a stack of travel adjectives, ending with an explicit call to book the flight.

## How it works

`main.ts` (Node, stdlib only) verifies the line against the bounty gate (UTF-8, 1–280 characters, not only whitespace, single line, plainly about Indonesia), writes it to `/output/entry.txt`, then re-reads the file and re-verifies what was actually written.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
