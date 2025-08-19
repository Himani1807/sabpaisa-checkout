import React, { useState } from 'react';
import { MapPin, Edit3 } from 'lucide-react';

interface AddressSectionProps {
  onAddressChange: (address: string) => void;
}

export const AddressSection: React.FC<AddressSectionProps> = ({ onAddressChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [address, setAddress] = useState('Pitampura, Delhi, 110034');

  const handleSave = () => {
    setIsEditing(false);
    onAddressChange(address);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-orange-600" />
          Delivery Address
        </h3>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-orange-600 hover:text-orange-700 flex items-center gap-1 text-sm"
        >
          <Edit3 className="w-4 h-4" />
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>
      
      {isEditing ? (
        <div className="space-y-3">
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none"
            rows={3}
            placeholder="Enter your complete address"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
            >
              Save Address
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setAddress('Pitampura, Delhi, 110034');
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Reset
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-gray-700 text-sm">{address}</p>
          <p className="text-xs text-gray-500 mt-1">Most recent address</p>
        </div>
      )}
    </div>
  );
};