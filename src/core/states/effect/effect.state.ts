import type { EffectId } from './effect.id';
import type { RobotId } from '../entity/robot.id';

export interface EffectState {
  id: EffectId;
  // effectDefinitionId: EffectDefinitionId;
  source: RobotId;
  target: RobotId | { x: number; y: number };
  radius?: number;
  stacks?: number;
  lastedTurns: number;
  remainingTurns: number;
}
