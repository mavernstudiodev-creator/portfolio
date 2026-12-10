import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const milestones = portfolioData.journey;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current || !viewportRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 901px)': () => {
          const track = trackRef.current!;
          const viewport = viewportRef.current!;
          const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth + 80);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: () => `+=${Math.max(1400, getDistance() + 500)}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  milestones.length - 1,
                  Math.floor(self.progress * milestones.length)
                );
                setActiveStep(idx);
              },
            },
          });

          // First, continuous curvy white line draws across the middle
          if (activePathRef.current) {
            const length = activePathRef.current.getTotalLength();
            gsap.set(activePathRef.current, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(activePathRef.current, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: () => `+=${Math.max(1400, getDistance() + 500)}`,
                scrub: 0.7,
              },
            });
          }

          // After the line passes each node's x-position, its text writes in above/below the curve
          gsap.utils.toArray<HTMLElement>('.journey-stop').forEach((stop) => {
            const copy = stop.querySelector('.journey-stop-copy');
            const note = stop.querySelector('.journey-hand-note');
            if (copy) {
              gsap.fromTo(
                copy,
                { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' },
                {
                  opacity: 1,
                  y: 0,
                  clipPath: 'inset(0 0 0% 0)',
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: stop,
                    containerAnimation: tween,
                    start: 'left 68%',
                    end: 'left 42%',
                    scrub: true,
                  },
                }
              );
            }
            if (note) {
              gsap.fromTo(
                note,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: stop,
                    containerAnimation: tween,
                    start: 'left 60%',
                    end: 'left 38%',
                    scrub: true,
                  },
                }
              );
            }
          });

          return () => tween.kill();
        },
        '(max-width: 900px)': () => {
          gsap.from('.journey-stop', {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 82%',
            },
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [milestones.length]);

  // Line passes horizontally through the center (y=150) between above/below milestones
  const curveD =
    'M 40 150 C 220 95, 390 205, 580 150 C 770 95, 950 215, 1140 140 C 1270 85, 1340 245, 1255 235 C 1185 225, 1295 105, 1500 135 C 1710 165, 1890 215, 2100 150 C 2290 95, 2460 185, 2660 145';

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="journey-section"
      data-surface="vermilion"
      aria-labelledby="journey-heading"
    >
      <div className="container">
        <div className="journey-editorial-header">
          <span className="script-note" style={{ fontSize: 20, color: 'var(--cream)' }}>
            @rajtivari
          </span>
          <div id="journey-heading" style={{ maxWidth: 420 }}>
            <TexturedHeading text="THE JOURNEY SO FAR" color="cream" fontSize={44} />
          </div>
          <span className="script-note" style={{ fontSize: 19, color: 'var(--cream)' }}>
            {portfolioData.person.university} • CSE
          </span>
        </div>
      </div>

      <div ref={viewportRef} className="journey-track-viewport">
        <div ref={trackRef} className="journey-track-cardless">
          {/* Continuous center line passing between milestones */}
          <svg
            className="journey-winding-svg"
            viewBox="0 0 2720 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={curveD}
              fill="none"
              stroke="rgba(246, 240, 228, 0.28)"
              strokeWidth="2"
              strokeDasharray="5 7"
            />
            <path
              ref={activePathRef}
              d={curveD}
              fill="none"
              stroke="#F6F0E4"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {milestones.map((item, idx) => {
            const isActive = activeStep === idx;
            const isBelow = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className={`journey-stop ${isBelow ? 'is-below' : 'is-above'} ${isActive ? 'is-active' : ''}`}
              >
                {/* Center dot sitting directly ON the curvy white line */}
                <div className="journey-dot-anchor" aria-hidden="true">
                  <span className="journey-dot-core" />
                </div>

                {/* Milestone copy strictly ABOVE or BELOW the line */}
                <div className="journey-stop-copy">
                  <div className="journey-stop-head">
                    <span className="journey-step-pill">{item.step}</span>
                    <span className="journey-stop-eyebrow">{item.eyebrow}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                {/* Handwritten annotation on the opposite side of the line */}
                <span className="journey-hand-note">{item.annotation}</span>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className="journey-bottom-scrubber">
          <div className="journey-rail-steps">
            {milestones.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`journey-rail-btn ${activeStep === idx ? 'is-active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                {item.step} · {item.eyebrow}
              </button>
            ))}
          </div>
          <span className="eyebrow" style={{ color: 'rgba(246,240,228,0.85)' }}>
            SCROLL TO TRACE THE LINE →
          </span>
        </div>
      </div>
    </section>
  );
}
