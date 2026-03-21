import React from 'react';

import type { TimelineDirection } from './types';

type TimelineYearsProps = {
  activePeriodIndex: number;
  direction: TimelineDirection;
  startYear: number;
  endYear: number;
};

const TimelineYears = React.memo(
  ({ activePeriodIndex, direction, startYear, endYear }: TimelineYearsProps) => (
    <div className="timeline__years">
      <div
        key={`from-${startYear}-${activePeriodIndex}`}
        className={`timeline__year timeline__year--from timeline__year--${direction}`}
      >
        {startYear}
      </div>
      <div
        key={`to-${endYear}-${activePeriodIndex}`}
        className={`timeline__year timeline__year--to timeline__year--${direction}`}
      >
        {endYear}
      </div>
    </div>
  )
);

TimelineYears.displayName = 'TimelineYears';

export default TimelineYears;
