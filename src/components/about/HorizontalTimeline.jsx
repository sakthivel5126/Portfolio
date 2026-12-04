import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './HorizontalTimeline.module.css';

function HorizontalTimeline({ items, icon: Icon, minWidth, renderCard }) {
  const timelineRef = useRef(null);
  const viewportRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollState, setScrollState] = useState({ canGoPrevious: false, canGoNext: false });

  useEffect(() => {
    const element = timelineRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { rootMargin: '-12% 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const updateScrollState = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const { scrollLeft, scrollWidth, clientWidth } = viewport;
    setScrollState({
      canGoPrevious: scrollLeft > 1,
      canGoNext: scrollLeft + clientWidth < scrollWidth - 1,
    });
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(viewport);
    viewport.scrollTo({ left: 0 });
    updateScrollState();

    return () => observer.disconnect();
  }, []);

  const moveTimeline = (direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const target = direction > 0 ? viewport.scrollWidth - viewport.clientWidth : 0;
    viewport.scrollTo({ left: target, behavior: 'smooth' });
  };

  return (
    <div ref={timelineRef} className={`${styles.timeline} ${isVisible ? styles.visible : ''}`}>
      <div ref={viewportRef} className={styles.viewport} onScroll={updateScrollState}>
        <div
          className={styles.track}
          style={{
            '--timeline-count': items.length,
            '--timeline-min-width': minWidth,
          }}
        >
          <div className={styles.connector} aria-hidden="true" />
          {items.map((item, index) => (
            <div
              key={item.id}
              className={styles.entry}
              style={{ '--timeline-delay': `${index * 180}ms` }}
            >
              <div className={styles.milestone} aria-hidden="true">
                <Icon size={18} strokeWidth={1.8} />
              </div>
              <div className={styles.cardWrap}>{renderCard(item, index)}</div>
            </div>
          ))}
        </div>
      </div>

      {(scrollState.canGoPrevious || scrollState.canGoNext) && (
        <div className={styles.controls} aria-label="Timeline navigation">
          <button
            type="button"
            className={styles.controlButton}
            onClick={() => moveTimeline(-1)}
            disabled={!scrollState.canGoPrevious}
            aria-label="Show previous education milestone"
            title="Previous milestone"
          >
            <ChevronLeft size={19} />
          </button>
          <button
            type="button"
            className={styles.controlButton}
            onClick={() => moveTimeline(1)}
            disabled={!scrollState.canGoNext}
            aria-label="Show next education milestone"
            title="Next milestone"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      )}
    </div>
  );
}

export default HorizontalTimeline;
