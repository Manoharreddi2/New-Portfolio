import React from 'react';
import SectionHeader from './SectionHeader';
import { projects, skills } from '../data';

const stats = [
  { value: `${projects.length}+`, label: 'Projects built' },
  { value: `${skills.reduce((n, s) => n + s.items.length, 0)}`, label: 'Skills & tools' },
  { value: '2025', label: 'B.Tech, CSE (AIML)' },
];

const About = () => (
  <section id="about" className="section">
    <SectionHeader index="01" eyebrow="About" title="A developer who enjoys the whole stack." />
    <div className="about-grid">
      <p className="about-text reveal">
        Passionate web developer with expertise in modern web technologies and strong foundations in
        computer science fundamentals. I love building scalable applications and solving complex problems
        through clean, efficient code.
      </p>
      <div className="stats reveal">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
