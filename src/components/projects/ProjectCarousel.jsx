import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import styles from './ProjectCarousel.module.css';

function ProjectCarousel({ projects }) {
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const currentIndex = Math.min(activeIndex, projects.length - 1);
  const gap = 20;
  const slideWidth = viewportWidth
    ? Math.min(430, Math.max(250, viewportWidth * (viewportWidth < 700 ? 0.9 : 0.52)))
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
  const goNext = () => setActiveIndex((current) => Math.min(projects.length - 1, current + 1));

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
          {projects.map((project, index) => (
            <div
              className={`${styles.slide} ${index === currentIndex ? styles.slideActive : ''}`}
              key={project.id}
              aria-hidden={index !== currentIndex}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.controlButton} ${styles.previousButton}`}
          onClick={goPrevious}
          disabled={currentIndex === 0}
          aria-label="Show previous project"
          title="Previous project"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className={`${styles.controlButton} ${styles.nextButton}`}
          onClick={goNext}
          disabled={currentIndex === projects.length - 1}
          aria-label="Show next project"
          title="Next project"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className={styles.dots} aria-label="Project slides">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className={`${styles.dot} ${index === currentIndex ? styles.dotActive : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${project.title}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />
        ))}
      </div>

      <div className={styles.allLinkWrap}>
        <Link className={styles.allLink} to="/projects">
          See all projects
        </Link>
      </div>
    </div>
  );
}

export default ProjectCarousel;
