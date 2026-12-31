import type { SimConfig, SkaterState, BallState } from './types';

import { isInZone, type ArenaGeometry } from './arena';

export interface HoldState {
  team: 0 | 1 | null;
  timer: number;
}

export function createHoldState(): HoldState {
  return { team: null, timer: 0 };
}

export function updateHold(
  hold: HoldState,
  ball: BallState,
  skaters: SkaterState[],
  arena: ArenaGeometry,
  config: SimConfig,
): { hold: HoldState; goalTeam: 0 | 1 | null } {
  if (ball.carrier === null) {
    return { hold: createHoldState(), goalTeam: null };
  }

  const carrier = skaters.find(s => s.id === ball.carrier);
  if (!carrier || carrier.stunned > 0) {
    return { hold: createHoldState(), goalTeam: null };
  }

  // Riot attacks +y zone, Blitz attacks -y zone
  const targetZone = carrier.team === 0 ? arena.riotZone : arena.blitzZone;

  if (!isInZone(carrier.pos, targetZone, config.zoneRadius)) {
    return { hold: createHoldState(), goalTeam: null };
  }

  // In zone: update hold timer
  let { team, timer } = hold;
  if (team !== carrier.team) {
    team = carrier.team;
    timer = 0;
  }

  timer += 1 / config.tickRate;

  if (timer >= config.holdToScoreTime) {
    return { hold: createHoldState(), goalTeam: carrier.team };
  }

  return { hold: { team, timer }, goalTeam: null };
}