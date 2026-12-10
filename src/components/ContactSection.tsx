import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gadgetRef = useRef<HTMLDivElement>(null);
  const dragStartYRef = useRef<number | null>(null);
  const [plugged, setPlugged] = useState(false);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [messageDraft, setMessageDraft] = useState({ name: '', email: '', note: '' });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const configuredEmail = portfolioData.contact.email;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !gadgetRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gadgetRef.current, {
        y: 64,
        scale: 0.94,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePlugPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartYRef.current = e.clientY;
  };

  const handlePlugPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = e.clientY - dragStartYRef.current;
    dragStartYRef.current = null;
    if (!plugged && deltaY < -14) {
      setPlugged(true);
    } else if (plugged && deltaY > 14) {
      setPlugged(false);
    }
  };

  const handleCopyEmail = async () => {
    if (!configuredEmail) return;
    try {
      await navigator.clipboard.writeText(configuredEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (configuredEmail) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${messageDraft.name || 'Visitor'}`);
      const body = encodeURIComponent(`${messageDraft.note}\n\nReply to: ${messageDraft.email}`);
      window.location.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
    } else {
      setSubmittedNotice(true);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-section"
      data-surface="vermilion"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-layout">
          {/* Left Column: Direct Contact Links */}
          <div>
            <span className="eyebrow" style={{ color: 'var(--cream)' }}>
              07 / GET IN TOUCH
            </span>
            <h2 id="contact-heading" className="contact-heading" style={{ marginTop: 10 }}>
              LET&apos;S BUILD <span className="serif-accent" style={{ color: 'var(--cream)', textTransform: 'none' }}>Something</span> GREAT.
            </h2>
            <p className="contact-sub">{portfolioData.contact.note}</p>

            <div className="contact-links-list">
              {configuredEmail && (
                <div className="contact-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Mail size={18} />
                    <div>
                      <small style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.12em', opacity: 0.78 }}>
                        EMAIL
                      </small>
                      <strong style={{ fontSize: 15 }}>{configuredEmail}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '6px 12px',
                      borderRadius: 999,
                      background: 'var(--cream)',
                      color: 'var(--ink)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}

              {portfolioData.contact.githubUrl && (
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Github size={18} />
                    <div>
                      <small style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.12em', opacity: 0.78 }}>
                        GITHUB
                      </small>
                      <strong style={{ fontSize: 15 }}>{portfolioData.contact.githubHandle}</strong>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Open ↗</span>
                </a>
              )}

              {portfolioData.contact.linkedinUrl && (
                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Linkedin size={18} />
                    <div>
                      <small style={{ display: 'block', fontSize: 10.5, letterSpacing: '0.12em', opacity: 0.78 }}>
                        LINKEDIN
                      </small>
                      <strong style={{ fontSize: 15 }}>Connect on LinkedIn</strong>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Open ↗</span>
                </a>
              )}
            </div>

            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                className="btn-ink"
                onClick={() => {
                  setSubmittedNotice(false);
                  setModalOpen(true);
                }}
              >
                <Send size={15} /> Contact Me
              </button>
            </div>
          </div>

          {/* Right Column: Realistic Vermilion Handheld Device + USB-C Plug (media_1796911553206_2315b7f5.jpg) */}
          <div className="contact-gadget-wrap" ref={gadgetRef}>
            <span className="script-note" style={{ fontSize: 36, color: 'var(--cream)', marginBottom: 14 }}>
              Get in touch
            </span>

            <div className="hw-device" data-interactive="true">
              {/* Side physical rotary encoder & buttons */}
              <div className="hw-side-knob" aria-hidden="true" />
              <div className="hw-side-btns" aria-hidden="true">
                <span /><span />
              </div>

              {/* Recessed glass screen with multi-color waveform */}
              <div className="hw-screen">
                <div className="hw-screen-status">
                  <span>RT-CONNECT</span>
                  <span style={{ color: plugged ? '#4ADE80' : '#EE3B16', fontWeight: 800 }}>
                    {plugged ? '● CONNECTED' : '○ STANDBY'}
                  </span>
                </div>

                {plugged ? (
                  <div className="hw-screen-connected">
                    <div className="hw-wave-lines" aria-hidden="true">
                      <span className="hw-wave w1" />
                      <span className="hw-wave w2" />
                      <span className="hw-wave w3" />
                    </div>
                    <p className="script-note" style={{ fontSize: 28, color: 'var(--cream)' }}>
                      {portfolioData.person.name}
                    </p>
                    <p style={{ fontSize: 12, opacity: 0.85 }}>{portfolioData.person.university}</p>
                    <div className="hw-screen-chip">
                      <span>{configuredEmail ?? portfolioData.contact.githubHandle}</span>
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        style={{ color: 'var(--cream)', fontWeight: 700, textDecoration: 'underline' }}
                      >
                        Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="hw-screen-idle">
                    <p style={{ fontSize: 14, fontWeight: 700 }}>USB-C Port Ready</p>
                    <p style={{ fontSize: 12, opacity: 0.65, marginTop: 4 }}>
                      Plug in the Type-C cable below to connect
                    </p>
                  </div>
                )}
              </div>

              {/* Physical social icon buttons + speaker grille + jog wheel */}
              <div className="hw-faceplate-row">
                <div className="hw-left-cluster">
                  <div className="hw-round-btns">
                    {portfolioData.contact.githubUrl && (
                      <a
                        href={portfolioData.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="hw-round-btn"
                      >
                        <Github size={14} />
                      </a>
                    )}
                    {portfolioData.contact.linkedinUrl && (
                      <a
                        href={portfolioData.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="hw-round-btn"
                      >
                        <Linkedin size={14} />
                      </a>
                    )}
                    <button
                      type="button"
                      aria-label="Open contact form"
                      className="hw-round-btn"
                      onClick={() => setModalOpen(true)}
                    >
                      <Mail size={14} />
                    </button>
                  </div>
                  <div className="hw-speaker-grille" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>

                <div className="hw-jog-dial" aria-hidden="true" />
              </div>

              {/* Bottom recessed USB-C receptacle port */}
              <div className="hw-usbc-port" aria-hidden="true">
                <span className="hw-usbc-slot" />
              </div>
            </div>

            {/* Realistic Molded USB-C Plug + Ribbed Strain Relief + Braided Wire */}
            <div className={`usbc-assembly ${plugged ? 'is-plugged' : ''}`}>
              <div className="usbc-metal-tip" aria-hidden="true">
                <span className="usbc-tongue" />
              </div>
              <div className="usbc-molded-hood" aria-hidden="true">
                <span className="usbc-hood-dot" />
              </div>
              <div className="usbc-strain-relief" aria-hidden="true">
                <span /><span /><span />
              </div>
              <div className="usbc-braided-wire" aria-hidden="true" />

              <button
                type="button"
                className="gadget-plug-btn"
                onClick={() => setPlugged((prev) => !prev)}
                onPointerDown={handlePlugPointerDown}
                onPointerUp={handlePlugPointerUp}
                aria-pressed={plugged}
              >
                {plugged ? 'unplug cable' : 'plug in cable'}
              </button>
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <span>
            {portfolioData.person.name} — {portfolioData.person.university}
          </span>
          <span>Built with React, TypeScript, Vite, Lenis &amp; GSAP</span>
        </footer>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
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
          onClick={() => setModalOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 460,
              background: 'var(--cream)',
              color: 'var(--ink)',
              border: '2px solid var(--ink)',
              borderRadius: 22,
              padding: 28,
              boxShadow: '10px 10px 0 var(--ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 id="contact-dialog-title" style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>
                CONTACT RAJ
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ fontWeight: 800, fontSize: 13, padding: '4px 10px', border: '1px solid var(--ink)', borderRadius: 999 }}
              >
                Close
              </button>
            </div>

            {submittedNotice ? (
              <div style={{ marginTop: 18 }}>
                <p style={{ fontSize: 15, fontWeight: 600 }}>
                  Direct email routing can be enabled by adding your address in{' '}
                  <code>src/data/portfolio.ts</code>.
                </p>
                <p style={{ fontSize: 13.5, color: 'var(--ink-soft)', marginTop: 8 }}>
                  You can also connect directly via GitHub in the meantime.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDraftSubmit} style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <label style={{ fontSize: 13, fontWeight: 700 }}>
                  Your Name
                  <input
                    type="text"
                    required
                    value={messageDraft.name}
                    onChange={(e) => setMessageDraft((p) => ({ ...p, name: e.target.value }))}
                    style={{
                      width: '100%',
                      marginTop: 4,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1.5px solid var(--ink)',
                      background: '#fff',
                    }}
                  />
                </label>
                <label style={{ fontSize: 13, fontWeight: 700 }}>
                  Your Email
                  <input
                    type="email"
                    required
                    value={messageDraft.email}
                    onChange={(e) => setMessageDraft((p) => ({ ...p, email: e.target.value }))}
                    style={{
                      width: '100%',
                      marginTop: 4,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1.5px solid var(--ink)',
                      background: '#fff',
                    }}
                  />
                </label>
                <label style={{ fontSize: 13, fontWeight: 700 }}>
                  Message
                  <textarea
                    rows={4}
                    required
                    value={messageDraft.note}
                    onChange={(e) => setMessageDraft((p) => ({ ...p, note: e.target.value }))}
                    style={{
                      width: '100%',
                      marginTop: 4,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1.5px solid var(--ink)',
                      background: '#fff',
                      resize: 'vertical',
                    }}
                  />
                </label>
                <button type="submit" className="btn-vermilion" style={{ justifyContent: 'center', marginTop: 6 }}>
                  <Send size={15} /> Prepare Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
