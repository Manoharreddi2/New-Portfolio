import React from 'react';
import SectionHeader from './SectionHeader';
import { education } from '../data';

const Education = () => (
  <section id="education" className="section">
    <SectionHeader eyebrow="Education" title={<>Where I <em>studied</em></>} />
    <ol className="rows">
      {education.map((e) => (
        <li className="row edu reveal" key={e.title}>
          <span className="edu-years">{e.years}</span>
          <span className="edu-main">
            <span className="edu-title">{e.title}</span>
            <span className="edu-degree">{e.degree}</span>
          </span>
          <span className="edu-school">{e.school}</span>
        </li>
      ))}
    </ol>
  </section>
);

export default Education;
