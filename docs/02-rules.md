# Match rules (plain language; exact numbers are in `src/sim/sim_config.gd`)

- Teams: 0 Riot (pink, human, attacks +y) and 1 Blitz (lime). Roles by number: Jammer, Enforcer, Playmaker, Blocker, Flex.
- Kickoff: 3 s freeze, ball in the middle, then play.
- A loose ball goes to the nearest able skater within reach.
- Passing: aims along your steering; opponents in the lane can intercept; an uncaught pass drops after 1.5 s.
- Push: hits the nearest opponent in front and in range; 2 s cooldown even on a miss.
- Guard: the first hit on a ball carrier breaks guard. Another hit within 4 s knocks the ball loose and stuns. Without the ball, one hit stuns.
- Evade: 0.4 s immunity, 3 s cooldown. Gaining the ball gives 0.6 s immunity.
- Scoring: carry the ball inside your target zone for 2.5 unbroken seconds. Leaving, being stunned, or a change of carrier restarts the count.
- First to 5, or most goals at 180 s. Tie: overtime, next goal wins; after 90 s it is a draw.
