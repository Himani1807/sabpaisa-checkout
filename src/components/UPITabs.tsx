import React, { useState } from 'react';
import { QrCode, Smartphone, User } from 'lucide-react';
import { QRCodeDisplay } from './QRCodeDisplay';
import { PaymentMethodIcon } from './PaymentMethodIcon';

interface UPITabsProps {
  upiId: string;
  onUpiIdChange: (value: string) => void;
  upiIdError?: string;
  amount: number;
  onUpiAppSelect?: (appId: string) => void;
  selectedUpiApp?: string;
}

interface UPIApp {
  id: string;
  name: string;
  iconType: 'phonepe' | 'googlepay' | 'paytm' | 'amazon-pay' | 'bhim' | 'mobikwik' | 'freecharge' | 'credpay';
}

const upiApps: UPIApp[] = [
  { id: 'phonepe', name: 'PhonePe', iconType: 'phonepe' },
  { id: 'googlepay', name: 'Google Pay', iconType: 'googlepay' },
  { id: 'paytm', name: 'Paytm', iconType: 'paytm' },
  { id: 'bhim', name: 'BHIM', iconType: 'bhim' },
  { id: 'mobikwik', name: 'MobiKwik', iconType: 'mobikwik' },
  { id: 'freecharge', name: 'Freecharge', iconType: 'freecharge' },
  { id: 'amazonpay', name: 'Amazon Pay', iconType: 'amazon-pay' },
  { id: 'cred', name: 'CRED Pay', iconType: 'credpay' }
];

export const UPITabs: React.FC<UPITabsProps> = ({
  upiId,
  onUpiIdChange,
  upiIdError,
  amount,
  onUpiAppSelect,
  selectedUpiApp
}) => {
  const [activeTab, setActiveTab] = useState<'upiid' | 'qr' | 'apps'>('apps');

  const tabs = [
    { id: 'apps' as const, label: 'UPI Apps', icon: Smartphone },
    { id: 'qr' as const, label: 'Scan QR', icon: QrCode },
    { id: 'upiid' as const, label: 'UPI ID', icon: User }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'apps':
        return (
          <div className="space-y-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Choose your preferred UPI app:</p>
            <div className="grid grid-cols-3 gap-3 max-h-56 overflow-y-auto">
              {upiApps.map((app) => (
                <button
                  key={app.id}
                  className={`p-3 border rounded-lg transition-all duration-200 text-center group transform hover:scale-105 ${
                    selectedUpiApp === app.id
                      ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200'
                      : 'border-gray-200 hover:border-orange-500 hover:bg-orange-50'
                  }`}
                  onClick={() => {
                    if (onUpiAppSelect) {
                      onUpiAppSelect(app.id);
                    }
                  }}
                >
                  <div className="mb-1 group-hover:scale-110 transition-transform">
                    <PaymentMethodIcon type={app.iconType} className="w-10 h-10 mx-auto" />
                  </div>
                  <div className={`text-xs font-medium transition-colors ${
                    selectedUpiApp === app.id ? 'text-orange-600' : 'text-gray-700 group-hover:text-orange-600'
                  }`}>
                    {app.name}
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-500 text-center">
              Tap on your preferred app to continue payment
            </p>
          </div>
        );

      case 'qr':
        return (
          <div className="space-y-4 text-center">
            <QRCodeDisplay amount={amount} />
            <p className="text-xs text-gray-500">
              Scan the QR code with any UPI app to pay
            </p>
          </div>
        );

      case 'upiid':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter UPI ID
              </label>
              <input
                type="email"
                inputMode="email"
                placeholder="yourname@upi"
                value={upiId}
                onChange={(e) => onUpiIdChange(e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg transition-colors focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
                  upiIdError ? 'border-red-500' : 'border-gray-300'
                }`}
                aria-label="Enter your UPI ID"
                aria-describedby="upi-help"
              />
              {upiIdError && (
                <p className="mt-1 text-sm text-red-600">{upiIdError}</p>
              )}
              <p id="upi-help" className="mt-2 text-sm text-gray-500">
                Enter your UPI ID (e.g., yourname@paytm, yourname@gpay)
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 mt-4">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8" aria-label="UPI Payment Options">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div 
        className="animate-fade-in-tab"
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {renderTabContent()}
      </div>
    </div>
  );
};