# Santa's Late Delivery Excuse — v2

[![make.fun · u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![rank](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/sura19/santaexcuse-entry-v2/rank.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![reward](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/sura19/santaexcuse-entry-v2/reward.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)

A one-line excuse Santa gives at the door for a late Christmas
delivery, written for the make.fun bounty above.

The first version blamed a karaoke host in Leeds and scored in the
middle of the field: funny, but away from the doorstep. This
version keeps Santa's warm, frazzled voice, keeps the setup short,
and puts one specific, humiliating detail at the very end — a
village pantomime that was short a cow, and Santa spending the
whole evening as the back end of one. A sweep of the field found
the usual angles (chimneys, reindeer, doorbell cameras, cookies)
crowded and the pantomime angle untouched.

## Run

```sh
node main.ts
```

Writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), validating first that it is
1–140 characters on one line. Node.js standard library only,
no network.
