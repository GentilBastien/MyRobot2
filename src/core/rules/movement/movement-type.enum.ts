/**
 * Describe the different type of movement a {@link RobotState} can have.
 */
export enum MovementTypeEnum {
  /**
   * The {@link RobotState} walked from one position to another ; pathing on every surface there
   * are between the two positions.
   */
  WALKED = 'WALKED',

  /**
   * The {@link RobotState} hovers from one position to another, avoiding any surfaces along the way.
   * The path calculation does not take into account the traversal cost of individual surfaces,
   * even if some are more difficult to cross than others.
   */
  HOVERED = 'HOVERED',

  /**
   * The {@link RobotState} jumps from one position to another. Only the starting and ending position surfaces
   * are seen.
   */
  JUMPED = 'JUMPED',

  /**
   * The {@link RobotState} teleports from one position to another. Only the ending position surface is seen.
   */
  TELEPORTED = 'TELEPORTED',
}
