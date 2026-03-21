import React from 'react';

const TimelineHeader = React.memo(() => (
  <div className="timeline__header">
    <div className="timeline__accent" />
    <h2 className="timeline__title">
      Исторические
      <br />
      даты
    </h2>
  </div>
));

TimelineHeader.displayName = 'TimelineHeader';

export default TimelineHeader;
