import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

export function CreatorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const data = portfolioData.illustrativeSections.creator;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cre-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });

      gsap.from('.cre-sketch-stroke', {
        strokeDashoffset: 320,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { x: 24, y: 34 },
          {
            x: -10,
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="creator"
      ref={sectionRef}
      className="persona-chapter is-cream"
      data-surface="cream"
      aria-labelledby="creator-heading"
    >
      <div className="container chapter-grid">
        <div className="chapter-content">
          <span className="eyebrow cre-reveal" style={{ color: 'var(--vermilion)' }}>
            {data.eyebrow}
          </span>
          <span className="script-note cre-reveal" style={{ fontSize: 26, color: 'var(--ink)', display: 'block', marginTop: 6 }}>
            {data.scriptNote}
          </span>

          <div id="creator-heading" className="cre-reveal" style={{ marginTop: 8 }}>
            <TexturedHeading text={data.titleTop} color="vermilion" fontSize={84} />
            <TexturedHeading text={data.titleBottom} color="ink" fontSize={84} />
          </div>

          <h2 className="chapter-headline cre-reveal">{data.headline}</h2>
          <p className="chapter-desc cre-reveal">{data.description}</p>

          {/* Sketchbook wireframe + interactive color palette swatch */}
          <div className="cre-studio-row cre-reveal">
            <svg className="cre-sketchpad-svg" viewBox="0 0 220 120" fill="none" aria-hidden="true">
              <rect
                className="cre-sketch-stroke"
                x="8"
                y="8"
                width="204"
                height="104"
                rx="12"
                stroke="#14110F"
                strokeWidth="2"
                strokeDasharray="320"
              />
              <rect
                className="cre-sketch-stroke"
                x="24"
                y="24"
                width="74"
                height="72"
                rx="6"
                stroke="#EE3B16"
                strokeWidth="2"
                strokeDasharray="320"
              />
              <path
                className="cre-sketch-stroke"
                d="M114 34H192M114 52H178M114 76H164"
                stroke="#14110F"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="320"
              />
            </svg>

            <div className="cre-palette-box">
              <span className="eyebrow" style={{ color: 'var(--ink-soft)' }}>
                <Sparkles size={12} /> DESIGN PALETTE
              </span>
              <div className="cre-swatches">
                {data.paletteSwatches.map((hex, idx) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select palette color ${hex}`}
                    className={`cre-swatch ${selectedSwatch === idx ? 'is-active' : ''}`}
                    style={{ backgroundColor: hex }}
                    onClick={() => setSelectedSwatch(idx)}
                  />
                ))}
              </div>
              <div className="cre-principles">
                {data.principles.map((p) => (
                  <span key={p} className="stack-chip">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="chapter-portrait-layer">
          <img
            ref={portraitRef}
            src={data.portraitUrl}
            alt={data.portraitAlt}
            className="chapter-portrait-img"
            width={540}
            height={780}
          />
        </div>
      </div>
    </section>
  );
}
