import { useLayoutEffect } from 'react';
import { ArrowLeft, BriefcaseBusiness } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../../data/projects';
import ProjectCard from './ProjectCard';
import styles from '../about/CertificationsPage.module.css';

function ProjectsPage() {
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
          <Link to="/" state={{ scrollTo: 'projects' }} className={styles.backLink}>
            <ArrowLeft size={18} />
            Back to portfolio
          </Link>
          <div className={styles.headingRow}>
            <span className={styles.icon}><BriefcaseBusiness size={24} /></span>
            <div>
              <p className={styles.eyebrow}>Work</p>
              <h1>All Projects</h1>
              <p className={styles.subtitle}>A selection of applications, experiments, and systems built across web, AI, and software development.</p>
            </div>
          </div>
        </motion.header>

        <motion.section
          className={styles.grid}
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          aria-label="All projects"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.section>
      </div>
    </main>
  );
}

export default ProjectsPage;
