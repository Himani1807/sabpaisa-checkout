import React from 'react';
import { CreditCard } from 'lucide-react';

interface CardBrandIconProps {
  cardType: string;
  className?: string;
}

export const CardBrandIcon: React.FC<CardBrandIconProps> = ({ cardType, className = "w-8 h-5" }) => {
  const getCardBrandIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return (
          <div className={`${className} bg-blue-600 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">VISA</span>
          </div>
        );
      case 'mastercard':
        return (
          <div className={`${className} bg-gradient-to-r from-red-500 to-yellow-500 rounded flex items-center justify-center relative overflow-hidden`}>
            <div className="flex items-center gap-0.5">
              <div className="w-2 h-2 bg-red-500 rounded-full opacity-90"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full opacity-90 -ml-1"></div>
            </div>
          </div>
        );
      case 'rupay':
        return (
          <div className={`${className} bg-gradient-to-r from-green-600 to-blue-600 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">RUPAY</span>
          </div>
        );
      case 'amex':
        return (
          <div className={`${className} bg-blue-700 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">AMEX</span>
          </div>
        );
      case 'discover':
        return (
          <div className={`${className} bg-orange-600 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">DISC</span>
          </div>
        );
      case 'diners':
        return (
          <div className={`${className} bg-purple-600 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">DC</span>
          </div>
        );
      case 'jcb':
        return (
          <div className={`${className} bg-blue-800 rounded flex items-center justify-center`}>
            <span className="text-white font-bold text-xs">JCB</span>
          </div>
        );
      default:
        return (
          <div className={`${className} bg-gray-400 rounded flex items-center justify-center`}>
            <CreditCard className="w-4 h-3 text-white" />
          </div>
        );
    }
  };

  return getCardBrandIcon(cardType);
};