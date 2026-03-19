// Constants for FraudShield AI

export const MERCHANT_CATEGORIES = [
  'Retail',
  'Online Shopping',
  'Groceries',
  'Gas Station',
  'Restaurant',
  'Travel',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Electronics',
  'Jewelry',
  'Luxury Goods',
  'Gambling',
  'Adult Content',
  'Other'
] as const;

export const LOCATIONS = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Phoenix, AZ',
  'Philadelphia, PA',
  'San Antonio, TX',
  'San Diego, CA',
  'Dallas, TX',
  'San Jose, CA',
  'International - UK',
  'International - Canada',
  'International - Mexico',
  'International - Nigeria',
  'International - Russia',
  'International - China'
] as const;

export const MODEL_VERSION = 'XGBoost-v2.3.1';
export const MODEL_ACCURACY = 0.9847;

// Risk thresholds
export const RISK_THRESHOLDS = {
  HIGH: 0.75,
  MEDIUM: 0.5,
  LOW: 0.25
} as const;

// Feature weights for fraud detection algorithm
export const FEATURE_WEIGHTS = {
  amount: 0.25,
  location: 0.20,
  merchantCategory: 0.15,
  timePattern: 0.15,
  devicePattern: 0.15,
  velocityCheck: 0.10
} as const;
