import React from 'react';
import { profile } from '../data';
import { Icon } from './Icons';

const Contact = () => (
  <section id="contact" className="section contact">
    <p className="label reveal">Contact</p>
    <h2 className="contact-title reveal">
      Have a role or a project in mind? <em>Let&apos;s talk.</em>
    </h2>
    <a href={`mailto:${profile.email}`} className="contact-email reveal">
      {profile.email}
      <Icon name="arrowUpRight" size={28} />
    </a>
    <div className="contact-links reveal">
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
        LinkedIn <Icon name="arrowUpRight" size={15} />
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
        GitHub <Icon name="arrowUpRight" size={15} />
      </a>
    </div>
  </section>
);

export default Contact;
