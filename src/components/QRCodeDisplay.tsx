import React from 'react';
import { QrCode, Smartphone, CheckCircle } from 'lucide-react';

interface QRCodeDisplayProps {
  amount: number;
}

export const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ amount }) => {
  return (
    <div className="bg-white border-2 border-dashed border-orange-300 rounded-2xl p-6 text-center space-y-4">
      {/* Header with UPI Icon */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
          <QrCode className="w-5 h-5 text-orange-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">Scan to Pay</h3>
      </div>

      {/* QR Code Container */}
      <div className="relative">
        <div className="w-48 h-48 mx-auto mb-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm flex items-center justify-center transform hover:scale-105 transition-transform duration-200">
          {/* QR Code Placeholder - In production, this would be a real QR code */}
          <div className="w-40 h-40 bg-black relative rounded-lg overflow-hidden">
            <div className="absolute inset-2 bg-white rounded"></div>
            <div className="absolute inset-4 bg-black rounded"></div>
            <div className="absolute inset-6 bg-white rounded"></div>
            <div className="absolute inset-8 bg-black flex items-center justify-center rounded">
              <QrCode className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        {/* Decorative corners */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-orange-400 rounded-tl-lg"></div>
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-orange-400 rounded-tr-lg"></div>
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-orange-400 rounded-bl-lg"></div>
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-orange-400 rounded-br-lg"></div>
      </div>

      {/* Instructions */}
      <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <Smartphone className="w-5 h-5 text-orange-600 flex-shrink-0" />
          <span className="text-sm font-medium text-orange-800">How to pay:</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-orange-700 leading-relaxed">Open any UPI app (GPay, PhonePe, Paytm, etc.)</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-orange-700 leading-relaxed">Scan the QR code above</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-orange-700 leading-relaxed">
              Verify amount: <span className="font-semibold">₹{amount.toLocaleString()}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Payment secure badge */}
      <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Secured by UPI</span>
      </div>
    </div>
  );
};