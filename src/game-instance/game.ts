import { GameStateHandler } from './game-state.handler';
import type { GameState } from '../core/states/game/game.state';

export class Game {
  private readonly gameStateHandler: GameStateHandler;

  public constructor(initialGameState: GameState) {
    this.gameStateHandler = new GameStateHandler(initialGameState);
  }
}
