# 📡 FraudShield AI - API Documentation

REST API documentation for backend integration of the FraudShield AI fraud detection system.

---

## Table of Contents

1. [API Overview](#api-overview)
2. [Authentication](#authentication)
3. [Endpoints](#endpoints)
4. [Data Models](#data-models)
5. [Error Handling](#error-handling)
6. [Rate Limiting](#rate-limiting)
7. [Code Examples](#code-examples)

---

## API Overview

**Base URL**: `https://api.fraudshield.com/v1`

**Protocol**: HTTPS only

**Data Format**: JSON

**Authentication**: API Key + JWT

**Rate Limit**: 1000 requests per hour per API key

---

## Authentication

### API Key Authentication

Include your API key in the request header:

```http
Authorization: Bearer YOUR_API_KEY
```

**Obtaining an API Key**:
1. Register at https://fraudshield.com/register
2. Verify your email
3. Generate API key from dashboard
4. Store securely (never commit to code)

### JWT Token Authentication (for user sessions)

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Endpoints

### 1. Health Check

Check API status and version.

**Endpoint**: `GET /health`

**Authentication**: None required

**Request**:
```http
GET /v1/health HTTP/1.1
Host: api.fraudshield.com
```

**Response** (200 OK):
```json
{
  "status": "healthy",
  "version": "2.3.1",
  "uptime": 3600,
  "timestamp": "2026-03-19T12:00:00Z"
}
```

---

### 2. Predict Fraud

Analyze a transaction for fraud.

**Endpoint**: `POST /predict`

**Authentication**: Required (API Key)

**Request**:
```http
POST /v1/predict HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "amount": 1250.00,
  "merchantCategory": "Electronics",
  "merchantName": "Best Buy",
  "location": "New York, NY",
  "cardLast4": "1234",
  "timeSinceLastTransaction": 3600,
  "isOnline": true,
  "deviceId": "device-abc123",
  "ipAddress": "192.168.1.1"
}
```

**Request Body Parameters**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `amount` | number | Yes | Transaction amount (USD) |
| `merchantCategory` | string | Yes | Merchant category |
| `merchantName` | string | Yes | Name of merchant |
| `location` | string | Yes | Transaction location |
| `cardLast4` | string | Yes | Last 4 digits of card |
| `timeSinceLastTransaction` | number | Yes | Seconds since last txn |
| `isOnline` | boolean | Yes | Online or in-person |
| `deviceId` | string | No | Device identifier |
| `ipAddress` | string | No | IP address |

**Response** (200 OK):
```json
{
  "transactionId": "TXN1234567890",
  "prediction": "Fraud",
  "confidence": 0.87,
  "riskScore": 0.82,
  "riskLevel": "high",
  "riskFactors": [
    "High transaction amount",
    "Suspicious location",
    "High-risk merchant category"
  ],
  "modelVersion": "XGBoost-v2.3.1",
  "processingTime": 8,
  "timestamp": "2026-03-19T12:00:00Z",
  "recommendation": "BLOCK"
}
```

**Response Fields**:

| Field | Type | Description |
|-------|------|-------------|
| `transactionId` | string | Unique transaction ID |
| `prediction` | string | "Fraud" or "Legitimate" |
| `confidence` | number | Confidence score (0-1) |
| `riskScore` | number | Risk score (0-1) |
| `riskLevel` | string | "low", "medium", or "high" |
| `riskFactors` | array | List of risk factors |
| `modelVersion` | string | ML model version |
| `processingTime` | number | Processing time in ms |
| `timestamp` | string | ISO 8601 timestamp |
| `recommendation` | string | "ALLOW", "BLOCK", or "REVIEW" |

---

### 3. Batch Predict

Analyze multiple transactions at once.

**Endpoint**: `POST /predict/batch`

**Authentication**: Required (API Key)

**Request**:
```http
POST /v1/predict/batch HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "transactions": [
    {
      "id": "client-txn-001",
      "amount": 1250.00,
      "merchantCategory": "Electronics",
      "merchantName": "Best Buy",
      "location": "New York, NY",
      "cardLast4": "1234",
      "timeSinceLastTransaction": 3600,
      "isOnline": true
    },
    {
      "id": "client-txn-002",
      "amount": 45.99,
      "merchantCategory": "Groceries",
      "merchantName": "Whole Foods",
      "location": "Los Angeles, CA",
      "cardLast4": "5678",
      "timeSinceLastTransaction": 7200,
      "isOnline": false
    }
  ]
}
```

**Response** (200 OK):
```json
{
  "results": [
    {
      "clientId": "client-txn-001",
      "transactionId": "TXN1234567890",
      "prediction": "Fraud",
      "confidence": 0.87,
      "riskScore": 0.82
    },
    {
      "clientId": "client-txn-002",
      "transactionId": "TXN1234567891",
      "prediction": "Legitimate",
      "confidence": 0.93,
      "riskScore": 0.15
    }
  ],
  "processed": 2,
  "totalTime": 15
}
```

**Limits**: Max 100 transactions per batch request

---

### 4. Get Transaction Details

Retrieve details of a previously analyzed transaction.

**Endpoint**: `GET /transactions/{transactionId}`

**Authentication**: Required (API Key)

**Request**:
```http
GET /v1/transactions/TXN1234567890 HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
```

**Response** (200 OK):
```json
{
  "transactionId": "TXN1234567890",
  "prediction": "Fraud",
  "confidence": 0.87,
  "riskScore": 0.82,
  "riskLevel": "high",
  "riskFactors": [
    "High transaction amount",
    "Suspicious location"
  ],
  "transaction": {
    "amount": 1250.00,
    "merchantCategory": "Electronics",
    "merchantName": "Best Buy",
    "location": "New York, NY",
    "timestamp": "2026-03-19T12:00:00Z"
  },
  "modelVersion": "XGBoost-v2.3.1",
  "createdAt": "2026-03-19T12:00:00Z"
}
```

---

### 5. Transaction History

Get list of analyzed transactions.

**Endpoint**: `GET /transactions`

**Authentication**: Required (API Key)

**Query Parameters**:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `limit` | number | 50 | Results per page (max 100) |
| `offset` | number | 0 | Pagination offset |
| `prediction` | string | - | Filter: "Fraud" or "Legitimate" |
| `startDate` | string | - | ISO 8601 start date |
| `endDate` | string | - | ISO 8601 end date |
| `minAmount` | number | - | Minimum transaction amount |
| `maxAmount` | number | - | Maximum transaction amount |

**Request**:
```http
GET /v1/transactions?limit=10&prediction=Fraud HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
```

**Response** (200 OK):
```json
{
  "transactions": [
    {
      "transactionId": "TXN1234567890",
      "prediction": "Fraud",
      "confidence": 0.87,
      "amount": 1250.00,
      "merchantName": "Best Buy",
      "timestamp": "2026-03-19T12:00:00Z"
    }
  ],
  "total": 156,
  "limit": 10,
  "offset": 0,
  "hasMore": true
}
```

---

### 6. Statistics

Get aggregated fraud detection statistics.

**Endpoint**: `GET /statistics`

**Authentication**: Required (API Key)

**Query Parameters**:

| Parameter | Type | Description |
|-----------|------|-------------|
| `period` | string | "day", "week", "month", "year" |
| `startDate` | string | ISO 8601 start date |
| `endDate` | string | ISO 8601 end date |

**Request**:
```http
GET /v1/statistics?period=month HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
```

**Response** (200 OK):
```json
{
  "period": "month",
  "startDate": "2026-03-01T00:00:00Z",
  "endDate": "2026-03-31T23:59:59Z",
  "statistics": {
    "totalTransactions": 15234,
    "fraudDetected": 387,
    "legitimateTransactions": 14847,
    "fraudRate": 2.54,
    "totalAmount": 1234567.89,
    "blockedAmount": 45678.90,
    "averageConfidence": 0.89
  },
  "topMerchantCategories": [
    {
      "category": "Electronics",
      "fraudCount": 87,
      "fraudRate": 12.5
    }
  ],
  "topLocations": [
    {
      "location": "International - Nigeria",
      "fraudCount": 45,
      "fraudRate": 89.2
    }
  ]
}
```

---

### 7. Model Information

Get current ML model details and performance metrics.

**Endpoint**: `GET /model/info`

**Authentication**: Required (API Key)

**Request**:
```http
GET /v1/model/info HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
```

**Response** (200 OK):
```json
{
  "modelVersion": "XGBoost-v2.3.1",
  "trainingDate": "2026-03-01T00:00:00Z",
  "algorithm": "XGBoost",
  "features": 28,
  "metrics": {
    "accuracy": 0.9847,
    "precision": 0.9512,
    "recall": 0.9234,
    "f1Score": 0.9371,
    "auc": 0.9823
  },
  "confusionMatrix": {
    "truePositive": 1456,
    "trueNegative": 48234,
    "falsePositive": 234,
    "falseNegative": 76
  },
  "featureImportance": [
    {
      "feature": "transaction_amount",
      "importance": 0.25
    },
    {
      "feature": "location_risk",
      "importance": 0.20
    }
  ]
}
```

---

### 8. Feedback

Submit feedback on prediction accuracy.

**Endpoint**: `POST /feedback`

**Authentication**: Required (API Key)

**Request**:
```http
POST /v1/feedback HTTP/1.1
Host: api.fraudshield.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "transactionId": "TXN1234567890",
  "actualOutcome": "Legitimate",
  "notes": "Customer verified transaction was legitimate"
}
```

**Response** (200 OK):
```json
{
  "feedbackId": "FB1234567890",
  "transactionId": "TXN1234567890",
  "status": "received",
  "message": "Thank you for your feedback. This will help improve our model."
}
```

---

## Data Models

### Transaction Object

```typescript
interface Transaction {
  id: string;
  amount: number;
  merchantCategory: string;
  merchantName: string;
  location: string;
  cardLast4: string;
  timeSinceLastTransaction: number;
  isOnline: boolean;
  deviceId?: string;
  ipAddress?: string;
  timestamp: string;
}
```

### Prediction Result

```typescript
interface PredictionResult {
  transactionId: string;
  prediction: 'Fraud' | 'Legitimate';
  confidence: number;
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  modelVersion: string;
  processingTime: number;
  timestamp: string;
  recommendation: 'ALLOW' | 'BLOCK' | 'REVIEW';
}
```

---

## Error Handling

### Error Response Format

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Transaction amount is required",
    "details": {
      "field": "amount",
      "issue": "missing_field"
    }
  },
  "requestId": "req_abc123",
  "timestamp": "2026-03-19T12:00:00Z"
}
```

### Error Codes

| HTTP Status | Error Code | Description |
|-------------|-----------|-------------|
| 400 | `INVALID_REQUEST` | Invalid request parameters |
| 401 | `UNAUTHORIZED` | Missing or invalid API key |
| 403 | `FORBIDDEN` | Access denied |
| 404 | `NOT_FOUND` | Resource not found |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Server error |
| 503 | `SERVICE_UNAVAILABLE` | Service temporarily down |

---

## Rate Limiting

**Limits**:
- **Standard**: 1,000 requests/hour
- **Premium**: 10,000 requests/hour
- **Enterprise**: Unlimited

**Rate Limit Headers**:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 950
X-RateLimit-Reset: 1679227200
```

**Rate Limit Exceeded Response** (429):
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "API rate limit exceeded",
    "details": {
      "limit": 1000,
      "resetAt": "2026-03-19T13:00:00Z"
    }
  }
}
```

---

## Code Examples

### JavaScript/TypeScript

```typescript
// Using fetch API
async function analyzeFraud(transaction: Transaction) {
  const response = await fetch('https://api.fraudshield.com/v1/predict', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(transaction)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error.message);
  }

  return await response.json();
}

// Example usage
const result = await analyzeFraud({
  amount: 1250.00,
  merchantCategory: 'Electronics',
  merchantName: 'Best Buy',
  location: 'New York, NY',
  cardLast4: '1234',
  timeSinceLastTransaction: 3600,
  isOnline: true
});

console.log(`Prediction: ${result.prediction}`);
console.log(`Confidence: ${result.confidence * 100}%`);
```

### Python

```python
import requests
import json

API_KEY = 'your_api_key_here'
BASE_URL = 'https://api.fraudshield.com/v1'

def analyze_fraud(transaction):
    headers = {
        'Authorization': f'Bearer {API_KEY}',
        'Content-Type': 'application/json'
    }
    
    response = requests.post(
        f'{BASE_URL}/predict',
        headers=headers,
        json=transaction
    )
    
    response.raise_for_status()
    return response.json()

# Example usage
transaction = {
    'amount': 1250.00,
    'merchantCategory': 'Electronics',
    'merchantName': 'Best Buy',
    'location': 'New York, NY',
    'cardLast4': '1234',
    'timeSinceLastTransaction': 3600,
    'isOnline': True
}

result = analyze_fraud(transaction)
print(f"Prediction: {result['prediction']}")
print(f"Confidence: {result['confidence'] * 100}%")
```

### cURL

```bash
curl -X POST https://api.fraudshield.com/v1/predict \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 1250.00,
    "merchantCategory": "Electronics",
    "merchantName": "Best Buy",
    "location": "New York, NY",
    "cardLast4": "1234",
    "timeSinceLastTransaction": 3600,
    "isOnline": true
  }'
```

### Node.js (Axios)

```javascript
const axios = require('axios');

const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.fraudshield.com/v1';

async function analyzeFraud(transaction) {
  try {
    const response = await axios.post(
      `${BASE_URL}/predict`,
      transaction,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error:', error.response.data);
    throw error;
  }
}

// Example usage
const transaction = {
  amount: 1250.00,
  merchantCategory: 'Electronics',
  merchantName: 'Best Buy',
  location: 'New York, NY',
  cardLast4: '1234',
  timeSinceLastTransaction: 3600,
  isOnline: true
};

analyzeFraud(transaction)
  .then(result => {
    console.log(`Prediction: ${result.prediction}`);
    console.log(`Confidence: ${result.confidence * 100}%`);
  })
  .catch(error => {
    console.error('Failed to analyze transaction');
  });
```

---

## Webhooks (Optional)

Subscribe to fraud detection events.

**Endpoint**: `POST /webhooks`

**Setup**:
```json
{
  "url": "https://your-server.com/webhook",
  "events": ["fraud.detected", "transaction.analyzed"],
  "secret": "your_webhook_secret"
}
```

**Webhook Payload**:
```json
{
  "event": "fraud.detected",
  "transactionId": "TXN1234567890",
  "prediction": "Fraud",
  "confidence": 0.87,
  "timestamp": "2026-03-19T12:00:00Z",
  "signature": "sha256=abc123..."
}
```

---

## SDK Libraries

**Official SDKs**:
- JavaScript/TypeScript: `npm install @fraudshield/sdk`
- Python: `pip install fraudshield-sdk`
- Ruby: `gem install fraudshield`
- PHP: `composer require fraudshield/sdk`

---

## Support

**Documentation**: https://docs.fraudshield.com

**API Status**: https://status.fraudshield.com

**Support Email**: api-support@fraudshield.com

**Community**: https://community.fraudshield.com

---

## Changelog

**v2.3.1** (2026-03-19):
- Improved model accuracy to 98.47%
- Added batch prediction endpoint
- Enhanced risk factor analysis

**v2.2.0** (2026-02-15):
- Added statistics endpoint
- Improved API response times
- Added webhook support

**v2.1.0** (2026-01-10):
- Initial public release
- Core fraud detection endpoints
- Basic authentication

---

**Last Updated**: March 19, 2026

**API Version**: 2.3.1
