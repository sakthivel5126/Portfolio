import { useEffect, useRef, useState } from 'react';
import styles from './HorizontalTimeline.module.css';

function HorizontalTimeline({ items, icon: Icon, minWidth, renderCard }) {
  const timelineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <div ref={timelineRef} className={`${styles.timeline} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.viewport}>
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
    </div>
  );
}

export default HorizontalTimeline;
