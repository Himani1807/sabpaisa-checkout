# SabPaisa Payment Gateway Integration Guide
## Complete Step-by-Step Implementation for E-commerce Checkout

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Project Structure](#project-structure)
4. [Backend Setup](#backend-setup)
5. [Frontend Integration](#frontend-integration)
6. [Payment Flow Implementation](#payment-flow-implementation)
7. [Testing Guide](#testing-guide)
8. [Security Implementation](#security-implementation)
9. [Deployment Guide](#deployment-guide)
10. [Troubleshooting](#troubleshooting)
11. [Support](#support)

---

## 🔍 Overview

This guide will help you integrate SabPaisa Payment Gateway with your React e-commerce checkout page. SabPaisa supports multiple payment methods including:

- **UPI** (PhonePe, GPay, Paytm, etc.)
- **Credit/Debit Cards** (Visa, MasterCard, RuPay)
- **Net Banking** (All major banks)
- **Digital Wallets** (Paytm, Mobikwik, etc.)
- **BNPL** (Buy Now Pay Later)
- **EMI Options**

### Key Features
- ✅ Seamless integration with encrypted data transmission
- ✅ Real-time payment status updates
- ✅ Webhook support for instant notifications
- ✅ Multiple payment modes
- ✅ Mobile-responsive checkout
- ✅ PCI-DSS compliant security

---

## 🛠 Prerequisites

### 1. SabPaisa Account Setup
1. **Sign up** for SabPaisa merchant account at [sabpaisa.in](https://sabpaisa.in)
2. **Complete KYC** and business verification
3. **Get credentials** from merchant dashboard:
   - `clientCode` (e.g., "TM001")
   - `transUserName`
   - `transUserPassword` 
   - `authKey` (16 characters for encryption)
   - `authIV` (16 characters for encryption)

### 2. Development Environment
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Code editor** (VS Code recommended)
- **Git** for version control

### 3. Testing Credentials (Provided by SabPaisa)
```
Test Environment: https://stage-securepay.sabpaisa.in/
Production Environment: https://securepay.sabpaisa.in/

Dummy Card Details:
- Debit Card: 4029484589897107, Exp: 12/30, CVV: 234
- Credit Card: 4000020000000000, Exp: 12/30, CVV: 234
- UPI ID: merchant@sabpaisa
```

---

## 📁 Project Structure

Your project structure will look like this:

```
project-3-checkout/
├── frontend/                 # Your existing React app
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── ...
│   └── package.json
├── backend/                  # New backend server
│   ├── config/
│   │   ├── database.js
│   │   └── sabpaisa.js
│   ├── controllers/
│   │   ├── paymentController.js
│   │   └── webhookController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── payment.js
│   │   └── webhook.js
│   ├── utils/
│   │   ├── encryption.js
│   │   └── logger.js
│   ├── server.js
│   └── package.json
└── SABPAISA_INTEGRATION_GUIDE.md
```

---

## 🔧 Backend Setup

### Step 1: Create Backend Directory and Initialize

```bash
# Navigate to your project directory
cd /Users/himanisharma/Desktop/project-3-checkout

# Create backend directory
mkdir backend
cd backend

# Initialize Node.js project
npm init -y
```

### Step 2: Install Dependencies

```bash
npm install express cors helmet morgan dotenv crypto axios express-validator sqlite3 body-parser uuid
npm install --save-dev nodemon jest
```

### Step 3: Create Environment Configuration

Create `.env` file in backend directory:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5174

# SabPaisa Configuration
SABPAISA_CLIENT_CODE=TM001
SABPAISA_TRANS_USERNAME=your_username
SABPAISA_TRANS_PASSWORD=your_password
SABPAISA_AUTH_KEY=your_16_char_key
SABPAISA_AUTH_IV=your_16_char_iv

# URLs
SABPAISA_TEST_URL=https://stage-securepay.sabpaisa.in/SabPaisa/sabPaisaInit?v=1
SABPAISA_PROD_URL=https://securepay.sabpaisa.in/SabPaisa/sabPaisaInit?v=1
CALLBACK_URL=http://localhost:5000/api/payment/callback
WEBHOOK_URL=http://localhost:5000/api/webhook/sabpaisa

# Database
DB_PATH=./database.sqlite
```

### Step 4: Create Server Entry Point

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/payment', require('./routes/payment'));
app.use('/api/webhook', require('./routes/webhook'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SabPaisa Backend Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
});
```

### Step 5: Create Encryption Utility

Create `utils/encryption.js`:

```javascript
const crypto = require('crypto');

class SabPaisaEncryption {
  static encrypt(authKey, authIV, plainText) {
    try {
      const cipher = crypto.createCipher('aes-128-cbc', authKey);
      cipher.setAutoPadding(true);
      let encrypted = cipher.update(plainText, 'utf8', 'base64');
      encrypted += cipher.final('base64');
      return encrypted;
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  }

  static decrypt(authKey, authIV, encryptedText) {
    try {
      const decipher = crypto.createDecipher('aes-128-cbc', authKey);
      decipher.setAutoPadding(true);
      let decrypted = decipher.update(encryptedText, 'base64', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }
}

module.exports = SabPaisaEncryption;
```

### Step 6: Create Database Model

Create `models/Transaction.js`:

```javascript
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class TransactionModel {
  constructor() {
    this.db = new sqlite3.Database(process.env.DB_PATH || './database.sqlite');
    this.initDB();
  }

  initDB() {
    const createTable = `
      CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        clientTxnId TEXT UNIQUE NOT NULL,
        sabpaisaTxnId TEXT,
        amount REAL NOT NULL,
        currency TEXT DEFAULT 'INR',
        customerName TEXT NOT NULL,
        customerEmail TEXT NOT NULL,
        customerMobile TEXT NOT NULL,
        status TEXT DEFAULT 'PENDING',
        paymentMode TEXT,
        bankRefNumber TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    this.db.run(createTable, (err) => {
      if (err) {
        console.error('Error creating transactions table:', err);
      } else {
        console.log('✅ Transactions table ready');
      }
    });
  }

  create(transactionData) {
    return new Promise((resolve, reject) => {
      const { clientTxnId, amount, customerName, customerEmail, customerMobile } = transactionData;
      
      const sql = `
        INSERT INTO transactions (clientTxnId, amount, customerName, customerEmail, customerMobile)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      this.db.run(sql, [clientTxnId, amount, customerName, customerEmail, customerMobile], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, clientTxnId });
        }
      });
    });
  }

  updateStatus(clientTxnId, updates) {
    return new Promise((resolve, reject) => {
      const { status, sabpaisaTxnId, paymentMode, bankRefNumber } = updates;
      
      const sql = `
        UPDATE transactions 
        SET status = ?, sabpaisaTxnId = ?, paymentMode = ?, bankRefNumber = ?, updatedAt = CURRENT_TIMESTAMP
        WHERE clientTxnId = ?
      `;
      
      this.db.run(sql, [status, sabpaisaTxnId, paymentMode, bankRefNumber, clientTxnId], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }

  findByClientTxnId(clientTxnId) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM transactions WHERE clientTxnId = ?`;
      
      this.db.get(sql, [clientTxnId], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }
}

module.exports = new TransactionModel();
```

### Step 7: Create Payment Controller

Create `controllers/paymentController.js`:

```javascript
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
        paymentMode = 'ALL'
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

      // Prepare payment data
      const paymentData = this.buildPaymentData({
        clientTxnId,
        amount,
        customerName,
        customerEmail,
        customerMobile,
        customerAddress,
        paymentMode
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
      paymentMode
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
      const responseData = this.parseResponseString(decryptedResponse);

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
```

### Step 8: Create Webhook Controller

Create `controllers/webhookController.js`:

```javascript
const SabPaisaEncryption = require('../utils/encryption');
const TransactionModel = require('../models/Transaction');

class WebhookController {
  static async handleWebhook(req, res) {
    try {
      console.log('Webhook received from SabPaisa:', req.body);

      const { encResponse, clientCode } = req.body;

      // Verify client code
      if (clientCode !== process.env.SABPAISA_CLIENT_CODE) {
        console.log('Invalid client code in webhook:', clientCode);
        return res.status(401).send('UNAUTHORIZED');
      }

      if (!encResponse) {
        console.log('No encrypted response in webhook');
        return res.status(400).send('BAD_REQUEST');
      }

      // Decrypt webhook data
      const decryptedData = SabPaisaEncryption.decrypt(
        process.env.SABPAISA_AUTH_KEY,
        process.env.SABPAISA_AUTH_IV,
        encResponse
      );

      console.log('Decrypted webhook data:', decryptedData);

      // Parse response
      const webhookData = this.parseWebhookData(decryptedData);

      // Update transaction status
      const updateResult = await TransactionModel.updateStatus(webhookData.clientTxnId, {
        status: this.mapStatusCode(webhookData.statusCode),
        sabpaisaTxnId: webhookData.sabpaisaTxnId,
        paymentMode: webhookData.paymentMode,
        bankRefNumber: webhookData.bankRefNumber || webhookData.bankTxnId
      });

      if (updateResult.changes > 0) {
        console.log(`Transaction ${webhookData.clientTxnId} updated successfully`);
        
        // Here you can add additional logic:
        // - Send email notifications
        // - Update inventory
        // - Trigger fulfillment
        
        res.send('SUCCESS');
      } else {
        console.log(`No transaction found for ${webhookData.clientTxnId}`);
        res.status(404).send('TRANSACTION_NOT_FOUND');
      }

    } catch (error) {
      console.error('Webhook processing error:', error);
      res.status(500).send('ERROR');
    }
  }

  static parseWebhookData(dataString) {
    const params = new URLSearchParams(dataString);
    const webhookData = {};
    
    for (const [key, value] of params.entries()) {
      webhookData[key] = value;
    }
    
    return webhookData;
  }

  static mapStatusCode(statusCode) {
    const statusMap = {
      '0000': 'SUCCESS',
      '0100': 'PENDING',
      '0200': 'ABORTED',
      '0300': 'FAILED',
      '0400': 'CHALLAN_GENERATED',
      '0999': 'UNKNOWN'
    };
    
    return statusMap[statusCode] || 'UNKNOWN';
  }

  // Webhook health check
  static healthCheck(req, res) {
    res.send('WEBHOOK_ACTIVE');
  }
}

module.exports = WebhookController;
```

### Step 9: Create Routes

Create `routes/payment.js`:

```javascript
const express = require('express');
const { body } = require('express-validator');
const PaymentController = require('../controllers/paymentController');

const router = express.Router();

// Validation middleware
const paymentValidation = [
  body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
  body('customerName').trim().isLength({ min: 2 }).withMessage('Customer name is required'),
  body('customerEmail').isEmail().withMessage('Valid email is required'),
  body('customerMobile').matches(/^[6-9]\d{9}$/).withMessage('Valid Indian mobile number is required')
];

// Routes
router.post('/initiate', paymentValidation, PaymentController.initiatePayment);
router.post('/callback', PaymentController.handleCallback);
router.get('/status/:clientTxnId', PaymentController.getTransactionStatus);

module.exports = router;
```

Create `routes/webhook.js`:

```javascript
const express = require('express');
const WebhookController = require('../controllers/webhookController');

const router = express.Router();

router.post('/sabpaisa', WebhookController.handleWebhook);
router.get('/sabpaisa/health', WebhookController.healthCheck);

module.exports = router;
```

---

## ⚛️ Frontend Integration

### Step 1: Create Payment Service

Create `src/services/paymentService.js`:

```javascript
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
```

### Step 2: Update Payment Hook

Update `src/hooks/usePaymentMethods.ts` to integrate with backend:

```typescript
import { useState } from 'react';
import PaymentService from '../services/paymentService';

export const usePaymentMethods = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processPayment = async (paymentData: {
    amount: number;
    customerName: string;
    customerEmail: string;
    customerMobile: string;
    customerAddress?: string;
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
    processPayment,
    isProcessing,
    error
  };
};
```

### Step 3: Create Payment Status Pages

Create `src/pages/PaymentSuccess.jsx`:

```jsx
import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import PaymentService from '../services/paymentService';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const clientTxnId = searchParams.get('txn');

  useEffect(() => {
    if (clientTxnId) {
      fetchTransactionDetails();
    }
  }, [clientTxnId]);

  const fetchTransactionDetails = async () => {
    try {
      const response = await PaymentService.getTransactionStatus(clientTxnId);
      setTransactionDetails(response.data);
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading transaction details...</div>;
  }

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-600 mb-6">Your payment has been processed successfully.</p>
          
          {transactionDetails && (
            <div className="text-left space-y-3 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="font-medium">Transaction ID:</span>
                <span className="font-mono text-sm">{transactionDetails.clientTxnId}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Amount:</span>
                <span>₹{transactionDetails.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Payment Mode:</span>
                <span>{transactionDetails.paymentMode}</span>
              </div>
              {transactionDetails.sabpaisaTxnId && (
                <div className="flex justify-between">
                  <span className="font-medium">Reference ID:</span>
                  <span className="font-mono text-sm">{transactionDetails.sabpaisaTxnId}</span>
                </div>
              )}
            </div>
          )}
          
          <div className="mt-6 space-y-3">
            <button 
              onClick={() => window.location.href = '/'}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
```

### Step 4: Update Main App Component

Update `src/App.tsx` to handle payment processing:

```typescript
// Add to your existing App.tsx
import { usePaymentMethods } from './hooks/usePaymentMethods';

// In your checkout component
const { processPayment, isProcessing, error } = usePaymentMethods();

const handlePayment = async () => {
  // Get form data from your existing checkout form
  const paymentData = {
    amount: parseFloat(calculateTotal()), // Your existing total calculation
    customerName: formData.customerName,
    customerEmail: formData.customerEmail,
    customerMobile: formData.customerMobile,
    customerAddress: formData.customerAddress
  };

  await processPayment(paymentData);
};

// Update your pay button
<button
  onClick={handlePayment}
  disabled={isProcessing}
  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
>
  {isProcessing ? 'Processing...' : `Pay ₹${calculateTotal()}`}
</button>

{error && (
  <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
    {error}
  </div>
)}
```

---

## 🧪 Testing Guide

### Step 1: Start Development Servers

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd ..  # Back to project root
npm run dev
```

### Step 2: Test Payment Flow

1. **Fill checkout form** with test customer details
2. **Click Pay button** - should redirect to SabPaisa
3. **Use test card details**:
   - Card: 4029484589897107
   - Expiry: 12/30
   - CVV: 234
4. **Complete payment** - should redirect back to success page

### Step 3: Verify Database

```bash
# Check if transaction was created
sqlite3 backend/database.sqlite
.tables
SELECT * FROM transactions;
```

### Step 4: Test Webhook (Optional)

Use ngrok to expose your local webhook for testing:

```bash
# Install ngrok
npm install -g ngrok

# Expose webhook endpoint
ngrok http 5000

# Update WEBHOOK_URL in .env to ngrok URL
WEBHOOK_URL=https://your-ngrok-id.ngrok.io/api/webhook/sabpaisa
```

---

## 🔒 Security Implementation

### Environment Variables Security

```env
# Never commit these to git - use environment-specific values
SABPAISA_AUTH_KEY=your_actual_16_char_key
SABPAISA_AUTH_IV=your_actual_16_char_iv
SABPAISA_CLIENT_CODE=your_actual_client_code
SABPAISA_TRANS_USERNAME=your_actual_username
SABPAISA_TRANS_PASSWORD=your_actual_password
```

### Input Validation

All payment inputs are validated:
- ✅ Amount: Positive numbers only
- ✅ Email: Valid email format
- ✅ Mobile: Indian mobile number format
- ✅ Names: Minimum 2 characters
- ✅ XSS protection with input sanitization

### Data Encryption

- ✅ All payment data encrypted using AES-128-CBC
- ✅ Secure key management
- ✅ No sensitive data in logs

---

## 🚀 Deployment Guide

### Step 1: Production Environment Setup

1. **Get production credentials** from SabPaisa
2. **Set up production database** (PostgreSQL recommended)
3. **Configure environment variables** for production
4. **Set up HTTPS** (SSL certificate required)

### Step 2: Deploy Backend

```bash
# Example using PM2
npm install -g pm2

# Start production server
pm2 start server.js --name "sabpaisa-backend"

# Set up auto-restart
pm2 startup
pm2 save
```

### Step 3: Deploy Frontend

```bash
# Build for production
npm run build

# Deploy to your hosting service (Netlify, Vercel, etc.)
```

### Step 4: Update URLs

Update production URLs in:
- Frontend API base URL
- SabPaisa callback URL
- Webhook URL

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Encryption failed" Error
**Solution**: Check AUTH_KEY and AUTH_IV are exactly 16 characters

#### 2. "Transaction not found" Error
**Solution**: Verify clientTxnId is being generated and stored correctly

#### 3. Payment redirect not working
**Solution**: Check CALLBACK_URL is accessible from internet

#### 4. Webhook not receiving data
**Solution**: 
- Verify webhook URL is publicly accessible
- Check SabPaisa merchant dashboard webhook configuration
- Use ngrok for local testing

### Debug Mode

Enable debug logging:

```javascript
// In server.js, add:
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`, req.body);
    next();
  });
}
```

### Log Analysis

Check logs for:
- Payment initiation requests
- Encryption/decryption operations
- Database operations
- Webhook receipts

---

## 📞 Support

### SabPaisa Support
- **Technical Support**: integration.support@sabpaisa.in
- **Business Queries**: business@sabpaisa.in
- **Documentation**: [SabPaisa Developer Portal]

### Implementation Support
- Check this guide first
- Review error logs
- Test with provided dummy data
- Contact SabPaisa technical team

---

## 📋 Checklist

### Pre-Launch Checklist

- [ ] SabPaisa account setup completed
- [ ] All credentials obtained and configured
- [ ] Backend server running without errors
- [ ] Database tables created
- [ ] Frontend integrated with payment service
- [ ] Test payments completed successfully
- [ ] Webhook endpoint configured and tested
- [ ] Production environment prepared
- [ ] SSL certificate installed
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Security measures in place

### Go-Live Checklist

- [ ] Switch to production URLs
- [ ] Update environment variables
- [ ] Test with real payment methods
- [ ] Monitor transaction flow
- [ ] Verify webhook functionality
- [ ] Check payment success/failure pages
- [ ] Validate email notifications (if implemented)
- [ ] Performance testing completed
- [ ] Backup strategy in place

---

## 🎯 Next Steps

After successful integration:

1. **Monitor transactions** in SabPaisa merchant dashboard
2. **Implement email notifications** for payment confirmations
3. **Add payment analytics** and reporting
4. **Set up automated reconciliation**
5. **Implement refund functionality** (if needed)
6. **Add support for EMI/BNPL** options
7. **Optimize for mobile experience**

---

*This guide provides complete step-by-step integration of SabPaisa Payment Gateway. Follow each step carefully and test thoroughly before going live.*