import type { EffectCategoryTypeEnum } from './effect-category-type.enum';
import type { EffectDefinitionId } from './effect-definition.id';
import type { GameEvent } from '../../events/game-events/game.event';
import type { EffectGameEvent } from '../../events/game-events/effect.game-event';

export abstract class EffectDefinition {
  abstract readonly id: EffectDefinitionId;
  abstract readonly category: EffectCategoryTypeEnum;
  abstract readonly durationTurns: number;
  abstract readonly maxStacks: number;
  abstract readonly refreshDuration: boolean;

  public onWalk(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  public onTurnStart(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  public onTurnEnd(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  public onExpire(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  public onDispel(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  public onApply(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }
}
