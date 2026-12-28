import { AbstractSystem } from './abstract.system';
import type { ContextEvent } from '../events/context.event';
import type { GameState } from '../states/game/game.state';
import type { EffectGameEvent } from '../events/game-events/effect.game-event';
import { EffectTrigger } from '../rules/effect/effect-trigger';
import { findEffectDefinitionById } from '../rules/effect/effect.rules';
import type { GameEvent } from '../events/game-events/game.event';

/**
 * System that computes effect triggers.
 */
export class EffectSystem extends AbstractSystem {
  /**
   * @inheritDoc
   */
  protected process(event: EffectGameEvent, context: ContextEvent): Readonly<GameState> {
    const gameEventsOnTrigger = this.processEventTrigger(event);
    context.queue.enqueueFirstMany(gameEventsOnTrigger);
    return context.gameState;
  }

  /**
   * Returns the list of {@link GameEvent} produced by the effect definition to the given trigger.
   * @param event The effect event.
   */
  private processEventTrigger(event: EffectGameEvent): GameEvent[] {
    const effectDefinition = findEffectDefinitionById(event.state.definitionId);
    switch (event.trigger) {
      case EffectTrigger.ON_WALK:
        return effectDefinition.onWalk(event);
      case EffectTrigger.ON_TURN_START:
        return effectDefinition.onTurnStart(event);
      case EffectTrigger.ON_TURN_END:
        return effectDefinition.onTurnEnd(event);
      case EffectTrigger.ON_EXPIRE:
        return effectDefinition.onExpire(event);
      case EffectTrigger.ON_DISPEL:
        return effectDefinition.onDispel(event);
      case EffectTrigger.ON_APPLY:
        return effectDefinition.onApply(event);
      default:
        return [];
    }
  }
}
