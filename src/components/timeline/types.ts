import type { TimelinePeriod } from '../../data/timeline';

export type TimelineDirection = 'forward' | 'backward';

export type TimelinePoint = TimelinePeriod & {
  angle: number;
  x: number;
  y: number;
};
