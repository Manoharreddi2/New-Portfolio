import React from 'react';

// Editorial section heading: a small label, then a large serif title.
const SectionHeader = ({ eyebrow, title, children }) => (
  <div className="section-head reveal">
    <p className="label">{eyebrow}</p>
    <h2 className="section-title">{title}</h2>
    {children && <p className="section-lead">{children}</p>}
  </div>
);

export default SectionHeader;
