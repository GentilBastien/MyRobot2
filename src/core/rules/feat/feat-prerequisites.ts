import type { FeatId } from './feat.id';

export interface FeatPrerequisites {
  levelMinimum?: number;
  featsRequired?: FeatId[];
}
