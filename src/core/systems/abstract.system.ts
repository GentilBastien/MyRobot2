import type { GameEvent } from '../events/game-events/game.event';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';

/**
 * A {@link GameSystem} can handle a precise type of {@link GameEvent}. If the system does not
 * accept the game event type, it will handle nothing and returns null. No exception thrown.
 */
export interface GameSystem {
  /**
   * Processes the event, it returns a new readonly {@link GameState} if it has make it
   * changed, or null if it changed nothing or if the game event type is not accepted.
   */
  handle: (event: GameEvent, context: ContextEvent) => Readonly<GameState> | null;
}

export abstract class AbstractSystem implements GameSystem {
  public handle(event: GameEvent, context: ContextEvent): Readonly<GameState> | null {
    try {
      return this.process(event, context);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  /**
   * @throws ErrorSystem If an error occurred during handling.
   * @param event The event handled.
   * @param context The context used to handle the event.
   */
  protected abstract process(event: GameEvent, context: ContextEvent): Readonly<GameState> | null;
}
