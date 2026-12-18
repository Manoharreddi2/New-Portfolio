import React from 'react';
import { profile } from '../data';

const Footer = () => (
  <footer className="footer">
    <span>&copy; {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
    <a href="#home" className="text-link">Back to top ↑</a>
  </footer>
);

export default Footer;
