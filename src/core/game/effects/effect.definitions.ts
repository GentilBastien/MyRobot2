import type { EffectDefinition } from '../../rules/effect/effect-definition';
import type { EffectDefinitionId } from '../../rules/effect/effect-definition.id';
import { BURN_EFFECT_DEF, BURN_EFFECT_DEF_ID } from './definitions/burn.effect-definition';

export const EFFECT_DEFINITIONS: Record<EffectDefinitionId, EffectDefinition> = {
  [BURN_EFFECT_DEF_ID]: BURN_EFFECT_DEF,
};
