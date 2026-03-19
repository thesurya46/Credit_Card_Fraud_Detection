// Core Types for FraudShield AI

export interface Transaction {
  id: string;
  timestamp: number;
  amount: number;
  merchantCategory: string;
  merchantName: string;
  cardNumber: string;
  cvv: string;
  location: string;
  deviceId: string;
  ipAddress: string;
  time: number; // Time since last transaction in seconds
  isOnline: boolean;
  prediction?: 'Fraud' | 'Legitimate';
  confidence?: number;
  riskScore?: number;
  riskFactors?: string[];
}

export interface PredictionResult {
  prediction: 'Fraud' | 'Legitimate';
  confidence: number;
  riskScore: number;
  riskFactors: string[];
  modelVersion: string;
  processingTime: number;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  confusionMatrix: {
    truePositive: number;
    trueNegative: number;
    falsePositive: number;
    falseNegative: number;
  };
}

export interface DashboardStats {
  totalTransactions: number;
  fraudDetected: number;
  legitimateTransactions: number;
  fraudRate: number;
  avgConfidence: number;
  totalAmount: number;
  blockedAmount: number;
}
