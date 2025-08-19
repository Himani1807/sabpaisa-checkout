import React from 'react';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { PaymentMethodIcon } from './PaymentMethodIcon';
import { Tooltip } from './Tooltip';

interface PaymentMethodCardProps {
  id: string;
  title: string;
  subtitle: string;
  icon: 'upi' | 'card' | 'wallet' | 'netbanking' | 'bnpl' | 'emi' | 'cod';
  isSelected: boolean;
  isExpanded: boolean;
  onClick: () => void;
  onBack?: () => void;
  children?: React.ReactNode;
  disabled?: boolean;
  isLastUsed?: boolean;
  showTooltip?: boolean;
  tooltipContent?: string;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  title,
  subtitle,
  icon,
  isSelected,
  isExpanded,
  onClick,
  onBack,
  children,
  disabled = false,
  isLastUsed = false,
  showTooltip = false,
  tooltipContent = ''
}) => {
  return (
    <div className={`
      border-2 rounded-xl transition-all duration-300 cursor-pointer relative
      ${isSelected 
        ? 'border-orange-500 bg-orange-50 shadow-lg ring-1 ring-orange-500/20' 
        : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-md hover:bg-gray-50'
      }
      ${disabled ? 'opacity-50 cursor-not-allowed hover:bg-white hover:border-gray-200' : ''}
    `}>
      {isLastUsed && (
        <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 shadow-md z-10">
          <span>✓</span>
          <span>Last used</span>
        </div>
      )}
      <div 
        onClick={disabled ? undefined : onClick}
        className="p-4 flex items-center justify-between"
        role={disabled ? undefined : "button"}
        tabIndex={disabled ? -1 : 0}
        aria-label={disabled ? `${title} is currently disabled` : `Select ${title} payment method`}
        onKeyDown={disabled ? undefined : (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
      >
        <div className="flex items-center gap-4">
          <PaymentMethodIcon type={icon} className="w-12 h-12 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-800">{title}</h3>
              {showTooltip && tooltipContent && !disabled && (
                <Tooltip content={tooltipContent} position="right" />
              )}
            </div>
            <p className="text-sm text-gray-600">{subtitle}</p>
          </div>
        </div>
        {!disabled && (
          <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
            isExpanded ? 'rotate-90' : ''
          }`} />
        )}
      </div>
      
      <div className={`transition-all duration-300 ${
        isExpanded ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
      } ${isExpanded ? 'overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100' : 'overflow-hidden'}`}>
        <div className="px-4 pb-4 border-t border-gray-200">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-4 mt-4 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to payment methods
            </button>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};