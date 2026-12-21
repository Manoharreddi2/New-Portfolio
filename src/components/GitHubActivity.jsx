import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import { Icon } from './Icons';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const handle = profile.github.split('/').pop();

// Group days into week columns (Sunday first), padding the first week.
function toWeeks(days) {
  const weeks = [];
  let week = [];
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < firstDow; i++) week.push(null);
  days.forEach((d) => {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  });
  if (week.length) weeks.push(week);
  return weeks;
}

function label(d) {
  const date = new Date(`${d.date}T00:00:00Z`);
  const when = `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
  if (d.count == null) return when;
  if (d.count === 0) return `No contributions on ${when}`;
  return `${d.count} contribution${d.count === 1 ? '' : 's'} on ${when}`;
}

const GitHubActivity = () => {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { if (!cancelled) (d.days?.length ? setData(d) : setFailed(true)); })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, []);

  // On narrow screens the grid scrolls sideways; start at the most recent weeks.
  useEffect(() => {
    if (data && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  if (failed) return null;

  const weeks = data ? toWeeks(data.days) : [];
  // Label a week when its first day is in the first seven days of a month.
  const monthLabels = weeks.map((w) => {
    const first = w.find(Boolean);
    if (!first) return '';
    const date = new Date(`${first.date}T00:00:00Z`);
    return date.getUTCDate() <= 7 ? MONTHS[date.getUTCMonth()] : '';
  });

  return (
    <div className="gh reveal visible">
      <div className="gh-head">
        <p className="gh-title">
          {data ? (
            <><strong>{data.total.toLocaleString('en-IN')}</strong> contributions in the last year</>
          ) : (
            'Loading GitHub activity…'
          )}
        </p>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
          @{handle} on GitHub <Icon name="arrowUpRight" size={15} />
        </a>
      </div>

      <div className="gh-scroll" ref={scroller}>
        <div className={`gh-graph ${data ? '' : 'is-loading'}`} style={{ '--weeks': weeks.length || 53 }}>
          <div className="gh-months" aria-hidden="true">
            {monthLabels.map((m, i) => <span key={i}>{m}</span>)}
          </div>
          <div className="gh-grid" role="img" aria-label={data ? `${data.total} GitHub contributions in the last year` : 'Loading'}>
            {(data ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map((w, i) => (
              <div className="gh-week" key={i}>
                {w.map((d, j) =>
                  d ? (
                    <span key={j} className="gh-day" data-level={d.level} title={label(d)} />
                  ) : (
                    <span key={j} className={`gh-day ${data ? 'gh-empty' : ''}`} />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gh-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => <span key={l} className="gh-day" data-level={l} />)}
        <span>More</span>
      </div>
    </div>
  );
};

export default GitHubActivity;
