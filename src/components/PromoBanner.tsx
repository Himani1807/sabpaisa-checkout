import React from 'react';
import { Tag, CheckCircle } from 'lucide-react';

interface PromoBannerProps {
  couponCode: string;
  discountAmount: number;
  isApplied: boolean;
  onApply: () => void;
  onRemove: () => void;
  onViewAllCoupons?: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  couponCode,
  discountAmount,
  isApplied,
  onApply,
  onRemove,
  onViewAllCoupons
}) => {
  if (isApplied) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="flex items-center gap-3">
          {/* Left: Icon */}
          <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full flex-shrink-0">
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          
          {/* Center: Title and Subtext */}
          <div className="flex-1 min-w-0">
            <div className="font-medium text-green-800 text-sm leading-tight mb-0.5">
              You saved ₹{discountAmount.toLocaleString()}
            </div>
            <p className="text-xs text-green-700">
              "{couponCode}" applied
            </p>
          </div>
          
          {/* Right: Remove Button */}
          <button
            onClick={onRemove}
            className="px-3 py-2 text-green-700 border border-green-300 rounded-lg hover:bg-green-100 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 text-xs font-medium flex-shrink-0 min-w-[70px] transform hover:scale-105 active:scale-95"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg p-3">
      <div className="flex items-center gap-3">
        {/* Left: Icon */}
        <div className="flex items-center justify-center w-8 h-8 bg-orange-100 rounded-full flex-shrink-0">
          <Tag className="w-4 h-4 text-orange-600" />
        </div>
        
        {/* Center: Title and Subtext */}
        <div className="flex-1 min-w-0">
          <div className="font-medium text-gray-800 text-sm leading-tight mb-0.5">
            Save ₹{discountAmount.toLocaleString()} with "{couponCode}"
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
            <span>Limited time offer</span>
            {onViewAllCoupons && (
              <>
                <span className="text-gray-400">•</span>
                <button
                  onClick={onViewAllCoupons}
                  className="text-orange-600 hover:text-orange-700 font-medium transition-colors underline-offset-2 hover:underline"
                >
                  View all coupons
                </button>
              </>
            )}
          </div>
        </div>
        
        {/* Right: Apply Button */}
        <button
          onClick={onApply}
          className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all duration-200 font-medium shadow-sm text-sm flex-shrink-0 min-w-[80px] transform hover:scale-105 active:scale-95"
        >
          Apply
        </button>
      </div>
    </div>
  );
};