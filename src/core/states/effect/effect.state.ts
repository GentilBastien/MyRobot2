import type { EffectId } from './effect.id';
import type { RobotId } from '../robot/robot.id';
import type { EffectDefinitionId } from '../../rules/effect/effect-definition.id';

export interface EffectState {
  id: EffectId;
  definitionId: EffectDefinitionId;
  source: RobotId;
  target: RobotId | { x: number; y: number };
  radius?: number;
  stacks?: number;
  lastedTurns: number;
  remainingTurns: number;
}
