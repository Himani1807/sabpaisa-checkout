const axios = require('axios');
const { v4: uuidv4 } = require('uuid');
const { validationResult } = require('express-validator');
const SabPaisaEncryption = require('../utils/encryption');
const TransactionModel = require('../models/Transaction');

class PaymentController {
  // Initiate payment
  static async initiatePayment(req, res) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const {
        amount,
        customerName,
        customerEmail,
        customerMobile,
        customerAddress = '',
        paymentMode = 'ALL',
        paymentMethod,
        upiId,
        selectedUpiApp
      } = req.body;

      // Generate unique transaction ID
      const clientTxnId = `TXN_${Date.now()}_${uuidv4().substr(0, 8)}`;

      // Store transaction in database
      await TransactionModel.create({
        clientTxnId,
        amount,
        customerName,
        customerEmail,
        customerMobile
      });

      // Prepare payment data based on payment method
      const paymentData = PaymentController.buildPaymentData({
        clientTxnId,
        amount,
        customerName,
        customerEmail,
        customerMobile,
        customerAddress,
        paymentMode,
        paymentMethod,
        upiId,
        selectedUpiApp
      });

      // Encrypt payment data
      const encData = SabPaisaEncryption.encrypt(
        process.env.SABPAISA_AUTH_KEY,
        process.env.SABPAISA_AUTH_IV,
        paymentData
      );

      res.json({
        success: true,
        data: {
          clientTxnId,
          encData,
          clientCode: process.env.SABPAISA_CLIENT_CODE,
          sabpaisaUrl: process.env.NODE_ENV === 'production' 
            ? process.env.SABPAISA_PROD_URL 
            : process.env.SABPAISA_TEST_URL
        }
      });

    } catch (error) {
      console.error('Payment initiation error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to initiate payment',
        error: error.message
      });
    }
  }

  // Build payment data string
  static buildPaymentData(data) {
    const {
      clientTxnId,
      amount,
      customerName,
      customerEmail,
      customerMobile,
      customerAddress,
      paymentMode,
      paymentMethod,
      upiId,
      selectedUpiApp
    } = data;

    // Get current date in required format
    const currentDate = new Date().toLocaleString('sv-SE').replace('T', ' ');
    
    // Build browser details (mock for server-side)
    const browserDetails = "en-US|24|1080|1920|Chrome|+05:30";

    let paymentString = `payerName=${encodeURIComponent(customerName)}` +
      `&payerEmail=${encodeURIComponent(customerEmail)}` +
      `&payerMobile=${customerMobile}` +
      `&clientTxnId=${clientTxnId}` +
      `&amount=${amount}` +
      `&clientCode=${process.env.SABPAISA_CLIENT_CODE}` +
      `&transUserName=${process.env.SABPAISA_TRANS_USERNAME}` +
      `&transUserPassword=${process.env.SABPAISA_TRANS_PASSWORD}` +
      `&callbackUrl=${process.env.CALLBACK_URL}` +
      `&channelId=W` +
      `&mcc=5411` +
      `&transDate=${encodeURIComponent(currentDate)}` +
      `&browserDetails=${encodeURIComponent(browserDetails)}`;

    // Add payment method specific parameters
    if (paymentMethod === 'upi') {
      if (upiId) {
        // UPI ID payment
        paymentString += `&modeTransfer=UPI_COLLECT_MODE_TRANSFER`;
        paymentString += `&vpa=${encodeURIComponent(upiId)}`;
      } else if (selectedUpiApp) {
        // UPI Intent payment
        paymentString += `&modeTransfer=UPI_APPS_MODE_TRANSFER`;
        paymentString += `&seamlessType=S2S`;
        paymentString += `&byPassFlag=true`;
      } else {
        // UPI QR Code payment
        paymentString += `&modeTransfer=BHIM_UPI_QR_MODE_TRANSFER`;
        paymentString += `&seamlessType=S2S`;
        paymentString += `&byPassFlag=true`;
      }
    }

    if (customerAddress) {
      paymentString += `&payerAddress=${encodeURIComponent(customerAddress)}`;
    }

    return paymentString;
  }

  // Handle payment callback
  static async handleCallback(req, res) {
    try {
      const { encResponse } = req.body;

      if (!encResponse) {
        return res.status(400).json({
          success: false,
          message: 'No encrypted response received'
        });
      }

      // Decrypt response
      const decryptedResponse = SabPaisaEncryption.decrypt(
        process.env.SABPAISA_AUTH_KEY,
        process.env.SABPAISA_AUTH_IV,
        encResponse
      );

      // Parse response
      const responseData = PaymentController.parseResponseString(decryptedResponse);

      // Update transaction status
      await TransactionModel.updateStatus(responseData.clientTxnId, {
        status: responseData.status,
        sabpaisaTxnId: responseData.sabpaisaTxnId,
        paymentMode: responseData.paymentMode,
        bankRefNumber: responseData.bankRefNumber || responseData.bankTxnId
      });

      // Redirect to frontend with status
      const frontendUrl = `${process.env.FRONTEND_URL}/payment/${responseData.status.toLowerCase()}?txn=${responseData.clientTxnId}`;
      res.redirect(frontendUrl);

    } catch (error) {
      console.error('Callback handling error:', error);
      res.redirect(`${process.env.FRONTEND_URL}/payment/error`);
    }
  }

  // Get transaction status
  static async getTransactionStatus(req, res) {
    try {
      const { clientTxnId } = req.params;

      const transaction = await TransactionModel.findByClientTxnId(clientTxnId);

      if (!transaction) {
        return res.status(404).json({
          success: false,
          message: 'Transaction not found'
        });
      }

      res.json({
        success: true,
        data: {
          clientTxnId: transaction.clientTxnId,
          status: transaction.status,
          amount: transaction.amount,
          paymentMode: transaction.paymentMode,
          sabpaisaTxnId: transaction.sabpaisaTxnId
        }
      });

    } catch (error) {
      console.error('Status check error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to get transaction status'
      });
    }
  }

  // Parse SabPaisa response string
  static parseResponseString(responseString) {
    const params = new URLSearchParams(responseString);
    const responseData = {};
    
    for (const [key, value] of params.entries()) {
      responseData[key] = value;
    }
    
    return responseData;
  }
}

module.exports = PaymentController;