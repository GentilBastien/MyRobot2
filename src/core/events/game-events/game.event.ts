import type { EffectGameEvent } from './effect.game-event';
import type { PositionGameEvent } from './position.game-event';

/**
 * Event emitted in the game.
 */
export type GameEvent = EffectGameEvent | PositionGameEvent;
