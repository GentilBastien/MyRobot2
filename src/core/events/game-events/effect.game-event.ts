import type { EffectState } from '../../states/effect/effect.state';
import type { EffectTrigger } from '../../rules/effect/effect-trigger';

/**
 * An effect emitted an event in the game.
 */
export interface EffectGameEvent {
  readonly trigger: EffectTrigger;
  readonly state: EffectState;
}
