import type { EffectGameEvent } from './effect.game-event';
import type { MovementGameEvent } from './movement.game-event';
import type { TurnStartGameEvent } from './turn-start.game-event';
import type { TurnEndGameEvent } from './turn-end.game-event';

/**
 * Event emitted in the game.
 */
export type GameEvent = EffectGameEvent | MovementGameEvent | TurnStartGameEvent | TurnEndGameEvent;
