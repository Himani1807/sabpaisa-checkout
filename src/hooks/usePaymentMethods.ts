import { useState, useEffect } from 'react';
import PaymentService from '../services/paymentService';

interface PaymentMethod {
  id: string;
  title: string;
  subtitle: string;
  icon: 'upi' | 'card' | 'wallet' | 'netbanking' | 'bnpl' | 'emi' | 'cod';
  disabled?: boolean;
  lastUsed?: Date;
  priority: number;
}

const defaultPaymentMethods: PaymentMethod[] = [
  {
    id: 'upi',
    title: 'UPI',
    subtitle: 'Pay instantly using UPI apps',
    icon: 'upi',
    priority: 1
  },
  {
    id: 'card',
    title: 'Credit/Debit Card',
    subtitle: 'Visa, Mastercard, RuPay accepted',
    icon: 'card',
    priority: 2
  },
  {
    id: 'netbanking',
    title: 'Net Banking',
    subtitle: 'All major banks supported',
    icon: 'netbanking',
    priority: 3
  },
  {
    id: 'wallet',
    title: 'Digital Wallets',
    subtitle: 'Airtel, Amazon Pay, CRED Pay & more',
    icon: 'wallet',
    priority: 4
  },
  {
    id: 'bnpl',
    title: 'Buy Now Pay Later',
    subtitle: 'LazyPay, ZestMoney, Simpl',
    icon: 'bnpl',
    priority: 5
  },
  {
    id: 'emi',
    title: 'EMI Options',
    subtitle: 'Available on orders above ₹3,000',
    icon: 'emi',
    disabled: true,
    priority: 6
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    subtitle: 'Pay when you receive your order',
    icon: 'cod',
    priority: 7,
    disabled: false // Will be set based on order total
  }
];

export const usePaymentMethods = (orderTotal?: number) => {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);

  useEffect(() => {
    // Simulate loading user's payment history
    const userPaymentHistory = localStorage.getItem('paymentHistory');
    let methods = [...defaultPaymentMethods];

    if (userPaymentHistory) {
      const history = JSON.parse(userPaymentHistory);
      // Map payment history to methods
      methods = methods.map(method => {
        const historyItem = history.find((h: any) => h.methodId === method.id);
        return {
          ...method,
          lastUsed: historyItem ? new Date(historyItem.lastUsed) : undefined
        };
      });
    } else {
      // First-time user - set UPI as most commonly used in India
      methods = methods.map(method => ({
        ...method,
        lastUsed: method.id === 'upi' ? new Date() : undefined
      }));
    }

    // Update COD availability based on order total
    if (orderTotal !== undefined) {
      methods = methods.map(method => {
        if (method.id === 'cod') {
          return { ...method, disabled: orderTotal > 10000 };
        }
        return method;
      });
    }

    // Always maintain Indian market standard order
    methods.sort((a, b) => a.priority - b.priority);
    setPaymentMethods(methods);
  }, [orderTotal]);

  const recordPaymentMethodUsage = (methodId: string) => {
    const history = JSON.parse(localStorage.getItem('paymentHistory') || '[]');
    const updatedHistory = history.filter((h: any) => h.methodId !== methodId);
    updatedHistory.push({
      methodId,
      lastUsed: new Date().toISOString()
    });
    localStorage.setItem('paymentHistory', JSON.stringify(updatedHistory));
  };

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processPayment = async (paymentData: {
    amount: number;
    customerName: string;
    customerEmail: string;
    customerMobile: string;
    customerAddress?: string;
    paymentMethod?: string;
    upiId?: string;
    selectedUpiApp?: string;
  }) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Initiate payment with backend
      const response = await PaymentService.initiatePayment(paymentData);
      
      // Redirect to SabPaisa payment page
      PaymentService.processPayment(response);
      
    } catch (err: any) {
      setError(err.message || 'Payment processing failed');
      setIsProcessing(false);
    }
  };

  return {
    paymentMethods,
    recordPaymentMethodUsage,
    processPayment,
    isProcessing,
    error
  };
};