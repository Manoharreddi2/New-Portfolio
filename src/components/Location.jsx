import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import LiveClock from './LiveClock';

// three.js is large, so the globe loads only when this section nears the screen.
const Globe3D = lazy(() => import('./ui/Globe3D'));

const FALLBACK_SPOT = { lat: 20, lng: 0, label: 'Somewhere on Earth', kind: 'unknown' };

const formatCoords = (lat, lng) =>
  `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? 'E' : 'W'}`;

// Great-circle distance in km.
const distanceKm = (a, b) => {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r;
  const dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
};

const countryName = (code) => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
  } catch {
    return code;
  }
};

// Best guess from the device's time zone: no permission prompt, but only
// the zone's main city (all of India reads as Kolkata).
const guessFromTimeZone = async () => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { default: zones } = await import('../timezones.js');
  const hit = zones[tz];
  if (!hit) return FALLBACK_SPOT;
  const [lat, lng, cc] = hit;
  return { lat, lng, label: "You're around here", kind: 'guess', country: countryName(cc), sameCountry: cc === 'IN' };
};

// City-level guess from the visitor's IP, via the site's own /api/geo
// (Vercel's edge geolocation). Falls back to the time zone when unavailable.
const guessLocation = async () => {
  try {
    const res = await fetch('/api/geo', { cache: 'no-store' });
    if (res.ok) {
      const geo = await res.json();
      if (Number.isFinite(geo.lat) && Number.isFinite(geo.lng)) {
        return {
          lat: geo.lat,
          lng: geo.lng,
          label: geo.city ? `You're in ${geo.city}` : "You're around here",
          kind: 'ip',
          city: geo.city,
          country: geo.country ? countryName(geo.country) : null,
        };
      }
    }
  } catch {
    // fall through to the time-zone guess
  }
  return guessFromTimeZone();
};

const Location = ({ isDarkMode }) => {
  const sectionRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [spot, setSpot] = useState(null);
  const [locating, setLocating] = useState('idle'); // idle | busy | denied | done
  const [visitorTz] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setMounted(true);
        guessLocation().then(setSpot).catch(() => setSpot(FALLBACK_SPOT));
        near.disconnect();
      },
      { rootMargin: '600px 0px' }
    );
    const inView = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.45 });
    near.observe(el);
    inView.observe(el);
    return () => {
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  const moveTo = (next) => {
    setArrived(false);
    setSpot(next);
  };

  const findExact = () => {
    if (!('geolocation' in navigator)) {
      setLocating('denied');
      return;
    }
    setLocating('busy');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating('done');
        moveTo({ lat: coords.latitude, lng: coords.longitude, label: "You're right here", kind: 'exact', city: spot?.city });
      },
      () => setLocating('denied'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
    );
  };

  const markers = spot ? [{ lat: spot.lat, lng: spot.lng, label: spot.label }] : [];
  // A time-zone guess is only the zone's main city, so a distance from it is
  // only worth showing for exact fixes, or for guesses in another country.
  const showDistance = spot && (spot.kind === 'exact' || spot.kind === 'ip' || (spot.kind === 'guess' && !spot.sameCountry));
  const rawKm = showDistance ? distanceKm(spot, profile.location) : null;
  const nearMe = rawKm !== null && rawKm < 40;
  const km = rawKm !== null && !nearMe ? Math.round(rawKm / 10) * 10 : null;
  const sameZoneAsMe = ['Asia/Kolkata', 'Asia/Calcutta'].includes(visitorTz);

  let answer = null;
  if (spot?.kind === 'ip') {
    const place = [spot.city, spot.country].filter(Boolean).join(', ');
    answer = place ? <>Looks like you&apos;re in <strong>{place}</strong>.</> : <>Looks like you&apos;re around here.</>;
  } else if (spot?.kind === 'guess') {
    answer = <>Looks like you&apos;re somewhere in <strong>{spot.country}</strong>.</>;
  } else if (spot?.kind === 'exact') {
    answer = spot.city
      ? <>Found you in <strong>{spot.city}</strong>, at {formatCoords(spot.lat, spot.lng)}.</>
      : <>Found you, at <strong>{formatCoords(spot.lat, spot.lng)}</strong>.</>;
  } else if (spot) {
    answer = <>I couldn&apos;t tell where you are, but you&apos;re welcome here.</>;
  }

  return (
    <section id="location" className="section location" ref={sectionRef}>
      <div className="location-copy">
        <p className="label reveal">On the map</p>
        <h2 className="section-title reveal">Want to see where you are on the map?</h2>

        <p className={`location-answer ${arrived && answer ? 'is-shown' : ''}`}>{answer}</p>
        {km !== null && (
          <p className={`location-distance ${arrived ? 'is-shown' : ''}`}>
            That&apos;s {spot.kind === 'exact' ? 'about' : 'roughly'} {km.toLocaleString('en-IN')} km from me in {profile.location.city}.
          </p>
        )}
        {nearMe && (
          <p className={`location-distance ${arrived ? 'is-shown' : ''}`}>
            That&apos;s my city too. Say hi.
          </p>
        )}
        {spot?.kind === 'guess' && spot.sameCountry && (
          <p className={`location-distance ${arrived ? 'is-shown' : ''}`}>Same country as me, then.</p>
        )}

        <div className="location-actions reveal">
          {locating !== 'done' && (
            <button type="button" className="btn btn-ghost" onClick={findExact} disabled={locating === 'busy'}>
              <span className="location-crosshair" aria-hidden="true" />
              {locating === 'busy' ? 'Finding you…' : 'Use my exact location'}
            </button>
          )}
          <p className="location-note">
            {locating === 'denied' && 'Location access was blocked, so this is a guess from your time zone.'}
            {locating === 'done' && 'Placed using your device\'s location. It stays in your browser.'}
            {(locating === 'idle' || locating === 'busy') &&
              'The first guess is approximate, from your internet connection. Your exact location is only used in your browser.'}
          </p>
        </div>

        <dl className="location-meta reveal">
          {sameZoneAsMe ? (
            <div>
              <dt>Our time · IST</dt>
              <dd><LiveClock /></dd>
            </div>
          ) : (
            <>
              <div>
                <dt>Your time</dt>
                <dd><LiveClock timeZone={visitorTz} /></dd>
              </div>
              <div>
                <dt>My time · IST</dt>
                <dd><LiveClock /></dd>
              </div>
            </>
          )}
        </dl>
      </div>

      <div className="location-globe">
        {mounted && spot && (
          <Suspense fallback={null}>
            <Globe3D
              markers={markers}
              focus={markers[0]}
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
