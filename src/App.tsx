import { useState, useCallback, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  CheckCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { PaymentMethodCard } from './components/PaymentMethodCard';
import { CollapsibleOrderSummary } from './components/CollapsibleOrderSummary';
import { AddressSelector } from './components/AddressSelector';
import { Card3D } from './components/Card3D';
import { CardBrandIcon } from './components/CardBrandIcon';
import { StickyPayButton } from './components/StickyPayButton';
import { PromoBanner } from './components/PromoBanner';
import { UPITabs } from './components/UPITabs';
import { SabPaisaLoadingScreen } from './components/SabPaisaLoadingScreen';
import { PaymentMethodIcon } from './components/PaymentMethodIcon';
import SabPaisaLogo from './Sabpaisa-logo.svg';
import { usePaymentValidation } from './hooks/usePaymentValidation';
import { usePaymentMethods } from './hooks/usePaymentMethods';


const wallets = [
  { id: 'airtel', name: 'Airtel Payments Bank', iconType: 'airtel' as const },
  { id: 'amazonpay', name: 'Amazon Pay', iconType: 'amazon-pay' as const },
  { id: 'credpay', name: 'CRED Pay', iconType: 'credpay' as const },
  { id: 'freecharge', name: 'Freecharge', iconType: 'freecharge' as const },
  { id: 'mobikwik', name: 'MobiKwik', iconType: 'mobikwik' as const }
];

const bnplProviders = [
  { id: 'lazypay', name: 'LazyPay', iconType: 'lazypay' as const },
  { id: 'zestmoney', name: 'ZestMoney', iconType: 'zestmoney' as const },
  { id: 'simpl', name: 'Simpl', iconType: 'simpl' as const }
];

const banks = [
  'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 
  'Kotak Mahindra Bank', 'Yes Bank', 'Bank of Baroda', 'Punjab National Bank',
  'Bank of India', 'Canara Bank', 'Union Bank of India', 'Indian Bank',
  'Central Bank of India', 'Indian Overseas Bank', 'UCO Bank', 'Bank of Maharashtra',
  'Punjab and Sind Bank', 'IDBI Bank', 'Federal Bank', 'South Indian Bank',
  'Karnataka Bank', 'Tamilnad Mercantile Bank', 'City Union Bank', 'Dhanlaxmi Bank',
  'Nainital Bank', 'Catholic Syrian Bank', 'Karur Vysya Bank', 'Lakshmi Vilas Bank'
];

function App() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [cvvFocused, setCvvFocused] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);
  const [lastUsedMethod, setLastUsedMethod] = useState<string | null>(null);
  const [saveCard, setSaveCard] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);
  
  const subtotal = 791;
  const shipping = 0;
  const gst = 0; // GST included in subtotal
  const couponDiscount = 450;
  const finalTotal = couponApplied ? Math.max(0, subtotal + shipping + gst - couponDiscount) : subtotal + shipping + gst;
  
  const { paymentMethods, recordPaymentMethodUsage, processPayment, isProcessing, error } = usePaymentMethods(finalTotal);
  
  const [addresses, setAddresses] = useState([
    {
      id: '1',
      label: 'Rani Bagh, Delhi',
      address: 'House No. 123, Rani Bagh, Delhi - 110034',
      isSelected: true
    },
    {
      id: '2',
      label: 'Pitampura, Delhi',
      address: 'Flat 456, Pitampura, Delhi - 110088',
      isSelected: false
    }
  ]);

  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    upiId: '',
    selectedUpiApp: '',
    selectedWallet: '',
    selectedBank: '',
    selectedBNPL: '',
    selectedAddress: '1',
    customerName: 'John Doe',
    customerEmail: 'customer@example.com',
    customerMobile: '9876543210',
    customerAddress: '123 Test Street, Test City, Test State - 123456'
  });
  
  const { errors, validateField, detectCardType } = usePaymentValidation('en');

  // Load last used payment method on component mount
  useEffect(() => {
    const savedLastUsed = localStorage.getItem('lastUsedPaymentMethod');
    // Always default to UPI for this demo to show "Last used" on UPI
    setLastUsedMethod('upi');
    localStorage.setItem('lastUsedPaymentMethod', 'upi');
    
    if (savedLastUsed === 'upi' || !savedLastUsed) {
      setSelectedMethod('upi'); // Auto-expand UPI as the default/last used method
    }
  }, []);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleInputChange = useCallback((field: string, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    }
    
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    validateField(field, formattedValue);
  }, [validateField]);

  const handleMethodSelect = (methodId: string) => {
    if (selectedMethod === methodId) {
      setSelectedMethod(null);
    } else {
      setSelectedMethod(methodId);
    }
  };

  const handleAddressSelect = (addressId: string) => {
    setAddresses(prevAddresses => 
      prevAddresses.map(addr => ({
        ...addr,
        isSelected: addr.id === addressId
      }))
    );
    setFormData(prev => ({ ...prev, selectedAddress: addressId }));
  };

  const handleAddressUpdate = (addressId: string, updatedAddress: Omit<typeof addresses[0], 'id' | 'isSelected'>) => {
    setAddresses(prevAddresses => 
      prevAddresses.map(addr => 
        addr.id === addressId 
          ? { ...addr, ...updatedAddress }
          : addr
      )
    );
  };

  const handleAddressAdd = (newAddress: Omit<typeof addresses[0], 'id' | 'isSelected'>) => {
    const newId = (addresses.length + 1).toString();
    setAddresses(prevAddresses => [
      ...prevAddresses,
      {
        id: newId,
        ...newAddress,
        isSelected: false
      }
    ]);
  };

  const handleAddressDelete = (addressId: string) => {
    setAddresses(prevAddresses => {
      const remainingAddresses = prevAddresses.filter(addr => addr.id !== addressId);
      
      // If we deleted the selected address and there are remaining addresses, select the first one
      const deletedWasSelected = prevAddresses.find(addr => addr.id === addressId)?.isSelected;
      if (deletedWasSelected && remainingAddresses.length > 0) {
        return remainingAddresses.map((addr, index) => ({
          ...addr,
          isSelected: index === 0
        }));
      }
      
      return remainingAddresses;
    });
  };

  const handleCouponApply = () => {
    setCouponApplied(true);
  };

  const handleCouponRemove = () => {
    setCouponApplied(false);
  };

  const handleViewAllCoupons = () => {
    alert('View All Coupons - This would open a coupon selection modal');
  };

  const handleToggleCvvVisibility = () => {
    setShowCvv(!showCvv);
  };

  const isFormValid = () => {
    if (!selectedMethod) return false;
    
    switch (selectedMethod) {
      case 'upi':
        // UPI is valid if: UPI ID is entered OR UPI app is selected OR it's QR mode (no input needed)
        return (!!formData.upiId && !errors.upiId) || !!formData.selectedUpiApp || true; // QR mode always valid
      case 'card':
        return !!formData.cardNumber && !!formData.cardholderName && 
               !!formData.expiryDate && !!formData.cvv &&
               !errors.cardNumber && !errors.expiryDate && !errors.cvv;
      case 'wallet':
        return !!formData.selectedWallet;
      case 'netbanking':
        return !!formData.selectedBank;
      case 'bnpl':
        return !!formData.selectedBNPL;
      case 'emi':
        return false; // EMI disabled for orders below ₹3,000
      case 'cod':
        return finalTotal <= 10000; // COD available only for orders ≤ ₹10,000
      default:
        return false;
    }
  };

  const handlePayment = async () => {
    if (!isFormValid()) return;
    
    recordPaymentMethodUsage(selectedMethod!);
    
    // Save last used payment method
    localStorage.setItem('lastUsedPaymentMethod', selectedMethod!);
    setLastUsedMethod(selectedMethod!);
    
    // Prepare payment data for SabPaisa
    const paymentData = {
      amount: finalTotal,
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerMobile: formData.customerMobile,
      customerAddress: formData.customerAddress,
      paymentMethod: selectedMethod || undefined,
      upiId: formData.upiId,
      selectedUpiApp: formData.selectedUpiApp
    };
    
    console.log('Payment Data for SabPaisa:', paymentData);
    
    // Process payment through SabPaisa
    await processPayment(paymentData);
  };

  // Show loading screen first
  if (showLoadingScreen) {
    return (
      <SabPaisaLoadingScreen 
        onComplete={() => setShowLoadingScreen(false)}
      />
    );
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-4">Your order has been confirmed</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">
              Transaction ID: <span className="font-mono">TXN123456789</span>
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 pb-32 md:pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-600 to-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🕉</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">🔒 Secure Checkout - Divine Hindu</h1>
              <p className="text-sm text-gray-600">Spiritual Collection</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column - Order Summary */}
          <aside className="lg:col-span-1" aria-label="Order summary">
            <CollapsibleOrderSummary
              total={finalTotal}
              productName="OM Shiva Trishool Rudraksha Necklace 54 Beads"
              productImage="https://images.pexels.com/photos/8191555/pexels-photo-8191555.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              selectedAddress={addresses.find(addr => addr.isSelected)}
              subtotal={subtotal}
              shipping={shipping}
              gst={gst}
              couponDiscount={couponDiscount}
              couponCode="divinesawan"
              isCouponApplied={couponApplied}
            />
          </aside>

          {/* Right Column - Payment Form */}
          <main className="lg:col-span-2 space-y-6" aria-label="Payment form">
            {/* Delivery Address */}
            <AddressSelector
              addresses={addresses}
              customerEmail="customer@example.com"
              onAddressSelect={handleAddressSelect}
              onAddressUpdate={handleAddressUpdate}
              onAddressAdd={handleAddressAdd}
              onAddressDelete={handleAddressDelete}
              onModalStateChange={setIsAddressModalOpen}
            />

            {/* Coupon Suggestion */}
            <PromoBanner
              couponCode="divinesawan"
              discountAmount={couponDiscount}
              isApplied={couponApplied}
              onApply={handleCouponApply}
              onRemove={handleCouponRemove}
              onViewAllCoupons={handleViewAllCoupons}
            />

            {/* Payment Methods */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Choose Payment Method</h2>
              
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    id={method.id}
                    title={method.title}
                    subtitle={method.subtitle}
                    icon={method.icon}
                    isSelected={selectedMethod === method.id}
                    isExpanded={selectedMethod === method.id}
                    onClick={() => handleMethodSelect(method.id)}
                    onBack={() => setSelectedMethod(null)}
                    disabled={method.disabled}
                    isLastUsed={lastUsedMethod === method.id}
                    showTooltip={method.id === 'bnpl' || method.id === 'emi'}
                    tooltipContent={
                      method.id === 'bnpl' 
                        ? 'BNPL allows you to purchase now and pay in easy installments later, subject to approval by the provider.'
                        : method.id === 'emi'
                        ? 'EMI (Equated Monthly Installments) lets you pay for purchases in equal monthly amounts. Currently available only for orders above ₹3,000.'
                        : ''
                    }
                  >
                    {/* UPI Form */}
                    {method.id === 'upi' && (
                      <UPITabs
                        upiId={formData.upiId}
                        onUpiIdChange={(value) => handleInputChange('upiId', value)}
                        upiIdError={errors.upiId}
                        amount={finalTotal}
                        onUpiAppSelect={(appId) => handleInputChange('selectedUpiApp', appId)}
                        selectedUpiApp={formData.selectedUpiApp}
                      />
                    )}

                    {/* Card Form with 3D Card */}
                    {method.id === 'card' && (
                      <div className="space-y-4 mt-4 pb-4 md:pb-0">
                        <Card3D
                          cardNumber={formData.cardNumber}
                          cardholderName={formData.cardholderName}
                          expiryDate={formData.expiryDate}
                          cvv={formData.cvv}
                          isFlipped={cvvFocused || showCvv}
                          cardType={detectCardType(formData.cardNumber)}
                          showCvv={showCvv}
                          onToggleCvvVisibility={handleToggleCvvVisibility}
                        />
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            placeholder="Enter name as on card"
                            value={formData.cardholderName}
                            onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            aria-label="Cardholder name as printed on card"
                            autoComplete="cc-name"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Card Number
                          </label>
                          <div className="relative">
                            <input
                              type="tel"
                              inputMode="numeric"
                              placeholder="1234 5678 9012 3456"
                              value={formData.cardNumber}
                              onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                              maxLength={19}
                              className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
                              aria-label="16-digit card number"
                              autoComplete="cc-number"
                            />
                            {formData.cardNumber && (
                              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center transition-all duration-300">
                                <CardBrandIcon 
                                  cardType={detectCardType(formData.cardNumber)} 
                                  className="w-10 h-6"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Expiry Date
                            </label>
                            <input
                              type="tel"
                              inputMode="numeric"
                              placeholder="MM/YY"
                              value={formData.expiryDate}
                              onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                              maxLength={5}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                              aria-label="Card expiry date in MM/YY format"
                              autoComplete="cc-exp"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              CVV
                            </label>
                            <div className="relative">
                              <input
                                type={showCvv ? "tel" : "password"}
                                inputMode="numeric"
                                placeholder="123"
                                value={formData.cvv}
                                onChange={(e) => handleInputChange('cvv', e.target.value)}
                                onFocus={() => setCvvFocused(true)}
                                onBlur={() => setCvvFocused(false)}
                                maxLength={4}
                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                aria-label="3 or 4 digit security code on back of card"
                                autoComplete="cc-csc"
                              />
                              <button
                                type="button"
                                onClick={handleToggleCvvVisibility}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label={showCvv ? "Hide CVV" : "Show CVV"}
                              >
                                {showCvv ? (
                                  <Eye className="w-5 h-5" />
                                ) : (
                                  <EyeOff className="w-5 h-5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        {/* Save Card Option */}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={saveCard}
                              onChange={(e) => setSaveCard(e.target.checked)}
                              className="mt-1 w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                            />
                            <div className="text-sm text-gray-700">
                              <span className="font-medium">Save card details securely with SabPaisa for future use</span>
                              <p className="text-xs text-gray-500 mt-1">
                                Your card information will be encrypted and stored securely for faster checkout next time.
                              </p>
                            </div>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Wallet Options */}
                    {method.id === 'wallet' && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-3">Select wallet:</p>
                        <div className="space-y-2">
                          {wallets.map((wallet) => (
                            <button
                              key={wallet.id}
                              onClick={() => handleInputChange('selectedWallet', wallet.id)}
                              className={`w-full p-3 border rounded-lg transition-colors text-left flex items-center gap-3 ${
                                formData.selectedWallet === wallet.id
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-gray-200 hover:border-orange-300'
                              }`}
                            >
                              <div className="text-2xl">
                                <PaymentMethodIcon type={wallet.iconType} className="w-10 h-10 mx-auto" />
                              </div>
                              <div className="font-medium">{wallet.name}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Net Banking */}
                    {method.id === 'netbanking' && (
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select Your Bank
                        </label>
                        <select
                          ref={(el) => {
                            if (el && selectedMethod === 'netbanking') {
                              // Auto-focus on expand
                              setTimeout(() => {
                                el.focus();
                                // Scroll into view if near bottom
                                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }, 100);
                            }
                          }}
                          value={formData.selectedBank}
                          onChange={(e) => handleInputChange('selectedBank', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          aria-label="Select your bank for Net Banking payment"
                        >
                          <option value="">Choose your bank</option>
                          {banks.map((bank) => (
                            <option key={bank} value={bank}>{bank}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* BNPL Options */}
                    {method.id === 'bnpl' && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-3">Select BNPL provider:</p>
                        <div className="space-y-2">
                          {bnplProviders.map((provider) => (
                            <button
                              key={provider.id}
                              onClick={() => handleInputChange('selectedBNPL', provider.id)}
                              className={`w-full p-3 border rounded-lg transition-colors text-left flex items-center gap-3 ${
                                formData.selectedBNPL === provider.id
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-gray-200 hover:border-orange-300'
                              }`}
                            >
                              <div className="text-2xl">
                                <PaymentMethodIcon type={provider.iconType} className="w-10 h-10 mx-auto" />
                              </div>
                              <div className="font-medium">{provider.name}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* EMI Not Available */}
                    {method.id === 'emi' && (
                      <div className="mt-4 text-center py-4">
                        <p className="text-gray-600 text-sm">
                          EMI not available for orders below ₹3,000
                        </p>
                      </div>
                    )}

                    {/* COD Information */}
                    {method.id === 'cod' && (
                      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                        {finalTotal <= 10000 ? (
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                              <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-green-800">
                                Cash on Delivery Available
                              </p>
                              <p className="text-xs text-green-600 mt-1">
                                Pay ₹{finalTotal} when you receive your order. No additional charges.
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center mt-0.5">
                              <svg className="w-3 h-3 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-orange-800">
                                COD not available for orders above ₹10,000
                              </p>
                              <p className="text-xs text-orange-600 mt-1">
                                Please select another payment method.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </PaymentMethodCard>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Sticky Pay Button */}
      <StickyPayButton
        amount={finalTotal}
        isEnabled={isFormValid()}
        isLoading={loading || isProcessing}
        onClick={handlePayment}
        hidden={isAddressModalOpen}
      />

      {/* Error Display */}
      {error && (
        <div className="fixed bottom-20 left-4 right-4 z-50">
          <div className="max-w-4xl mx-auto">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-12 pb-28 md:pb-24">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <span>Powered by</span>
              <img 
                src={SabPaisaLogo} 
                alt="SabPaisa" 
                className="h-5 w-auto sm:h-6"
                style={{ maxWidth: '120px' }}
              />
            </div>
            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 flex-wrap justify-center">
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>RBI Compliant</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>PCI DSS</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;