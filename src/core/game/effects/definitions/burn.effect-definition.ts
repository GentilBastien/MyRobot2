import { EffectDefinition } from '../../../rules/effect/effect-definition';
import type { EffectDefinitionId } from '../../../rules/effect/effect-definition.id';
import { createId } from '../../../states/base.id';
import { EffectCategoryTypeEnum } from '../../../rules/effect/effect-category-type.enum';
import type { GameEvent } from '../../../events/game-events/game.event';
import type { EffectGameEvent } from '../../../events/game-events/effect.game-event';

export const BURN_EFFECT_DEF_ID = createId<EffectDefinitionId>('burn');

export class BurnEffectDefinition extends EffectDefinition {
  readonly id: EffectDefinitionId = BURN_EFFECT_DEF_ID;
  readonly category: EffectCategoryTypeEnum = EffectCategoryTypeEnum.NEGATIVE;
  readonly durationTurns: number = 3;
  readonly maxStacks: number = 3;
  readonly refreshDuration: boolean = true;

  override onTurnStart(_effectGameEvent: EffectGameEvent): GameEvent[] {
    return [];
  }
}

export const BURN_EFFECT_DEF: EffectDefinition = new BurnEffectDefinition();
