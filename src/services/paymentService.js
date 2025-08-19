const API_BASE = 'http://localhost:5000/api';

class PaymentService {
  static async initiatePayment(paymentData) {
    try {
      const response = await fetch(`${API_BASE}/payment/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Payment initiation failed');
      }

      return data;
    } catch (error) {
      console.error('Payment initiation error:', error);
      throw error;
    }
  }

  static async getTransactionStatus(clientTxnId) {
    try {
      const response = await fetch(`${API_BASE}/payment/status/${clientTxnId}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get transaction status');
      }

      return data;
    } catch (error) {
      console.error('Status check error:', error);
      throw error;
    }
  }

  static processPayment(paymentResponse) {
    // Create a form and submit to SabPaisa
    const { encData, clientCode, sabpaisaUrl } = paymentResponse.data;
    
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = sabpaisaUrl;
    form.style.display = 'none';

    // Add encrypted data
    const encDataInput = document.createElement('input');
    encDataInput.type = 'hidden';
    encDataInput.name = 'encData';
    encDataInput.value = encData;
    form.appendChild(encDataInput);

    // Add client code
    const clientCodeInput = document.createElement('input');
    clientCodeInput.type = 'hidden';
    clientCodeInput.name = 'clientCode';
    clientCodeInput.value = clientCode;
    form.appendChild(clientCodeInput);

    // Submit form
    document.body.appendChild(form);
    form.submit();
  }
}

export default PaymentService;