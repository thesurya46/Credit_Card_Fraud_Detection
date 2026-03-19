# 🧪 FraudShield AI - Testing Guide

Comprehensive testing documentation for the FraudShield AI fraud detection system.

---

## Table of Contents

1. [Testing Overview](#testing-overview)
2. [Manual Testing](#manual-testing)
3. [Test Scenarios](#test-scenarios)
4. [Automated Testing](#automated-testing)
5. [Performance Testing](#performance-testing)
6. [Security Testing](#security-testing)

---

## Testing Overview

FraudShield AI uses a multi-layered testing approach:

- **Manual Testing**: User acceptance and exploratory testing
- **Unit Tests**: Component and function testing
- **Integration Tests**: Feature flow testing
- **E2E Tests**: Complete user journey testing
- **Performance Tests**: Load and stress testing
- **Security Tests**: Vulnerability scanning

---

## Manual Testing

### Test Environment Setup

1. **Local Development**:
   ```bash
   npm install
   npm run dev
   # Access: http://localhost:5173
   ```

2. **Production Build**:
   ```bash
   npm run build
   npm run preview
   # Access: http://localhost:4173
   ```

---

## Test Scenarios

### 1. High-Risk Fraud Transaction

**Objective**: Verify system correctly identifies fraudulent transactions

**Test Data**:
```
Amount: $5,000
Merchant Category: Jewelry
Merchant Name: Diamond Palace
Card Number: 4532 1234 5678 9010
CVV: 123
Location: International - Nigeria
Time Since Last Transaction: 30 seconds
Transaction Type: Online
```

**Expected Result**:
- ✅ Prediction: **Fraud**
- ✅ Confidence: **>75%**
- ✅ Risk Score: **>0.75** (High Risk)
- ✅ Risk Factors Include:
  - High transaction amount
  - Suspicious location
  - High-risk merchant category
  - Unusual time pattern
  - High transaction velocity

**Steps**:
1. Navigate to `/predict`
2. Fill in form with test data
3. Click "Analyze for Fraud"
4. Verify results on `/results` page
5. Check transaction saved in dashboard

**Pass Criteria**:
- Prediction is "Fraud"
- Confidence score ≥ 75%
- All expected risk factors shown
- Transaction appears in dashboard

---

### 2. Low-Risk Legitimate Transaction

**Objective**: Verify system correctly identifies legitimate transactions

**Test Data**:
```
Amount: $45.99
Merchant Category: Groceries
Merchant Name: Whole Foods Market
Card Number: 4532 1234 5678 9010
CVV: 456
Location: New York, NY
Time Since Last Transaction: 7200 seconds (2 hours)
Transaction Type: In-Person
```

**Expected Result**:
- ✅ Prediction: **Legitimate**
- ✅ Confidence: **>75%**
- ✅ Risk Score: **<0.25** (Low Risk)
- ✅ Risk Factors: "All parameters within normal range"

**Pass Criteria**:
- Prediction is "Legitimate"
- Confidence score ≥ 75%
- Risk score shows "Low"
- Green success indicators displayed

---

### 3. Medium-Risk Transaction

**Objective**: Test edge case near decision boundary

**Test Data**:
```
Amount: $850
Merchant Category: Online Shopping
Merchant Name: Amazon
Card Number: 4532 1234 5678 9010
CVV: 789
Location: Los Angeles, CA
Time Since Last Transaction: 180 seconds (3 minutes)
Transaction Type: Online
```

**Expected Result**:
- ✅ Prediction: **Fraud or Legitimate** (near threshold)
- ✅ Confidence: **50-70%**
- ✅ Risk Score: **0.45-0.55** (Medium Risk)
- ✅ Some risk factors identified

**Pass Criteria**:
- System makes a prediction
- Confidence reflects uncertainty (50-70%)
- Risk level shows "Medium"
- Risk factors properly listed

---

### 4. Form Validation Testing

**Objective**: Verify input validation works correctly

**Test Cases**:

| Field | Invalid Input | Expected Behavior |
|-------|--------------|-------------------|
| Amount | Empty | Submit disabled |
| Amount | Negative (-100) | Prevented by HTML5 validation |
| Amount | Text ("abc") | Type validation prevents |
| Merchant Category | Not selected | Submit disabled |
| Card Number | Empty | Submit disabled |
| CVV | Less than 3 digits | Should show error |
| Location | Not selected | Submit disabled |
| Time Since Last | Empty | Submit disabled |
| Time Since Last | Negative | Prevented by validation |

**Steps**:
1. Navigate to `/predict`
2. Try submitting empty form → Button should be disabled
3. Fill fields one by one → Button enables when all valid
4. Try invalid inputs → Proper validation shown

**Pass Criteria**:
- Submit button disabled when form incomplete
- HTML5 validation prevents invalid types
- Clear error messages shown
- Form only submits with valid data

---

### 5. Dashboard Analytics Testing

**Objective**: Verify dashboard displays correct analytics

**Setup**:
1. Clear browser localStorage
2. Analyze 10 transactions (mix of fraud/legit)
3. Navigate to `/dashboard`

**Test Points**:

✅ **Statistics Cards**:
- Total Transactions count is correct
- Fraud Detected count matches
- Legitimate count matches
- Amount Blocked calculation correct

✅ **Charts**:
- Pie chart shows correct distribution
- Risk level chart displays properly
- Model performance bars show metrics
- Confusion matrix displays

✅ **Transaction Table**:
- All transactions listed
- Correct order (newest first)
- All fields populated correctly
- Status badges show right colors

✅ **Actions**:
- Export Data downloads JSON
- Clear History works
- Show Demo Data toggles

**Pass Criteria**:
- All statistics calculate correctly
- Charts render without errors
- Table data accurate
- All actions functional

---

### 6. Demo Data Testing

**Objective**: Verify mock data generation works

**Steps**:
1. Navigate to `/dashboard`
2. Click "Show Demo Data"
3. Verify 100 transactions generated
4. Check variety in data

**Verification**:
- ✅ 100 transactions created
- ✅ Mix of fraud and legitimate
- ✅ Varied amounts, locations, categories
- ✅ All charts populate
- ✅ Statistics calculate correctly

**Pass Criteria**:
- Demo data generates successfully
- Data appears realistic
- All visualizations work
- Can toggle demo data on/off

---

### 7. Navigation Testing

**Objective**: Verify all routes work correctly

**Test Routes**:

| Route | Expected Page | Test Action |
|-------|--------------|-------------|
| `/` | Home Page | Click logo, verify navigation |
| `/predict` | Predict Page | Click "Analyze" in nav |
| `/results` | Results Page | Only accessible after prediction |
| `/dashboard` | Dashboard | Click "Dashboard" in nav |
| `/invalid-route` | 404 Page | Enter non-existent route |

**Special Cases**:
- Direct access to `/results` without prediction → Redirects to `/predict`
- Browser back/forward buttons work correctly
- Active nav item highlights current page

**Pass Criteria**:
- All routes accessible
- Proper redirects in place
- Navigation highlighting works
- 404 page displays for invalid routes

---

### 8. Responsive Design Testing

**Objective**: Verify mobile responsiveness

**Breakpoints to Test**:
- 📱 Mobile: 375px (iPhone SE)
- 📱 Mobile: 414px (iPhone Plus)
- 📱 Tablet: 768px (iPad)
- 💻 Desktop: 1024px
- 💻 Desktop: 1440px
- 🖥️ Large: 1920px

**Test Points**:
- ✅ Navigation collapses on mobile
- ✅ Forms stack vertically on small screens
- ✅ Charts resize appropriately
- ✅ Tables scroll horizontally if needed
- ✅ Buttons remain accessible
- ✅ Text remains readable
- ✅ No horizontal scroll (except tables)

**Tools**:
- Chrome DevTools Device Mode
- Real devices if available
- BrowserStack for cross-browser

---

### 9. Browser Compatibility Testing

**Browsers to Test**:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

**Test Matrix**:

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Form Submission | ✅ | ✅ | ✅ | ✅ |
| Charts Rendering | ✅ | ✅ | ✅ | ✅ |
| Navigation | ✅ | ✅ | ✅ | ✅ |
| LocalStorage | ✅ | ✅ | ✅ | ✅ |
| Responsive Design | ✅ | ✅ | ✅ | ✅ |

---

### 10. Data Persistence Testing

**Objective**: Verify data persists correctly

**Test Cases**:

**LocalStorage (Transaction History)**:
1. Analyze several transactions
2. Navigate away from site
3. Return to site
4. Go to dashboard
5. ✅ Verify transactions still there

**SessionStorage (Current Transaction)**:
1. Start transaction analysis
2. Don't complete it
3. Refresh page
4. ✅ Verify form data cleared (expected behavior)

**Clear Data**:
1. Analyze transactions
2. Click "Clear History"
3. ✅ Verify all data removed
4. ✅ Verify localStorage empty

---

## Automated Testing

### Unit Test Examples

**Install Testing Dependencies**:
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

**Test: Fraud Detection Algorithm**

```typescript
// src/utils/__tests__/fraudDetection.test.ts
import { describe, it, expect } from 'vitest';
import { detectFraud } from '../fraudDetection';
import { Transaction } from '../../types';

describe('Fraud Detection Algorithm', () => {
  it('should flag high-risk transaction as fraud', () => {
    const transaction: Transaction = {
      id: 'TEST-001',
      timestamp: Date.now(),
      amount: 5000,
      merchantCategory: 'Gambling',
      merchantName: 'Casino',
      cardNumber: '1234',
      cvv: '123',
      location: 'International - Nigeria',
      deviceId: 'device-unknown',
      ipAddress: '10.0.0.1',
      time: 30,
      isOnline: true
    };

    const result = detectFraud(transaction);

    expect(result.prediction).toBe('Fraud');
    expect(result.confidence).toBeGreaterThan(0.7);
    expect(result.riskScore).toBeGreaterThan(0.7);
    expect(result.riskFactors.length).toBeGreaterThan(0);
  });

  it('should flag low-risk transaction as legitimate', () => {
    const transaction: Transaction = {
      id: 'TEST-002',
      timestamp: Date.now(),
      amount: 50,
      merchantCategory: 'Groceries',
      merchantName: 'Whole Foods',
      cardNumber: '1234',
      cvv: '123',
      location: 'New York, NY',
      deviceId: 'device-known',
      ipAddress: '192.168.1.1',
      time: 7200,
      isOnline: false
    };

    const result = detectFraud(transaction);

    expect(result.prediction).toBe('Legitimate');
    expect(result.confidence).toBeGreaterThan(0.7);
    expect(result.riskScore).toBeLessThan(0.3);
  });
});
```

**Test: Helper Functions**

```typescript
// src/utils/__tests__/helpers.test.ts
import { describe, it, expect } from 'vitest';
import { formatCurrency, getRiskLevel } from '../helpers';

describe('Helper Functions', () => {
  describe('formatCurrency', () => {
    it('should format currency correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
      expect(formatCurrency(0.99)).toBe('$0.99');
      expect(formatCurrency(1000000)).toBe('$1,000,000.00');
    });
  });

  describe('getRiskLevel', () => {
    it('should return correct risk levels', () => {
      expect(getRiskLevel(0.9)).toBe('high');
      expect(getRiskLevel(0.6)).toBe('medium');
      expect(getRiskLevel(0.2)).toBe('low');
    });
  });
});
```

**Run Tests**:
```bash
npm test
```

---

## Performance Testing

### Lighthouse Audit

**Target Scores**:
- Performance: **95+**
- Accessibility: **100**
- Best Practices: **100**
- SEO: **100**

**How to Run**:
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Select "Desktop" or "Mobile"
4. Click "Generate report"

**Key Metrics**:
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.5s
- Cumulative Layout Shift: <0.1
- Total Blocking Time: <300ms

---

### Load Testing

**Using Apache JMeter**:

```xml
<!-- Test Plan: 1000 concurrent users -->
<ThreadGroup>
  <numThreads>1000</numThreads>
  <rampTime>60</rampTime>
  <loops>10</loops>
</ThreadGroup>
```

**Expected Results**:
- Response Time: <100ms
- Error Rate: <1%
- Throughput: >100 TPS

---

## Security Testing

### Security Checklist

✅ **Input Validation**:
- All inputs validated
- No SQL injection vectors (N/A - no backend)
- XSS prevention in place

✅ **Data Protection**:
- No sensitive data in localStorage
- Card data masked in display
- No API keys in client code

✅ **Headers**:
- CSP configured
- X-Frame-Options set
- X-Content-Type-Options set

✅ **HTTPS**:
- All connections encrypted
- No mixed content
- HSTS enabled

---

## Test Reporting

### Bug Report Template

```markdown
**Title**: [Component] Brief description

**Severity**: Critical / High / Medium / Low

**Steps to Reproduce**:
1. Go to [page]
2. Click on [element]
3. Enter [data]
4. Observe [issue]

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happens]

**Screenshots**:
[Attach screenshots]

**Environment**:
- Browser: Chrome 120
- OS: macOS 14
- Device: Desktop
- URL: https://fraudshield.com

**Additional Context**:
[Any other relevant information]
```

---

## Continuous Testing

### GitHub Actions CI

```yaml
name: Run Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run build
```

---

## Test Coverage Goals

- Unit Tests: **80%+** coverage
- Integration Tests: Key user flows
- E2E Tests: Critical paths
- Manual Tests: Before each release

---

## Conclusion

Regular testing ensures FraudShield AI maintains high quality and reliability. Follow this guide for comprehensive test coverage across all features and scenarios.

**Questions?** Open an issue on GitHub or contact the testing team.
