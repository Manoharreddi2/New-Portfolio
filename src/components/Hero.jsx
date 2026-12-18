import React, { useState, useEffect } from 'react';
import { greetings, profile, skills, projects } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % greetings.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const prev = (index - 1 + greetings.length) % greetings.length;

  return (
    <header id="home" className="hero">
      <div className="hero-copy">
        <span className="pill reveal">
          <span className="pulse-dot" />
          {profile.roles[0]}
        </span>

        <h1 className="hero-title reveal">
          <span className="greeting-track" aria-live="polite">
            {greetings.map((g, i) => (
              <span
                key={g}
                className={`greeting ${i === index ? 'is-active' : i === prev ? 'is-exit' : ''}`}
                aria-hidden={i !== index}
              >
                {g},
              </span>
            ))}
          </span>
          <span className="hero-line">I&apos;m <span className="wave" aria-hidden="true">👋</span></span>
          <span className="hero-line hero-name">
            {profile.firstName} <span className="accent-text">{profile.lastName}</span>
          </span>
        </h1>

        <p className="hero-sub reveal">
          {profile.roles.join(' · ')}. I build clean, scalable web applications — from React
          interfaces to secure Spring Boot APIs.
        </p>

        <div className="hero-cta reveal">
          <a href="#projects" className="btn btn-primary">
            View my work <Icon name="arrowDown" size={16} />
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            <Icon name="mail" size={16} /> Get in touch
          </a>
        </div>

        <div className="hero-social reveal">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
        </div>
      </div>

      <div className="hero-card reveal" aria-hidden="true">
        <div className="code-window">
          <div className="code-bar">
            <span /><span /><span />
            <em>manohar.js</em>
          </div>
          <pre>
<span className="tk-k">const</span> <span className="tk-v">developer</span> = {'{'}{'\n'}
{'  '}name: <span className="tk-s">&apos;{profile.firstName} {profile.lastName}&apos;</span>,{'\n'}
{'  '}role: <span className="tk-s">&apos;{profile.roles[0]}&apos;</span>,{'\n'}
{'  '}stack: [<span className="tk-s">&apos;React&apos;</span>, <span className="tk-s">&apos;Spring Boot&apos;</span>, <span className="tk-s">&apos;MySQL&apos;</span>],{'\n'}
{'  '}projects: <span className="tk-n">{projects.length}</span>,{'\n'}
{'  '}skillSets: <span className="tk-n">{skills.length}</span>,{'\n'}
{'  '}curious: <span className="tk-k">true</span>,{'\n'}
{'}'};
          </pre>
        </div>
      </div>
    </header>
  );
};

export default Hero;
