import { describe, it, expect } from 'vitest';
import { MatchEngine } from '../../src/sim/engine';
import { vec2 } from '../../src/sim/math';

describe('MatchEngine', () => {
  it('creates with 10 skaters', () => {
    const engine = new MatchEngine(12345);
    const state = engine.getState();
    expect(state.skaters).toHaveLength(10);
  });

  it('starts in kickoff phase', () => {
    const engine = new MatchEngine(12345);
    const state = engine.getState();
    expect(state.match.phase).toBe('kickoff');
  });

  it('transitions to play after kickoff freeze', () => {
    const engine = new MatchEngine(12345);
    const command = {
      moveDir: vec2(0, 0),
      push: false,
      evade: false,
      pass: false,
      boost: false,
      brake: false,
    };

    // Step through kickoff (3 seconds at 60fps = 180 ticks, plus 1 for floating point)
    for (let i = 0; i < 181; i++) {
      engine.step(command, []);
    }

    const state = engine.getState();
    expect(state.match.phase).toBe('play');
  });

  it('is deterministic with same seed', () => {
    const engine1 = new MatchEngine(42);
    const engine2 = new MatchEngine(42);
    const command = {
      moveDir: vec2(1, 0),
      push: false,
      evade: false,
      pass: false,
      boost: false,
      brake: false,
    };

    // Run 60 ticks
    for (let i = 0; i < 60; i++) {
      engine1.step(command, []);
      engine2.step(command, []);
    }

    const state1 = engine1.getState();
    const state2 = engine2.getState();

    // Positions should be identical
    for (let i = 0; i < 10; i++) {
      expect(state1.skaters[i]!.pos.x).toBe(state2.skaters[i]!.pos.x);
      expect(state1.skaters[i]!.pos.y).toBe(state2.skaters[i]!.pos.y);
    }
  });

  it('skaters stay in arena bounds', () => {
    const engine = new MatchEngine(12345);
    const command = {
      moveDir: vec2(1, 1),
      push: false,
      evade: false,
      pass: false,
      boost: false,
      brake: false,
    };

    // Run 600 ticks (10 seconds)
    for (let i = 0; i < 600; i++) {
      engine.step(command, []);
    }

    const state = engine.getState();
    const hw = 15; // half width
    const hh = 25; // half height

    for (const skater of state.skaters) {
      expect(skater.pos.x).toBeGreaterThanOrEqual(-hw);
      expect(skater.pos.x).toBeLessThanOrEqual(hw);
      expect(skater.pos.y).toBeGreaterThanOrEqual(-hh);
      expect(skater.pos.y).toBeLessThanOrEqual(hh);
    }
  });
});