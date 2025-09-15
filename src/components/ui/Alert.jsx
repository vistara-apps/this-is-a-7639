import React from 'react';
import { AlertTriangle, Info, CheckCircle } from 'lucide-react';

const Alert = ({ children, variant = 'info', className = '' }) => {
  const variants = {
    info: {
      classes: 'bg-blue-500/10 border-blue-500/30 text-blue-100',
      icon: Info
    },
    warning: {
      classes: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-100',
      icon: AlertTriangle
    },
    success: {
      classes: 'bg-green-500/10 border-green-500/30 text-green-100',
      icon: CheckCircle
    }
  };
  
  const { classes, icon: Icon } = variants[variant];
  
  return (
    <div className={`flex items-start space-x-3 p-4 rounded-lg border ${classes} ${className}`}>
      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default Alert;