import React from 'react';
import './About.css';

const highlights = [
  { icon: '🎓', label: 'B.Sc. Computer Science', sub: 'PIST for Women, 2024' },
  { icon: '💼', label: '14+ Months Experience', sub: 'Full-Stack & AI Development' },
  { icon: '📍', label: 'Pedakakani, Andhra Pradesh', sub: 'Open to remote work' },
  { icon: '🚀', label: 'AI & ML Certified', sub: 'AI Fluency Certification' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-text">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">Turning ideas into<br /><em>digital reality</em></h2>
          <p className="about-para">
            I'm an aspiring software developer with a strong foundation in <strong>Python, Java, SQL</strong>, and
            modern web technologies. I love building things that actually work — from AI-powered query systems
            to full-stack task management apps.
          </p>
          <p className="about-para">
            During my internships at <strong>Tech Optima</strong> and <strong>Vector India</strong>, I worked
            hands-on with FAISS, LangChain, Streamlit, and the MERN stack — shipping real applications
            that handled data visualization, REST API integration, and database management.
          </p>
          <p className="about-para">
            I'm passionate about writing clean, maintainable code and continuously learning new technologies.
            Currently exploring advanced ML applications and cloud deployment.
          </p>

          <div className="about-links">
            <a
              href="https://www.linkedin.com/in/jahnavidonthagani10"
              target="_blank"
              rel="noreferrer"
              className="about-btn primary"
            >
              LinkedIn Profile →
            </a>
            <a
              href="mailto:jahnavidonthagani@gmail.com"
              className="about-btn secondary"
            >
              Say Hello 👋
            </a>
          </div>
        </div>

        <div className="about-highlights">
          {highlights.map((h, i) => (
            <div key={i} className="highlight-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="highlight-icon">{h.icon}</div>
              <div>
                <div className="highlight-label">{h.label}</div>
                <div className="highlight-sub">{h.sub}</div>
              </div>
            </div>
          ))}

          <div className="about-card-accent">
            <div className="accent-inner">
              <div className="accent-title">Currently open to</div>
              <div className="accent-roles">
                <span>Full-Stack Dev</span>
                <span>Python Dev</span>
                <span>React Dev</span>
                <span>ML Engineer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
