import React, { useEffect, useState } from 'react';
import SabPaisaLogo from '../Sabpaisa-logo.svg';

interface SabPaisaLoadingScreenProps {
  onComplete: () => void;
}

const loadingMessages = [
  "One moment — setting up your secure payment session"
];

export const SabPaisaLoadingScreen: React.FC<SabPaisaLoadingScreenProps> = ({
  onComplete
}) => {
  const [dots, setDots] = useState('');
  const [messageIndex] = useState(() => Math.floor(Math.random() * loadingMessages.length));

  // Animate loading dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev.length >= 3) return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Auto-complete after minimum duration
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // 2 second minimum duration

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
      {/* Main Content Container */}
      <div className="flex flex-col items-center justify-center max-w-md mx-auto px-6 text-center">
        
        {/* Loading Animation */}
        <div className="mb-8 relative">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-2 w-12 h-12 border-4 border-transparent border-t-orange-500 rounded-full animate-spin animate-reverse"></div>
        </div>

        {/* Loading Message */}
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-800 leading-relaxed">
            {loadingMessages[messageIndex]}
            <span className="inline-block w-8 text-left">{dots}</span>
          </h2>
        </div>

        {/* SabPaisa Logo */}
        <div className="mb-4 opacity-80">
          <img 
            src={SabPaisaLogo} 
            alt="SabPaisa" 
            className="h-8 w-auto mx-auto filter brightness-75"
            style={{ maxWidth: '200px' }}
          />
        </div>

        {/* Powered by text */}
        <div className="text-xs text-gray-500 font-medium">
          Powered by SabPaisa
        </div>

        {/* Shimmer effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none"></div>
      </div>
    </div>
  );
};