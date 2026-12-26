import type { GameEventTypeEnum } from './game-event-type.enum';

/**
 * Event emitted in the game.
 */
export interface GameEvent {
  readonly gameEventTypeEnum: GameEventTypeEnum;
}
