import React from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import type { TimelineEvent } from '../../data/timeline';
import { SLIDER_BREAKPOINTS } from './config';

type TimelineSliderProps = {
  activePeriodId: number;
  canGoNext: boolean;
  canGoPrev: boolean;
  events: TimelineEvent[];
  isMobile: boolean;
  onNext: () => void;
  onPrev: () => void;
  onSlideChange: (swiper: SwiperType) => void;
  onSwiper: (swiper: SwiperType) => void;
};

const TimelineSlider = React.memo(
  ({
    activePeriodId,
    canGoNext,
    canGoPrev,
    events,
    isMobile,
    onNext,
    onPrev,
    onSlideChange,
    onSwiper,
  }: TimelineSliderProps) => (
    <div className="timeline__slider-wrap">
      {!isMobile && (
        <button
          type="button"
          className="timeline__slider-arrow timeline__slider-arrow--prev"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Предыдущее событие"
        >
          ‹
        </button>
      )}

      <div className="timeline__slider">
        <Swiper
          onSwiper={onSwiper}
          onSlideChange={onSlideChange}
          slidesPerView={3}
          spaceBetween={80}
          speed={800}
          allowTouchMove
          watchOverflow
          breakpoints={SLIDER_BREAKPOINTS}
        >
          {events.map((event, index) => (
            <SwiperSlide key={`${activePeriodId}-${event.year}-${index}`}>
              <article className="timeline__slide">
                <div className="timeline__slide-year">{event.year}</div>
                <p className="timeline__slide-text">{event.text}</p>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {!isMobile && (
        <button
          type="button"
          className="timeline__slider-arrow timeline__slider-arrow--next"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Следующее событие"
        >
          ›
        </button>
      )}
    </div>
  )
);

TimelineSlider.displayName = 'TimelineSlider';

export default TimelineSlider;
