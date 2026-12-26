import type { TurnState } from '../turn/turn.state';
import type { RobotState } from '../entity/robot.state';
import type { GameId } from './game.id';
import type { RobotId } from '../entity/robot.id';
import type { Metadata } from '../metadata/metadata';
import type { EffectId } from '../effect/effect.id';
import type { EffectState } from '../effect/effect.state';

export interface GameState {
  readonly id: GameId;
  readonly metadata: Metadata;
  readonly robots: Record<RobotId, RobotState>;
  readonly effects: Record<EffectId, EffectState>;
  readonly turn: TurnState;
}
