# Product

A fast 5v5 arena roller-derby brawler with a comic cel-shaded look. One human, four AI teammates, five AI opponents. Offline.

## Pillars, in priority order
1. It plays: controls obey, matches score, nothing breaks.
2. Velocity with control.
3. Contact with consequence.
4. Team play.
5. Spectacle.

A later pillar never justifies breaking an earlier one.

## Out of scope
Online, accounts, progression, store, campaign, multiple arenas, momentum or fatigue or streak systems.

## Choices changed from attempt 1 (provisional; overrule any of them)
| topic | now | why |
|---|---|---|
| arena | 30 x 50 m (was 60 x 90) | ten skaters meet often |
| camera | chase with fixed heading | controls stay predictable |
| aim | move direction, no mouse aim | one less system |
| hold to score | 2.5 s, zone radius 6 (was 3 s, 8) | tuned so AI matches score |
| guard | first hit on a carrier only breaks guard | with one-hit drops, AI matches were nearly all 0-0 |
| trick | evade spin | gives counterplay to pushes |
| match | 180 s, first to 5, 90 s overtime, then draw | cannot hang |
| tuning | fixed constants | tests stay exact |
