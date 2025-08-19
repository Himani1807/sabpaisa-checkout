import React from 'react';
import { CreditCard, Eye, EyeOff } from 'lucide-react';

interface Card3DProps {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  isFlipped: boolean;
  cardType: string;
  showCvv?: boolean;
  onToggleCvvVisibility?: () => void;
}

export const Card3D: React.FC<Card3DProps> = ({
  cardNumber,
  cardholderName,
  expiryDate,
  cvv,
  isFlipped,
  cardType,
  showCvv = false,
  onToggleCvvVisibility
}) => {
  const formatCardNumber = (number: string) => {
    const cleaned = number.replace(/\s/g, '');
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    return formatted || '•••• •••• •••• ••••';
  };

  const getCardTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return 'from-blue-600 to-blue-800';
      case 'mastercard':
        return 'from-red-600 to-orange-600';
      case 'rupay':
        return 'from-green-600 to-blue-600';
      case 'amex':
        return 'from-gray-600 to-gray-800';
      case 'discover':
        return 'from-orange-600 to-yellow-600';
      case 'diners':
        return 'from-purple-600 to-indigo-600';
      case 'jcb':
        return 'from-blue-700 to-green-600';
      default:
        return 'from-gray-600 to-gray-800';
    }
  };

  const getCardTypeLogo = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return (
          <div className="text-white font-bold text-lg italic">VISA</div>
        );
      case 'mastercard':
        return (
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-red-500 rounded-full opacity-80"></div>
            <div className="w-6 h-6 bg-yellow-500 rounded-full opacity-80 -ml-3"></div>
          </div>
        );
      case 'rupay':
        return (
          <div className="text-white font-bold text-lg">RuPay</div>
        );
      case 'amex':
        return (
          <div className="text-white font-bold text-lg">AMEX</div>
        );
      case 'discover':
        return (
          <div className="text-white font-bold text-lg">DISCOVER</div>
        );
      case 'diners':
        return (
          <div className="text-white font-bold text-sm">DINERS CLUB</div>
        );
      case 'jcb':
        return (
          <div className="text-white font-bold text-lg">JCB</div>
        );
      default:
        return <CreditCard className="w-8 h-8 text-white opacity-60" />;
    }
  };

  return (
    <div className="perspective-1000 w-full max-w-sm mx-auto mb-6">
      <div className={`relative w-full h-48 sm:h-56 transform-style-preserve-3d transition-transform duration-700 ${
        isFlipped ? 'rotate-y-180' : ''
      }`}>
        {/* Front of Card */}
        <div className={`absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br ${getCardTypeColor(cardType)} p-4 sm:p-6 text-white shadow-2xl`}>
          <div className="flex justify-between items-start mb-4 sm:mb-8">
            <div className="w-10 h-6 sm:w-12 sm:h-8 bg-yellow-400 rounded opacity-80"></div>
            <div className="flex flex-col items-end gap-1">
              <div className="scale-75 sm:scale-100">
                {getCardTypeLogo(cardType)}
              </div>
              {cardType !== 'unknown' && (
                <div className="text-xs opacity-75 font-medium uppercase tracking-wide">
                  {cardType}
                </div>
              )}
            </div>
          </div>
          
          <div className="mb-4 sm:mb-6">
            <div className="text-lg sm:text-2xl font-mono tracking-wider">
              {formatCardNumber(cardNumber)}
            </div>
          </div>
          
          <div className="flex justify-between items-end">
            <div className="flex-1 min-w-0 mr-4">
              <div className="text-xs opacity-70 mb-1">CARDHOLDER NAME</div>
              <div className="font-semibold uppercase text-sm sm:text-base truncate">
                {cardholderName || 'YOUR NAME'}
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="text-xs opacity-70 mb-1">EXPIRES</div>
              <div className="font-semibold text-sm sm:text-base">
                {expiryDate || 'MM/YY'}
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br ${getCardTypeColor(cardType)} text-white shadow-2xl`}>
          <div className="w-full h-8 sm:h-12 bg-black mt-4 sm:mt-6"></div>
          <div className="p-4 sm:p-6">
            <div className="flex justify-end mb-4">
              <div className="bg-white text-black px-3 py-2 rounded text-right relative">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-xs mr-2">CVV</div>
                  {onToggleCvvVisibility && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCvvVisibility();
                      }}
                      className="text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      {showCvv ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <EyeOff className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
                <div className="font-mono font-bold text-sm">
                  {showCvv ? (cvv || '•••') : (cvv ? '•'.repeat(cvv.length) : '•••')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};