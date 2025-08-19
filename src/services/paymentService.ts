interface PaymentRequest {
  amount: number;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  customerAddress?: string;
  paymentMethod?: string;
  upiId?: string;
  selectedUpiApp?: string;
}

interface PaymentResponse {
  success: boolean;
  data: {
    clientTxnId: string;
    encData: string;
    clientCode: string;
    sabpaisaUrl: string;
  };
}

class PaymentService {
  private static readonly API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

  static async initiatePayment(paymentData: PaymentRequest): Promise<PaymentResponse['data']> {
    try {
      const response = await fetch(`${this.API_BASE_URL}/payment/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to initiate payment');
      }

      const result: PaymentResponse = await response.json();
      
      if (!result.success) {
        throw new Error('Payment initiation failed');
      }

      return result.data;
    } catch (error) {
      console.error('Payment initiation error:', error);
      throw error;
    }
  }

  static processPayment(paymentData: PaymentResponse['data']): void {
    // Create form and submit to SabPaisa
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = paymentData.sabpaisaUrl;
    
    // Add encrypted data
    const encDataInput = document.createElement('input');
    encDataInput.type = 'hidden';
    encDataInput.name = 'encData';
    encDataInput.value = paymentData.encData;
    form.appendChild(encDataInput);
    
    // Add client code
    const clientCodeInput = document.createElement('input');
    clientCodeInput.type = 'hidden';
    clientCodeInput.name = 'clientCode';
    clientCodeInput.value = paymentData.clientCode;
    form.appendChild(clientCodeInput);
    
    // Submit form
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  }

  static async getTransactionStatus(clientTxnId: string) {
    try {
      const response = await fetch(`${this.API_BASE_URL}/payment/status/${clientTxnId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch transaction status');
      }

      return await response.json();
    } catch (error) {
      console.error('Transaction status error:', error);
      throw error;
    }
  }
}

export default PaymentService;