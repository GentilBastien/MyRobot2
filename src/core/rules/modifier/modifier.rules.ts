import type { ModifierTargetType } from './modifier-target.type';
import type { Modifier } from './modifier';
import { ModifierOperationTypeEnum } from './modifier-operation-type.enum';

export function filterModifiersByProperty(
  modifiers: Modifier[] | undefined = [],
  propertyTarget: ModifierTargetType
): Modifier[] {
  return modifiers.filter(modifier => modifier.propertyTarget === propertyTarget);
}

export function computeModifiersValue(relevantModifiers: Modifier[] | undefined): number {
  if (!relevantModifiers) {
    return 0;
  }

  const sorted = [...relevantModifiers].sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  let currentModifierValue = 0;

  for (const modifier of sorted) {
    switch (modifier.operation) {
      case ModifierOperationTypeEnum.ADD: {
        currentModifierValue += modifier.value;
        break;
      }
      case ModifierOperationTypeEnum.MULTIPLY: {
        currentModifierValue *= modifier.value;
        break;
      }
      case ModifierOperationTypeEnum.OVERRIDE: {
        currentModifierValue = modifier.value;
        break;
      }
    }
  }

  return currentModifierValue;
}
