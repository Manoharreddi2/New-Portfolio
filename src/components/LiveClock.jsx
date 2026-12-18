import React, { useEffect, useState } from 'react';

// Live clock for India Standard Time, ticking every second.
const formatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
});

const LiveClock = ({ className = '' }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className={`live-clock ${className}`.trim()} dateTime={now.toISOString()}>
      {formatter.format(now).toUpperCase()}
    </time>
  );
};

export default LiveClock;
