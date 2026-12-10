import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

export function ProgrammerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const [terminalActive, setTerminalActive] = useState(true);
  const data = portfolioData.illustrativeSections.programmer;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.prog-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });

      gsap.from('.prog-float-window', {
        y: 44,
        rotation: -3,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 40 },
          {
            y: -28,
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

      gsap.to('.prog-symbol-badge', {
        y: -12,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.22,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="programmer"
      ref={sectionRef}
      className="persona-chapter is-cream"
      data-surface="cream"
      aria-labelledby="programmer-heading"
    >
      <div className="container chapter-grid">
        <div className="chapter-content">
          <span className="eyebrow prog-reveal" style={{ color: 'var(--vermilion)' }}>
            {data.eyebrow}
          </span>
          <span className="script-note prog-reveal" style={{ fontSize: 26, color: 'var(--ink)', display: 'block', marginTop: 6 }}>
            {data.scriptNote}
          </span>

          <div id="programmer-heading" className="prog-reveal" style={{ marginTop: 8 }}>
            <TexturedHeading text={data.titleTop} color="vermilion" fontSize={84} />
            <TexturedHeading text={data.titleBottom} color="ink" fontSize={84} />
          </div>

          <h2 className="chapter-headline prog-reveal">{data.headline}</h2>
          <p className="chapter-desc prog-reveal">{data.description}</p>

          {/* Floating Code + Terminal Windows */}
          <div className="prog-windows-row">
            <div className="prog-float-window prog-code-win" data-interactive="true">
              <div className="win-bar">
                <span className="win-dots"><i /><i /><i /></span>
                <span>architecture.ts</span>
              </div>
              <pre className="win-code">
                {data.codeSnippet.map((line, i) => (
                  <code key={i}>{line}</code>
                ))}
              </pre>
            </div>

            <button
              type="button"
              className="prog-float-window prog-term-win"
              onClick={() => setTerminalActive((p) => !p)}
              aria-pressed={terminalActive}
            >
              <div className="win-bar">
                <Terminal size={13} />
                <span>{terminalActive ? 'terminal — active' : 'terminal — paused'}</span>
              </div>
              <div className="win-term-lines">
                {data.terminalLines.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </div>
            </button>
          </div>

          <div className="prog-symbols-row prog-reveal" aria-hidden="true">
            {data.symbols.map((sym) => (
              <span key={sym} className="prog-symbol-badge">
                {sym}
              </span>
            ))}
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
