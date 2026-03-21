import React from 'react';

import type { TimelinePeriod } from '../../data/timeline';
import TimelinePeriodNav from './TimelinePeriodNav';

type TimelineMobileFooterProps = {
  activePeriodIndex: number;
  canGoNext: boolean;
  canGoPrev: boolean;
  counterCurrent: string;
  counterTotal: string;
  onNext: () => void;
  onPeriodClick: (index: number) => void;
  onPrev: () => void;
  periods: TimelinePeriod[];
};

const TimelineMobileFooter = React.memo(
  ({
    activePeriodIndex,
    canGoNext,
    canGoPrev,
    counterCurrent,
    counterTotal,
    onNext,
    onPeriodClick,
    onPrev,
    periods,
  }: TimelineMobileFooterProps) => (
    <div className="timeline__mobile-footer">
      <div className="timeline__mobile-footer-main">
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

      <div
        className="timeline__mobile-pagination"
        aria-label={`Период ${activePeriodIndex + 1} из ${periods.length}`}
      >
        {periods.map((period, index) => (
          <button
            key={period.id}
            type="button"
            className={`timeline__pagination-dot${index === activePeriodIndex ? ' is-active' : ''}`}
            onClick={() => onPeriodClick(index)}
            aria-label={period.label}
            aria-pressed={index === activePeriodIndex}
          />
        ))}
      </div>
    </div>
  )
);

TimelineMobileFooter.displayName = 'TimelineMobileFooter';

export default TimelineMobileFooter;
