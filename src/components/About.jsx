import React from 'react';
import { projects } from '../data';

const stats = [
  { value: '40+', label: 'GitHub repositories' },
  { value: String(projects.filter((p) => p.live).length), label: 'Products live in production' },
  { value: '96%', label: 'Answer accuracy on my RAG benchmark' },
];

const About = () => (
  <section id="about" className="section">
    <p className="label reveal">About</p>
    <div className="about">
      <h2 className="statement reveal">
        I build full-stack products end to end, from <em>Spring Boot</em> and <em>FastAPI</em> back
        ends to interfaces people enjoy using, with a growing focus on <em>applied AI</em>.
      </h2>
      <p className="about-body reveal">
        Passionate web developer with strong foundations in computer science. I love building scalable
        applications and solving complex problems through clean, efficient code, and shipping them to real users.
      </p>
      <dl className="stats reveal">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
