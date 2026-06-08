import React from 'react';
import './Skills.css';

const SKILL_GROUPS = [
  {
    category: 'Languages',
    icon: '⌨️',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 82 },
      { name: 'SQL', level: 80 },
      { name: 'HTML / CSS', level: 90 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React.js', level: 82 },
      { name: 'Streamlit', level: 85 },
      { name: 'Responsive Design', level: 80 },
      { name: 'REST API Integration', level: 78 },
    ],
  },
  {
    category: 'Backend & DB',
    icon: '🗄️',
    skills: [
      { name: 'Node.js / Express', level: 75 },
      { name: 'MongoDB', level: 78 },
      { name: 'MERN Stack', level: 76 },
      { name: 'RESTful APIs', level: 80 },
    ],
  },
  {
    category: 'AI / ML',
    icon: '🤖',
    skills: [
      { name: 'LangChain', level: 72 },
      { name: 'FAISS', level: 70 },
      { name: 'Machine Learning', level: 68 },
      { name: 'Data Visualization', level: 82 },
    ],
  },
];

const TOOLS = [
  'Git & GitHub', 'Postman', 'VS Code', 'MongoDB Atlas',
  'Axios', 'npm', 'Linux', 'Figma'
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-bg-orb" />
      <div className="container">
        <div className="skills-header">
          <div className="section-tag">Skills</div>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="section-subtitle">
            A snapshot of my technical skills gained through coursework, internships, and personal projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, gi) => (
            <div key={gi} className="skill-group">
              <div className="skill-group-header">
                <span className="skill-group-icon">{group.icon}</span>
                <h3 className="skill-group-title">{group.category}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((s, si) => (
                  <div key={si} className="skill-item">
                    <div className="skill-meta">
                      <span className="skill-name">{s.name}</span>
                      <span className="skill-pct">{s.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ '--fill': `${s.level}%`, animationDelay: `${si * 0.1}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="tools-section">
          <div className="tools-label">Tools & Platforms</div>
          <div className="tools-list">
            {TOOLS.map((t, i) => (
              <span key={i} className="tool-chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
