import React from 'react';
import { profile } from '../data';
import { Icon, GithubIcon, LinkedinIcon } from './Icons';

const Contact = () => (
  <section id="contact" className="section">
    <div className="contact-card reveal">
      <span className="eyebrow"><span className="eyebrow-num">05</span>Contact</span>
      <h2>Let&apos;s build something together.</h2>
      <p className="muted">
        I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
      </p>
      <a href={`mailto:${profile.email}`} className="contact-email">
        {profile.email} <Icon name="arrowUpRight" size={22} />
      </a>
      <div className="contact-buttons">
        <a href={`mailto:${profile.email}`} className="btn btn-primary"><Icon name="mail" size={16} /> Send email</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><LinkedinIcon size={16} /> LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GithubIcon size={16} /> GitHub</a>
      </div>
    </div>
  </section>
);

export default Contact;
