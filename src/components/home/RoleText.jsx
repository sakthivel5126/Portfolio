import { useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';
import styles from './RoleText.module.css';

function RoleText({ roles }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('visible');

  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || roles.length < 2) return;
    let swap, frame;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setPhase('exiting');
      swap = setTimeout(() => {
        setIndex(i => (i + 1) % roles.length);
        setPhase('entering');
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => setPhase('visible'));
        });
      }, 350);
    }, 3600);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
      cancelAnimationFrame(frame);
    };
  }, [roles.length, reduced]);

  return (
    <span className={styles.wrapper}>
      <span className={`${styles.role} ${styles[reduced ? 'visible' : phase]}`}>{roles[index]}</span>
      <span className={styles.dot} aria-hidden="true">&bull;</span>
    </span>
  );
}

export default RoleText;
