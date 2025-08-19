import { useState, useCallback } from 'react';

interface ValidationErrors {
  [key: string]: string;
}

export const usePaymentValidation = (language: 'en') => {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [successFields, setSuccessFields] = useState<Set<string>>(new Set());

  const validateCard = useCallback((cardNumber: string) => {
    const num = cardNumber.replace(/\s/g, '');
    if (num.length < 13 || num.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let digit = parseInt(num.charAt(i), 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  }, []);

  const detectCardType = useCallback((cardNumber: string) => {
    const num = cardNumber.replace(/\s/g, '');
    
    // Visa: starts with 4
    if (/^4/.test(num)) return 'visa';
    
    // MasterCard: 5xxx-xxxx-xxxx-xxxx or 2xxx-xxxx-xxxx-xxxx (2221-2720)
    if (/^5[1-5]/.test(num) || /^2(22[1-9]|2[3-9]\d|[3-6]\d{2}|7[0-1]\d|720)/.test(num)) {
      return 'mastercard';
    }
    
    // American Express: 34xx-xxxx-xxxx-xxx or 37xx-xxxx-xxxx-xxx
    if (/^3[47]/.test(num)) return 'amex';
    
    // RuPay: 6xxx-xxxx-xxxx-xxxx (specifically Indian BIN ranges)
    if (/^6(0|2|5|6|7|8|9)/.test(num)) return 'rupay';
    
    // Discover: 6xxx-xxxx-xxxx-xxxx (some ranges), but filter out RuPay
    if (/^6(011|22|4|5)/.test(num)) return 'discover';
    
    // Diners Club: 30xx-xxxx-xxxx-xx
    if (/^30[0-5]/.test(num)) return 'diners';
    
    // JCB: 35xx-xxxx-xxxx-xxxx
    if (/^35/.test(num)) return 'jcb';
    
    return 'unknown';
  }, []);

  const validateUPI = useCallback((upiId: string) => {
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z][a-zA-Z0-9.\-]{2,64}$/;
    return upiRegex.test(upiId);
  }, []);

  const validateEmail = useCallback((email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const validatePhone = useCallback((phone: string) => {
    const phoneRegex = /^[+]?[1-9][\d]{9,14}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }, []);

  const validateField = useCallback((field: string, value: string) => {
    const newErrors = { ...errors };
    const newSuccessFields = new Set(successFields);

    // Clear previous error for this field
    delete newErrors[field];
    newSuccessFields.delete(field);

    if (!value.trim()) {
      setErrors(newErrors);
      setSuccessFields(newSuccessFields);
      return;
    }

    let isValid = false;
    let errorMessage = '';

    switch (field) {
      case 'cardNumber':
        isValid = validateCard(value);
        errorMessage = 'Invalid card number';
        break;
      case 'upiId':
        isValid = validateUPI(value);
        errorMessage = 'Invalid UPI ID format';
        break;
      case 'email':
        isValid = validateEmail(value);
        errorMessage = 'Invalid email address';
        break;
      case 'phone':
        isValid = validatePhone(value);
        errorMessage = 'Invalid phone number';
        break;
      case 'cvv':
        isValid = /^\d{3,4}$/.test(value);
        errorMessage = 'Invalid CVV';
        break;
      case 'expiryDate':
        const [month, year] = value.split('/');
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;
        
        isValid = !!(month && year && 
                 parseInt(month) >= 1 && parseInt(month) <= 12 &&
                 (parseInt(year) > currentYear || 
                  (parseInt(year) === currentYear && parseInt(month) >= currentMonth)));
        errorMessage = 'Invalid or expired date';
        break;
      default:
        isValid = true;
    }

    if (isValid) {
      // Show success immediately
      newSuccessFields.add(field);
      setSuccessFields(newSuccessFields);
    } else {
      // Delay error by 500ms (Reward Early, Punish Late)
      setTimeout(() => {
        setErrors(prev => ({ ...prev, [field]: errorMessage }));
      }, 500);
    }

    setErrors(newErrors);
  }, [errors, successFields, validateCard, validateUPI, validateEmail, validatePhone]);

  return {
    errors,
    successFields,
    validateField,
    detectCardType,
    validateCard,
    validateUPI
  };
};