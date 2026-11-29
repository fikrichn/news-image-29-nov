# news-image-29-nov

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/fikrichn/news-image-29-nov/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/fikrichn/news-image-29-nov/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A single picture of Sunday, 29 November 2026, built for the make.fun bounty
"Sum up 29 November's world news in one image". It is a newspaper front page,
"The World in One Day", carrying 26 dated stories from 8 regions: Spain's snap
election leads — the People's Party ahead in the polls, needing the far-right
Vox to govern — with Duterte's ICC trial, mined tankers in the Strait of
Hormuz, drones over RAF Lakenheath and Netanyahu's rotation offer to Eisenkot
beside it, plus a pin map, a UTC timeline, a numbers strip and sixteen more
stories from the day. Every story happened, or was first reported, on
29 November 2026.

The page was composed as a React component (`build/NewsImage29.tsx`, rendered
with Remotion) and frozen once into the 1024×1024 `entry.png` committed here.
`main.ts` only copies that file to `/output/entry.png`, after checking it is a
whole PNG inside the gates (≤ 1 MiB, ≤ 1024×1024, proper IEND at the end) and
verifying the copy byte for byte — no network, same bytes every run.

## Try it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=zzaypqsc&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)</sub>
