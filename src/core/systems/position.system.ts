import { AbstractSystem } from './abstract.system';
import type { GameEventTypeEnum } from '../events/game-events/game-event-type.enum';
import type { GameEvent } from '../events/game-events/game.event';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';

/**
 * System that computes position changes.
 */
export class PositionSystem extends AbstractSystem {
  protected acceptedEventTypes: GameEventTypeEnum[] = [];

  protected process(event: GameEvent, context: ContextEvent): Readonly<GameState> {
    //TODO, an event of EntityPositionChanged has been caught by the PositionSystem. Handle the event by updating the gamestate (by updating coordinates of the concerned entity)
    return context.gameState;
  }
}
