import { useLayoutEffect } from 'react';
import { ArrowLeft, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CertificationCard from './CertificationCard';
import { certifications } from '../../data/certifications';
import styles from './CertificationsPage.module.css';

function CertificationsPage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Link to="/" state={{ scrollTo: 'credentials' }} className={styles.backLink}>
            <ArrowLeft size={18} />
            Back to portfolio
          </Link>
          <div className={styles.headingRow}>
            <span className={styles.icon}><Award size={24} /></span>
            <div>
              <p className={styles.eyebrow}>Credentials</p>
              <h1>All Certifications</h1>
              <p className={styles.subtitle}>A collection of completed learning milestones and professional credentials.</p>
            </div>
          </div>
        </motion.header>

        <motion.section
          className={styles.grid}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          aria-label="All certifications"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <CertificationCard cert={cert} />
            </motion.div>
          ))}
        </motion.section>
      </div>
    </main>
  );
}

export default CertificationsPage;
