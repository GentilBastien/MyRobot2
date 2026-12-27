import type { RobotId } from '../../states/robot/robot.id';

/**
 * A robot started its turn.
 */
export interface TurnStartGameEvent {
  readonly robotId: RobotId;
}
