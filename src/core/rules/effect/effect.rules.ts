import type { EffectDefinitionId } from './effect-definition.id';
import type { EffectDefinition } from './effect-definition';
import { EFFECT_DEFINITIONS } from '../../game/effects/effect.definitions';
import type { ContextEvent } from '../../events/context.event';
import type { RobotId } from '../../states/robot/robot.id';
import type { EffectState } from '../../states/effect/effect.state';
import type { EffectId } from '../../states/effect/effect.id';

export function findEffectDefinitionById(effectDefinitionId: EffectDefinitionId): EffectDefinition {
  return EFFECT_DEFINITIONS[effectDefinitionId];
}

export function getEffectStates(context: ContextEvent): EffectState[] {
  const gameStateEffects = context.gameState.effects;
  return Object.keys(gameStateEffects)
    .map(effectId => effectId as EffectId)
    .map(id => gameStateEffects[id]);
}

export function getEffectStatesFromRobot(context: ContextEvent, robotId: RobotId): EffectState[] {
  return getEffectStates(context).filter(effect => effect.source === robotId);
}
