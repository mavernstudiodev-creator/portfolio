import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete,
      });

      tl.fromTo(
        dotRef.current,
        { scale: 0.4, opacity: 0 },
        { scale: 1.15, opacity: 1, duration: 0.35, ease: 'power3.out' }
      )
        .to(dotRef.current, { scale: 0.9, duration: 0.22, ease: 'power2.inOut' })
        .fromTo(
          labelRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
          0.15
        )
        .to(labelRef.current, { opacity: 0, y: -8, duration: 0.2 }, 0.72)
        .to(dotRef.current, { scale: 68, duration: 0.55, ease: 'power4.inOut' }, 0.75)
        .to(rootRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 1.12);
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <div ref={dotRef} className="preloader-dot" />
        <p ref={labelRef} className="preloader-label">
          Raj Tivari — Portfolio
        </p>
      </div>
    </div>
  );
}
