import React, { useEffect, useState } from 'react';
import { CheckCircle, Copy, Package } from 'lucide-react';
import PaymentService from '../services/paymentService';

interface PaymentSuccessProps {
  transactionId?: string;
}

interface TransactionDetails {
  clientTxnId: string;
  status: string;
  amount: number;
  paymentMode?: string;
  sabpaisaTxnId?: string;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ transactionId }) => {
  const [transactionDetails, setTransactionDetails] = useState<TransactionDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (transactionId) {
      fetchTransactionDetails();
    }
  }, [transactionId]);

  const fetchTransactionDetails = async () => {
    try {
      if (!transactionId) return;
      
      const response = await PaymentService.getTransactionStatus(transactionId);
      setTransactionDetails(response.data);
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyTransactionId = (txnId: string) => {
    navigator.clipboard.writeText(txnId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading transaction details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-600 mb-6">Your payment has been processed successfully.</p>
          
          {transactionDetails && (
            <div className="text-left space-y-3 bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between items-center">
                <span className="font-medium">Transaction ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-gray-600">
                    {transactionDetails.clientTxnId.slice(-8)}
                  </span>
                  <button 
                    onClick={() => copyTransactionId(transactionDetails.clientTxnId)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Amount:</span>
                <span>₹{transactionDetails.amount}</span>
              </div>
              {transactionDetails.paymentMode && (
                <div className="flex justify-between">
                  <span className="font-medium">Payment Mode:</span>
                  <span>{transactionDetails.paymentMode}</span>
                </div>
              )}
              {transactionDetails.sabpaisaTxnId && (
                <div className="flex justify-between items-center">
                  <span className="font-medium">Reference ID:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-600">
                      {transactionDetails.sabpaisaTxnId}
                    </span>
                    <button 
                      onClick={() => copyTransactionId(transactionDetails.sabpaisaTxnId!)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-4">
              <Package className="w-4 h-4" />
              <span>Your order is being processed</span>
            </div>
            
            <button 
              onClick={() => window.location.href = '/'}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
            
            <button 
              onClick={() => window.print()}
              className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;