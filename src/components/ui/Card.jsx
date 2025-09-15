import React from 'react';

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'rounded-lg overflow-hidden';
  
  const variants = {
    default: 'bg-surface shadow-md',
    elevated: 'bg-surface shadow-lg',
    outlined: 'border border-white/20 bg-white/5',
    glass: 'glass-effect'
  };
  
  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;