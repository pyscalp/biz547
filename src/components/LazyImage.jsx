import React from 'react';

function LazyImage({ src, alt, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy" // Native lazy loading
    />
  );
}

export default LazyImage;