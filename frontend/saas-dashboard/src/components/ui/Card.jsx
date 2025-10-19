// src/components/ui/Card.jsx

import React from 'react';

const Card = ({ children, className = '', title, actions, ...props }) => {
  const handleCardClick = (e) => {
    // Prevent the click from bubbling up to the grid item
    e.stopPropagation();
  };

  return (
    <div 
      className={`card ${className}`} 
      onClick={handleCardClick}
      {...props}
    >
      {(title || actions) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;