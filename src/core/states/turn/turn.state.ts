import type { TurnId } from './turn.id';

export interface TurnState {
  readonly id: TurnId;

  /**
   * Actor IDs in turn order.
   *
   */
  readonly turnOrder: string[];

  /**
   * Index into {@link turnOrder} for the actor whose turn is active.
   */
  readonly turnIndex: number;

  /**
   * The round number. After every actor made a turn, a turn has passed.
   */
  readonly round: number;
}
