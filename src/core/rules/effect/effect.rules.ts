import type { EffectDefinitionId } from './effect-definition.id';
import type { EffectDefinition } from './effect-definition';
import { EFFECT_DEFINITIONS } from '../../game/effects/effect.definitions';

export function findEffectDefinitionById(effectDefinitionId: EffectDefinitionId): EffectDefinition {
  return EFFECT_DEFINITIONS[effectDefinitionId];
}
