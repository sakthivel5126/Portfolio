import { useReducedMotion } from 'framer-motion';
import { LinkedInIcon } from '../ui/BrandIcons';
import nightBot from '../home/night-bot.svg';
import { useState } from 'react';
import { profile } from '../../data/profile';
import RoleText from './RoleText';
import InteractiveCharacter from './InteractiveCharacter';
import AnimatedTextReveal from '../reactbits/AnimatedTextReveal';
import styles from './Hero.module.css';

function Hero({theme}) {
  const reduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    setPointer({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  };

  const handlePointerLeave = () => setPointer({ x: 0, y: 0 });

  return (
    <div
      className={styles.section}
      onMouseLeave={handlePointerLeave}
      onMouseMove={reduced ? undefined : handlePointerMove}
    >
      <div className={styles.glow} aria-hidden="true" style={{ translate: reduced ? "none" : pointer.x*2+"% "+pointer.y*3+"%" }} />
      <div className={styles.grid}>
        <div className={styles.content}>
          <p className={styles.tagline}>{profile.heroTagline}</p>
          <h1 className={styles.title} aria-label={profile.heroHeading}>
            <AnimatedTextReveal text={profile.heroHeading} />
          </h1>
          <div className={styles.roles}>
            <RoleText roles={profile.roles} />
          </div>
          <p className={styles.description}>{profile.heroDescription}</p>
          <a className="hero-linkedin" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon size={19}/> Connect on LinkedIn <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
        <div className={styles.imageCol}>
          {theme==="dark" ? <img className="night-photo" src={nightBot} alt="A little robot coding under a crescent moon"/> : <InteractiveCharacter pointer={pointer} />}
        </div>
      </div>
    </div>
  );
}

export default Hero;
