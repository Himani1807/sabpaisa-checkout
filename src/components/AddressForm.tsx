import React, { useState } from 'react';
import { Save } from 'lucide-react';

interface Address {
  id: string;
  label: string;
  address: string;
  isSelected: boolean;
}

interface AddressFormProps {
  address?: Address;
  onSave: (address: Omit<Address, 'id' | 'isSelected'>) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  address,
  onSave,
  onCancel,
  isEditing = false
}) => {
  const [formData, setFormData] = useState({
    label: address?.label || '',
    address: address?.address || ''
  });

  const [errors, setErrors] = useState({
    label: '',
    address: ''
  });

  const validateForm = () => {
    const newErrors = {
      label: formData.label.trim() ? '' : 'Label is required',
      address: formData.address.trim() ? '' : 'Address is required'
    };
    setErrors(newErrors);
    return !newErrors.label && !newErrors.address;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({
        label: formData.label.trim(),
        address: formData.address.trim()
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address Label *
        </label>
        <input
          type="text"
          placeholder="e.g., Home, Office, Friend's Place"
          value={formData.label}
          onChange={(e) => handleInputChange('label', e.target.value)}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
            errors.label ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {errors.label && (
          <p className="text-red-600 text-xs mt-1">{errors.label}</p>
        )}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Full Address *
        </label>
        <textarea
          placeholder="House/Flat No, Street, Area, City, State - Pincode"
          value={formData.address}
          onChange={(e) => handleInputChange('address', e.target.value)}
          rows={3}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none ${
            errors.address ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {errors.address && (
          <p className="text-red-600 text-xs mt-1">{errors.address}</p>
        )}
      </div>
      
      <div className="flex items-center justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
        >
          <Save className="w-4 h-4" />
          {isEditing ? 'Update Address' : 'Save Address'}
        </button>
      </div>
    </form>
  );
};