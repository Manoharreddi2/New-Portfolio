import React from 'react';
import { profile } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';
import { BackgroundLines } from './ui/BackgroundLines';
import { TracingBeam } from './ui/TracingBeam';

const Hero = () => {
  return (
    <header id="home" className="hero">
      <TracingBeam className="hero-beam">
        <BackgroundLines className="hero-lines" svgOptions={{ duration: 10 }}>
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-intro">I&apos;m</span>
              <span className="hero-name">{profile.firstName} <em>{profile.lastName}</em></span>
            </h1>

            <p className="hero-sub">{profile.roles.join(' · ')}</p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View my work <Icon name="arrowDown" size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <Icon name="mail" size={16} /> Get in touch
              </a>
            </div>

            <div className="hero-social">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
            </div>
          </div>
        </BackgroundLines>
      </TracingBeam>
    </header>
  );
};

export default Hero;
