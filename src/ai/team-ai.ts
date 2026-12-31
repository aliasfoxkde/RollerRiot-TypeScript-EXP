import type { SkaterState, BallState, PlayerCommand, Vec2 } from '../sim/types';
import { distance, sub, normalize, scale, add, length } from '../sim/math';
import { vec2 } from '../sim/math';

export class TeamAI {
  private team: 0 | 1;

  constructor(team: 0 | 1) {
    this.team = team;
  }

  command(skater: SkaterState, ball: BallState, allSkaters: SkaterState[]): PlayerCommand {
    if (skater.stunned > 0) {
      return this.idle();
    }

    // If carrying ball, move toward enemy zone
    if (ball.carrier === skater.id) {
      return this.carrierCommand(skater, allSkaters);
    }

    // If ball is loose, chase it
    if (ball.carrier === null) {
      return this.chaseBall(skater, ball, allSkaters);
    }

    // Otherwise, position based on role
    return this.positionCommand(skater, ball, allSkaters);
  }

  private idle(): PlayerCommand {
    return {
      moveDir: vec2(0, 0),
      push: false,
      evade: false,
      pass: false,
      boost: false,
      brake: false,
    };
  }

  private carrierCommand(skater: SkaterState, allSkaters: SkaterState[]): PlayerCommand {
    // Move toward enemy zone (team 0 attacks +y, team 1 attacks -y)
    const targetY = this.team === 0 ? 20 : -20;
    const target = vec2(skater.pos.x * 0.5, targetY);

    const dir = normalize(sub(target, skater.pos));
    const dist = distance(skater.pos, target);

    // Check for nearby opponents to push
    const opponents = allSkaters.filter(s => s.team !== this.team && s.stunned <= 0);
    let shouldPush = false;
    for (const opp of opponents) {
      const distToOpp = distance(skater.pos, opp.pos);
      if (distToOpp < 1.5 && skater.pushCooldown <= 0) {
        shouldPush = true;
        break;
      }
    }

    // Pass if surrounded
    const nearbyOpponents = opponents.filter(o => distance(skater.pos, o.pos) < 3);
    const shouldPass = nearbyOpponents.length >= 2 && skater.pushCooldown > 0;

    return {
      moveDir: dir,
      push: shouldPush,
      evade: nearbyOpponents.length >= 1 && skater.evadeCooldown <= 0,
      pass: shouldPass,
      boost: dist > 10 && skater.boostFuel > 1,
      brake: false,
    };
  }

  private chaseBall(skater: SkaterState, ball: BallState, allSkaters: SkaterState[]): PlayerCommand {
    const dir = normalize(sub(ball.pos, skater.pos));
    const dist = distance(skater.pos, ball.pos);

    // Check if we're closest to ball
    const teammates = allSkaters.filter(s => s.team === skater.team && s.id !== skater.id);
    const isClosest = teammates.every(t => distance(t.pos, ball.pos) >= dist);

    return {
      moveDir: dir,
      push: false,
      evade: false,
      pass: false,
      boost: isClosest && dist > 5 && skater.boostFuel > 1,
      brake: dist < 1 && length(skater.vel) > 3,
    };
  }

  private positionCommand(skater: SkaterState, ball: BallState, allSkaters: SkaterState[]): PlayerCommand {
    const carrier = allSkaters.find(s => s.id === ball.carrier);
    if (!carrier) return this.idle();

    let target: Vec2;

    switch (skater.role) {
      case 'jammer':
        // Stay near ball, ready to pick up
        target = ball.pos;
        break;
      case 'enforcer':
        // Guard the carrier if opponent, otherwise push toward enemy
        if (carrier.team !== this.team) {
          target = carrier.pos;
        } else {
          target = vec2(skater.pos.x, this.team === 0 ? 15 : -15);
        }
        break;
      case 'playmaker':
        // Position between ball and enemy zone
        target = vec2(
          (ball.pos.x + skater.pos.x) / 2,
          this.team === 0 ? 10 : -10,
        );
        break;
      case 'blocker':
        // Screen for teammate carrier
        if (carrier.team === this.team) {
          const dirToEnemy = normalize(sub(
            vec2(0, this.team === 0 ? 20 : -20),
            carrier.pos,
          ));
          target = add(carrier.pos, scale(dirToEnemy, -3));
        } else {
          target = ball.pos;
        }
        break;
      case 'flex':
      default:
        // Follow the ball
        target = ball.pos;
        break;
    }

    const dir = normalize(sub(target, skater.pos));
    const dist = distance(skater.pos, target);

    // Push opponents if close
    const opponents = allSkaters.filter(s => s.team !== this.team && s.stunned <= 0);
    let shouldPush = false;
    for (const opp of opponents) {
      if (distance(skater.pos, opp.pos) < 1.2 && skater.pushCooldown <= 0) {
        shouldPush = true;
        break;
      }
    }

    return {
      moveDir: dist > 0.5 ? dir : vec2(0, 0),
      push: shouldPush,
      evade: false,
      pass: false,
      boost: dist > 8 && skater.boostFuel > 2,
      brake: dist < 1,
    };
  }
}

