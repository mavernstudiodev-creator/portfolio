import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Github,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { portfolioData, ProjectEntry } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function ProjectVisualPreview({ project }: { project: ProjectEntry }) {
  if (project.visualTheme === 'docswift') {
    return (
      <div className="project-preview docswift" aria-hidden="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
            DOCSWIFT // BROWSER ENGINE
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(246, 240, 228, 0.12)',
            }}
          >
            CLIENT-SIDE PRIVACY
          </span>
        </div>

        {/* Custom illustrated PDF utility workspace */}
        <svg viewBox="0 0 380 185" fill="none" style={{ width: '100%', marginBlock: 14 }}>
          <rect x="8" y="12" width="112" height="156" rx="12" fill="#2A231F" stroke="#F6F0E4" strokeOpacity="0.28" />
          <rect x="22" y="28" width="52" height="10" rx="5" fill="#EE3B16" />
          <rect x="22" y="50" width="84" height="8" rx="4" fill="#F6F0E4" fillOpacity="0.35" />
          <rect x="22" y="66" width="70" height="8" rx="4" fill="#F6F0E4" fillOpacity="0.22" />
          <rect x="22" y="88" width="84" height="62" rx="8" fill="#14110F" stroke="#EE3B16" strokeDasharray="4 4" />
          <path d="M54 119L64 109L74 119M64 109V131" stroke="#EE3B16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M132 92H164" stroke="#EE3B16" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M156 85L165 92L156 99" stroke="#EE3B16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="176" y="22" width="194" height="138" rx="14" fill="#F6F0E4" />
          <rect x="194" y="38" width="90" height="12" rx="6" fill="#14110F" />
          <rect x="194" y="62" width="156" height="22" rx="6" fill="#EAE1D0" />
          <rect x="202" y="69" width="68" height="8" rx="4" fill="#EE3B16" />
          <rect x="194" y="94" width="74" height="48" rx="8" fill="#14110F" />
          <text x="206" y="122" fill="#F6F0E4" fontSize="11" fontWeight="700">MERGE</text>
          <rect x="276" y="94" width="74" height="48" rx="8" fill="#EE3B16" />
          <text x="285" y="122" fill="#F6F0E4" fontSize="11" fontWeight="700">COMPRESS</text>
        </svg>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
          <span style={{ opacity: 0.78 }}>Merge · Split · Compress · Convert</span>
          <FileText size={16} style={{ color: 'var(--vermilion)' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview citeverify" aria-hidden="true">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="eyebrow" style={{ color: 'var(--ink)' }}>
          CITEVERIFY // RESEARCH PIPELINE
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'var(--vermilion)',
            color: 'var(--cream)',
          }}
        >
          TOP 25 / 160 TEAMS
        </span>
      </div>

      {/* Custom illustrated scientific verification flow */}
      <svg viewBox="0 0 380 185" fill="none" style={{ width: '100%', marginBlock: 14 }}>
        <rect x="10" y="16" width="154" height="152" rx="12" fill="#FBF7EF" stroke="#14110F" strokeWidth="1.5" />
        <rect x="24" y="34" width="84" height="10" rx="5" fill="#14110F" />
        <rect x="24" y="54" width="124" height="8" rx="4" fill="#14110F" fillOpacity="0.2" />
        <rect x="24" y="70" width="110" height="8" rx="4" fill="#14110F" fillOpacity="0.2" />
        <rect x="24" y="90" width="124" height="24" rx="6" fill="#EE3B16" fillOpacity="0.16" stroke="#EE3B16" />
        <rect x="32" y="99" width="86" height="6" rx="3" fill="#EE3B16" />
        <rect x="24" y="124" width="116" height="8" rx="4" fill="#14110F" fillOpacity="0.2" />

        <path d="M174 92H206" stroke="#14110F" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M198 85L207 92L198 99" stroke="#14110F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="216" y="16" width="154" height="152" rx="12" fill="#14110F" />
        <rect x="232" y="32" width="102" height="10" rx="5" fill="#EE3B16" />
        <rect x="232" y="54" width="122" height="32" rx="8" fill="#25201D" />
        <circle cx="246" cy="70" r="6" fill="#EE3B16" />
        <rect x="260" y="66" width="76" height="8" rx="4" fill="#F6F0E4" fillOpacity="0.8" />
        <rect x="232" y="96" width="122" height="24" rx="8" fill="#25201D" />
        <rect x="242" y="105" width="96" height="6" rx="3" fill="#F6F0E4" fillOpacity="0.55" />
        <rect x="232" y="130" width="84" height="22" rx="11" fill="#EE3B16" />
        <text x="246" y="145" fill="#F6F0E4" fontSize="10" fontWeight="700">AUDIT EXPORT</text>
      </svg>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
        <span style={{ fontWeight: 600 }}>Extraction · Evidence · Audit</span>
        <ShieldCheck size={16} style={{ color: 'var(--vermilion)' }} />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-showcase', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-list',
          start: 'top 80%',
        },
      });

      gsap.utils.toArray<HTMLElement>('.project-preview').forEach((preview) => {
        gsap.fromTo(
          preview,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: preview.closest('.project-showcase'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-section"
      data-surface="cream"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
              05 / SELECTED BUILDS
            </span>
            <h2 id="projects-heading" className="projects-title">
              THINGS I&apos;VE <span className="serif-accent" style={{ textTransform: 'none' }}>Built.</span>
            </h2>
          </div>
          <p style={{ maxWidth: '38ch', fontSize: 15, color: 'var(--ink-soft)' }}>
            Practical applications built independently and in team environments — focused on real browser utility and clean integration.
          </p>
        </div>

        <div className="projects-list">
          {portfolioData.projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const visibleFeatures = isExpanded ? project.features : project.features.slice(0, 4);

            return (
              <article
                key={project.id}
                className={`project-showcase ${index % 2 === 1 ? 'is-reversed' : ''}`}
                data-interactive="true"
              >
                <div>
                  <div className="project-meta-row">
                    <span className="project-num">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                    {project.achievement && (
                      <span className="project-achievement">
                        <Award size={13} /> {project.achievement}
                      </span>
                    )}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-desc">{project.description}</p>

                  {project.role && (
                    <p style={{ marginTop: 12, fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>
                      Role: <span style={{ fontWeight: 500, color: 'var(--ink-soft)' }}>{project.role}</span>
                    </p>
                  )}

                  <div className="project-details-grid">
                    {visibleFeatures.map((feat) => (
                      <div key={feat} className="project-feature-item">
                        <Check size={15} style={{ color: 'var(--vermilion)', flexShrink: 0, marginTop: 2 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {project.features.length > 4 && (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      style={{
                        marginTop: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 13,
                        fontWeight: 700,
                        color: 'var(--vermilion)',
                      }}
                    >
                      {isExpanded ? (
                        <>
                          Show fewer capabilities <ChevronUp size={15} />
                        </>
                      ) : (
                        <>
                          View all {project.features.length} capabilities <ChevronDown size={15} />
                        </>
                      )}
                    </button>
                  )}

                  <div className="project-stack" aria-label={`${project.title} technology stack`}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ink"
                      >
                        Live Frontend Demo <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <span
                        className="stack-chip"
                        style={{ padding: '10px 16px', borderRadius: 999 }}
                      >
                        Status: {project.status}
                      </span>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                      >
                        <Github size={16} /> GitHub Repo
                      </a>
                    )}
                  </div>

                  {project.liveNote && (
                    <p className="project-note">
                      <Info size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                      {project.liveNote}
                    </p>
                  )}
                </div>

                <ProjectVisualPreview project={project} />
              </article>
            );
          })}
        </div>

        <div className="project-extensible-note">
          <span>
            <strong>Modular Project Showcase:</strong> Currently displaying DocSwift and CiteVerify. New projects can be appended directly in <code>src/data/portfolio.ts</code>.
          </span>
          <span className="script-note" style={{ fontSize: 22, color: 'var(--vermilion)' }}>
            more builds in progress...
          </span>
        </div>
      </div>
    </section>
  );
}
