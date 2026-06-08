import React from 'react';
import './Education.css';

const EDUCATION = [
  {
    degree: 'Bachelor of Computer Science',
    school: 'Priyadarshini Institute of Science & Technology for Women',
    year: '2020 – 2024',
    icon: '🎓',
    color: '#7c5cfc',
    note: 'Focus on software engineering, data structures, algorithms, and web development.',
  },
  {
    degree: 'Master of Business Administration',
    school: 'Shivani (Prior Studies)',
    year: '2018 – 2020',
    icon: '📋',
    color: '#38bdf8',
    note: 'Gained foundation in management principles and business analytics.',
  },
  {
    degree: 'JNTUK Affiliated (2024)',
    school: 'Jawaharlal Nehru Technological University Kakinada',
    year: '2024',
    icon: '🏛️',
    color: '#c084fc',
    note: 'University affiliation for B.Sc. Computer Science degree.',
  },
];

const CERTS = [
  { name: 'AI Fluency', issuer: 'Certified', icon: '🤖', color: '#7c5cfc' },
];

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="education-bg" />
      <div className="container">
        <div className="section-tag">Education</div>
        <h2 className="section-title">Academic background</h2>

        <div className="edu-grid">
          <div className="edu-timeline">
            {EDUCATION.map((e, i) => (
              <div key={i} className="edu-card" style={{ '--c': e.color }}>
                <div className="edu-icon-wrap" style={{ background: `${e.color}18`, borderColor: `${e.color}30` }}>
                  <span className="edu-icon">{e.icon}</span>
                </div>
                <div className="edu-info">
                  <div className="edu-year" style={{ color: e.color }}>{e.year}</div>
                  <h3 className="edu-degree">{e.degree}</h3>
                  <div className="edu-school">{e.school}</div>
                  <p className="edu-note">{e.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="edu-aside">
            <div className="certs-box">
              <div className="certs-title">Certifications</div>
              {CERTS.map((c, i) => (
                <div key={i} className="cert-card" style={{ '--c': c.color }}>
                  <span className="cert-icon">{c.icon}</span>
                  <div>
                    <div className="cert-name">{c.name}</div>
                    <div className="cert-issuer">{c.issuer}</div>
                  </div>
                  <div className="cert-badge" style={{ background: `${c.color}18`, color: c.color }}>Verified</div>
                </div>
              ))}
            </div>

            <div className="skills-extra-box">
              <div className="certs-title">Areas of Interest</div>
              <div className="interest-list">
                {['Full-Stack Development', 'Machine Learning', 'Cloud & DevOps', 'Data Visualization', 'AI Applications', 'API Design'].map((item, i) => (
                  <span key={i} className="interest-tag">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
