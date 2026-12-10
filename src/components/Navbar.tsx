import { useEffect, useState } from 'react';
import { FileText, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface NavbarProps {
  visible: boolean;
  onNavigate: (href: string) => void;
}

export function Navbar({ visible, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (resumeModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [resumeModalOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) setMenuOpen(false);
        if (resumeModalOpen) setResumeModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, resumeModalOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`site-header ${!visible ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''}`}
      >
        <nav className="nav-bar" aria-label="Primary navigation">
          <div className="nav-left-micro">
            <ul className="nav-links">
              {portfolioData.navLinks.slice(0, 7).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#hero"
            className="nav-signature-center"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="Raj Tivari Home"
          >
            <svg width="26" height="18" viewBox="0 0 42 28" fill="none" aria-hidden="true">
              <path
                d="M4 24V4H16C19.8 4 22 6.2 22 9.5C22 12.6 20 14.5 16.5 15L23 24M4 14.5H15.5M26 4H39M32.5 4V24"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="nav-signature-name">{portfolioData.person.name}</span>
          </a>

          <div className="nav-right-actions">
            <button
              type="button"
              className="nav-outlined-pill"
              onClick={() => setResumeModalOpen(true)}
            >
              <FileText size={13} /> Resume
            </button>
            <a
              href="#contact"
              className="nav-outlined-pill"
              onClick={(e) => handleLinkClick(e, '#contact')}
            >
              Connect
            </a>
            <button
              type="button"
              className="nav-burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-links">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              setResumeModalOpen(true);
            }}
            style={{
              textAlign: 'left',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 10vw, 64px)',
              lineHeight: 1,
              textTransform: 'uppercase',
              color: 'var(--vermilion)',
            }}
          >
            Resume
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
            {portfolioData.person.university}
          </span>
          <span style={{ fontSize: 13, opacity: 0.75 }}>{portfolioData.person.education}</span>
        </div>
      </div>

      {/* Resume "Soon / Still Updating" Modal (shown only upon click) */}
      {resumeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            background: 'rgba(20, 17, 15, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
          onClick={() => setResumeModalOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 440,
              background: 'var(--cream)',
              color: 'var(--ink)',
              border: '2px solid var(--ink)',
              borderRadius: 22,
              padding: 28,
              boxShadow: '10px 10px 0 var(--vermilion)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow" style={{ color: 'var(--vermilion)' }}>
                RESUME / CV
              </span>
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                style={{
                  fontWeight: 800,
                  fontSize: 13,
                  padding: '4px 10px',
                  border: '1px solid var(--ink)',
                  borderRadius: 999,
                }}
              >
                Close
              </button>
            </div>

            <h3
              id="resume-dialog-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 28,
                marginTop: 12,
                lineHeight: 1.05,
              }}
            >
              STILL UPDATING — COMING SOON.
            </h3>
            <p style={{ marginTop: 10, fontSize: 14.5, color: 'var(--ink-soft)' }}>
              My resume is currently being updated with latest coursework and builds. In the meantime, you can explore my work or reach out directly:
            </p>

            <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {portfolioData.contact.githubUrl && (
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink"
                  style={{ padding: '10px 16px', fontSize: 13 }}
                >
                  <Github size={14} /> GitHub
                </a>
              )}
              {portfolioData.contact.linkedinUrl && (
                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ padding: '10px 16px', fontSize: 13 }}
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
              {portfolioData.contact.email && (
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="btn-outline"
                  style={{ padding: '10px 16px', fontSize: 13 }}
                >
                  <Mail size={14} /> Email
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
