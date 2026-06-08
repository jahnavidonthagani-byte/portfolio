import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-line" />
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-logo">
            <span className="logo-bracket">&lt;</span>JD<span className="logo-bracket">/&gt;</span>
          </span>
          <span className="footer-copy">
            © 2026 Jahnavi Dontagani. Built with React.
          </span>
        </div>

        <div className="footer-links">
          <a href="https://www.linkedin.com/in/jahnavidonthagani10" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
          <a href="mailto:jahnavidonthagani@gmail.com" className="footer-link">Email</a>
        </div>

        <button className="back-top" onClick={scrollTop} aria-label="Back to top">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
            <path d="M18 15l-6-6-6 6"/>
          </svg>
        </button>
      </div>
    </footer>
  );
}
