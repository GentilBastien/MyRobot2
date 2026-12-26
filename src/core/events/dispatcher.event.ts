import type { GameEvent } from './game-events/game.event';
import type { GameState } from '../states/game/game.state';
import type { ContextEvent } from './context.event';
import type { GameSystem } from '../systems/abstract.system';

export class DispatcherEvent {
  private readonly gameSystems = new Set<GameSystem>();
  private readonly history: GameEvent[] = [];

  public registerSystem(gameSystem: GameSystem): () => void {
    this.gameSystems.add(gameSystem);
    return () => {
      this.gameSystems.delete(gameSystem);
    };
  }

  /**
   * Dispatch the {@link GameEvent} among all registered {@link GameSystem}.
   * A {@link GameSystem} can handle any GameEvent and update the {@link GameState}.
   *
   * @param event The event being dispatched.
   * @param context The context of the event, needed by a {@link GameSystem}.
   */
  public dispatch(event: GameEvent, context: ContextEvent): Readonly<GameState> {
    let currentState = context.gameState;

    for (const gameSystem of Array.from(this.gameSystems)) {
      const updatedState = gameSystem.handle(event, {
        gameState: currentState,
        queue: context.queue,
      });

      if (updatedState) {
        currentState = updatedState;
      }
    }

    this.history.push(event);
    return currentState;
  }

  public getHistory(): readonly GameEvent[] {
    return this.history.slice();
  }
}
