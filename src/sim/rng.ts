/**
 * Seeded RNG: xorshift128. Deterministic, no Math.random().
 */
export class Rng {
  private s0: number;
  private s1: number;
  private s2: number;
  private s3: number;

  constructor(seed: number) {
    // SplitMix64 to initialize state from a single seed
    this.s0 = this.splitmix(seed);
    this.s1 = this.splitmix(this.s0);
    this.s2 = this.splitmix(this.s1);
    this.s3 = this.splitmix(this.s2);
  }

  private splitmix(z: number): number {
    z = (z + 0x9e3779b9) | 0;
    let t = z ^ (z >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t = t ^ (t >>> 15);
    t = Math.imul(t, 0x735a2d97);
    return (t ^ (t >>> 15)) >>> 0;
  }

  next(): number {
    const t = this.s3;
    const s = this.s0;
    this.s3 = this.s2;
    this.s2 = this.s1;
    this.s1 = s;
    const result = (s + (s + this.s1)) | 0;
    this.s0 = (result ^ (result >>> 16)) ^ (t ^ (t >>> 9));
    return (this.s0 >>> 0) / 4294967296;
  }

  /** Random float in [min, max) */
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  /** Random integer in [min, max] inclusive */
  int(min: number, max: number): number {
    return Math.floor(this.range(min, max + 1));
  }
}