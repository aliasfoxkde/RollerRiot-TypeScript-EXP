import type { SimConfig, SkaterState, PlayerCommand } from './types';
import { add, scale, normalize, length } from './math';

export function applyMovement(
  skater: SkaterState,
  command: PlayerCommand,
  dt: number,
  config: SimConfig,
): SkaterState {
  if (skater.stunned > 0) {
    return { ...skater, stunned: skater.stunned - dt };
  }

  let { vel, boostFuel } = skater;
  let accel = config.acceleration;

  // Boost
  if (command.boost && boostFuel > 0) {
    accel *= config.boostMultiplier;
    boostFuel = Math.max(0, boostFuel - dt);
  } else {
    boostFuel = Math.min(config.boostFuelMax, boostFuel + config.boostFuelRegen * dt);
  }

  // Brake
  if (command.brake) {
    vel = scale(vel, Math.max(0, 1 - config.friction * 2 * dt));
  }

  // Movement direction
  const dir = normalize(command.moveDir);
  if (dir.x !== 0 || dir.y !== 0) {
    vel = add(vel, scale(dir, accel * dt));
  } else {
    // Friction when no input
    const speed = length(vel);
    if (speed > 0) {
      const factor = Math.max(0, 1 - config.friction * dt);
      vel = scale(vel, factor);
    }
  }

  // Clamp speed
  const maxSpeed = config.maxSpeed * (command.boost && boostFuel > 0 ? config.boostMultiplier : 1);
  const speed = length(vel);
  if (speed > maxSpeed) {
    vel = scale(normalize(vel), maxSpeed);
  }

  // Update heading
  let heading = skater.heading;
  if (speed > 0.1) {
    heading = Math.atan2(vel.y, vel.x);
  }

  return {
    ...skater,
    vel,
    boostFuel,
    heading,
  };
}

export function applyEvade(skater: SkaterState, command: PlayerCommand, dt: number, config: SimConfig): SkaterState {
  let { evadeTimer, evadeCooldown } = skater;

  if (command.evade && evadeCooldown <= 0 && evadeTimer <= 0) {
    evadeTimer = config.evadeDuration;
    evadeCooldown = config.evadeCooldown;
  }

  if (evadeTimer > 0) evadeTimer -= dt;
  if (evadeCooldown > 0) evadeCooldown -= dt;

  return { ...skater, evadeTimer, evadeCooldown };
}

export function isEvading(skater: SkaterState): boolean {
  return skater.evadeTimer > 0;
}