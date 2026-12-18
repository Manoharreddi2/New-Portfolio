import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import LiveClock from './LiveClock';

// three.js is large, so the globe loads only when this section nears the screen.
const Globe3D = lazy(() => import('./ui/Globe3D'));

const Location = ({ isDarkMode }) => {
  const sectionRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [arrived, setArrived] = useState(false);
  const { location } = profile;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: '600px 0px' });
    const inView = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.45 });
    near.observe(el);
    inView.observe(el);
    return () => {
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  const pin = { lat: location.lat, lng: location.lng, label: `${location.city}, ${location.country}` };

  return (
    <section id="location" className="section location" ref={sectionRef}>
      <div className="location-copy">
        <p className="label reveal">Location</p>
        <h2 className="section-title reveal">Want to see where I&apos;m based?</h2>
        <p className={`location-answer ${arrived ? 'is-shown' : ''}`}>
          Right here, in <strong>{location.city}, {location.country}</strong>.
        </p>
        <p className="location-lead reveal">
          Open to remote roles, or to relocating anywhere in India.
        </p>
        <dl className="location-meta reveal">
          <div>
            <dt>Coordinates</dt>
            <dd>{location.coords}</dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd><LiveClock /> IST</dd>
          </div>
        </dl>
      </div>

      <div className="location-globe">
        {mounted && (
          <Suspense fallback={null}>
            <Globe3D
              markers={[pin]}
              focus={pin}
              active={active}
              isDarkMode={isDarkMode}
              onArrive={() => setArrived(true)}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};

export default Location;
