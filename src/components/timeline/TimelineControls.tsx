import React from 'react';

import TimelinePeriodNav from './TimelinePeriodNav';

type TimelineControlsProps = {
  canGoNext: boolean;
  canGoPrev: boolean;
  counterCurrent: string;
  counterTotal: string;
  onNext: () => void;
  onPrev: () => void;
};

const TimelineControls = React.memo(
  ({
    canGoNext,
    canGoPrev,
    counterCurrent,
    counterTotal,
    onNext,
    onPrev,
  }: TimelineControlsProps) => (
    <div className="timeline__controls">
      <div className="timeline__counter">
        {counterCurrent}/{counterTotal}
      </div>

      <TimelinePeriodNav
        canGoNext={canGoNext}
        canGoPrev={canGoPrev}
        onNext={onNext}
        onPrev={onPrev}
      />
    </div>
  )
);

TimelineControls.displayName = 'TimelineControls';

export default TimelineControls;
