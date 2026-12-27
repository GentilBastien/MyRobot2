import { AbstractSystem } from './abstract.system';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';
import type { PositionGameEvent } from '../events/game-events/position.game-event';

/**
 * System that computes position changes.
 */
export class PositionSystem extends AbstractSystem {
  protected process(event: PositionGameEvent, context: ContextEvent): Readonly<GameState> {
    //TODO, an event of EntityPositionChanged has been caught by the PositionSystem. Handle the event by updating the gamestate (by updating coordinates of the concerned entity)
    return context.gameState;
  }
}
