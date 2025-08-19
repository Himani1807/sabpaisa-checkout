import React, { useState, useRef } from 'react';
import { HelpCircle } from 'lucide-react';

interface TooltipProps {
  content: string;
  children?: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const showTooltip = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(true);
  };

  const hideTooltip = () => {
    if (isMobile) return; // Keep visible on mobile until tap outside
    timeoutRef.current = setTimeout(() => setIsVisible(false), 100);
  };

  const handleTouchStart = () => {
    setIsMobile(true);
    setIsVisible(!isVisible);
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom':
        return 'top-full left-1/2 -translate-x-1/2 mt-2';
      case 'left':
        return 'right-full top-1/2 -translate-y-1/2 mr-2';
      case 'right':
        return 'left-full top-1/2 -translate-y-1/2 ml-2';
      default: // top
        return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
    }
  };

  const getArrowClasses = () => {
    switch (position) {
      case 'bottom':
        return 'absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-800';
      case 'left':
        return 'absolute -right-1 top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-800';
      case 'right':
        return 'absolute -left-1 top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-800';
      default: // top
        return 'absolute -bottom-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800';
    }
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onTouchStart={handleTouchStart}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        tabIndex={0}
        className="cursor-help focus:outline-none focus:ring-2 focus:ring-orange-500/50 rounded-full p-1"
        aria-describedby={isVisible ? `tooltip-${Math.random().toString(36).substring(2, 11)}` : undefined}
        aria-label="More information"
        role="button"
      >
        {children || <HelpCircle className="w-4 h-4 text-gray-500 hover:text-gray-700 transition-colors" />}
      </div>
      
      {isVisible && (
        <div className={`absolute z-50 ${getPositionClasses()}`}>
          <div 
            id="tooltip"
            role="tooltip"
            className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg shadow-xl max-w-xs whitespace-normal border border-gray-700 backdrop-blur-sm bg-opacity-95 animate-fade-in-tooltip"
          >
            {content}
            <div className={getArrowClasses()}></div>
          </div>
        </div>
      )}
      
      {/* Mobile backdrop to close tooltip */}
      {isVisible && isMobile && (
        <div
          className="fixed inset-0 z-40"
          onTouchStart={() => setIsVisible(false)}
        />
      )}
    </div>
  );
};