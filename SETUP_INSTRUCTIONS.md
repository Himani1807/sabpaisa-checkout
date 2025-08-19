# SabPaisa Payment Gateway Integration - Setup Instructions

## 🚀 Quick Start Guide

### 1. Backend Setup

The backend is already configured. You just need to:

1. **Update your SabPaisa credentials** in `/backend/.env`:
   ```env
   # Replace with your actual SabPaisa credentials
   SABPAISA_CLIENT_CODE=your_client_code
   SABPAISA_TRANS_USERNAME=your_username
   SABPAISA_TRANS_PASSWORD=your_password
   SABPAISA_AUTH_KEY=your_16_char_key
   SABPAISA_AUTH_IV=your_16_char_iv
   ```

2. **Start the backend server**:
   ```bash
   cd backend
   npm run dev
   ```

### 2. Frontend Setup

The frontend is already integrated. Just start it:

```bash
npm run dev
```

### 3. Test the Integration

1. **Open your browser** to `http://localhost:5174`
2. **Fill in the checkout form** with any details
3. **Select a payment method** (UPI, Card, etc.)
4. **Click "Pay"** - it will redirect to SabPaisa test environment

### 4. Test Credentials (Provided by SabPaisa)

Use these test credentials when redirected to SabPaisa:

**Test Cards:**
- Debit Card: `4029484589897107`, Exp: `12/30`, CVV: `234`
- Credit Card: `4000020000000000`, Exp: `12/30`, CVV: `234`

**Test UPI ID:** `merchant@sabpaisa`

### 5. What Happens Next

1. Payment initiation creates a transaction in SQLite database
2. User is redirected to SabPaisa payment page
3. After payment, user is redirected back with success/failure status
4. Transaction status is updated in database
5. User sees success/failure page with transaction details

### 6. Webhook Integration (Optional for Testing)

For production, set up webhooks:
1. Use ngrok to expose your local server
2. Update `WEBHOOK_URL` in `.env`
3. Configure webhook URL in SabPaisa merchant dashboard

## 📁 Files Created

### Backend Files:
- `backend/server.js` - Main Express server
- `backend/.env` - Environment configuration
- `backend/controllers/paymentController.js` - Payment logic
- `backend/controllers/webhookController.js` - Webhook handling
- `backend/models/Transaction.js` - Database model
- `backend/utils/encryption.js` - SabPaisa encryption
- `backend/routes/payment.js` - Payment API routes
- `backend/routes/webhook.js` - Webhook routes

### Frontend Files:
- `src/services/paymentService.js` - API communication
- `src/components/PaymentSuccess.tsx` - Success page
- `src/components/PaymentFailure.tsx` - Failure page
- Updated `src/hooks/usePaymentMethods.ts` - Integrated SabPaisa
- Updated `src/App.tsx` - Payment processing

### Database:
- `backend/database.sqlite` - Transaction storage

## 🔒 Security Notes

1. **Never commit credentials** to version control
2. **Use environment variables** for all sensitive data
3. **Validate all inputs** on both frontend and backend
4. **Use HTTPS** in production
5. **Implement rate limiting** for API endpoints

## 🐛 Troubleshooting

**Backend not starting?**
- Check if port 5000 is available
- Verify all dependencies are installed: `npm install`

**Payment not redirecting?**
- Check console for errors
- Verify backend is running on port 5000
- Check CORS settings in backend

**Database errors?**
- SQLite database is created automatically
- Check file permissions in backend directory

**Need Help?**
- Check the integration guide: `SABPAISA_INTEGRATION_GUIDE.md`
- Review server logs for errors
- Test with provided dummy data first

## ✅ Ready for Production

Before going live:
1. Get production credentials from SabPaisa
2. Update environment variables for production
3. Set up proper database (PostgreSQL recommended)
4. Configure HTTPS and SSL certificates
5. Set up webhook endpoints
6. Test thoroughly with real payment methods
7. Implement logging and monitoring