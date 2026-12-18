import React from 'react';
import { navItems, profile } from '../data';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <span className="logo-mark">{profile.initials}</span>
        <p className="subtle">&copy; {new Date().getFullYear()} {profile.firstName} {profile.lastName}. All rights reserved.</p>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="#home">Home</a>
        {navItems.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <p className="subtle">Designed &amp; developed with ❤️</p>
    </div>
  </footer>
);

export default Footer;
