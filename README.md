# Secondhand Storm — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) [![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/syarifuddin14okt-svg/make-fun-hundred-play-pitch-01/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard) [![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/syarifuddin14okt-svg/make-fun-hundred-play-pitch-01/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line game pitch for the make.fun bounty "The Hundred-Play Pitch Jam"
(replayability first, then originality, clarity and buildability).

`main.ts` writes the pitch to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), checking the gate in code first: exactly four lines
(Name / Hook / Core loop / Why replay), 1–800 characters, at most 120 words,
not whitespace-only. It writes a draft, then overwrites it with the revised
final pitch.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
