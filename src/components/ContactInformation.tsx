import React from 'react';
import { Phone, Mail, Check } from 'lucide-react';

interface ContactInformationProps {
  phone: string;
  email: string;
  onPhoneChange: (phone: string) => void;
  onEmailChange: (email: string) => void;
  phoneValid: boolean;
  emailValid: boolean;
}

export const ContactInformation: React.FC<ContactInformationProps> = ({
  phone,
  email,
  onPhoneChange,
  onEmailChange,
  phoneValid,
  emailValid
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="w-4 h-4 inline mr-1" />
            Phone Number
          </label>
          <div className="relative">
            <input
              type="tel"
              inputMode="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all ${
                phone && phoneValid ? 'border-green-500' : phone && !phoneValid ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {phone && phoneValid && (
              <Check className="absolute right-3 top-3 w-5 h-5 text-green-500" />
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Mail className="w-4 h-4 inline mr-1" />
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              inputMode="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all ${
                email && emailValid ? 'border-green-500' : email && !emailValid ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {email && emailValid && (
              <Check className="absolute right-3 top-3 w-5 h-5 text-green-500" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};