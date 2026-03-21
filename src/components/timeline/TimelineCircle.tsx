import React from 'react';

import type { TimelinePoint } from './types';

type TimelineCircleProps = {
  activePeriodIndex: number;
  onPeriodClick: (index: number) => void;
  points: TimelinePoint[];
};

const TimelineCircle = React.memo(
  ({ activePeriodIndex, onPeriodClick, points }: TimelineCircleProps) => (
    <div className="timeline__circle">
      <div className="timeline__circle-line" />

      <div className="timeline__points">
        {points.map((point, index) => {
          const isActive = index === activePeriodIndex;

          return (
            <div
              key={point.id}
              className={`timeline__point${isActive ? ' is-active' : ''}`}
              style={{
                left: `calc(50% + ${point.x}px)`,
                top: `calc(50% + ${point.y}px)`,
              }}
            >
              <button
                type="button"
                className="timeline__point-button"
                onClick={() => onPeriodClick(index)}
                aria-label={point.label}
                aria-pressed={isActive}
              >
                <span className="timeline__point-number">{point.id}</span>
              </button>

              <span className="timeline__point-label">{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  )
);

TimelineCircle.displayName = 'TimelineCircle';

export default TimelineCircle;
