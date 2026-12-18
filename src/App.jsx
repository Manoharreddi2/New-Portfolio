import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CloudShader from './components/CloudShader';

const getInitialDark = () => localStorage.getItem('theme') !== 'light';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    // Reveal elements as they scroll into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Soft spotlight that follows the cursor (desktop only)
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    if (finePointer) window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      <div className="bg-layer" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-spotlight" />
      </div>

      <div className="hero-clouds" aria-hidden="true">
        <CloudShader isDarkMode={isDarkMode} />
      </div>

      <Navbar isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode((d) => !d)} />

      <main className="container">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
