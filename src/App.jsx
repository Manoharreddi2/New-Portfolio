import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Location from './components/Location';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { reducedMotion } from './components/ui/motion';

const getInitialDark = () => localStorage.getItem('theme') !== 'light';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDark);
  const [snowOn, setSnowOn] = useState(() => localStorage.getItem('snow') !== 'off');
  // Snow is a night-time extra, and stays off for people who prefer less motion.
  const canSnow = isDarkMode && !reducedMotion();
  const snowing = canSnow && snowOn;

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('snow', snowOn ? 'on' : 'off');
  }, [snowOn]);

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

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode((d) => !d)}
        canSnow={canSnow}
        snowing={snowing}
        toggleSnow={() => setSnowOn((s) => !s)}
      />

      <Hero snowing={snowing} />

      <main className="container">
        <Location isDarkMode={isDarkMode} />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
