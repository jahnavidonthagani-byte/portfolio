import React, { useState } from 'react';
import './Experience.css';

const EXPERIENCES = [
  {
    role: 'Software Intern',
    company: 'Tech Optima',
    duration: 'Sep 2025 – Mar 2026',
    period: '7 months',
    type: 'Internship',
    color: '#7c5cfc',
    bullets: [
      'Developed data visualization dashboards using Streamlit and Python for real-time analytics.',
      'Implemented AI-based query responses using FAISS and LangChain for intelligent document retrieval.',
      'Integrated third-party APIs for real-time data insights and automated reporting.',
      'Worked on full-stack dashboard development, from backend data pipelines to frontend deployment.',
    ],
    tech: ['Python', 'Streamlit', 'FAISS', 'LangChain', 'REST APIs'],
  },
  {
    role: 'Developer',
    company: 'Vector India Pvt. Ltd.',
    duration: 'Mar 2025 – Sep 2025',
    period: '7 months',
    type: 'Full-Time',
    color: '#38bdf8',
    bullets: [
      'Developed a full-stack task management application using the MERN stack (MongoDB, Express, React, Node.js).',
      'Implemented CRUD operations and dynamic task status management with real-time UI updates.',
      'Built responsive React.js components for intuitive task handling and user interaction.',
      'Developed backend RESTful APIs using Node.js and Express.js with JWT-based authentication.',
      'Integrated MongoDB for persistent data storage and connected frontend to backend via Axios.',
      'Tested APIs and application workflows using Postman and managed code with Git.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Axios', 'Postman', 'Git'],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = EXPERIENCES[active];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-tag">Experience</div>
        <h2 className="section-title">Where I've worked</h2>

        <div className="exp-layout">
          {/* Sidebar tabs */}
          <div className="exp-tabs">
            {EXPERIENCES.map((e, i) => (
              <button
                key={i}
                className={`exp-tab${active === i ? ' active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--tab-color': e.color }}
              >
                <span className="tab-company">{e.company}</span>
                <span className="tab-duration">{e.duration}</span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="exp-panel" key={active}>
            <div className="exp-panel-header">
              <div>
                <h3 className="exp-role">
                  {exp.role}
                  <span className="exp-at"> @ </span>
                  <span className="exp-company" style={{ color: exp.color }}>{exp.company}</span>
                </h3>
                <div className="exp-meta">
                  <span className="exp-duration">{exp.duration}</span>
                  <span className="exp-badge" style={{ background: `${exp.color}18`, color: exp.color, borderColor: `${exp.color}33` }}>
                    {exp.type}
                  </span>
                </div>
              </div>
            </div>

            <ul className="exp-bullets">
              {exp.bullets.map((b, i) => (
                <li key={i} className="exp-bullet" style={{ animationDelay: `${i * 0.07}s` }}>
                  <span className="bullet-dot" style={{ background: exp.color }} />
                  {b}
                </li>
              ))}
            </ul>

            <div className="exp-tech">
              {exp.tech.map((t, i) => (
                <span key={i} className="exp-chip" style={{ '--c': exp.color }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
