import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleOrderSummaryProps {
  total: number;
  productName: string;
  productImage: string;
  selectedAddress?: {
    id: string;
    label: string;
    address: string;
  };
  subtotal?: number;
  shipping?: number;
  gst?: number;
  couponDiscount?: number;
  couponCode?: string;
  isCouponApplied?: boolean;
}

export const CollapsibleOrderSummary: React.FC<CollapsibleOrderSummaryProps> = ({
  total,
  productName,
  productImage,
  selectedAddress,
  subtotal = 791,
  shipping = 0,
  gst = 0,
  couponDiscount = 0,
  couponCode = '',
  isCouponApplied = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 checkout-section-spacing">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        aria-expanded={isExpanded}
        aria-controls="order-details"
        aria-label={isExpanded ? "Collapse order details" : "Expand order details"}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-gray-800">Order Total: ₹{total}</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      
      <div 
        id="order-details"
        className={`transition-all duration-300 ${isExpanded ? 'max-h-96 overflow-y-auto' : 'max-h-0 overflow-hidden'}`}
        role="region"
        aria-labelledby="order-summary"
      >
        <div className="px-4 pb-4 border-t border-gray-100">
          <div className="flex gap-4 mb-4 pt-4">
            <img 
              src={productImage}
              alt={productName}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h4 className="font-medium text-gray-800 text-sm mb-1">{productName}</h4>
              <p className="text-gray-600 text-sm">Quantity: 1</p>
            </div>
          </div>
          
          <div className="space-y-3 text-sm">
            {/* Subtotal */}
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">₹{subtotal.toFixed(2)}</span>
            </div>
            
            {/* Shipping */}
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping:</span>
              <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                {shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
              </span>
            </div>
            
            {/* GST */}
            <div className="flex justify-between">
              <span className="text-gray-600">GST (18%):</span>
              <span className="font-medium">₹{gst.toFixed(2)}</span>
            </div>
            
            {/* Coupon Savings */}
            {isCouponApplied && couponDiscount > 0 && (
              <div className="flex justify-between text-green-600 bg-green-50 -mx-2 px-2 py-2 rounded">
                <span className="font-medium flex items-center gap-1">
                  <span>🎉</span>
                  <span>Coupon "{couponCode}" Applied:</span>
                </span>
                <span className="font-semibold">-₹{couponDiscount.toLocaleString()}</span>
              </div>
            )}
            
            {/* Final Total */}
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-orange-600">₹{total.toFixed(2)}</span>
              </div>
              {isCouponApplied && couponDiscount > 0 && (
                <div className="text-xs text-green-600 text-right mt-1">
                  You saved ₹{couponDiscount.toLocaleString()}!
                </div>
              )}
            </div>
          </div>
          
          {selectedAddress && (
            <div className="mt-4 pt-3 border-t border-gray-100">
              <div className="text-sm">
                <p className="text-gray-600 font-medium mb-1">Delivery to:</p>
                <p className="text-gray-800 font-medium">{selectedAddress.label}</p>
                <p className="text-gray-600 text-xs">{selectedAddress.address}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};