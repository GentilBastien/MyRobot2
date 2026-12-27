import type { TurnId } from './turn.id';
import type { RobotId } from '../robot/robot.id';

export interface TurnState {
  readonly id: TurnId;

  /**
   * Robot IDs in turn order.
   */
  readonly turnOrder: RobotId[];

  /**
   * Index into {@link turnOrder} for the robot whose turn is active.
   */
  readonly turnIndex: number;

  /**
   * The round number. After every actor made a turn, a turn has passed.
   */
  readonly round: number;
}
