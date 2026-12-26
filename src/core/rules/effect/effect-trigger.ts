/**
 * The effect trigger keys.
 */
export enum EffectTrigger {
  /**
   * Triggered when the owner of the effect has its turn stated.
   */
  ON_TURN_START,

  /**
   * Triggered when the owner of the effect has its turn ended.
   */
  ON_TURN_END,

  /**
   * Triggered when the owner of the effect applied the effect.
   */
  ON_APPLY,

  /**
   * Triggered when an entity walked on effect.
   */
  ON_WALK,

  /**
   * Triggered on effect expiration.
   */
  ON_EXPIRE,

  /**
   * Trigger when the effect is dispelled.
   */
  ON_DISPEL,
}
