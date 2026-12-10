[![competition](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/nifoche/boost-x-daily-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/nifoche/boost-x-daily-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

# Boost make.fun's newest posts on X — entry

This repository is my entry for the make.fun daily bounty
"Boost make.fun's newest posts on X" (`boost-x-daily-20261210-2000`).

`POSTS.json` lists four public X posts from @fukugyouda. Each one quotes a
different @makefunai post from the pool, mentions make.fun together with
the play code, and each quoted post has been liked from the same account.

`main.ts` does not post anything. It simply copies `POSTS.json` from the
input directory to the output directory so the list can be checked as-is.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` defaults to
`/output`. The program exits with code 0 on success and 1 if the copy fails.

## License

MIT — see [LICENSE](LICENSE).
