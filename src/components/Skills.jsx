import React from 'react';
import SectionHeader from './SectionHeader';
import { skills } from '../data';
import { Icon } from './Icons';

const Skills = () => (
  <section id="skills" className="section">
    <SectionHeader index="03" eyebrow="Skills" title="Tools I reach for." />
    <div className="skills-grid">
      {skills.map((s, i) => (
        <div className="card skill-card reveal" key={s.title} style={{ transitionDelay: `${i * 0.06}s` }}>
          <div className="skill-head">
            <span className="icon-chip"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
          </div>
          <div className="tags">
            {s.items.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
