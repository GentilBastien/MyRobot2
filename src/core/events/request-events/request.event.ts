import type { RequestEventTypeEnum } from './request-event-type.enum';
import type { GameState } from '../../states/game/game.state';
import type { GameEvent } from '../game-events/game.event';
import type { MaybeArray } from '../../utils/maybe-array';
import type { RobotId } from '../../states/entity/robot.id';

/**
 * Request emitted by an Actor.
 * It can be validated according to the {@link GameState}.
 * It can be resolved into one or more {@link GameEvent}.
 */
export interface RequestEvent {
  /**
   * The request type.
   */
  readonly requestEventTypeEnum: RequestEventTypeEnum;

  /**
   * The id of the entity who authored this request.
   */
  readonly entityId: RobotId;

  /**
   * Check if this request can be validated.
   * @param gameState Validation is made according to the given game state.
   */
  validate(gameState: Readonly<GameState>): boolean;

  /**
   * Resolve this event to one or more events.
   */
  resolve(): MaybeArray<GameEvent>;
}
