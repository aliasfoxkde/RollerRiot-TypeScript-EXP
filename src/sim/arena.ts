import type { SimConfig, Vec2 } from './types';
import { distance, sub, normalize, scale, add } from './math';

export interface ArenaGeometry {
  width: number;
  height: number;
  halfWidth: number;
  halfHeight: number;
  riotZone: Vec2;
  blitzZone: Vec2;
}

export function createArena(config: SimConfig): ArenaGeometry {
  return {
    width: config.arenaWidth,
    height: config.arenaHeight,
    halfWidth: config.arenaWidth / 2,
    halfHeight: config.arenaHeight / 2,
    riotZone: { x: 0, y: config.arenaHeight / 2 - config.zoneRadius },
    blitzZone: { x: 0, y: -(config.arenaHeight / 2 - config.zoneRadius) },
  };
}

export function isInZone(pos: Vec2, zone: Vec2, radius: number): boolean {
  return distance(pos, zone) <= radius;
}

export function clampToArena(pos: Vec2, vel: Vec2, config: SimConfig, arena: ArenaGeometry): { pos: Vec2; vel: Vec2; hitWall: boolean } {
  const hw = arena.halfWidth - config.skaterRadius;
  const hh = arena.halfHeight - config.skaterRadius;
  let hitWall = false;
  let x = pos.x;
  let y = pos.y;
  let vx = vel.x;
  let vy = vel.y;

  if (x < -hw) { x = -hw; vx = Math.abs(vx) * 0.3; hitWall = true; }
  if (x > hw) { x = hw; vx = -Math.abs(vx) * 0.3; hitWall = true; }
  if (y < -hh) { y = -hh; vy = Math.abs(vy) * 0.3; hitWall = true; }
  if (y > hh) { y = hh; vy = -Math.abs(vy) * 0.3; hitWall = true; }

  return { pos: { x, y }, vel: { x: vx, y: vy }, hitWall };
}

export function separateSkaters(
  positions: Vec2[],
  _radii: number[],
  config: SimConfig,
): Vec2[] {
  const result = positions.map(p => ({ ...p }));
  const minDist = config.skaterRadius * 2;

  for (let i = 0; i < positions.length; i++) {
    for (let j = i + 1; j < positions.length; j++) {
      const diff = sub(result[i]!, result[j]!);
      const dist = distance(result[i]!, result[j]!);
      if (dist < minDist && dist > 0.001) {
        const overlap = (minDist - dist) / 2;
        const dir = normalize(diff);
        const push = scale(dir, overlap);
        result[i] = add(result[i]!, push);
        result[j] = sub(result[j]!, push);
      }
    }
  }
  return result;
}