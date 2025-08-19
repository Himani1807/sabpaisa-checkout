import React from 'react';
import { Lock, Loader2 } from 'lucide-react';

interface StickyPayButtonProps {
  amount: number;
  isEnabled: boolean;
  isLoading: boolean;
  onClick: () => void;
  hidden?: boolean;
}

export const StickyPayButton: React.FC<StickyPayButtonProps> = ({
  amount,
  isEnabled,
  isLoading,
  onClick,
  hidden = false
}) => {
  if (hidden) return null;
  
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 keyboard-safe-padding">
      {/* Enhanced backdrop with gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-white/80 backdrop-blur-sm rounded-2xl -z-10"></div>
      
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-gray-200/50">
          <button
            onClick={onClick}
            disabled={!isEnabled || isLoading}
            className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2 min-h-[60px] touch-manipulation transform ${
              isEnabled && !isLoading
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700 pay-button-glow active:scale-98 hover:scale-[1.02]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-md'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="animate-pulse">Processing...</span>
              </>
            ) : (
              <>
                <Lock className="w-5 h-5 drop-shadow-sm" />
                <span className="drop-shadow-sm">Pay ₹{amount.toFixed(2)}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};