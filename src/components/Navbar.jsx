import React, { useState, useEffect } from 'react';
import { navItems, profile } from '../data';
import { Icon } from './Icons';
import LiveClock from './LiveClock';
import { SnowCap } from './ui/Snow';

const Navbar = ({ isDarkMode, toggleTheme, canSnow, snowing, toggleSnow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        setPastHero(window.scrollY > window.innerHeight * 0.7);
        const marker = window.innerHeight * 0.35;
        let current = '';
        navItems.forEach(({ id }) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= marker) current = id;
        });
        setActive(current);
        ticking = false;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`navbar ${pastHero ? 'past-hero' : ''} ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="nav-inner">
        {snowing && <SnowCap depth={6} seed={1.5} />}
        <a href="#home" className="nav-logo" onClick={closeMenu} aria-label="Back to top">
          <span className="wordmark">{profile.lastName}<span>.</span></span>
        </a>

        <ul className="nav-links">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={closeMenu} className={active === id ? 'active' : ''}>{label}</a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="nav-resume" onClick={closeMenu}>
              Résumé <Icon name="arrowUpRight" size={14} />
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <span className="nav-clock" title="My local time in India">
            <span className="nav-clock-zone">IST</span>
            <LiveClock />
          </span>
          {canSnow && (
            <button
              className={`icon-btn snow-toggle ${snowing ? '' : 'off'}`}
              onClick={toggleSnow}
              aria-label="Snow"
              aria-pressed={snowing}
              title={snowing ? 'Stop the snow' : 'Let it snow'}
            >
              <Icon name="snow" size={16} />
            </button>
          )}
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            <Icon name={isDarkMode ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
