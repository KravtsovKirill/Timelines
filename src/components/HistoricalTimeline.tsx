import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';

import { timelinePeriods } from '../data/timeline';
import {
  ACTIVE_POINT_ANGLE,
  DESKTOP_BREAKPOINT,
  MOBILE_BREAKPOINT,
  getTimelineRadius,
  polarToCartesian,
} from './timeline/config';
import TimelineCircle from './timeline/TimelineCircle';
import TimelineControls from './timeline/TimelineControls';
import TimelineHeader from './timeline/TimelineHeader';
import TimelineMobileFooter from './timeline/TimelineMobileFooter';
import TimelineSlider from './timeline/TimelineSlider';
import TimelineYears from './timeline/TimelineYears';

const HistoricalTimeline = () => {
  const [activePeriodIndex, setActivePeriodIndex] = useState(0);
  const [isSlideBeginning, setIsSlideBeginning] = useState(true);
  const [isSlideEnd, setIsSlideEnd] = useState(false);
  const [previousPeriodIndex, setPreviousPeriodIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() => {
    if (typeof window === 'undefined') {
      return DESKTOP_BREAKPOINT;
    }

    return window.innerWidth;
  });

  const swiperRef = useRef<SwiperType | null>(null);

  const periodsCount = timelinePeriods.length;
  const activePeriod = timelinePeriods[activePeriodIndex];
  const isMobile = viewportWidth < MOBILE_BREAKPOINT;

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const radius = useMemo(() => getTimelineRadius(viewportWidth), [viewportWidth]);

  const points = useMemo(() => {
    const step = 360 / periodsCount;

    return timelinePeriods.map((period, index) => {
      const angle = ACTIVE_POINT_ANGLE + step * (index - activePeriodIndex);
      const coords = polarToCartesian(0, 0, radius, angle);

      return {
        ...period,
        angle,
        x: coords.x,
        y: coords.y,
      };
    });
  }, [activePeriodIndex, periodsCount, radius]);

  useEffect(() => {
    setIsSlideBeginning(true);
    setIsSlideEnd(activePeriod.events.length <= 1);

    if (swiperRef.current) {
      swiperRef.current.slideTo(0, 0);
      swiperRef.current.update();
    }
  }, [activePeriod]);

  const updatePeriod = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activePeriodIndex) {
        return;
      }

      setPreviousPeriodIndex(activePeriodIndex);
      setActivePeriodIndex(nextIndex);
    },
    [activePeriodIndex]
  );

  const handlePeriodClick = useCallback(
    (index: number) => {
      updatePeriod(index);
    },
    [updatePeriod]
  );

  const handlePrevPeriod = useCallback(() => {
    updatePeriod(Math.max(0, activePeriodIndex - 1));
  }, [activePeriodIndex, updatePeriod]);

  const handleNextPeriod = useCallback(() => {
    updatePeriod(Math.min(periodsCount - 1, activePeriodIndex + 1));
  }, [activePeriodIndex, periodsCount, updatePeriod]);

  const handlePrevSlide = useCallback(() => {
    if (!swiperRef.current || isSlideBeginning) {
      return;
    }

    swiperRef.current.slidePrev();
  }, [isSlideBeginning]);

  const handleNextSlide = useCallback(() => {
    if (!swiperRef.current || isSlideEnd) {
      return;
    }

    swiperRef.current.slideNext();
  }, [isSlideEnd]);

  const handleSwiperReady = useCallback((swiper: SwiperType) => {
    swiperRef.current = swiper;
    setIsSlideBeginning(swiper.isBeginning);
    setIsSlideEnd(swiper.isEnd);
  }, []);

  const handleSlideChange = useCallback((swiper: SwiperType) => {
    setIsSlideBeginning(swiper.isBeginning);
    setIsSlideEnd(swiper.isEnd);
  }, []);

  const canGoPrevPeriod = activePeriodIndex > 0;
  const canGoNextPeriod = activePeriodIndex < periodsCount - 1;
  const canGoPrevSlide = !isSlideBeginning;
  const canGoNextSlide = !isSlideEnd;
  const periodCounterCurrent = String(activePeriodIndex + 1).padStart(2, '0');
  const periodCounterTotal = String(periodsCount).padStart(2, '0');
  const periodDirection =
    activePeriodIndex >= previousPeriodIndex ? 'forward' : 'backward';

  return (
    <section className="timeline">
      <div className="timeline__container">
        <TimelineHeader />

        <div className="timeline__center">
          <TimelineYears
            activePeriodIndex={activePeriodIndex}
            direction={periodDirection}
            endYear={activePeriod.endYear}
            startYear={activePeriod.startYear}
          />

          {!isMobile && (
            <TimelineCircle
              activePeriodIndex={activePeriodIndex}
              onPeriodClick={handlePeriodClick}
              points={points}
            />
          )}

          {isMobile && (
            <div className="timeline__mobile-label">{activePeriod.label}</div>
          )}
        </div>

        {!isMobile && (
          <TimelineControls
            canGoNext={canGoNextPeriod}
            canGoPrev={canGoPrevPeriod}
            counterCurrent={periodCounterCurrent}
            counterTotal={periodCounterTotal}
            onNext={handleNextPeriod}
            onPrev={handlePrevPeriod}
          />
        )}

        <TimelineSlider
          activePeriodId={activePeriod.id}
          canGoNext={canGoNextSlide}
          canGoPrev={canGoPrevSlide}
          events={activePeriod.events}
          isMobile={isMobile}
          onNext={handleNextSlide}
          onPrev={handlePrevSlide}
          onSlideChange={handleSlideChange}
          onSwiper={handleSwiperReady}
        />

        {isMobile && (
          <TimelineMobileFooter
            activePeriodIndex={activePeriodIndex}
            canGoNext={canGoNextPeriod}
            canGoPrev={canGoPrevPeriod}
            counterCurrent={periodCounterCurrent}
            counterTotal={periodCounterTotal}
            onNext={handleNextPeriod}
            onPeriodClick={handlePeriodClick}
            onPrev={handlePrevPeriod}
            periods={timelinePeriods}
          />
        )}
      </div>
    </section>
  );
};

export default HistoricalTimeline;
