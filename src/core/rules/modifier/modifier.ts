import type { ModifierId } from './modifier.id';
import type { ModifierOperationTypeEnum } from './modifier-operation-type.enum';
import type { ModifierTargetType } from './modifier-target.type';

export interface Modifier {
  readonly id: ModifierId;
  readonly operation: ModifierOperationTypeEnum;
  readonly value: number;
  readonly propertyTarget: ModifierTargetType;
  readonly priority?: number;
}
