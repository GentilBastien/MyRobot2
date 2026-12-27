import type { EffectCategoryTypeEnum } from './effect-category-type.enum';
import type { EffectDefinitionId } from './effect-definition.id';
import type { GameEvent } from '../../events/game-events/game.event';
import { EffectTrigger } from './effect-trigger';
import type { EffectGameEvent } from '../../events/game-events/effect.game-event';

export abstract class EffectDefinition {
  abstract readonly id: EffectDefinitionId;
  abstract readonly category: EffectCategoryTypeEnum;
  abstract readonly durationTurns: number;
  abstract readonly maxStacks: number;
  abstract readonly refreshDuration: boolean;

  public trigger(trigger: EffectTrigger, effectGameEvent: EffectGameEvent): GameEvent[] {
    switch (trigger) {
      case EffectTrigger.ON_WALK:
        return this.onWalk(effectGameEvent);
      case EffectTrigger.ON_TURN_START:
        return this.onTurnStart(effectGameEvent);
      case EffectTrigger.ON_TURN_END:
        return this.onTurnEnd(effectGameEvent);
      case EffectTrigger.ON_EXPIRE:
        return this.onExpire(effectGameEvent);
      case EffectTrigger.ON_DISPEL:
        return this.onDispel(effectGameEvent);
      case EffectTrigger.ON_APPLY:
        return this.onApply(effectGameEvent);
      default:
        return [];
    }
  }

  protected onWalk(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  protected onTurnStart(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  protected onTurnEnd(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  protected onExpire(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  protected onDispel(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }

  protected onApply(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }
}
