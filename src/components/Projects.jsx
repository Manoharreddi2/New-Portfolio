import React from 'react';
import SectionHeader from './SectionHeader';
import { projects } from '../data';
import { Icon, GithubIcon } from './Icons';

const Projects = () => (
  <section id="projects" className="section">
    <SectionHeader eyebrow="Projects" title="Selected work">
      Six projects I'm proudest of, from AI agents and RAG to microservices and live products.
    </SectionHeader>
    <div className="projects-grid">
      {projects.map((p, i) => (
        <article
          className="card project-card reveal"
          key={p.title}
          style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
        >
          <div className="project-top">
            <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
            {p.live && <span className="live-badge"><span className="pulse-dot" />Live</span>}
          </div>
          <h3>{p.title}</h3>
          <p className="project-tagline">{p.tagline}</p>
          <p className="muted">{p.description}</p>
          <div className="tags small">
            {p.tech.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
          <div className="project-links">
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-btn primary">
                Live demo <Icon name="arrowUpRight" size={15} />
              </a>
            )}
            {p.code && (
              <a href={p.code} target="_blank" rel="noopener noreferrer" className="link-btn">
                <GithubIcon size={15} /> Code
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
