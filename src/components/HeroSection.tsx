import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ChevronRight, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onHeaderVisible: (visible: boolean) => void;
  onNavigate: (href: string) => void;
}

export function HeroSection({ onHeaderVisible, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const tornFloorRef = useRef<HTMLDivElement>(null);
  const [scrollCueVisible, setScrollCueVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(dotRef.current, { autoAlpha: 0 });
        gsap.set([leftTextRef.current, rightTextRef.current, portraitRef.current, copyRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        });
        gsap.set(tornFloorRef.current, { yPercent: 0 });
        onHeaderVisible(true);
        return;
      }

      // Initial state at scroll = 0: ONLY the tiny centered vermilion dot on cream paper
      onHeaderVisible(false);
      gsap.set(dotRef.current, { scale: 1, opacity: 1, x: 0 });
      gsap.set([leftTextRef.current, rightTextRef.current], {
        opacity: 0,
        x: 0,
        y: 28,
        rotation: 0,
        scale: 0.85,
      });
      gsap.set(portraitRef.current, { opacity: 0, y: 80, scale: 0.88 });
      gsap.set([copyRef.current, '.hero-right-note'], { opacity: 0, y: 26 });
      gsap.set('.hero-doodle-stroke', { strokeDashoffset: 260, opacity: 0 });
      gsap.set(tornFloorRef.current, { yPercent: 100 });

      // 100% Scroll-driven opening choreography (ref_.mp4 00:00 -> 00:21)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=210%',
          pin: true,
          scrub: 0.55,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollCueVisible(p < 0.08);
            onHeaderVisible(p >= 0.48);
          },
        },
      });

      // 0.00 -> 0.18: Dot glides left-to-right as visual seed and vanishes
      tl.to(dotRef.current, { x: '-26vw', scale: 1.25, duration: 0.14, ease: 'power2.inOut' }, 0)
        .to(dotRef.current, { x: '24vw', scale: 0.35, opacity: 0, duration: 0.14, ease: 'power2.in' }, 0.12)
        // 0.14 -> 0.46: Textured SVG display typography emerges from scattered positions
        .to(
          leftTextRef.current,
          { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.3, ease: 'power3.out' },
          0.16
        )
        .to(
          rightTextRef.current,
          { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.3, ease: 'power3.out' },
          0.2
        )
        // 0.34 -> 0.62: Portrait rises into center + doodles draw
        .to(
          portraitRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power3.out' },
          0.34
        )
        .to(
          '.hero-doodle-stroke',
          { strokeDashoffset: 0, opacity: 1, duration: 0.25, stagger: 0.05 },
          0.42
        )
        // 0.48 -> 0.75: Copy, CTAs & Torn-Paper Vermilion Floor rise from bottom
        .to([copyRef.current, '.hero-right-note'], { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, 0.48)
        .to(tornFloorRef.current, { yPercent: 0, duration: 0.32, ease: 'power3.out' }, 0.54)
        // 0.85 -> 1.00: Brief hold so user can inspect & click CTAs before advancing
        .to({}, { duration: 0.16 });
    }, sectionRef);

    // Subtle pointer parallax on character & textured typography
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!hasFinePointer || !portraitRef.current) {
      return () => ctx.revert();
    }

    const pX = gsap.quickTo(portraitRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
    const pY = gsap.quickTo(portraitRef.current, 'y', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pX(nx * 12);
      pY(ny * 7);
    };

    const el = sectionRef.current;
    el.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      el.removeEventListener('mousemove', onMove);
      ctx.revert();
    };
  }, [onHeaderVisible]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-canvas"
      data-surface="cream"
      aria-label="Introduction"
    >
      {/* Initial Load: ONLY this single centered vermilion dot is visible */}
      <div className="intro-dot-stage" aria-hidden="true">
        <div ref={dotRef} className="intro-dot" />
      </div>

      {scrollCueVisible && (
        <div className="scroll-start-hint" aria-hidden="true">
          <ArrowDown size={13} /> Scroll to begin
        </div>
      )}

      {/* Scroll-revealed Hero Composition */}
      <div ref={stageRef} className="hero-letters-stage">
        <div className="hero-word-cluster">
          <div ref={leftTextRef} className="hero-textured-wrap">
            <span className="script-note" style={{ fontSize: 24, color: 'var(--ink)' }}>
              crafted by curiosity
            </span>
            <TexturedHeading text={portfolioData.person.firstName} color="vermilion" fontSize={122} />
          </div>

          <div ref={copyRef} className="hero-editorial-copy">
            <h1>{portfolioData.person.heroHeadline}</h1>
            <p>{portfolioData.person.heroSupport}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-ink"
                onClick={() => onNavigate('#projects')}
              >
                Explore Projects <ChevronRight size={17} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onNavigate('#contact')}
              >
                Contact Me
              </button>
            </div>

            <div className="hero-social-row">
              {portfolioData.contact.githubUrl && (
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-chip"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
              {portfolioData.contact.linkedinUrl && (
                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-chip"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="hero-center-portrait-slot">
          <svg className="hero-crown-svg" viewBox="0 0 80 54" fill="none" aria-hidden="true">
            <path
              className="hero-doodle-stroke"
              d="M10 46L6 16L25 30L40 8L55 30L74 16L70 46H10Z"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="260"
            />
          </svg>
          <img
            ref={portraitRef}
            src={portfolioData.person.portraitUrl}
            alt="Illustrated portrait of Raj Tivari wearing glasses and a dark hoodie"
            className="hero-portrait-img"
            width={650}
            height={520}
            fetchPriority="high"
          />
        </div>

        <div className="hero-right-doodles">
          <div ref={rightTextRef} className="hero-textured-wrap">
            <TexturedHeading text={portfolioData.person.lastName} color="vermilion" fontSize={122} />
          </div>

          <svg width="140" height="94" viewBox="0 0 180 120" fill="none" aria-hidden="true">
            <path
              className="hero-doodle-stroke"
              d="M36 22H144L138 82H30L36 22Z"
              stroke="var(--ink)"
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeDasharray="260"
            />
            <path
              className="hero-doodle-stroke"
              d="M18 96L30 82H138L154 96H18Z"
              stroke="var(--ink)"
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeDasharray="260"
            />
            <path
              className="hero-doodle-stroke"
              d="M66 44L54 52L66 60M108 44L120 52L108 60M92 40L82 64"
              stroke="var(--vermilion)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="260"
            />
          </svg>

          <p
            className="script-note hero-right-note"
            style={{ fontSize: 26, color: 'var(--ink)', textAlign: 'right', transform: 'rotate(-4deg)' }}
          >
            {portfolioData.person.university}
          </p>
        </div>
      </div>

      {/* Rising Torn-Paper Vermilion Floor */}
      <div ref={tornFloorRef} className="hero-torn-floor">
        <svg className="hero-torn-floor-svg" viewBox="0 0 1440 118" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,58 L78,34 L154,64 L232,28 L314,54 L394,22 L478,60 L562,26 L646,66 L728,30 L812,58 L896,24 L980,62 L1062,32 L1144,58 L1228,26 L1312,56 L1388,32 L1440,52 L1440,118 L0,118 Z"
            fill="var(--paper-ash)"
            opacity="0.72"
          />
          <path
            d="M0,68 L74,46 L148,74 L228,40 L310,66 L392,36 L474,70 L558,40 L642,76 L726,42 L810,68 L894,38 L978,72 L1060,44 L1142,68 L1226,40 L1310,66 L1386,44 L1440,64 L1440,118 L0,118 Z"
            fill="var(--vermilion)"
          />
        </svg>
        <div className="hero-torn-floor-band">
          {portfolioData.person.identities.map((idLabel, idx) => (
            <span key={idLabel} style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
              <span>{idLabel}</span>
              {idx < portfolioData.person.identities.length - 1 && (
                <span className="hero-floor-dot" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
