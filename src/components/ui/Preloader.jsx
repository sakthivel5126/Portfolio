import nightBot from '../home/night-bot.svg';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import bodyTypingImg from '../../assets/character/body_typing_base.png';
import headFullImg from '../../assets/character/head_full_sclera.png';
import foregroundCollarImg from '../../assets/character/foreground_collar_only.png';
import rightHandImg from '../../assets/character/right_hand_typing.png';
import coffeeCupTableImg from '../../assets/character/coffee_cup_table.png';
import leftArmCupImg from '../../assets/character/left_arm_cup_sipping.png';
import irisLeftImg from '../../assets/character/iris_left.png';
import irisRightImg from '../../assets/character/iris_right.png';
import styles from './Preloader.module.css';

const HERO_LAYER_ASSETS = [
  bodyTypingImg,
  headFullImg,
  foregroundCollarImg,
  rightHandImg,
  coffeeCupTableImg,
  leftArmCupImg,
  irisLeftImg,
  irisRightImg,
];

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    const finish = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    if (img.complete) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = resolve;
    }
  });
}

// Smooth organic loading curve inspired by the reference preloader:
// accelerates to ~48%, pauses subtly around ~50%, surges smoothly to 100%.
function evaluateProgressCurve(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 100;
  if (t < 0.36) {
    const p = t / 0.36;
    return 48 * (1 - Math.pow(1 - p, 2.2));
  }
  if (t < 0.52) {
    const p = (t - 0.36) / 0.16;
    return 48 + p * 3;
  }
  const p = (t - 0.52) / 0.48;
  return 51 + 49 * (1 - Math.pow(1 - p, 2.4));
}

function Preloader({dark,...props}) {
  return dark ? <NightIntro {...props}/> : <DayIntro {...props}/>;
}
function NightIntro({isActive,onComplete,onExitComplete}){
  useEffect(()=>{
    if(!isActive)return;
    const timer=setTimeout(onComplete,850);
    return ()=>clearTimeout(timer);
  },[isActive,onComplete]);
  return <AnimatePresence onExitComplete={onExitComplete}>{isActive && <motion.div className="night-intro" exit={{opacity:0}} transition={{duration:.25}}><img className="night-photo" src={nightBot} alt="A little robot coding under a crescent moon"/></motion.div>}</AnimatePresence>
}
function DayIntro({ isActive, onComplete, onExitComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);
  const [charReady, setCharReady] = useState(false);
  const assetsReadyRef = useRef(false);
  const completedRef = useRef(false);

  // Lock background scrolling while preloader is visible
  useEffect(() => {
    if (!isActive) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isActive]);

  // Ensure character image is decoded before displaying it, and preload Hero layers
  useEffect(() => {
    if (!isActive) return undefined;
    let cancelled = false;

    preloadImage(bodyTypingImg).then(() => {
      if (!cancelled) setCharReady(true);
    });

    Promise.all([
      ...HERO_LAYER_ASSETS.map(preloadImage),
    ]).then(() => {
      if (!cancelled) assetsReadyRef.current = true;
    });

    // Safety cap so slow networks never stall indefinitely
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setCharReady(true);
        assetsReadyRef.current = true;
      }
    }, 1600);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [isActive]);

  // Smooth 0% -> 100% progress animation
  useEffect(() => {
    if (!isActive || !charReady) return undefined;

    let rafId = 0;
    let doneTimer = 0;
    const duration = prefersReducedMotion ? 350 : 980;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const raw = prefersReducedMotion ? t * 100 : evaluateProgressCurve(t);

      // Hold at 99% until all character layer assets are decoded
      const capped = !assetsReadyRef.current && raw >= 99 ? 99 : Math.round(raw);
      setPercent(capped);

      if (t < 1 || !assetsReadyRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        setPercent(100);
        doneTimer = window.setTimeout(() => {
          onComplete?.();
        }, prefersReducedMotion ? 120 : 80);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [isActive, charReady, prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {isActive && (
        <motion.div
          key="site-preloader" style={{clipPath:"inset(0 0 0% 0)"}}
          className={styles.overlay}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: 'inset(0 0 100% 0)',
            transition: {
              duration: prefersReducedMotion ? 0.25 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio ${percent}%`}
        >
          <motion.div
            className={styles.centerStage}
            initial={{ opacity: 0 }}
            animate={{ opacity: charReady ? 1 : 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
            }
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <div className={styles.characterScene} aria-label="3D character typing at a laptop">
              <img data-avatar-base="" src={bodyTypingImg} alt="" className={styles.characterLayer} draggable={false} />
              <svg viewBox="0 0 1024 938" className={styles.characterLayer} aria-hidden="true">
                <image href={headFullImg} x="0" y="0" width="1024" height="938" />
                <image href={irisLeftImg} x="492" y="238" width="24" height="24" />
                <image href={irisRightImg} x="528" y="238" width="24" height="24" />
              </svg>
              <img src={foregroundCollarImg} alt="" className={styles.characterLayer} draggable={false} />
              <img src={rightHandImg} alt="" className={styles.characterLayer} draggable={false} />
              <img src={coffeeCupTableImg} alt="" className={styles.characterLayer} draggable={false} />
            </div>
          </motion.div>

          <motion.div
            className={styles.counter}
            aria-hidden="true"
            exit={{
              opacity: 0,
              transition: { duration: prefersReducedMotion ? 0.15 : 0.28, ease: 'easeOut' },
            }}
          >
            <span className={styles.number}>{percent}</span>
            <span className={styles.percentSymbol}>%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
