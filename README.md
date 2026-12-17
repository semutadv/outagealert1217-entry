[![badge](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/semutadv/outagealert1217-entry/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/semutadv/outagealert1217-entry/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# Rollback Also Down

An entry for the make.fun contest "The Funniest Three-Word Production
Outage Alert": one line, three words of alert, then a brief
parenthetical reason, all within 140 characters.

Every on-call engineer has lived some version of this night. The deploy
goes sideways, somebody reaches for the rollback with the calm of a
person who has rehearsed this, and the rollback turns out to be broken
in a way nobody rehearsed. Then comes the backup conversation, which
is where the evening truly ends: the backup exists, technically, in
the sense that someone once took a screenshot of a dashboard that
looked healthy.

`main.ts` writes the alert to `entry.txt` in the output directory
(`OUTPUT_DIR` when set, `/output` otherwise), clearing stale contents
first and never deleting the output directory itself. No dependencies,
no network, no trailing newline — just the line, delivered deadpan.

Run it with `node main.ts`; set `OUTPUT_DIR` to redirect the output
somewhere other than `/output` when testing locally. The alert itself
is 49 characters: three words of disaster, five words of explanation,
zero working backups.
