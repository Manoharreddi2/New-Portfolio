import React from 'react';
import { profile } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';
import { TracingBeam } from './ui/TracingBeam';

const Hero = () => {
  return (
    <header id="home" className="hero">
      <TracingBeam className="hero-beam">
        <div className="hero-photo">
          <div className="hero-stars" aria-hidden="true" />
          {/* Day photo shows in light mode, night photo in dark mode; CSS crossfades them with a blur. */}
          <div className="hero-scene" aria-hidden="true">
          <img
            className="hero-photo-img hero-photo-day"
            src="/hero/mountains.webp"
            srcSet="/hero/mountains-1200.webp 1200w, /hero/mountains.webp 2400w"
            sizes="100vw"
            alt=""
          />
          <img
            className="hero-photo-img hero-photo-night"
            src="/hero/night.webp"
            srcSet="/hero/night-1200.webp 1200w, /hero/night.webp 2400w"
            sizes="100vw"
            alt=""
          />
          </div>
          <div className="hero-copy">
            <p className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              {profile.availability}
            </p>

            <h1 className="hero-title">
              <span className="hero-intro">I&apos;m</span>
              <span className="hero-name">{profile.firstName} <em>{profile.lastName}</em></span>
              <span className="hero-script">{profile.tagline}</span>
            </h1>

            <p className="hero-sub">{profile.roles.join(' · ')}</p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View my work <Icon name="arrowDown" size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <Icon name="mail" size={16} /> Get in touch
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Icon name="file" size={16} /> Résumé
              </a>
            </div>

            <div className="hero-social">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
            </div>
          </div>
        </div>
      </TracingBeam>
    </header>
  );
};

export default Hero;
