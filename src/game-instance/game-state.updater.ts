import type { GameState } from './states/game/game.state';

export class GameStateUpdater {
  private gameState: GameState;

  public constructor(initialGameState: GameState) {
    this.gameState = initialGameState;
  }

  public updateGameState(gameState: GameState): void {
    this.gameState = gameState;
  }

  public getGameState(): GameState {
    return this.gameState;
  }
}
