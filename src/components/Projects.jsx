import React from 'react';
import SectionHeader from './SectionHeader';
import { projects } from '../data';
import { Icon } from './Icons';
import GitHubActivity from './GitHubActivity';

const Visual = ({ project }) => {
  if (project.image) {
    return (
      <div className="work-visual">
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className={`work-visual work-cover cover-${project.cover.hue}`} aria-hidden="true">
      <span className="cover-title">{project.cover.statement}</span>
      <span className="cover-lines">
        {project.cover.lines.map((l) => <span key={l}>{l}</span>)}
      </span>
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="section">
    <SectionHeader eyebrow="Selected work" title={<>Things I&apos;ve <em>built</em></>}>
      From retrieval-augmented AI to microservices and products with real users.
    </SectionHeader>

    <div className="work-list">
      {projects.map((p, i) => (
        <article className="work reveal" key={p.title}>
          <a
            className="work-media"
            href={p.live || p.code}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${p.title}`}
            tabIndex={-1}
          >
            <Visual project={p} />
          </a>

          <div className="work-info">
            <div className="work-meta">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span>{p.tagline}</span>
            </div>
            <h3 className="work-title">{p.title}</h3>
            <p className="work-desc">{p.description}</p>
            <p className="work-stack">{p.tech.join(' · ')}</p>
            <div className="work-links">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-link">
                  Visit site <Icon name="arrowUpRight" size={15} />
                </a>
              )}
              {p.code && (
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="text-link">
                  Source code <Icon name="arrowUpRight" size={15} />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>

    <GitHubActivity />
  </section>
);

export default Projects;
