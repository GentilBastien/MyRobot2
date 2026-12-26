import { GameStateUpdater } from './game-state.updater';
import { EventQueue } from '../core/events/event.queue';
import { DispatcherEvent } from '../core/events/dispatcher.event';
import type { GameState } from '../core/states/game/game.state';
import type { GameSystem } from '../core/systems/abstract.system';
import type { GameEvent } from '../core/events/game-events/game.event';
import type { RequestEvent } from '../core/events/request-events/request.event';

export class GameStateHandler {
  private readonly gameStateUpdater: GameStateUpdater;
  private readonly eventQueue: EventQueue;
  private readonly dispatcherEvent: DispatcherEvent;

  public constructor(initialGameState: GameState) {
    this.gameStateUpdater = new GameStateUpdater(initialGameState);
    this.eventQueue = new EventQueue();
    this.dispatcherEvent = new DispatcherEvent();
  }

  public getGameState(): Readonly<GameState> {
    return this.gameStateUpdater.getGameState();
  }

  public onEvent(gameSystem: GameSystem): () => void {
    return this.dispatcherEvent.registerSystem(gameSystem);
  }

  public getEventHistory(): readonly GameEvent[] {
    return this.dispatcherEvent.getHistory();
  }

  /**
   * Apply directly a {@link GameEvent} to the game state.
   * @internal Do not use in API. For test purpose only.
   */
  public applyEvent(event: GameEvent): void {
    this.eventQueue.enqueue(event);
    this.resolveEventQueue();
  }

  public resolveRequest(requestEvent: RequestEvent): boolean {
    const gameState = this.gameStateUpdater.getGameState();
    if (!requestEvent.validate(gameState)) {
      return false;
    }

    const gameEventsFromRequest = requestEvent.resolve();
    this.eventQueue.enqueueMany(gameEventsFromRequest);
    this.resolveEventQueue();
    return true;
  }

  /**
   * Resolve all {@link GameEvent} pending in the {@link EventQueue}.
   */
  private resolveEventQueue(): void {
    if (this.eventQueue.size === 0) {
      return;
    }

    do {
      const event = this.eventQueue.dequeue()!;

      const newGameState = this.dispatcherEvent.dispatch(event, {
        gameState: this.gameStateUpdater.getGameState(),
        queue: this.eventQueue,
      });

      this.gameStateUpdater.updateGameState(newGameState);
    } while (this.eventQueue.size > 0);
  }
}
