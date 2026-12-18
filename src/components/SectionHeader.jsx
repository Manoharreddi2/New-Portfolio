import React from 'react';

const SectionHeader = ({ index, eyebrow, title, children }) => (
  <div className="section-header reveal">
    <span className="eyebrow"><span className="eyebrow-num">{index}</span>{eyebrow}</span>
    <h2>{title}</h2>
    {children && <p className="section-lead">{children}</p>}
  </div>
);

export default SectionHeader;
