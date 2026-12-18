import React, { useEffect, useMemo, useState } from 'react';

// Live clock ticking every second. Defaults to India Standard Time.
const LiveClock = ({ className = '', timeZone = 'Asia/Kolkata' }) => {
  const [now, setNow] = useState(() => new Date());

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
    [timeZone]
  );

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
