import React, { useEffect, useRef } from 'react';
import { reducedMotion } from './motion';

// Live sky for the hero: drifting clouds (day), twinkling and shooting stars
// (night) and drifting mist. The mouse/tilt depth effect lives in useHeroParallax.js.

// Stars are generated once, outside render, so they stay put between renders.
const STARS = Array.from({ length: 150 }, () => {
  const big = Math.random() < 0.12;
  return {
    left: `${(Math.random() * 100).toFixed(2)}%`,
    top: `${(Math.random() * 58).toFixed(2)}%`,
    size: big ? 2.4 : 1.3,
    delay: `${(-Math.random() * 4).toFixed(2)}s`,
    duration: `${(2 + Math.random() * 3).toFixed(2)}s`,
  };
});

export function HeroStars() {
  const ref = useRef(null);

  // Shooting stars about every second or two (sometimes two together),
  // only at night and while the hero is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return undefined;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(el);
    const launch = () => {
      const s = document.createElement('i');
      const duration = 0.8 + Math.random() * 0.7;
      // Half come from the right heading down-left, half from the left heading down-right.
      const fromLeft = Math.random() < 0.5;
      s.className = fromLeft ? 'hero-shoot from-left' : 'hero-shoot';
      s.style.left = fromLeft ? `${Math.random() * 45}%` : `${45 + Math.random() * 50}%`;
      s.style.top = `${2 + Math.random() * 33}%`;
      s.style.width = `${100 + Math.random() * 130}px`;
      s.style.animationDuration = `${duration.toFixed(2)}s`;
      el.appendChild(s);
      setTimeout(() => s.remove(), duration * 1000 + 300);
    };
    const id = setInterval(() => {
      if (!visible || document.hidden || document.documentElement.dataset.theme !== 'dark') return;
      if (Math.random() < 0.75) launch();
      if (Math.random() < 0.2) setTimeout(launch, 250 + Math.random() * 400);
    }, 1200);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);

  return (
    <div className="hero-stars" ref={ref}>
      {STARS.map((s, i) => (
        <i
          key={i}
          className="hero-star"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
      {/* Tiny planets: Jupiter (left), Mars (top), Saturn (right). Hover or tap shows the name. */}
      <span className="hero-pl hero-pl-jupiter" tabIndex={0} aria-label="Jupiter">
        <span className="hero-planet hero-jupiter" />
        <span className="hero-pl-name">Jupiter</span>
      </span>
      <span className="hero-pl hero-pl-mars" tabIndex={0} aria-label="Mars">
        <span className="hero-planet hero-mars" />
        <span className="hero-pl-name">Mars</span>
      </span>
      <span className="hero-pl hero-pl-saturn" tabIndex={0} aria-label="Saturn">
        <span className="hero-planet hero-saturn">
          <i className="hero-ring back" />
          <b />
          <i className="hero-ring front" />
        </span>
        <span className="hero-pl-name">Saturn</span>
      </span>
    </div>
  );
}

export function HeroClouds() {
  return (
    <div className="hero-clouds">
      <svg viewBox="0 0 2880 560" preserveAspectRatio="none">
        <defs>
          <filter id="hero-cloud-noise" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.006" numOctaves="5" seed="3" stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 3.4 -2.05" />
          </filter>
          <linearGradient id="hero-cloud-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.75" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="hero-cloud-mask"><rect width="2880" height="560" fill="url(#hero-cloud-fade)" /></mask>
        </defs>
        <rect width="2880" height="560" filter="url(#hero-cloud-noise)" mask="url(#hero-cloud-mask)" />
      </svg>
    </div>
  );
}

export function HeroMist() {
  return (
    <div className="hero-mist">
      <svg viewBox="0 0 2880 300" preserveAspectRatio="none">
        <defs>
          <filter id="hero-mist-noise" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.003 0.02" numOctaves="4" seed="9" stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.8 -0.6" />
          </filter>
          <linearGradient id="hero-mist-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" />
          </linearGradient>
          <mask id="hero-mist-mask"><rect width="2880" height="300" fill="url(#hero-mist-fade)" /></mask>
        </defs>
        <rect width="2880" height="300" filter="url(#hero-mist-noise)" mask="url(#hero-mist-mask)" />
      </svg>
    </div>
  );
}

// A soft cloud bank along the bottom of the hero that melts into the page,
// so the mountains rise out of the clouds with no hard edge.
export function HeroCloudBank() {
  return (
    <div className="hero-cloudbank">
      <svg viewBox="0 0 2880 420" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hero-bank-rise" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <filter id="hero-bank-noise" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.011" numOctaves="5" seed="7" stitchTiles="stitch" result="n" />
            <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="na" />
            <feComposite in="SourceGraphic" in2="na" operator="arithmetic" k1="0" k2="1" k3="0.95" k4="-0.5" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0" intercept="1" />
              <feFuncG type="linear" slope="0" intercept="1" />
              <feFuncB type="linear" slope="0" intercept="1" />
              <feFuncA type="linear" slope="2.4" intercept="-0.15" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="2880" height="420" fill="url(#hero-bank-rise)" filter="url(#hero-bank-noise)" />
      </svg>
    </div>
  );
}
