import type { GameEvent } from './game.event';
import type { EffectTrigger } from '../../rules/effect/effect-trigger';
import type { EffectState } from '../../states/effect/effect.state';
import type { GameEventTypeEnum } from './game-event-type.enum';
import type { ContextEvent } from '../context.event';

/**
 * An effect emitted an event in the game. It contains data to inform how does the effect
 * has been triggered, its own state (containing its definition), and the current game state.
 */
export interface EffectGameEvent extends GameEvent, ContextEvent {
  readonly gameEventTypeEnum: GameEventTypeEnum.EFFECT;
  readonly trigger: EffectTrigger;
  readonly state: EffectState;
}
