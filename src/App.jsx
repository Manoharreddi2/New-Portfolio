import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { TracingBeam } from './components/ui/TracingBeam';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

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

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode((d) => !d)} />

      <Hero />

      <main className="container">
        <TracingBeam>
          <About />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </TracingBeam>
      </main>

      <Footer />
    </>
  );
}

export default App;
