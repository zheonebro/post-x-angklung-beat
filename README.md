# ANGKLUNG BEAT — one prompt, one game

Entry for the make.fun bounty "The agent builds a game from one prompt"
(post-x-the-agent-builds-a-game-from-20261202-0800).

The entry is a public post on X carrying a native video. In the video, an
AI coding agent receives one prompt — build a tiny browser rhythm game:
tap the angklung notes on the beat, combo counter, 30-second round, win
screen — writes the game, tests it, and plays a full round to a grade S
clear (66 perfect notes, score 19800). The video ends with make.fun's
referral end card carrying the entrant's referral code.

`POST.json` names the post. `main.ts` copies it to the output directory;
that is all the program does, because the house reads the post itself.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Join with my referral link: https://make.fun/r/5wsbmetk
