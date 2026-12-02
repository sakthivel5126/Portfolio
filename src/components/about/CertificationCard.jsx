import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, X } from 'lucide-react';
import styles from './CertificationCard.module.css';

function CertificationCard({ cert }) {
  const [isOpen, setIsOpen] = useState(false);
  const isPdf = cert.file?.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <article className={styles.card}>
        <div className={styles.header}>
          <div className={styles.icon}><Award size={22} /></div>
          <div>
            <h3 className={styles.title}>{cert.name}</h3>
            <p className={styles.issuer}>{cert.issuer}</p>
            <span className={styles.year}>{cert.year}</span>
          </div>
        </div>

        {cert.file && (
          <button
            type="button"
            className={styles.viewButton}
            onClick={() => setIsOpen(true)}
          >
            View certificate
          </button>
        )}
      </article>

      {isOpen && createPortal(
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.name} certificate`}
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setIsOpen(false)}
            aria-label="Close certificate preview"
          >
            <X size={22} />
          </button>

          <div
            className={styles.imageFrame}
            onClick={(event) => event.stopPropagation()}
          >
            {isPdf ? (
              <iframe
                src={cert.file}
                title={`${cert.name} certificate from ${cert.issuer}`}
                className={styles.certificatePdf}
              />
            ) : (
              <img
                src={cert.file}
                alt={`${cert.name} certificate from ${cert.issuer}`}
                className={styles.certificateImage}
              />
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

export default CertificationCard;
