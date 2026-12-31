import type { SimConfig, BallState, SkaterState, GameEvent } from './types';
import { distance, sub, normalize, scale, add, length } from './math';

export function updateBall(
  ball: BallState,
  skaters: SkaterState[],
  dt: number,
  config: SimConfig,
): { ball: BallState; events: GameEvent[] } {
  const events: GameEvent[] = [];
  let { pos, vel, carrier, passTarget, passTimer, dropTimer } = ball;

  // If carried, ball follows carrier
  if (carrier !== null) {
    const carrierSkater = skaters.find(s => s.id === carrier);
    if (carrierSkater) {
      pos = { ...carrierSkater.pos };
      vel = { ...carrierSkater.vel };
      passTimer = 0;
      passTarget = null;
      dropTimer = 0;
      return { ball: { pos, vel, carrier, passTarget, passTimer, dropTimer }, events };
    }
    // Carrier disappeared (shouldn't happen), drop ball
    carrier = null;
  }

  // If passing, move toward target
  if (passTarget !== null) {
    passTimer -= dt;
    if (passTimer <= 0) {
      // Pass expired, drop ball
      passTarget = null;
      dropTimer = config.passDropTime;
    } else {
      // Move ball toward target
      const target = skaters.find(s => s.id === passTarget);
      if (target) {
        const dir = normalize(sub(target.pos, pos));
        vel = scale(dir, config.passSpeed);
        pos = add(pos, scale(vel, dt));
      } else {
        passTarget = null;
        dropTimer = config.passDropTime;
      }
    }
  } else {
    // Loose ball: apply friction
    const speed = length(vel);
    if (speed > 0) {
      const factor = Math.max(0, 1 - 3 * dt);
      vel = scale(vel, factor);
      pos = add(pos, scale(vel, dt));
    }

    // Drop timer
    if (dropTimer > 0) {
      dropTimer -= dt;
    }
  }

  // Check pickup
  if (carrier === null && passTarget === null) {
    for (const skater of skaters) {
      if (skater.stunned > 0) continue;
      if (skater.evadeTimer > 0) continue;

      const dist = distance(pos, skater.pos);
      if (dist <= config.pickupRange) {
        carrier = skater.id;
        events.push({ type: 'pickup', id: skater.id });
        break;
      }
    }
  }

  // Check intercept (opponent in pass lane)
  if (passTarget !== null && carrier !== null) {
    const passer = skaters.find(s => s.id === carrier);
    const target = skaters.find(s => s.id === passTarget);
    if (passer && target) {
      for (const skater of skaters) {
        if (skater.team === passer.team) continue;
        if (skater.stunned > 0) continue;

        // Check if skater is in the pass lane
        const passDir = normalize(sub(target.pos, passer.pos));
        const toSkater = sub(skater.pos, passer.pos);
        const projLength = toSkater.x * passDir.x + toSkater.y * passDir.y;
        const passLength = distance(passer.pos, target.pos);

        if (projLength > 0 && projLength < passLength) {
          const perpDist = Math.abs(toSkater.x * passDir.y - toSkater.y * passDir.x);
          if (perpDist < config.skaterRadius * 1.5) {
            // Intercepted!
            carrier = null;
            passTarget = null;
            vel = scale(passDir, config.passSpeed * 0.5);
            dropTimer = config.passDropTime;
            break;
          }
        }
      }
    }
  }

  return { ball: { pos, vel, carrier, passTarget, passTimer, dropTimer }, events };
}

export function tryPass(
  passer: SkaterState,
  ball: BallState,
  skaters: SkaterState[],
  config: SimConfig,
): { ball: BallState; event: GameEvent | null } {
  if (ball.carrier !== passer.id) {
    return { ball, event: null };
  }

  // Find best teammate to pass to (in front, closest)
  let bestTarget: SkaterState | null = null;
  let bestScore = -Infinity;

  for (const skater of skaters) {
    if (skater.id === passer.id) continue;
    if (skater.team !== passer.team) continue;
    if (skater.stunned > 0) continue;

    const toTarget = sub(skater.pos, passer.pos);
    const dist = length(toTarget);
    if (dist > 15) continue; // Too far

    // Prefer targets in front
    const heading = { x: Math.cos(passer.heading), y: Math.sin(passer.heading) };
    const dir = normalize(toTarget);
    const dotProduct = dir.x * heading.x + dir.y * heading.y;

    const score = dotProduct * 10 - dist * 0.5;
    if (score > bestScore) {
      bestScore = score;
      bestTarget = skater;
    }
  }

  if (!bestTarget) {
    return { ball, event: null };
  }

  const passDir = normalize(sub(bestTarget.pos, passer.pos));
  return {
    ball: {
      ...ball,
      carrier: null,
      passTarget: bestTarget.id,
      passTimer: config.passDropTime,
      vel: scale(passDir, config.passSpeed),
    },
    event: { type: 'pass', id: passer.id, target: bestTarget.id },
  };
}