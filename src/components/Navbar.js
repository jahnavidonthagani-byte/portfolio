import React, { useState } from 'react';
import './Navbar.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner container">
        <a className="nav-logo" href="#home" onClick={() => handleNav('#home')}>
          <span className="logo-bracket">&lt;</span>JD<span className="logo-bracket">/&gt;</span>
        </a>

        <nav className={`nav-links${open ? ' open' : ''}`}>
          {links.map(l => (
            <a
              key={l.label}
              className="nav-link"
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNav(l.href); }}
            >
              {l.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="/resume.pdf"
            download="Jahnavi_Dontagani_Resume.pdf"
            onClick={() => setOpen(false)}
          >
            Resume ↓
          </a>
        </nav>

        <button
          className={`hamburger${open ? ' active' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
