import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CertificationCard from './CertificationCard';
import styles from './CertificationCarousel.module.css';

function CertificationCarousel({ certifications }) {
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const currentIndex = Math.min(activeIndex, certifications.length - 1);
  const gap = 20;
  const slideWidth = viewportWidth
    ? Math.min(360, Math.max(240, viewportWidth * (viewportWidth < 700 ? 0.9 : 0.45)))
    : 0;
  const centerOffset = Math.max(0, (viewportWidth - slideWidth) / 2);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const observer = new ResizeObserver(([entry]) => setViewportWidth(entry.contentRect.width));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const goPrevious = () => setActiveIndex((current) => Math.max(0, current - 1));
  const goNext = () => setActiveIndex((current) => Math.min(certifications.length - 1, current + 1));

  return (
    <div className={styles.carousel}>
      <div ref={viewportRef} className={styles.viewport}>
        <div
          className={styles.track}
          style={{
            '--slide-width': `${slideWidth}px`,
            transform: `translateX(${centerOffset - currentIndex * (slideWidth + gap)}px)`,
          }}
        >
          {certifications.map((cert, index) => (
            <div
              className={`${styles.slide} ${index === currentIndex ? styles.slideActive : ''}`}
              key={cert.id}
              aria-hidden={index !== currentIndex}
            >
              <CertificationCard cert={cert} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.controlButton} ${styles.previousButton}`}
          onClick={goPrevious}
          disabled={currentIndex === 0}
          aria-label="Show previous certification"
          title="Previous certification"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className={`${styles.controlButton} ${styles.nextButton}`}
          onClick={goNext}
          disabled={currentIndex === certifications.length - 1}
          aria-label="Show next certification"
          title="Next certification"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className={styles.dots} aria-label="Certification slides">
        {certifications.map((cert, index) => (
          <button
            key={cert.id}
            type="button"
            className={`${styles.dot} ${index === currentIndex ? styles.dotActive : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${cert.name}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />
        ))}
      </div>

      <div className={styles.allLinkWrap}>
        <Link className={styles.allLink} to="/certifications">
          See all certifications
        </Link>
      </div>
    </div>
  );
}

export default CertificationCarousel;
