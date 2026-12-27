import type { RobotId } from '../../states/robot/robot.id';

/**
 * A robot ended its turn.
 */
export interface TurnEndGameEvent {
  readonly robotId: RobotId;
}
