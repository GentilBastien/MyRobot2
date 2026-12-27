import type { TargetingResult } from './targeting.result';
import type { RobotState } from '../../states/robot/robot.state';

export function target(robotState: RobotState): TargetingResult {
  return {
    base: 8,
    roll: 1,
  };
}
