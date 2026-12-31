import type { MatchEngineState } from '../sim/engine';
import type { SkaterState, BallState, GameEvent } from '../sim/types';
import { PALETTE } from '../sim/config';


export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private scale: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context not available');
    this.ctx = ctx;
    this.scale = 10; // pixels per meter
  }

  render(state: MatchEngineState, _events: GameEvent[]): void {
    const { ctx, canvas, scale } = this;
    const { skaters, ball, match, arena } = state;

    // Clear
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Center camera on human skater
    const human = skaters.find(s => s.isHuman);
    const camX = human ? human.pos.x : 0;
    const camY = human ? human.pos.y : 0;

    const offsetX = canvas.width / 2 - camX * scale;
    const offsetY = canvas.height / 2 + camY * scale; // Flip Y for screen coords

    // Draw arena floor
    ctx.fillStyle = PALETTE.floor;
    ctx.fillRect(
      offsetX - arena.halfWidth * scale,
      offsetY - arena.halfHeight * scale,
      arena.width * scale,
      arena.height * scale,
    );

    // Draw arena walls
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(
      offsetX - arena.halfWidth * scale,
      offsetY - arena.halfHeight * scale,
      arena.width * scale,
      arena.height * scale,
    );

    // Draw zones
    this.drawZone(arena.riotZone, PALETTE.riotPink, offsetX, offsetY, scale);
    this.drawZone(arena.blitzZone, PALETTE.blitzLime, offsetX, offsetY, scale);

    // Draw ball
    this.drawBall(ball, offsetX, offsetY, scale);

    // Draw skaters
    for (const skater of skaters) {
      this.drawSkater(skater, offsetX, offsetY, scale);
    }

    // Draw HUD
    this.drawHUD(match);
  }

  private drawZone(zone: { x: number; y: number }, color: string, offsetX: number, offsetY: number, scale: number): void {
    const { ctx } = this;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(
      offsetX + zone.x * scale,
      offsetY - zone.y * scale,
      6 * scale,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  private drawBall(ball: BallState, offsetX: number, offsetY: number, scale: number): void {
    const { ctx } = this;
    ctx.fillStyle = PALETTE.ball;
    ctx.beginPath();
    ctx.arc(
      offsetX + ball.pos.x * scale,
      offsetY - ball.pos.y * scale,
      0.25 * scale,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  private drawSkater(skater: SkaterState, offsetX: number, offsetY: number, scale: number): void {
    const { ctx } = this;
    const x = offsetX + skater.pos.x * scale;
    const y = offsetY - skater.pos.y * scale;
    const radius = 0.5 * scale;

    // Body
    ctx.fillStyle = skater.team === 0 ? PALETTE.riotPink : PALETTE.blitzLime;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Human indicator
    if (skater.isHuman) {
      ctx.strokeStyle = PALETTE.chalk;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Ball carrier indicator
    if (skater.hasBall) {
      ctx.fillStyle = PALETTE.ball;
      ctx.beginPath();
      ctx.arc(x, y - radius - 5, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stunned indicator
    if (skater.stunned > 0) {
      ctx.strokeStyle = '#FF0000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - radius, y - radius);
      ctx.lineTo(x + radius, y + radius);
      ctx.moveTo(x + radius, y - radius);
      ctx.lineTo(x - radius, y + radius);
      ctx.stroke();
    }
  }

  private drawHUD(match: MatchEngineState['match']): void {
    const { ctx, canvas } = this;
    const { score, clock, phase } = match;

    // Score plate
    ctx.fillStyle = PALETTE.ink;
    ctx.globalAlpha = 0.8;
    ctx.fillRect(canvas.width / 2 - 100, 10, 200, 50);
    ctx.globalAlpha = 1;

    ctx.fillStyle = PALETTE.chalk;
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${score[0]} - ${score[1]}`, canvas.width / 2, 35);

    // Clock
    ctx.font = '16px monospace';
    const minutes = Math.floor(clock / 60);
    const seconds = Math.floor(clock % 60);
    ctx.fillText(`${minutes}:${seconds.toString().padStart(2, '0')}`, canvas.width / 2, 55);

    // Phase indicator
    if (phase === 'kickoff') {
      ctx.fillStyle = PALETTE.chalk;
      ctx.font = 'bold 32px monospace';
      ctx.fillText('KICKOFF', canvas.width / 2, canvas.height / 2);
    } else if (phase === 'finished') {
      ctx.fillStyle = PALETTE.chalk;
      ctx.font = 'bold 32px monospace';
      const winner = match.winner === 0 ? 'RIOT WINS' : match.winner === 1 ? 'BLITZ WINS' : 'DRAW';
      ctx.fillText(winner, canvas.width / 2, canvas.height / 2);
    }
  }
}