import React, { useRef } from 'react';
import { profile } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';
import { HeroStars, HeroClouds, HeroMist, HeroCloudBank } from './ui/HeroSky';
import { Snowfall, SnowCap } from './ui/Snow';
import { useHeroParallax } from './ui/useHeroParallax';

const Hero = ({ snowing }) => {
  const photoRef = useRef(null);
  useHeroParallax(photoRef);

  return (
    <header id="home" className="hero">
      <div className="hero-photo" ref={photoRef}>
        {/* Layers shift by their depth with the mouse (or phone tilt): sky least, mist most. */}
        <div className="hero-layer" data-depth="0.25" aria-hidden="true">
          <HeroStars />
        </div>
        {/* Day photo shows in light mode, night photo in dark mode; CSS crossfades them with a blur. */}
        <div className="hero-layer" data-depth="0.6" aria-hidden="true">
          <div className="hero-scene">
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
        </div>
        {/* An extra big mountain on the left, cut from the same photo (light mode only). */}
        <div className="hero-layer" data-depth="0.45" aria-hidden="true">
          <img className="hero-peak" src="/hero/mountain-left.webp" alt="" />
        </div>
        <div className="hero-layer" data-depth="0.35" aria-hidden="true">
          <HeroClouds />
        </div>
        <div className="hero-layer" data-depth="1" aria-hidden="true">
          <HeroMist />
        </div>
        <div aria-hidden="true">
          <HeroCloudBank />
        </div>
        {snowing && <Snowfall />}
        <div className="hero-copy">
          <p className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            {profile.availability}
            {snowing && <SnowCap seed={3} />}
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
              {snowing && <SnowCap seed={5} />}
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              <Icon name="mail" size={16} /> Get in touch
              {snowing && <SnowCap seed={7} />}
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="file" size={16} /> Résumé
              {snowing && <SnowCap seed={8.5} />}
            </a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={20} /></a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
