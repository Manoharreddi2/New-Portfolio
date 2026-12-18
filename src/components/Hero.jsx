import React from 'react';
import { profile } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';
import { CloudShader } from './ui/CloudShader';

const SKIES = {
  light: { skyTopColor: '#3876ba', skyBottomColor: '#8cbfe8', cloudColor: '#fbf8f2' },
  dark: { skyTopColor: '#0b1630', skyBottomColor: '#3b5683', cloudColor: '#c3cde0' },
};

const Hero = ({ isDarkMode }) => {
  return (
    <header id="home" className="hero">
      <CloudShader className="hero-sky" speed={1} count={6} {...SKIES[isDarkMode ? 'dark' : 'light']}>
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="hero-intro">I&apos;m</span>
            <span className="hero-name">{profile.firstName} <em>{profile.lastName}</em></span>
          </h1>

          <p className="hero-sub">{profile.roles.join(' · ')}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-sky-primary">
              View my work <Icon name="arrowDown" size={16} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-sky-ghost">
              <Icon name="mail" size={16} /> Get in touch
            </a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
          </div>
        </div>
      </CloudShader>
    </header>
  );
};

export default Hero;
