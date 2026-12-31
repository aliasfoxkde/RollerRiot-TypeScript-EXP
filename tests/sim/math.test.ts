import { describe, it, expect } from 'vitest';
import { vec2, add, sub, scale, length, normalize, distance, clamp, lerp } from '../../src/sim/math';

describe('math utilities', () => {
  describe('vec2', () => {
    it('creates vector', () => {
      const v = vec2(3, 4);
      expect(v.x).toBe(3);
      expect(v.y).toBe(4);
    });
  });

  describe('add', () => {
    it('adds two vectors', () => {
      const result = add(vec2(1, 2), vec2(3, 4));
      expect(result.x).toBe(4);
      expect(result.y).toBe(6);
    });
  });

  describe('sub', () => {
    it('subtracts two vectors', () => {
      const result = sub(vec2(5, 7), vec2(2, 3));
      expect(result.x).toBe(3);
      expect(result.y).toBe(4);
    });
  });

  describe('scale', () => {
    it('scales vector', () => {
      const result = scale(vec2(2, 3), 2);
      expect(result.x).toBe(4);
      expect(result.y).toBe(6);
    });
  });

  describe('length', () => {
    it('computes vector length', () => {
      expect(length(vec2(3, 4))).toBe(5);
    });

    it('returns 0 for zero vector', () => {
      expect(length(vec2(0, 0))).toBe(0);
    });
  });

  describe('normalize', () => {
    it('normalizes vector', () => {
      const result = normalize(vec2(3, 4));
      expect(result.x).toBeCloseTo(0.6);
      expect(result.y).toBeCloseTo(0.8);
      expect(length(result)).toBeCloseTo(1);
    });

    it('returns zero vector for zero input', () => {
      const result = normalize(vec2(0, 0));
      expect(result.x).toBe(0);
      expect(result.y).toBe(0);
    });
  });

  describe('distance', () => {
    it('computes distance between points', () => {
      expect(distance(vec2(0, 0), vec2(3, 4))).toBe(5);
    });
  });

  describe('clamp', () => {
    it('clamps value to range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(15, 0, 10)).toBe(10);
    });
  });

  describe('lerp', () => {
    it('interpolates between values', () => {
      expect(lerp(0, 10, 0.5)).toBe(5);
      expect(lerp(0, 10, 0)).toBe(0);
      expect(lerp(0, 10, 1)).toBe(10);
    });
  });
});