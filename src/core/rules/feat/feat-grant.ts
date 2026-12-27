import type { CapabilityId } from '../capabilities/capability.id';
import type { ModifierId } from '../modifier/modifier.id';

/**
 * Defines what the Feat provides
 */
export type FeatGrant = CapabilityId | ModifierId;
