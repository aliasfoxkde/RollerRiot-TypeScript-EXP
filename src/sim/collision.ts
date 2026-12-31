import type { SimConfig, SkaterState, GameEvent } from './types';
import { distance, sub, normalize, scale, add } from './math';

export interface PushResult {
  skater: SkaterState;
  victim: SkaterState;
  event: GameEvent;
}

export function resolvePush(
  attacker: SkaterState,
  victims: SkaterState[],
  config: SimConfig,
): PushResult | null {
  if (attacker.pushCooldown > 0) return null;
  if (attacker.stunned > 0) return null;

  // Find nearest opponent in front and in range
  let nearest: SkaterState | null = null;
  let nearestDist = Infinity;

  for (const victim of victims) {
    if (victim.team === attacker.team) continue;
    if (victim.stunned > 0) continue;

    const dist = distance(attacker.pos, victim.pos);
    if (dist > config.pushRange) continue;

    // Check if victim is in front (within 120 degrees of heading)
    const toVictim = normalize(sub(victim.pos, attacker.pos));
    const heading = { x: Math.cos(attacker.heading), y: Math.sin(attacker.heading) };
    const dotProduct = toVictim.x * heading.x + toVictim.y * heading.y;
    if (dotProduct < -0.5) continue; // Behind us

    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = victim;
    }
  }

  if (!nearest) return null;

  // Apply push force
  const pushDir = normalize(sub(nearest.pos, attacker.pos));
  const pushVel = scale(pushDir, config.pushForce);

  return {
    skater: { ...attacker, pushCooldown: config.pushCooldown },
    victim: {
      ...nearest,
      vel: add(nearest.vel, pushVel),
      stunned: config.stunDuration,
    },
    event: { type: 'push', id: attacker.id, victim: nearest.id },
  };
}

export function resolveCollision(
  a: SkaterState,
  b: SkaterState,
  config: SimConfig,
): { a: SkaterState; b: SkaterState } {
  const dist = distance(a.pos, b.pos);
  const minDist = config.skaterRadius * 2;

  if (dist >= minDist || dist < 0.001) return { a, b };

  // Elastic collision response
  const normal = normalize(sub(b.pos, a.pos));
  const relVel = sub(b.vel, a.vel);
  const velAlongNormal = relVel.x * normal.x + relVel.y * normal.y;

  if (velAlongNormal > 0) return { a, b }; // Moving apart

  const impulse = velAlongNormal; // Equal mass
  const newAVel = add(a.vel, scale(normal, impulse));
  const newBVel = sub(b.vel, scale(normal, impulse));

  return {
    a: { ...a, vel: newAVel },
    b: { ...b, vel: newBVel },
  };
}

export function updateCooldowns(skater: SkaterState, dt: number): SkaterState {
  return {
    ...skater,
    pushCooldown: Math.max(0, skater.pushCooldown - dt),
    guardTimer: Math.max(0, skater.guardTimer - dt),
  };
}