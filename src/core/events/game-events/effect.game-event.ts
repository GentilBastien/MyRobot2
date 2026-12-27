import type { EffectState } from '../../states/effect/effect.state';

/**
 * An effect emitted an event in the game.
 */
export interface EffectGameEvent {
  readonly state: EffectState;
}
