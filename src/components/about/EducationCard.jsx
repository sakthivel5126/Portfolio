import { GraduationCap } from 'lucide-react';
import styles from './EducationCard.module.css';

function EducationCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <div className={styles.icon}>
            <GraduationCap size={22} strokeWidth={1.75} />
          </div>
          <span className={styles.period}>{item.period}</span>
        </div>
        <div className={styles.body}>
          <h3 className={styles.degree}>{item.degree}</h3>
          <p className={styles.school}>{item.school}</p>
        </div>
      </div>

      {item.description && (
        <p className={styles.footer}>{item.description}</p>
      )}
    </article>
  );
}

export default EducationCard;
