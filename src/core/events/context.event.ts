import type { GameState } from '../states/game/game.state';
import type { EventQueue } from './event.queue';

export interface ContextEvent {
  readonly gameState: Readonly<GameState>;
  readonly queue: EventQueue;
}
