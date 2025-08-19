import React, { useEffect, useState } from 'react';
import { XCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import PaymentService from '../services/paymentService';

interface PaymentFailureProps {
  transactionId?: string;
}

interface TransactionDetails {
  clientTxnId: string;
  status: string;
  amount: number;
  paymentMode?: string;
}

const PaymentFailure: React.FC<PaymentFailureProps> = ({ transactionId }) => {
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

  const retryPayment = () => {
    // Navigate back to checkout page
    window.location.href = '/';
  };

  const getFailureMessage = (status: string) => {
    switch (status) {
      case 'FAILED':
        return 'Payment failed due to insufficient funds or declined by bank.';
      case 'ABORTED':
        return 'Payment was cancelled by user or timed out.';
      case 'PENDING':
        return 'Payment is still being processed. Please wait or contact support.';
      default:
        return 'Payment could not be completed. Please try again.';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading transaction details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h1>
          <p className="text-gray-600 mb-6">
            {transactionDetails 
              ? getFailureMessage(transactionDetails.status)
              : 'We encountered an issue processing your payment.'
            }
          </p>
          
          {transactionDetails && (
            <div className="text-left space-y-3 bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between">
                <span className="font-medium">Transaction ID:</span>
                <span className="font-mono text-sm text-gray-600">
                  {transactionDetails.clientTxnId.slice(-8)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Amount:</span>
                <span>₹{transactionDetails.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <span className="capitalize text-red-600">{transactionDetails.status.toLowerCase()}</span>
              </div>
            </div>
          )}
          
          <div className="space-y-3">
            <button 
              onClick={retryPayment}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            
            <button 
              onClick={() => window.location.href = '/'}
              className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Shopping
            </button>
          </div>
          
          <div className="mt-6 text-sm text-gray-500 border-t pt-4">
            <p>Need help? Contact our support team:</p>
            <p className="font-medium">support@yourstore.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;