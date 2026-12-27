import type { FeatId } from './feat.id';
import type { FeatPrerequisites } from './feat-prerequisites';
import type { FeatGrant } from './feat-grant';

/**
 * Defines an ability or character advancement option
 */
export interface Feat {
  readonly id: FeatId;
  readonly name: string;
  readonly description: string;

  /**
   * A Feat may have multiple prerequisites.
   */
  readonly prerequisites?: FeatPrerequisites;

  /**
   * A Feat may have multiple Grants.
   */
  readonly grants: FeatGrant[];
}
