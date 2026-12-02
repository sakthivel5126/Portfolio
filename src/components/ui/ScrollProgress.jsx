import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './ScrollProgress.module.css';

function getMaxScroll() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function getProgressFromScroll() {
  const maxScroll = getMaxScroll();
  return maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
}

function scrollToProgress(percent) {
  const maxScroll = getMaxScroll();
  window.scrollTo({ top: (percent / 100) * maxScroll, behavior: 'auto' });
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const thumbRef = useRef(null);
  const skipTrackClick = useRef(false);
  const progressRef = useRef(0);
  const draggingRef = useRef(false);
  const frameRef = useRef(0);

  const renderProgress = useCallback((nextProgress) => {
    const boundedProgress = Math.min(100, Math.max(0, nextProgress));
    progressRef.current = boundedProgress;

    if (fillRef.current) fillRef.current.style.height = `${boundedProgress}%`;
    if (thumbRef.current) thumbRef.current.style.top = `${boundedProgress}%`;
  }, []);

  const getProgressFromPointer = useCallback((clientY) => {
    const track = trackRef.current;
    if (!track) return 0;

    const rect = track.getBoundingClientRect();
    const ratio = (clientY - rect.top) / rect.height;
    return Math.min(100, Math.max(0, ratio * 100));
  }, []);

  const moveToPointer = useCallback((clientY) => {
    const nextProgress = getProgressFromPointer(clientY);
    renderProgress(nextProgress);
    setProgress(nextProgress);
    scrollToProgress(nextProgress);
  }, [getProgressFromPointer, renderProgress]);

  useEffect(() => {
    const update = () => {
      if (draggingRef.current || frameRef.current) return;

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        if (!draggingRef.current) renderProgress(getProgressFromScroll());
      });
    };

    renderProgress(getProgressFromScroll());
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [renderProgress]);

  useEffect(() => {
    if (!isDragging) return undefined;

    const handleMouseMove = (event) => moveToPointer(event.clientY);

    const handleTouchMove = (event) => {
      event.preventDefault();
      moveToPointer(event.touches[0].clientY);
    };

    const stopDragging = () => {
      skipTrackClick.current = true;
      draggingRef.current = false;
      setIsDragging(false);
      setProgress(progressRef.current);
      window.setTimeout(() => {
        skipTrackClick.current = false;
      }, 0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', stopDragging);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging, moveToPointer]);

  const handleTrackClick = (event) => {
    if (skipTrackClick.current) return;
    moveToPointer(event.clientY);
  };

  const startDragging = (event) => {
    event.preventDefault();
    event.stopPropagation();
    draggingRef.current = true;
    setIsDragging(true);
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        ref={trackRef}
        className={styles.trackHitArea}
        onClick={handleTrackClick}
        aria-label="Scroll to position on page"
      >
        <span className={styles.track}>
          <span
            ref={fillRef}
            className={`${styles.fill} ${isDragging ? styles.noTransition : ''}`}
          />
        </span>
      </button>

      <button
        type="button"
        ref={thumbRef}
        className={`${styles.thumb} ${isDragging ? styles.thumbDragging : ''}`}
        onMouseDown={startDragging}
        onTouchStart={startDragging}
        aria-label="Drag to scroll page"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        role="slider"
      />
    </div>
  );
}

export default ScrollProgress;
