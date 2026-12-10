import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

export function ExplorerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const orbitRef = useRef<SVGSVGElement>(null);
  const data = portfolioData.illustrativeSections.explorer;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-reveal', {
        x: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });

      if (orbitRef.current) {
        gsap.to(orbitRef.current, {
          rotation: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: -26, scale: 0.96 },
          {
            y: 30,
            scale: 1.02,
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
      id="explorer"
      ref={sectionRef}
      className="persona-chapter is-vermilion"
      data-surface="vermilion"
      aria-labelledby="explorer-heading"
    >
      <div className="container chapter-grid is-inverted">
        <div className="chapter-portrait-layer">
          {/* Discovery orbital & wireframe SVG behind transparent Explorer portrait */}
          <svg
            ref={orbitRef}
            className="exp-orbit-svg"
            viewBox="0 0 420 420"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="210"
              cy="210"
              r="182"
              stroke="rgba(246, 240, 228, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="210"
              cy="210"
              rx="196"
              ry="72"
              transform="rotate(-22 210 210)"
              stroke="rgba(20, 17, 15, 0.45)"
              strokeWidth="2"
            />
            <circle cx="378" cy="144" r="9" fill="#F6F0E4" />
            <circle cx="46" cy="276" r="7" fill="#14110F" />
          </svg>
          <img
            ref={portraitRef}
            src={data.portraitUrl}
            alt={data.portraitAlt}
            className="chapter-portrait-img"
            width={540}
            height={780}
          />
        </div>

        <div className="chapter-content">
          <span className="eyebrow exp-reveal" style={{ color: 'var(--cream)' }}>
            {data.eyebrow}
          </span>
          <span className="script-note exp-reveal" style={{ fontSize: 26, color: 'var(--ink)', display: 'block', marginTop: 6 }}>
            {data.scriptNote}
          </span>

          <div id="explorer-heading" className="exp-reveal" style={{ marginTop: 8 }}>
            <TexturedHeading text={data.titleTop} color="cream" fontSize={84} />
            <TexturedHeading text={data.titleBottom} color="ink" fontSize={84} />
          </div>

          <h2 className="chapter-headline exp-reveal" style={{ color: 'var(--cream)' }}>
            {data.headline}
          </h2>
          <p className="chapter-desc exp-reveal" style={{ color: 'rgba(246, 240, 228, 0.92)' }}>
            {data.description}
          </p>

          <div className="exp-labs-list">
            {data.experiments.map((item) => (
              <div key={item.tag} className="exp-lab-row exp-reveal" data-interactive="true">
                <span className="exp-lab-tag">
                  <Compass size={13} /> {item.tag}
                </span>
                <span className="exp-lab-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
