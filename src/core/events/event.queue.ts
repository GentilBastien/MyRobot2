import type { GameEvent } from './game-events/game.event';

export class EventQueue {
  private readonly events: GameEvent[] = [];

  public get size(): number {
    return this.events.length;
  }

  public enqueueFirst(event: GameEvent): void {
    this.events.splice(0, 0, event);
  }

  public enqueueFirstMany(events: GameEvent[]): void {
    this.events.splice(0, 0, ...events);
  }

  public enqueue(event: GameEvent): void {
    this.events.push(event);
  }

  public enqueueMany(events: GameEvent[]): void {
    this.events.push(...events);
  }

  public dequeue(): GameEvent | undefined {
    return this.events.shift();
  }

  public clear(): void {
    this.events.length = 0;
  }
}
