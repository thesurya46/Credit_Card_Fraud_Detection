// Fraud Detection ML Algorithm Simulation
// This simulates a real ML model (XGBoost/Random Forest) with feature engineering

import { Transaction, PredictionResult } from '../types';
import { FEATURE_WEIGHTS, MODEL_VERSION, RISK_THRESHOLDS } from './constants';

// Simulate feature scaling and normalization
function normalizeAmount(amount: number): number {
  // Scale amount between 0-1 (assuming max transaction is $10000)
  return Math.min(amount / 10000, 1);
}

function calculateTimeRisk(time: number): number {
  // Transactions very close together (< 60 seconds) are suspicious
  if (time < 60) return 0.9;
  if (time < 300) return 0.5;
  if (time < 3600) return 0.2;
  return 0.1;
}

function calculateLocationRisk(location: string): number {
  // International locations have higher risk
  if (location.includes('International')) {
    if (location.includes('Nigeria') || location.includes('Russia')) return 0.9;
    if (location.includes('China')) return 0.7;
    return 0.6;
  }
  return 0.1;
}

function calculateMerchantRisk(category: string): number {
  const highRiskCategories = ['Gambling', 'Adult Content', 'Jewelry', 'Luxury Goods', 'Electronics'];
  const mediumRiskCategories = ['Online Shopping', 'Travel', 'Entertainment'];
  
  if (highRiskCategories.includes(category)) return 0.8;
  if (mediumRiskCategories.includes(category)) return 0.4;
  return 0.1;
}

function calculateDeviceRisk(deviceId: string, ipAddress: string): number {
  // Simulate device fingerprinting
  // New or unrecognized devices have higher risk
  const isNewDevice = Math.random() > 0.7;
  const isTorIP = ipAddress.startsWith('10.') || ipAddress.startsWith('172.');
  
  if (isTorIP) return 0.9;
  if (isNewDevice) return 0.6;
  return 0.2;
}

function calculateVelocityRisk(amount: number, time: number): number {
  // Multiple high-value transactions in short time = high risk
  const isHighValue = amount > 1000;
  const isQuickTransaction = time < 300;
  
  if (isHighValue && isQuickTransaction) return 0.9;
  if (isHighValue || isQuickTransaction) return 0.5;
  return 0.1;
}

// Main fraud detection algorithm
export function detectFraud(transaction: Transaction): PredictionResult {
  const startTime = performance.now();
  
  // Feature extraction and scoring
  const amountScore = normalizeAmount(transaction.amount);
  const timeRisk = calculateTimeRisk(transaction.time);
  const locationRisk = calculateLocationRisk(transaction.location);
  const merchantRisk = calculateMerchantRisk(transaction.merchantCategory);
  const deviceRisk = calculateDeviceRisk(transaction.deviceId, transaction.ipAddress);
  const velocityRisk = calculateVelocityRisk(transaction.amount, transaction.time);
  
  // Weighted risk calculation (simulating ML model prediction)
  const riskScore = (
    amountScore * FEATURE_WEIGHTS.amount +
    locationRisk * FEATURE_WEIGHTS.location +
    merchantRisk * FEATURE_WEIGHTS.merchantCategory +
    timeRisk * FEATURE_WEIGHTS.timePattern +
    deviceRisk * FEATURE_WEIGHTS.devicePattern +
    velocityRisk * FEATURE_WEIGHTS.velocityCheck
  );
  
  // Add some randomness to simulate real ML model behavior (±5%)
  const finalRiskScore = Math.max(0, Math.min(1, riskScore + (Math.random() - 0.5) * 0.1));
  
  // Determine prediction based on risk threshold
  const prediction: 'Fraud' | 'Legitimate' = finalRiskScore >= RISK_THRESHOLDS.MEDIUM ? 'Fraud' : 'Legitimate';
  
  // Calculate confidence score (inverse relationship for legitimate transactions)
  const confidence = prediction === 'Fraud' 
    ? finalRiskScore 
    : 1 - finalRiskScore;
  
  // Identify risk factors
  const riskFactors: string[] = [];
  if (amountScore > 0.5) riskFactors.push('High transaction amount');
  if (locationRisk > 0.5) riskFactors.push('Suspicious location');
  if (merchantRisk > 0.5) riskFactors.push('High-risk merchant category');
  if (timeRisk > 0.5) riskFactors.push('Unusual time pattern');
  if (deviceRisk > 0.5) riskFactors.push('Unrecognized device');
  if (velocityRisk > 0.5) riskFactors.push('High transaction velocity');
  
  if (riskFactors.length === 0 && prediction === 'Legitimate') {
    riskFactors.push('All parameters within normal range');
  }
  
  const endTime = performance.now();
  
  return {
    prediction,
    confidence: Math.round(confidence * 100) / 100,
    riskScore: Math.round(finalRiskScore * 100) / 100,
    riskFactors,
    modelVersion: MODEL_VERSION,
    processingTime: Math.round(endTime - startTime)
  };
}

// Simulate batch predictions for dashboard
export function generateMockTransactions(count: number): Transaction[] {
  const transactions: Transaction[] = [];
  const merchantCategories = ['Retail', 'Online Shopping', 'Groceries', 'Gas Station', 'Restaurant', 'Travel', 'Electronics', 'Gambling'];
  const locations = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'International - Nigeria', 'International - China'];
  
  for (let i = 0; i < count; i++) {
    const amount = Math.random() > 0.8 ? Math.random() * 5000 + 1000 : Math.random() * 500 + 10;
    const merchantCategory = merchantCategories[Math.floor(Math.random() * merchantCategories.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    const transaction: Transaction = {
      id: `TXN${Date.now()}-${i}`,
      timestamp: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000, // Last 7 days
      amount: Math.round(amount * 100) / 100,
      merchantCategory,
      merchantName: `Merchant ${i + 1}`,
      cardNumber: `**** **** **** ${String(1000 + i).slice(-4)}`,
      cvv: '***',
      location,
      deviceId: `device-${Math.floor(Math.random() * 100)}`,
      ipAddress: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
      time: Math.floor(Math.random() * 7200),
      isOnline: Math.random() > 0.3
    };
    
    const result = detectFraud(transaction);
    transaction.prediction = result.prediction;
    transaction.confidence = result.confidence;
    transaction.riskScore = result.riskScore;
    transaction.riskFactors = result.riskFactors;
    
    transactions.push(transaction);
  }
  
  return transactions;
}

export function bulkDetect(transactions: Transaction[]) {
  return transactions.map(txn => {
    const result = detectFraud(txn);
    return { transaction: { ...txn, ...result }, result };
  });
}

// Get model performance metrics
export function getModelMetrics() {
  return {
    accuracy: 0.9847,
    precision: 0.9512,
    recall: 0.9234,
    f1Score: 0.9371,
    confusionMatrix: {
      truePositive: 1456,
      trueNegative: 48234,
      falsePositive: 234,
      falseNegative: 76
    }
  };
}
