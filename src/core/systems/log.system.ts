import { AbstractSystem } from './abstract.system';
import type { GameEventTypeEnum } from '../events/game-events/game-event-type.enum';
import type { GameEvent } from '../events/game-events/game.event';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';

export class PositionSystem extends AbstractSystem {
  protected acceptedEventTypes: GameEventTypeEnum[] = [];

  protected process(event: GameEvent, context: ContextEvent): Readonly<GameState> | null {
    switch (event.gameEventTypeEnum) {
      //case 1
      //case 2
      //...
    }
    return context.gameState;
  }
}
