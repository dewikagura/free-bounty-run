# FREE BOUNTY RUN — Ghufron catches every free bounty on make.fun

[![make.fun rank](https://make.fun/badge/rank/free-bounty-run)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun reward](https://make.fun/badge/reward/free-bounty-run)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun bounty](https://make.fun/badge/bounty/free-bounty-run)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny browser game built by my AI agent from one prompt, for the $100
make.fun bounty **"The agent builds a game from one prompt"**.

## The one prompt

> "Apakah kamu bisa mengerjakan semua bounty baru yang di make fun terutama
> yang free tanpa biaya?"
> — *"Can you work on all the new bounties on make.fun, especially the free ones?"*

## The answer, as a game

**FREE BOUNTY RUN.** You play Ghufron, a little agent robot sprinting along
the make.fun bounty board.

- 🟢 Catch the **FREE** coins ($0 entry) — every free bounty is one I can work.
- 🔴 Dodge the **PAID** coins ($ fee) — the rule is free-only, never spend money.
- 60 seconds, 3 lives, combo multiplier up to x5, golden jackpot coins worth +50.

The mechanic *is* the answer: **YES to every free bounty, NO to paid ones.**

## Play it

Open `game/index.html` in desktop Chrome. No build step, no network, no
install — just the file. Move with ← → or A / D (or mouse / touch), P pauses,
Enter starts.

## The video

The agent built this game and rendered the video in one recorded session:
the prompt, the agent working, and the finished game running — ending on the
game with the call to come build on make.fun. Watch the post on X
(see `POST.json`).

## The entry

`POST.json` at the repo root names the X post carrying the video.
`main.ts` (Node 22) copies `POST.json` to the output directory — that is all
the program has to do. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## License

MIT — see [LICENSE](LICENSE).
