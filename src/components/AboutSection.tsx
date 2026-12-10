import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FLOW_PAIRS = [
  { left: 'Curiosity', right: 'Prototype' },
  { left: 'Problems', right: 'Products' },
  { left: 'Ideas', right: 'Reality' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      });

      // Scroll-drawn circles, curved arrows, sparks, and wireframe strokes
      gsap.utils.toArray<SVGGeometryElement>('.about-draw').forEach((path, idx) => {
        const len = path.getTotalLength ? path.getTotalLength() : 260;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-diagram-stage',
            start: `top ${82 - idx * 3}%`,
            end: 'top 36%',
            scrub: 0.65,
          },
        });
      });

      // Staggered arrow & word transformation rows on scroll
      gsap.from('.about-flow-row', {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-flow-list',
          start: 'top 80%',
        },
      });

      gsap.from('.about-interest-pill', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-interests-compact',
          start: 'top 86%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      data-surface="cream"
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        {/* Left Column: Oversized Statement + Bio + Sapthagiri NPS Badge */}
        <div>
          <span className="eyebrow about-reveal" style={{ color: 'var(--vermilion)' }}>
            {portfolioData.about.eyebrow}
          </span>

          <div className="about-statement-lockup about-reveal">
            <h2 id="about-heading" className="about-mega-statement">
              I BUILD SOFTWARE TO SOLVE PROBLEMS I ACTUALLY FACE
              <span style={{ color: 'var(--vermilion)' }}>.</span>
            </h2>
            <svg
              className="about-headline-sparks"
              viewBox="0 0 60 54"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="about-draw"
                d="M12 36L24 12M28 42L48 20M34 50L54 44"
                stroke="#EE3B16"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="about-copy about-reveal">
            {portfolioData.about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="about-badge-card about-reveal">
            <GraduationCap size={26} style={{ color: 'var(--vermilion)', flexShrink: 0 }} />
            <div>
              <strong style={{ display: 'block', fontSize: 15 }}>
                {portfolioData.person.university}
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>
                {portfolioData.person.education}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Scroll-Drawn Circled Sketch Diagram + Arrow Flows + Interests */}
        <div className="about-right-col">
          <div className="about-diagram-stage" aria-hidden="true">
            <svg viewBox="0 0 460 270" fill="none" className="about-sketch-svg">
              {/* Circled "idea" */}
              <ellipse
                className="about-draw"
                cx="96"
                cy="42"
                rx="54"
                ry="24"
                transform="rotate(-8 96 42)"
                stroke="#EE3B16"
                strokeWidth="3"
              />
              <text
                x="96"
                y="49"
                textAnchor="middle"
                fill="#14110F"
                fontFamily="'Caveat', cursive"
                fontSize="28"
                fontWeight="700"
                transform="rotate(-6 96 42)"
              >
                idea
              </text>

              {/* Curved ink arrow: idea -> browser */}
              <path
                className="about-draw"
                d="M158 38 C184 36, 198 52, 198 72"
                stroke="#14110F"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                className="about-draw"
                d="M190 64 L198 74 L206 64"
                stroke="#14110F"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* "prototype" + vermilion curved arrow */}
              <text
                x="382"
                y="34"
                textAnchor="middle"
                fill="#14110F"
                fontFamily="'Caveat', cursive"
                fontSize="26"
                fontWeight="700"
                transform="rotate(-8 382 34)"
              >
                prototype
              </text>
              <path
                className="about-draw"
                d="M366 54 C364 86, 350 102, 326 106"
                stroke="#EE3B16"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                className="about-draw"
                d="M334 98 L324 106 L334 114"
                stroke="#EE3B16"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Tilted Sketch Browser Frame */}
              <g transform="rotate(-4 222 142)">
                <rect
                  className="about-draw"
                  x="130"
                  y="78"
                  width="186"
                  height="122"
                  rx="12"
                  fill="#FBF7EF"
                  stroke="#14110F"
                  strokeWidth="2.6"
                />
                <circle cx="148" cy="94" r="4" fill="#EE3B16" />
                <circle cx="160" cy="94" r="4" fill="#EE3B16" />
                <circle cx="172" cy="94" r="4" fill="#EE3B16" />
                <rect
                  className="about-draw"
                  x="146"
                  y="112"
                  width="74"
                  height="46"
                  rx="5"
                  stroke="#14110F"
                  strokeWidth="2"
                />
                <path
                  className="about-draw"
                  d="M150 150 L170 128 L186 144 L198 134 L216 150"
                  stroke="#14110F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="about-draw"
                  d="M234 118 H296 M234 132 H288 M234 146 H276"
                  stroke="#14110F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <rect className="about-draw" x="146" y="168" width="46" height="16" rx="4" stroke="#14110F" strokeWidth="1.8" />
                <rect className="about-draw" x="200" y="168" width="46" height="16" rx="4" stroke="#14110F" strokeWidth="1.8" />
                <rect className="about-draw" x="254" y="168" width="46" height="16" rx="4" stroke="#14110F" strokeWidth="1.8" />
              </g>

              {/* Left vermilion sparks */}
              <path
                className="about-draw"
                d="M78 148 L98 152 M82 164 L98 164 M84 180 L100 174"
                stroke="#EE3B16"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Curved arrow: browser -> ship */}
              <path
                className="about-draw"
                d="M276 206 C284 226, 296 234, 314 234"
                stroke="#14110F"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                className="about-draw"
                d="M306 226 L316 234 L306 242"
                stroke="#14110F"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Circled "ship" + sparks */}
              <ellipse
                className="about-draw"
                cx="372"
                cy="232"
                rx="46"
                ry="22"
                transform="rotate(-8 372 232)"
                stroke="#EE3B16"
                strokeWidth="3"
              />
              <text
                x="372"
                y="239"
                textAnchor="middle"
                fill="#14110F"
                fontFamily="'Caveat', cursive"
                fontSize="28"
                fontWeight="700"
                transform="rotate(-6 372 232)"
              >
                ship
              </text>
              <path
                className="about-draw"
                d="M398 188 L404 174 M412 194 L424 182 M420 206 L434 202"
                stroke="#EE3B16"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Animated Arrow Flow Rows: Curiosity -> Prototype, Problems -> Products, Ideas -> Reality */}
          <div className="about-flow-list">
            {FLOW_PAIRS.map((pair) => (
              <div key={pair.left} className="about-flow-row">
                <span className="about-flow-left">{pair.left}</span>
                <svg width="46" height="18" viewBox="0 0 46 18" fill="none" aria-hidden="true">
                  <path
                    className="about-draw"
                    d="M2 9 H40 M33 3 L42 9 L33 15"
                    stroke="#EE3B16"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <strong className="about-flow-right">{pair.right}</strong>
              </div>
            ))}
          </div>

          {/* Core Focus Areas */}
          <div className="about-interests-compact">
            {portfolioData.about.interests.map((item) => (
              <span key={item.title} className="about-interest-pill" title={item.detail}>
                {item.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
