import React from 'react';
import SectionHeader from './SectionHeader';
import { skills } from '../data';

const Skills = () => (
  <section id="skills" className="section">
    <SectionHeader eyebrow="Capabilities" title={<>Skills &amp; <em>stack</em></>} />
    <dl className="rows">
      {skills.map((s) => (
        <div className="row reveal" key={s.title}>
          <dt>{s.title}</dt>
          <dd>{s.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
