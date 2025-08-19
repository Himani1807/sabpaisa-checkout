# Gaming PG Front-End Documentation

## Project Overview

| Property | Value |
|----------|--------|
| Owner | Amit Bhandari |
| Status | In Progress |
| Tech Stack | Flutter Web 3.32.2 |
| Payment Gateway | SabPaisa (Seamless Integration) |
| Date Created | 2025-07-15 |

## 🔄 Payment Flow Architecture

```
User Request → Fraud Detection Checks → Payment Processing → Response
```

## 🛡 Pre-Checkout Security Stack

### 1. Client Verification
```
┌────────────────────────┐
│ Fetch Client Details  │
│                        │
│ (Client Code)          │
└────────────────────────┘
```

### 2. KYC Validation
```
┌─────────────────┐ ✅ TRUE ┌─────────────────┐
│ Check KYC Flag  │ ────────────→ │ Proceed Forward │
└─────────────────┘               └─────────────────┘
        │
        │ ❌ FALSE
        ↓
┌─────────────────┐
│ Block User      │
└─────────────────┘
```

### 3. Geographic Restrictions

#### ⚠️ Restricted States
Users from these states are blocked from proceeding:

| Region | States |
|--------|--------|
| Northeast | Assam, Nagaland, Sikkim |
| South | Telangana, Andhra Pradesh, Kerala, Tamil Nadu, Karnataka |
| East | Odisha, West Bengal |
| West | Goa |

### 4. VPN Detection Layer

#### 🕐 Timezone Validation
- **Method**: Compare user timezone with expected location
- **Action**: Block if mismatch detected

#### 📡 Latency Check
- **Endpoint**: `https://www.google.com/generate_204`
- **Threshold**: 600ms
- **Action**: Block if latency > 600ms

### 5. Fraud Risk Management (FRM)
```
┌─────────────────┐
│ FRM Integration │
│                 │
│ Status: PENDING │
│ (Not Ready Yet) │
└─────────────────┘
```

## 💳 Payment Methods Integration

### Supported Payment Modes

| Method | Status | Integration Type |
|--------|--------|------------------|
| UPI Intent | ✅ Active | S2S Seamless |
| Cards | ✅ Active | Credit & Debit |
| QR Code | ✅ Active | BHIM UPI QR |
| Wallet | ✅ Active | Multiple Providers |
| Net Banking | ✅ Active | Bank Integration |

## 🔧 API Request Structures

### UPI Intent Payment

| Parameter | Value | Description |
|-----------|-------|-------------|
| seamlessType | S2S | Server-to-Server integration |
| modeTransfer | UPI_APPS_MODE_TRANSFER | UPI Intent mode |
| payerName | Amit Bhandari | Player name |
| payerEmail | amit.bhandari@sabpaisa.in | Player email |
| payerMobile | 8077074647 | Player mobile |
| payerAddress | Delhi | Player address |
| clientCode | ESEAM | Client code |
| transUserName | SpUsers_3037 | Transaction user |
| transUserPassword | DIDFC_SP3037 | Transaction password |
| clientTxnId | 674882111 | Unique transaction ID |
| amount | 1.12 | Transaction amount |
| amountType | INR | Currency type |
| channelId | W | Web channel |
| transDate | 2025-07-15 12:48:25 | Transaction timestamp |
| byPassFlag | true | UI bypass flag |
| browserDetails | Browser specs | Browser information |
| callbackUrl | localhost:3001/response_handler.html | Response handler URL |

### Card Payment

| Parameter | Value | Description |
|-----------|-------|-------------|
| cardHolderName | Amit Bhandari | Cardholder name |
| pan | 4375511321864006 | Card number |
| cardExpMonth | 12 | Expiry month |
| cardExpYear | 28 | Expiry year |
| cvv | 324 | CVV code |
| bankId | 1000 | Bank identifier |
| cardType | VISA | Card type |
| modeTransfer | CC_CARD_TRANSFER | Card payment mode |
| payerName | Amit Bhandari | Player name |
| payerEmail | amit.bhandari@sabpaisa.in | Player email |
| payerMobile | 8077074647 | Player mobile |
| payerAddress | Delhi | Player address |
| clientCode | ESEAM | Client code |

### QR Code Payment

| Parameter | Value | Description |
|-----------|-------|-------------|
| modeTransfer | BHIM_UPI_QR_MODE_TRANSFER | QR code mode |
| payerName | Amit Bhandari | Player name |
| payerEmail | amit.bhandari@sabpaisa.in | Player email |
| payerMobile | 8077074647 | Player mobile |
| payerAddress | Delhi | Player address |
| clientCode | ESEAM | Client code |
| transUserName | SpUsers_3037 | Transaction user |
| transUserPassword | DIDFC_SP3037 | Transaction password |
| clientTxnId | 808026445 | Unique transaction ID |
| amount | 1.06 | Transaction amount |
| amountType | INR | Currency type |
| channelId | W | Web channel |
| transDate | 2025-07-15 12:50:04 | Transaction timestamp |
| byPassFlag | true | UI bypass flag |
| browserDetails | Browser specs | Browser information |
| callbackUrl | localhost:3001/response_handler.html | Response handler URL |

### Wallet Payment

| Parameter | Value | Description |
|-----------|-------|-------------|
| bankId | 503 | Wallet provider ID |
| modeTransfer | WALLET_MODE_TRANSFER | Wallet payment mode |
| payerName | Amit Bhandari | Player name |
| payerEmail | amit.bhandari@sabpaisa.in | Player email |
| payerMobile | 8077074647 | Player mobile |
| payerAddress | Delhi | Player address |
| clientCode | ESEAM | Client code |
| transUserName | SpUsers_3037 | Transaction user |
| transUserPassword | DIDFC_SP3037 | Transaction password |
| clientTxnId | 273866594 | Unique transaction ID |
| amount | 6 | Transaction amount |
| amountType | INR | Currency type |
| channelId | W | Web channel |
| transDate | 2025-07-15 12:50:45 | Transaction timestamp |
| byPassFlag | true | UI bypass flag |
| browserDetails | Browser specs | Browser information |
| callbackUrl | localhost:3001/response_handler.html | Response handler URL |

### Net Banking Payment

| Parameter | Value | Description |
|-----------|-------|-------------|
| bankId | 8006 | Bank identifier |
| modeTransfer | NB_MODE_TRANSFER | Net banking mode |
| payerName | Amit Bhandari | Player name |
| payerEmail | amit.bhandari@sabpaisa.in | Player email |
| payerMobile | 8077074647 | Player mobile |
| payerAddress | Delhi | Player address |
| clientCode | ESEAM | Client code |
| transUserName | SpUsers_3037 | Transaction user |
| transUserPassword | DIDFC_SP3037 | Transaction password |
| clientTxnId | 273866594 | Unique transaction ID |
| amount | 6 | Transaction amount |
| amountType | INR | Currency type |
| channelId | W | Web channel |
| transDate | 2025-07-15 12:50:45 | Transaction timestamp |
| byPassFlag | true | UI bypass flag |
| browserDetails | Browser specs | Browser information |
| callbackUrl | localhost:3001/response_handler.html | Response handler URL |

## 📊 System Status

| Component | Status |
|-----------|--------|
| Frontend | ✅ Operational |
| Payment Gateway | ✅ Operational |
| Local Fraud Detection | ✅ Operational |
| FRM Integration | ⏳ Pending |
| Documentation | 🔄 In Progress |

## 📈 Next Steps

1. **Complete FRM Integration** - Implement fraud risk management system
2. **Integration Document** - Publish comprehensive integration guide
3. **Testing Phase** - End-to-end testing of all payment flows
4. **Go-Live** - Production deployment

## 🎯 Key Features

- **Multi-layered Security**: KYC, Geographic, VPN, and Fraud checks
- **Seamless Integration**: Direct API integration with Sabpaisa
- **Multiple Payment Options**: Comprehensive payment method support
- **Real-time Validation**: Instant fraud detection and blocking
- **Scalable Architecture**: Built for high-volume gaming transactions

---

📝 This documentation will be updated as the integration progresses and FRM system comes online.