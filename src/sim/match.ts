import type { SimConfig, MatchState, Team, GameEvent } from './types';

export function createMatchState(config: SimConfig): MatchState {
  return {
    phase: 'kickoff',
    clock: config.matchDuration,
    score: [0, 0],
    pauseTimer: config.kickoffFreeze,
    overtimeClock: config.overtimeDuration,
    winner: null,
  };
}

export function updateMatch(
  state: MatchState,
  dt: number,
  config: SimConfig,
): { state: MatchState; events: GameEvent[] } {
  const events: GameEvent[] = [];
  let { phase, clock, pauseTimer, overtimeClock, winner } = state;
  const score = state.score;

  switch (phase) {
    case 'kickoff':
      pauseTimer -= dt;
      if (pauseTimer <= 0) {
        phase = 'play';
        events.push({ type: 'play' });
      }
      break;

    case 'play':
      clock -= dt;
      if (clock <= 0) {
        clock = 0;
        // Check for winner
        if (score[0]! > score[1]!) {
          winner = 0;
          phase = 'finished';
          events.push({ type: 'finished' });
        } else if (score[1]! > score[0]!) {
          winner = 1;
          phase = 'finished';
          events.push({ type: 'finished' });
        } else {
          // Tie: go to overtime
          phase = 'overtime';
          events.push({ type: 'overtime' });
        }
      }
      // Check win score
      if (score[0]! >= config.winScore) {
        winner = 0;
        phase = 'finished';
        events.push({ type: 'finished' });
      } else if (score[1]! >= config.winScore) {
        winner = 1;
        phase = 'finished';
        events.push({ type: 'finished' });
      }
      break;

    case 'overtime':
      overtimeClock -= dt;
      clock = overtimeClock;
      if (overtimeClock <= 0) {
        // Draw
        winner = null;
        phase = 'finished';
        events.push({ type: 'finished' });
      }
      // Overtime: next goal wins (handled in scoring)
      break;

    case 'goal_pause':
      pauseTimer -= dt;
      if (pauseTimer <= 0) {
        phase = 'play';
        events.push({ type: 'play' });
      }
      break;

    case 'finished':
      // Nothing to update
      break;
  }

  return {
    state: { phase, clock, score, pauseTimer, overtimeClock, winner },
    events,
  };
}

export function scoreGoal(state: MatchState, team: Team, config: SimConfig): MatchState {
  const newScore: [number, number] = [...state.score] as [number, number];
  newScore[team]++;

  // Check for win
  if (newScore[team]! >= config.winScore) {
    return {
      ...state,
      score: newScore,
      phase: 'finished',
      winner: team,
    };
  }

  // Overtime: next goal wins
  if (state.phase === 'overtime') {
    return {
      ...state,
      score: newScore,
      phase: 'finished',
      winner: team,
    };
  }

  return {
    ...state,
    score: newScore,
    phase: 'goal_pause',
    pauseTimer: config.goalPause,
  };
}