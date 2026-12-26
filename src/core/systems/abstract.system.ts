import type { GameEvent } from '../events/game-events/game.event';
import type { GameEventTypeEnum } from '../events/game-events/game-event-type.enum';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';

/**
 * A {@link GameSystem} can handle any {@link GameEvent}. However, it only accepts some types
 * of {@link GameEvent} according to its {@link GameEventTypeEnum}. If the system does not
 * accept the game event type, it will handle nothing and returns null.
 * No exception thrown.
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
    if (this.accept(event)) {
      return this.process(event, context);
    } else {
      return null;
    }
  }

  protected abstract acceptedEventTypes: GameEventTypeEnum[];

  protected abstract process(event: GameEvent, context: ContextEvent): Readonly<GameState> | null;

  private accept(event: GameEvent): boolean {
    return this.acceptedEventTypes.includes(event.gameEventTypeEnum);
  }
}
