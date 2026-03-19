# 🏗️ FraudShield AI - Architecture Documentation

## Table of Contents
1. [System Overview](#system-overview)
2. [ML Algorithm Details](#ml-algorithm-details)
3. [Component Architecture](#component-architecture)
4. [Data Flow](#data-flow)
5. [Feature Engineering](#feature-engineering)
6. [Scaling for Production](#scaling-for-production)

---

## System Overview

FraudShield AI is built as a **Single Page Application (SPA)** using React with TypeScript, simulating a production-grade fraud detection system that would typically include a separate backend ML service.

### Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                    │
│  (React Components, Tailwind CSS, Recharts)             │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│                    Application Layer                     │
│  (React Router, State Management, Form Handling)        │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│                     Business Logic                       │
│  (Fraud Detection Algorithm, Risk Scoring)              │
└─────────────────────────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────┐
│                      Data Layer                          │
│  (LocalStorage, SessionStorage, Mock Data)              │
└─────────────────────────────────────────────────────────┘
```

---

## ML Algorithm Details

### Feature Engineering Pipeline

The fraud detection algorithm processes 6 primary features:

#### 1. **Amount Normalization**
```typescript
normalizeAmount(amount: number): number {
  // Scale to 0-1 range (assuming max transaction: $10,000)
  return Math.min(amount / 10000, 1);
}
```

**Rationale**: Higher amounts carry higher fraud risk. Normalized to prevent feature dominance.

#### 2. **Time-based Risk**
```typescript
calculateTimeRisk(timeSinceLastTxn: number): number {
  if (time < 60) return 0.9;      // Very suspicious
  if (time < 300) return 0.5;     // Moderately suspicious
  if (time < 3600) return 0.2;    // Normal
  return 0.1;                      // Low risk
}
```

**Rationale**: Rapid succession of transactions (velocity check) indicates potential card testing or unauthorized use.

#### 3. **Location Risk Analysis**
```typescript
calculateLocationRisk(location: string): number {
  if (location.includes('International')) {
    // High-risk countries
    if (location.includes('Nigeria') || location.includes('Russia')) 
      return 0.9;
    // Medium-risk countries
    if (location.includes('China')) return 0.7;
    // Other international
    return 0.6;
  }
  return 0.1; // Domestic
}
```

**Rationale**: Geographic anomalies are strong fraud indicators, especially for high-risk regions.

#### 4. **Merchant Category Risk**
```typescript
calculateMerchantRisk(category: string): number {
  const highRisk = ['Gambling', 'Adult Content', 'Jewelry', 'Luxury Goods', 'Electronics'];
  const mediumRisk = ['Online Shopping', 'Travel', 'Entertainment'];
  
  if (highRisk.includes(category)) return 0.8;
  if (mediumRisk.includes(category)) return 0.4;
  return 0.1;
}
```

**Rationale**: Certain merchant categories have historically higher fraud rates.

#### 5. **Device Fingerprinting**
```typescript
calculateDeviceRisk(deviceId: string, ipAddress: string): number {
  const isTorIP = ipAddress.startsWith('10.') || ipAddress.startsWith('172.');
  const isNewDevice = Math.random() > 0.7; // Simulated
  
  if (isTorIP) return 0.9;
  if (isNewDevice) return 0.6;
  return 0.2;
}
```

**Rationale**: Unknown devices and anonymized connections indicate potential fraud.

#### 6. **Velocity Checking**
```typescript
calculateVelocityRisk(amount: number, timeSinceLastTxn: number): number {
  const isHighValue = amount > 1000;
  const isQuick = timeSinceLastTxn < 300;
  
  if (isHighValue && isQuick) return 0.9;
  if (isHighValue || isQuick) return 0.5;
  return 0.1;
}
```

**Rationale**: Combination of high value and rapid transactions is highly suspicious.

### Risk Score Calculation

**Weighted Sum Approach**:
```typescript
riskScore = 
  amountScore × 0.25 +
  locationRisk × 0.20 +
  merchantRisk × 0.15 +
  timeRisk × 0.15 +
  deviceRisk × 0.15 +
  velocityRisk × 0.10
```

**Weight Distribution Rationale**:
- **Amount (25%)**: Primary fraud indicator - stolen cards used for high-value purchases
- **Location (20%)**: Geographic anomalies strong predictor
- **Merchant (15%)**: Category-specific patterns
- **Time (15%)**: Temporal patterns reveal fraud behavior
- **Device (15%)**: Unknown devices suggest unauthorized access
- **Velocity (10%)**: Supplementary check for rapid transactions

### Decision Threshold

```typescript
if (riskScore >= 0.50) {
  prediction = 'Fraud';
  confidence = riskScore;
} else {
  prediction = 'Legitimate';
  confidence = 1 - riskScore;
}
```

**Threshold Selection**: 
- 50% chosen to balance precision and recall
- Production systems may adjust based on business requirements
- False positives cost customer satisfaction
- False negatives cost money

### Randomization for Realism

```typescript
// Add ±5% randomness to simulate real ML model variance
finalRiskScore = riskScore + (Math.random() - 0.5) × 0.1;
```

This simulates the inherent uncertainty in real ML models.

---

## Component Architecture

### Page Components

#### **HomePage** (`/`)
- **Purpose**: Landing page, feature showcase
- **State**: None (stateless)
- **Key Features**: Hero section, stats, feature cards, CTA

#### **PredictPage** (`/predict`)
- **Purpose**: Transaction input form
- **State**: Form data (local state)
- **Validation**: All fields required, numeric constraints
- **Flow**: Form → Validation → Session Storage → Navigate to Results

#### **ResultsPage** (`/results`)
- **Purpose**: Display fraud detection results
- **State**: Transaction data from session storage
- **Key Features**: 
  - Risk score visualization
  - Confidence display
  - Risk factors breakdown
  - Model metadata
- **Side Effects**: Saves to transaction history

#### **DashboardPage** (`/dashboard`)
- **Purpose**: Analytics and visualization
- **State**: Transaction history, toggle for mock data
- **Charts**: 
  - Pie charts (fraud distribution, risk levels)
  - Bar charts (model performance, confusion matrix)
- **Actions**: Export data, clear history

### Utility Modules

#### **fraudDetection.ts**
Core ML algorithm implementation:
- `detectFraud()`: Main prediction function
- `generateMockTransactions()`: Test data generator
- `getModelMetrics()`: Returns performance metrics

#### **helpers.ts**
Utility functions:
- `formatCurrency()`: Currency formatting
- `formatDate()`: Date/time formatting
- `getRiskLevel()`: Map score to level (low/medium/high)
- `calculateDashboardStats()`: Aggregate statistics

#### **constants.ts**
Application constants:
- Merchant categories
- Locations
- Model version
- Risk thresholds
- Feature weights

---

## Data Flow

### Transaction Analysis Flow

```
1. User Input (PredictPage)
   ↓
2. Form Validation
   ↓
3. Create Transaction Object
   ↓
4. Store in Session Storage
   ↓
5. Navigate to Results
   ↓
6. Retrieve from Session
   ↓
7. Run detectFraud()
   ├── Feature Extraction
   ├── Normalization
   ├── Risk Scoring
   └── Prediction
   ↓
8. Display Results
   ↓
9. Save to Local Storage (History)
```

### Data Persistence

**Session Storage** (Temporary):
- Current transaction being analyzed
- Cleared after page refresh
- Used for navigation state

**Local Storage** (Persistent):
- Transaction history (last 50)
- Survives page refresh
- Used for dashboard analytics

---

## Feature Engineering

### Why These Features?

Based on real fraud detection research:

1. **Transaction Amount**: 
   - Fraudsters test cards with small amounts first
   - Then make large purchases quickly
   - Distribution analysis crucial

2. **Geographic Location**:
   - Card present in one location, transaction in another
   - High-risk countries with high fraud rates
   - Geo-velocity (impossible travel times)

3. **Merchant Category**:
   - Certain categories targeted by fraudsters
   - Electronics, jewelry easily resold
   - Gambling harder to trace

4. **Temporal Patterns**:
   - Unusual transaction times
   - Rapid succession (card testing)
   - Deviations from cardholder behavior

5. **Device Information**:
   - New devices suspicious
   - VPN/Tor usage red flag
   - Device fingerprinting

6. **Velocity**:
   - Number of transactions per time period
   - Amount per time period
   - Change in transaction patterns

---

## Scaling for Production

### Backend Architecture (Recommended)

```
┌──────────────┐
│   Frontend   │
│  (React App) │
└──────┬───────┘
       │ HTTPS/REST
       ↓
┌──────────────┐
│   API Layer  │
│ (Flask/Node) │
└──────┬───────┘
       │
   ┌───┴────┐
   ↓        ↓
┌────────┐ ┌────────┐
│ML Model│ │Database│
│Service │ │(Postgres)
└────────┘ └────────┘
```

### ML Model Training Pipeline

```python
# Pseudo-code for production implementation

# 1. Data Preprocessing
import pandas as pd
from sklearn.preprocessing import StandardScaler
from imblearn.over_sampling import SMOTE

# Load dataset
df = pd.read_csv('creditcard.csv')

# Handle class imbalance
X = df.drop('Class', axis=1)
y = df['Class']
smote = SMOTE(random_state=42)
X_resampled, y_resampled = smote.fit_resample(X, y)

# Feature scaling
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_resampled)

# 2. Model Training
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y_resampled, test_size=0.2, random_state=42
)

model = XGBClassifier(
    n_estimators=100,
    max_depth=6,
    learning_rate=0.1,
    subsample=0.8,
    colsample_bytree=0.8
)

model.fit(X_train, y_train)

# 3. Model Evaluation
from sklearn.metrics import classification_report, confusion_matrix

y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
print(confusion_matrix(y_test, y_pred))

# 4. Save Model
import joblib
joblib.dump(model, 'fraud_model.pkl')
joblib.dump(scaler, 'scaler.pkl')
```

### API Endpoint Structure

```python
# Flask API Example
from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load model and scaler
model = joblib.load('fraud_model.pkl')
scaler = joblib.load('scaler.pkl')

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.json
    
    # Extract features
    features = extract_features(data)
    
    # Scale features
    features_scaled = scaler.transform([features])
    
    # Predict
    prediction = model.predict(features_scaled)[0]
    probability = model.predict_proba(features_scaled)[0]
    
    return jsonify({
        'prediction': 'Fraud' if prediction == 1 else 'Legitimate',
        'confidence': float(max(probability)),
        'riskScore': float(probability[1])
    })

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'model_version': '2.3.1'})
```

### Database Schema

```sql
-- Transactions Table
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    timestamp TIMESTAMP NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    merchant_category VARCHAR(50),
    merchant_name VARCHAR(100),
    location VARCHAR(100),
    prediction VARCHAR(20),
    confidence DECIMAL(5, 2),
    risk_score DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_timestamp ON transactions(timestamp);
CREATE INDEX idx_prediction ON transactions(prediction);
CREATE INDEX idx_risk_score ON transactions(risk_score);

-- Fraud Alerts Table
CREATE TABLE fraud_alerts (
    id SERIAL PRIMARY KEY,
    transaction_id VARCHAR(50) REFERENCES transactions(id),
    alert_type VARCHAR(50),
    severity VARCHAR(20),
    notified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Infrastructure Requirements

**For 1000 TPS (Transactions Per Second)**:

- **Frontend**: CDN (CloudFlare, AWS CloudFront)
- **API Layer**: 
  - Load Balancer
  - 5-10 API servers (auto-scaling)
  - Redis for caching
- **ML Service**:
  - Model serving platform (TensorFlow Serving, Seldon)
  - GPU instances for real-time inference
  - Model versioning (MLflow)
- **Database**:
  - PostgreSQL with read replicas
  - Partitioning by date
  - TimescaleDB for time-series analysis
- **Monitoring**:
  - Prometheus + Grafana
  - ELK Stack (Elasticsearch, Logstash, Kibana)
  - Sentry for error tracking

### Security Measures

1. **Data Encryption**:
   - TLS 1.3 for all communications
   - AES-256 for data at rest
   - Tokenization for card numbers

2. **Authentication**:
   - JWT tokens with short expiration
   - Refresh token rotation
   - Multi-factor authentication for admin

3. **Rate Limiting**:
   - IP-based: 100 requests/minute
   - User-based: 1000 requests/hour
   - API key required

4. **Compliance**:
   - PCI-DSS Level 1
   - GDPR compliance
   - SOC 2 Type II
   - Regular security audits

---

## Performance Optimization

### Frontend Optimization

1. **Code Splitting**:
   ```typescript
   const DashboardPage = lazy(() => import('./pages/DashboardPage'));
   ```

2. **Memoization**:
   ```typescript
   const stats = useMemo(() => 
     calculateDashboardStats(transactions), 
     [transactions]
   );
   ```

3. **Virtual Scrolling**:
   For large transaction lists

4. **Debouncing**:
   For search/filter inputs

### Backend Optimization

1. **Caching**:
   - Redis for frequent queries
   - CDN for static assets
   - Model prediction caching

2. **Database**:
   - Connection pooling
   - Prepared statements
   - Query optimization

3. **ML Model**:
   - Batch predictions
   - Model quantization
   - ONNX runtime for faster inference

---

## Testing Strategy

### Unit Tests
- Feature engineering functions
- Risk calculation logic
- Helper utilities
- Component rendering

### Integration Tests
- Form submission flow
- API endpoint responses
- Database operations

### E2E Tests
- Complete user journey
- Edge cases
- Error handling

### Performance Tests
- Load testing (Apache JMeter)
- Stress testing
- Model inference latency

---

## Monitoring & Observability

### Key Metrics to Track

1. **Model Performance**:
   - Accuracy drift
   - Precision/Recall trends
   - False positive rate
   - False negative rate

2. **System Performance**:
   - API response time
   - Model inference latency
   - Database query time
   - Error rate

3. **Business Metrics**:
   - Transactions per second
   - Fraud detection rate
   - Amount saved
   - Customer satisfaction

### Alerting Rules

- Model accuracy drops below 95%
- API error rate exceeds 1%
- Response time > 100ms
- Fraud spike (>10% of transactions)

---

## Conclusion

This architecture provides a solid foundation for a production-grade fraud detection system. The current implementation demonstrates core ML concepts and provides a realistic simulation suitable for educational purposes and MVP demonstrations.

For production deployment, integrate with actual ML models, implement robust backend infrastructure, ensure PCI-DSS compliance, and follow security best practices.
