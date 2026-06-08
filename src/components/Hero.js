import React, { useEffect, useRef } from 'react';
import './Hero.css';

const ROLES = ['Web Developer', 'Python Developer', 'Full-Stack Developer', 'ML Enthusiast'];

export default function Hero() {
  const roleRef = useRef(null);
  const idxRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;
    let timeout;

    const type = () => {
      const current = ROLES[idxRef.current];
      if (!deletingRef.current) {
        charRef.current++;
        el.textContent = current.slice(0, charRef.current);
        if (charRef.current === current.length) {
          deletingRef.current = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        charRef.current--;
        el.textContent = current.slice(0, charRef.current);
        if (charRef.current === 0) {
          deletingRef.current = false;
          idxRef.current = (idxRef.current + 1) % ROLES.length;
        }
      }
      timeout = setTimeout(type, deletingRef.current ? 60 : 100);
    };

    timeout = setTimeout(type, 500);
    return () => clearTimeout(timeout);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Background orbs */}
      <div className="hero-orb orb1" />
      <div className="hero-orb orb2" />
      <div className="hero-orb orb3" />

      {/* Grid lines */}
      <div className="hero-grid" />

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-name">
          <span className="name-line">Jahnavi</span>
          <span className="name-line accent-line">Dontagani</span>
        </h1>

        <div className="hero-role">
          <span className="role-prefix">I build as a </span>
          <span className="role-typed" ref={roleRef} />
          <span className="cursor">|</span>
        </div>

        <p className="hero-desc">
          Aspiring software developer specializing in Python, Java, and full-stack web technologies.
          Building data-driven dashboards, AI-powered applications, and scalable MERN stack solutions.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('#contact')}>
            Get In Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <button className="btn-secondary" onClick={() => scrollTo('#experience')}>
            View Work
          </button>
        </div>

        <div className="hero-socials">
          <a href="https://www.linkedin.com/in/jahnavidonthagani10" target="_blank" rel="noreferrer" className="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            LinkedIn
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
            GitHub
          </a>
          <a href="mailto:jahnavidonthagani@gmail.com" className="social-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
            Email
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">2+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">5+</span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">10+</span>
            <span className="stat-label">Technologies</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
