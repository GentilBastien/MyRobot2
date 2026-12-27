import { AbstractSystem } from './abstract.system';
import type { GameEvent } from '../events/game-events/game.event';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';

export class LogSystem extends AbstractSystem {
  protected process(event: GameEvent, context: ContextEvent): Readonly<GameState> | null {
    return context.gameState;
  }
}
