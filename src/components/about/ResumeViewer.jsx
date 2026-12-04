import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Eye, X } from 'lucide-react';
import Button from '../ui/Button';
import ResumePreview from './ResumePreview';
import styles from './ResumeViewer.module.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

async function loadResumePages(resumePaths) {
  for (const resumePath of resumePaths) {
    const response = await fetch(resumePath);
    if (!response.ok) continue;

    if (/\.(png|jpe?g|webp)$/i.test(resumePath)) {
      return [resumePath];
    }

    const buffer = await response.arrayBuffer();
    const header = new TextDecoder().decode(buffer.slice(0, 4));
    if (!header.startsWith('%PDF')) continue;

    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
    const renderedPages = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 2.2 });
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d', { alpha: false });

      canvas.width = viewport.width;
      canvas.height = viewport.height;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';

      await page.render({ canvasContext: context, viewport }).promise;
      renderedPages.push(canvas.toDataURL('image/png'));
    }

    return renderedPages;
  }

  throw new Error('Resume file not found.');
}

function ResumeViewer({ resumePaths, label = 'View Resume' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [pages, setPages] = useState([]);
  const [useHtmlPreview, setUseHtmlPreview] = useState(false);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    if (!isOpen) return undefined;

    let cancelled = false;

    async function loadResume() {
      setLoading(true);
      setPages([]);
      setUseHtmlPreview(false);

      try {
        const renderedPages = await loadResumePages(resumePaths);
        if (!cancelled) setPages(renderedPages);
      } catch {
        if (!cancelled) setUseHtmlPreview(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadResume();

    return () => {
      cancelled = true;
      setPages([]);
      setUseHtmlPreview(false);
      setLoading(false);
    };
  }, [isOpen, resumePaths]);

  return (
    <>
      <Button type="button" size="lg" onClick={() => setIsOpen(true)}>
        <Eye size={18} /> {label}
      </Button>

      {isOpen && createPortal(
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setIsOpen(false)}
            aria-label="Close resume preview"
          >
            <X size={22} />
          </button>

          <div
            className={styles.viewerFrame}
            onClick={(event) => event.stopPropagation()}
          >
            {loading && <p className={styles.status}>Loading resume...</p>}
            {!loading && useHtmlPreview && <ResumePreview />}
            {!loading && !useHtmlPreview && pages.map((pageSrc, index) => (
              <img
                key={`resume-page-${index + 1}`}
                src={pageSrc}
                alt={`Resume page ${index + 1}`}
                className={styles.pageImage}
              />
            ))}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

export default ResumeViewer;
