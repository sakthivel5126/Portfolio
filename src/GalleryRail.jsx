import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export default function GalleryRail({ label, children }) {
  const rail = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const target = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = rail.current;
    let current;
    function sync() {
      // The phone layout snaps a single, equally spaced slide to the center.
      const first = el.firstElementChild;
      if (first) {
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        const stride = parseFloat(getComputedStyle(first).width) + gap;
        // Clamp overscroll (including iOS rubber-banding) and handle a hidden rail.
        const left = Math.max(0, Math.min(el.scrollLeft, el.scrollWidth - el.clientWidth));
        const index = stride > 0 ? Math.round(left / stride) : 0;
        const next = el.children[Math.max(0, Math.min(index, el.children.length - 1))];
        if (next !== current) {
          current?.removeAttribute('data-current');
          next?.setAttribute('data-current', '');
          current = next;
        }
      }
      const start = el.scrollLeft <= 1;
      const end = el.scrollWidth - el.clientWidth - el.scrollLeft <= 1;
      if (target.current !== null && Math.abs(el.scrollLeft - target.current) < 1) target.current = null;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });
    }
    const observer = new ResizeObserver(() => { target.current = null; sync(); });
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener('scroll', sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', sync);
      current?.removeAttribute('data-current');
    };
  }, []);

  function move(delta) {
    const el = rail.current;
    const first = el.firstElementChild;
    if (!first) return;
    const step = parseFloat(getComputedStyle(first).width) + (parseFloat(getComputedStyle(el).columnGap) || 0);
    if (!(step > 0)) return;
    const index = Math.round((target.current ?? el.scrollLeft) / step);
    const left = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, (index + delta) * step));
    target.current = left;
    el.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' });
  }

  function startDrag(e) {
    moved.current = false;
    target.current = null;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  }
  function onDrag(e) {
    if (!drag.current || !(e.buttons & 1)) return;
    const dx = drag.current.x - e.clientX;
    if (!moved.current && Math.abs(dx) < 5) return;
    const el = e.currentTarget;
    if (!moved.current) {
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = 'true';
      moved.current = true;
    }
    el.scrollLeft = drag.current.left + dx;
  }
  function release(e) {
    drag.current = null;
    if (!e.currentTarget.dataset.dragging) return;
    delete e.currentTarget.dataset.dragging;
    move(0);
  }

  return <div className="gallery" role="region" aria-roledescription="carousel" aria-label={label}>
    <div ref={rail} className="gallery-track" tabIndex={0} aria-label={label + ' slides'}
      onPointerDown={startDrag} onPointerMove={onDrag} onPointerUp={release} onPointerCancel={release}
      onWheel={() => { target.current = null; }}
      onDragStart={e => e.preventDefault()}
      onClickCapture={e => { if (moved.current && e.detail) { e.preventDefault(); e.stopPropagation(); } }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          move(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}>{children}</div>
    {!(edges.start && edges.end) && <>
      <button className="gallery-arrow previous" disabled={edges.start} aria-label={'Previous ' + label} onClick={() => move(-1)}><ChevronLeft/></button>
      <button className="gallery-arrow next" disabled={edges.end} aria-label={'Next ' + label} onClick={() => move(1)}><ChevronRight/></button>
    </>}
  </div>;
}

