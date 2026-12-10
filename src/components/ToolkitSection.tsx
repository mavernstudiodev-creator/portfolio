import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolio';
import { TexturedHeading } from './TexturedHeading';

gsap.registerPlugin(ScrollTrigger);

interface SpineEntry {
  index: string;
  name: string;
  category: string;
  note: string;
  bg: string;
  fg: string;
  heightPct: number;
}

const SPINE_PALETTE = [
  { bg: '#181412', fg: '#F6F0E4' },
  { bg: '#1E3A5F', fg: '#F6F0E4' },
  { bg: '#EFE8DA', fg: '#14110F' },
  { bg: '#EE3B16', fg: '#F6F0E4' },
  { bg: '#D49B27', fg: '#14110F' },
  { bg: '#2D4A3E', fg: '#F6F0E4' },
  { bg: '#8C2D19', fg: '#F6F0E4' },
];

const HEIGHT_VARIATIONS = [92, 98, 86, 95, 88, 96, 84, 94];

function buildSpines(): SpineEntry[] {
  const entries: SpineEntry[] = [];
  let counter = 1;
  portfolioData.toolkit.forEach((cat) => {
    cat.items.forEach((item) => {
      const pal = SPINE_PALETTE[(counter - 1) % SPINE_PALETTE.length];
      entries.push({
        index: String(counter).padStart(2, '0'),
        name: item,
        category: cat.title,
        note: cat.note,
        bg: pal.bg,
        fg: pal.fg,
        heightPct: HEIGHT_VARIATIONS[(counter - 1) % HEIGHT_VARIATIONS.length],
      });
      counter++;
    });
  });
  return entries;
}

const ALL_SPINES = buildSpines();

export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const activeSpine = activeIdx !== null ? ALL_SPINES[activeIdx] : null;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.book-spine', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.025,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bookshelf-stage',
          start: 'top 82%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="toolkit"
      ref={sectionRef}
      className="toolkit-section"
      data-surface="vermilion"
      aria-labelledby="toolkit-heading"
    >
      <div className="container">
        <div className="toolkit-paper-frame">
          <div className="toolkit-header">
            <div>
              <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
                06 / THE TOOLKIT SHELF
              </span>
              <div id="toolkit-heading" style={{ maxWidth: 480, marginTop: 4 }}>
                <TexturedHeading text="THE TOOLKIT SHELF" color="ink" fontSize={54} />
              </div>
            </div>
            <span className="eyebrow" style={{ color: 'var(--ink-soft)' }}>
              HOVER OR TAP ANY SPINE TO FLIP COVER
            </span>
          </div>

          {/* Interactive Book-Spine Shelf: resets to normal shelf when pointer leaves */}
          <div
            className="bookshelf-stage"
            role="tablist"
            aria-label="Toolkit technologies"
            onMouseLeave={() => setActiveIdx(null)}
          >
            {ALL_SPINES.map((spine, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <button
                  key={`${spine.category}-${spine.name}`}
                  type="button"
                  role="tab"
                  aria-selected={isOpen}
                  className={`book-spine ${isOpen ? 'is-open' : ''}`}
                  style={{
                    backgroundColor: spine.bg,
                    color: spine.fg,
                    height: isOpen ? '100%' : `${spine.heightPct}%`,
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx((prev) => (prev === idx ? null : idx))}
                >
                  {isOpen ? (
                    <div className="book-cover-open">
                      <div className="book-cover-top">
                        <span className="book-cover-num">{spine.index}</span>
                        <span className="book-cover-cat">{spine.category}</span>
                      </div>
                      <div className="book-cover-center">
                        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <rect x="4" y="4" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="2" opacity="0.45" />
                          <path d="M14 15L9 20L14 25M26 15L31 20L26 25M22 13L18 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <strong>{spine.name}</strong>
                      </div>
                      <p className="book-cover-note">{spine.note}</p>
                    </div>
                  ) : (
                    <div className="book-spine-closed">
                      <span className="book-spine-idx">{spine.index}</span>
                      <span className="book-spine-label">{spine.name}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* 3D Wooden/Sand Shelf Ledge */}
          <div className="bookshelf-ledge" aria-hidden="true" />

          {/* Live Selected Technology Caption Bar */}
          <div className="bookshelf-caption-bar">
            {activeSpine ? (
              <>
                <span className="journey-step-pill" style={{ background: 'var(--ink)', color: 'var(--cream)' }}>
                  {activeSpine.index}
                </span>
                <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
                  {activeSpine.category}
                </span>
                <strong style={{ fontSize: 16 }}>{activeSpine.name}</strong>
                <span style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>— {activeSpine.note}</span>
              </>
            ) : (
              <span style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>
                Hover or tap any spine on the shelf to inspect technologies I&apos;ve worked with or am exploring.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
