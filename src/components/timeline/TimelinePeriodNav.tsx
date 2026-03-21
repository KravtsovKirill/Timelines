import React from 'react';

type TimelinePeriodNavProps = {
  canGoNext: boolean;
  canGoPrev: boolean;
  onNext: () => void;
  onPrev: () => void;
};

const TimelinePeriodNav = React.memo(
  ({ canGoNext, canGoPrev, onNext, onPrev }: TimelinePeriodNavProps) => (
    <div className="timeline__nav">
      <button
        type="button"
        className="timeline__nav-button"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Предыдущий период"
      >
        ‹
      </button>

      <button
        type="button"
        className="timeline__nav-button"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Следующий период"
      >
        ›
      </button>
    </div>
  )
);

TimelinePeriodNav.displayName = 'TimelinePeriodNav';

export default TimelinePeriodNav;
