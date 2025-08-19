import React from 'react';

interface InfoLabelProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const InfoLabel: React.FC<InfoLabelProps> = ({ 
  children, 
  icon, 
  className = '' 
}) => {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-600 font-medium ${className}`}>
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </div>
  );
};