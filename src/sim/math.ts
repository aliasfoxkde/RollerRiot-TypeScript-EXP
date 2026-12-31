export function vec2(x: number, y: number): { x: number; y: number } {
  return { x, y };
}

export function add(a: { x: number; y: number }, b: { x: number; y: number }): { x: number; y: number } {
  return { x: a.x + b.x, y: a.y + b.y };
}

export function sub(a: { x: number; y: number }, b: { x: number; y: number }): { x: number; y: number } {
  return { x: a.x - b.x, y: a.y - b.y };
}

export function scale(v: { x: number; y: number }, s: number): { x: number; y: number } {
  return { x: v.x * s, y: v.y * s };
}

export function length(v: { x: number; y: number }): number {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

export function normalize(v: { x: number; y: number }): { x: number; y: number } {
  const len = length(v);
  if (len === 0) return { x: 0, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

export function dot(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return a.x * b.x + a.y * b.y;
}

export function distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return length(sub(a, b));
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}