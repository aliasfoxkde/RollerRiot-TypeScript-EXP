import { MatchEngine } from './sim/engine';
import { TeamAI } from './ai/team-ai';
import { Renderer } from './view/renderer';
import { InputHandler } from './view/input';
import type { PlayerCommand } from './sim/types';

function main(): void {
  const canvas = document.getElementById('game') as HTMLCanvasElement;
  if (!canvas) throw new Error('Canvas element not found');

  // Set canvas size
  canvas.width = 1280;
  canvas.height = 720;

  // Create engine and view
  const engine = new MatchEngine(12345);
  const renderer = new Renderer(canvas);
  const input = new InputHandler();
  const riotAI = new TeamAI(0);
  const blitzAI = new TeamAI(1);

  let lastTime = performance.now();
  const tickRate = 60;
  const tickInterval = 1000 / tickRate;
  let accumulator = 0;

  function gameLoop(currentTime: number): void {
    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;
    accumulator += deltaTime;

    // Fixed timestep simulation
    while (accumulator >= tickInterval) {
      const state = engine.getState();

      // Get commands
      const humanCommand = input.getCommand();
      const aiCommands: PlayerCommand[] = state.skaters.map(skater => {
        if (skater.isHuman) return humanCommand;
        const ai = skater.team === 0 ? riotAI : blitzAI;
        return ai.command(skater, state.ball, state.skaters);
      });

      // Step simulation
      engine.step(humanCommand, aiCommands);

      accumulator -= tickInterval;
    }

    // Render
    const state = engine.getState();
    const events = engine.getEvents();
    renderer.render(state, events);

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', main);
} else {
  main();
}