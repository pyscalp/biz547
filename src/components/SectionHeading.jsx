import React from 'react';

function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && <p className="text-primary text-lg font-medium mb-2">{subtitle}</p>}
      <h2 className="text-4xl font-bold text-text leading-tight">{title}</h2>
    </div>
  );
}

export default SectionHeading;