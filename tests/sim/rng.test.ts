import { describe, it, expect } from 'vitest';
import { Rng } from '../../src/sim/rng';

describe('Rng', () => {
  it('produces deterministic sequence with same seed', () => {
    const rng1 = new Rng(12345);
    const rng2 = new Rng(12345);

    const seq1 = Array.from({ length: 100 }, () => rng1.next());
    const seq2 = Array.from({ length: 100 }, () => rng2.next());

    expect(seq1).toEqual(seq2);
  });

  it('produces different sequences with different seeds', () => {
    const rng1 = new Rng(12345);
    const rng2 = new Rng(54321);

    const seq1 = Array.from({ length: 10 }, () => rng1.next());
    const seq2 = Array.from({ length: 10 }, () => rng2.next());

    expect(seq1).not.toEqual(seq2);
  });

  it('produces values in [0, 1)', () => {
    const rng = new Rng(12345);
    for (let i = 0; i < 1000; i++) {
      const value = rng.next();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it('range produces values in [min, max)', () => {
    const rng = new Rng(12345);
    for (let i = 0; i < 100; i++) {
      const value = rng.range(5, 10);
      expect(value).toBeGreaterThanOrEqual(5);
      expect(value).toBeLessThan(10);
    }
  });

  it('int produces integers in [min, max]', () => {
    const rng = new Rng(12345);
    for (let i = 0; i < 100; i++) {
      const value = rng.int(1, 6);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(6);
      expect(Number.isInteger(value)).toBe(true);
    }
  });
});