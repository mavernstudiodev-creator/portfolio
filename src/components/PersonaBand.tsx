import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

export function PersonaBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const sweepRef = useRef<SVGSVGElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const beats = portfolioData.personaBeats;
  const activeBeat = beats[activeIndex] ?? beats[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 901px)': () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=235%',
            pin: true,
            scrub: 0.4,
            onUpdate: (self) => {
              const next = Math.min(
                beats.length - 1,
                Math.floor(self.progress * beats.length)
              );
              setActiveIndex(next);
            },
          });

          if (sweepRef.current) {
            gsap.fromTo(
              sweepRef.current,
              { xPercent: -5 },
              {
                xPercent: 5,
                ease: 'none',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top top',
                  end: '+=235%',
                  scrub: 0.8,
                },
              }
            );
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [beats.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.persona-word-layer',
        { y: 20, opacity: 0.15, clipPath: 'inset(0 0 22% 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.45, ease: 'power3.out' }
      );
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 24, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const isVermilion = activeBeat.surface === 'vermilion';

  return (
    <section
      id="identity"
      ref={sectionRef}
      className={`persona-band ${isVermilion ? 'is-vermilion' : ''}`}
      data-surface={isVermilion ? 'vermilion' : 'cream'}
      aria-label="Identity in Motion"
    >
      <div className="container persona-shell">
        <div className="persona-header">
          <span className="eyebrow">00 / IDENTITY IN MOTION</span>
          <span className="eyebrow">
            0{activeIndex + 1} — 0{beats.length}
          </span>
        </div>

        {/* Balanced 2-Column Split: Left Typography + Right Full Character Portrait */}
        <div className="persona-split-stage" ref={stageRef}>
          <div className="persona-left-col">
            <span className="persona-script-above">{activeBeat.eyebrow}</span>

            <div className="persona-word-layer" aria-hidden="true">
              <div className="persona-textured-row">
                <TexturedHeading
                  text={activeBeat.wordTop}
                  color={isVermilion ? 'cream' : 'vermilion'}
                  fontSize={98}
                />
              </div>
              <div className="persona-textured-row">
                <TexturedHeading
                  text={activeBeat.wordBottom}
                  color={isVermilion ? 'cream' : 'vermilion'}
                  fontSize={98}
                />
              </div>
            </div>

            <h2 className="sr-only">
              {activeBeat.wordTop} {activeBeat.wordBottom}
            </h2>

            <div className="persona-ticker" aria-label="Core focuses">
              {activeBeat.tags.map((tag, idx) => (
                <span key={tag} style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
                  <span>{tag}</span>
                  {idx < activeBeat.tags.length - 1 && (
                    <span className="persona-ticker-dot" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>

            <div className="persona-controls" role="tablist" aria-label="Identity chapters">
              {beats.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`persona-tab ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {beat.wordTop}
                </button>
              ))}
            </div>
          </div>

          <div className="persona-right-character">
            <img
              ref={portraitRef}
              src={activeBeat.portraitUrl}
              alt={activeBeat.portraitAlt}
              className="persona-character-img"
              width={460}
              height={580}
            />
          </div>
        </div>
      </div>

      {/* Animated torn-paper edge sweep along bottom of Identity stage */}
      <svg
        ref={sweepRef}
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-5%',
          bottom: 0,
          width: '110%',
          height: 36,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M0,26 L90,10 L175,30 L268,12 L360,32 L456,14 L548,28 L642,8 L740,30 L832,12 L928,32 L1022,10 L1116,28 L1212,14 L1312,30 L1440,14 L1440,52 L0,52 Z"
          fill={isVermilion ? 'var(--cream)' : 'var(--vermilion)'}
          opacity="0.3"
        />
      </svg>
    </section>
  );
}
