import React from 'react';
import './Card.css';

const Card = ({ children, className = '', onClick }) => {
  return (
    <div className={`card ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children }) => (
  <div className="card-header">{children}</div>
);

export const CardBody = ({ children }) => (
  <div className="card-body">{children}</div>
);

export const CardFooter = ({ children }) => (
  <div className="card-footer">{children}</div>
);

export default Card;