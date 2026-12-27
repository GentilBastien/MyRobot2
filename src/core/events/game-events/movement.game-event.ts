import type { RobotId } from '../../states/robot/robot.id';
import type { MovementTypeEnum } from '../../rules/movement/movement-type.enum';

/**
 * An entity moved from a position to another.
 */
export interface MovementGameEvent {
  readonly robotId: RobotId;
  readonly type: MovementTypeEnum;
  readonly oldPosition: string;
  readonly newPosition: string;
}
