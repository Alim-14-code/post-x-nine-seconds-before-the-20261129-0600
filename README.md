# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Alim-14-code/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Alim-14-code/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A short video about the final ten seconds before a contest closes, made
for a $100 bounty on [make.fun](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600).
The top 50 posts share the $100; places go by the post's score — its
views plus 10 times its likes, reposts, quotes and replies — read after
the deadline (1 December 2026, 13:00 WIB).

## The video

`video.mp4` — 26 seconds, 1920×1080, H.264 + AAC. Made with ffmpeg in
this session: generated scenes and text overlays, no downloaded footage.

- **0–2s — the hook:** "9 SECONDS / BEFORE THE DEADLINE".
- **2–12s — the countdown:** 10 down to 1, one second each, a draining
  red bar up top, entries landing on the ticker below
  ("ENTRY #412 LANDED", "#413", "#414", "#415").
- **12–15s — the lock:** a red "0", a "LOCKED" stamp, "THE LEADERBOARD
  IS FROZEN".
- **15–21s — the stakes, said plainly:** "$100 AT STAKE", "TOP 50 SHARE
  IT", "LAST ENTRY: THIS VIDEO — the final 9 seconds, told in 26".
- **21–26s — the end card:** make.fun's referral end card from the
  press pack (`https://make.fun/press/manifest.json`, 16:9,
  1920×1080), fetched while the video was made and used as it is,
  laid over the frozen last frame with the referral code `e6d1qmmj`
  typed into its field once the field comes to rest.

No play code appears in the video. The play code lives only in the
post's text.

## The post

Post `video.mp4` natively on X from a public account, before the
deadline, with this text (248 characters):

> Detik ke-9 sebelum deadline: entry terakhir mendarat, leaderboard mengunci, $100 dipertaruhkan. Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600 makefun-gerbil-pastry-mushroom

Keep the post up and the account public until the results are out.

## The entry

`POST.json` at this repository's root holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

It still holds the placeholder: replace it with the real post's address
once the video is posted (copy the link from the post's Share button),
then run the program the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POST.json` — it
must be a JSON object with a string `url` — and copies it to
`/output/POST.json`. It does no network, reads no clock and writes
nothing else, so two runs produce the same bytes. A url that does not
yet look like an X status address only warns, so the placeholder copy
still succeeds for the local check.
