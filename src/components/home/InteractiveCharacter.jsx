import bodyTypingImg from '../../assets/character/body_typing_base.png';
import headFullImg from '../../assets/character/head_full_sclera.png';
import foregroundOccluderImg from '../../assets/character/foreground_occluder.png';
import rightHandImg from '../../assets/character/right_hand_typing.png';
import irisLeftImg from '../../assets/character/iris_left.png';
import irisRightImg from '../../assets/character/iris_right.png';
import styles from './InteractiveCharacter.module.css';

function InteractiveCharacter({ pointer }) {
  const headX = pointer.x * 3;
  const headY = pointer.y * 2;
  const irisX = pointer.x * 3;
  const irisY = pointer.y * 1.5;

  return (
    <div className={styles.wrapper}>
      <div className={styles.stage}>
        <img
          data-avatar-base="" src={bodyTypingImg}
          alt="Illustrated character working on a laptop at a desk"
          className={styles.layer}
          draggable={false}
        />

        <svg
          viewBox="0 0 1024 938"
          className={styles.headSvg}
          aria-hidden="true"
          style={{
            '--head-x': `${headX}px`,
            '--head-y': `${headY}px`,
            '--head-rotate-x': `${pointer.y * -1.5}deg`,
            '--head-rotate-y': `${pointer.x * 2}deg`,
          }}
        >
          <image href={headFullImg} x="0" y="0" width="1024" height="938" />
          <image href={irisLeftImg} x={494 + irisX} y={239 + irisY} width="18" height="18" />
          <image href={irisRightImg} x={530 + irisX} y={239 + irisY} width="18" height="18" />
          <image href={foregroundOccluderImg} x="0" y="0" width="1024" height="938" />
          <g className={styles.glasses} aria-hidden="true">
            <rect x="490" y="239" width="26" height="20" rx="9" />
            <rect x="526" y="239" width="26" height="20" rx="9" />
            <path d="M516 249h10" />
            <path d="M490 245l-7-2M552 245l7-2" />
          </g>
        </svg>
        <img
          src={rightHandImg}
          alt=""
          aria-hidden="true"
          className={`${styles.layer} ${styles.rightHand}`}
          draggable={false}
        />
      </div>
    </div>
  );
}

export default InteractiveCharacter;
