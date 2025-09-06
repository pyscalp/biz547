import React from 'react';
import * as LucideIcons from 'lucide-react';

function Card({ title, description, icon, image, className = '' }) {
  const IconComponent = icon ? LucideIcons[icon] : null;

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center ${className}`}>
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover rounded-md mb-4" loading="lazy" />
      )}
      {IconComponent && (
        <div className="mb-4 p-3 bg-primary-light text-primary rounded-full">
          <IconComponent size={48} />
        </div>
      )}
      <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
      <p className="text-secondary-dark">{description}</p>
    </div>
  );
}

export default Card;