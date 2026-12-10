import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !hasFinePointer || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    document.body.classList.add('cursor-enabled');

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as HTMLElement | null;
      const inVermilion = Boolean(target?.closest('[data-surface="vermilion"]'));
      const isInteractive = Boolean(target?.closest('a, button, [data-interactive="true"]'));

      cursor.classList.toggle('is-vermilion', inVermilion);
      cursor.classList.toggle('is-hover', isInteractive);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.body.classList.remove('cursor-enabled');
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-ring" />
    </div>
  );
}
