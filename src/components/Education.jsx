import React from 'react';
import SectionHeader from './SectionHeader';
import { education } from '../data';
import { Icon } from './Icons';

const Education = () => (
  <section id="education" className="section">
    <SectionHeader index="02" eyebrow="Education" title="Where I learned the fundamentals." />
    <ol className="timeline">
      {education.map((e, i) => (
        <li className="timeline-item reveal" key={e.title} style={{ transitionDelay: `${i * 0.08}s` }}>
          <span className="timeline-dot"><Icon name="cap" size={14} /></span>
          <div className="card timeline-card">
            <div>
              <h3>{e.title}</h3>
              <p className="muted">{e.degree}</p>
              <p className="subtle">{e.school}</p>
            </div>
            <span className="year">{e.years}</span>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Education;
