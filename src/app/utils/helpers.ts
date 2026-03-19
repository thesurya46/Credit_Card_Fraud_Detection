// Helper utility functions

import { Transaction, DashboardStats } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

export function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(timestamp));
}

export function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return `${seconds} second${seconds !== 1 ? 's' : ''} ago`;
}

export function getRiskLevel(riskScore: number): 'low' | 'medium' | 'high' {
  if (riskScore >= 0.75) return 'high';
  if (riskScore >= 0.5) return 'medium';
  return 'low';
}

export function getRiskColor(riskScore: number): string {
  const level = getRiskLevel(riskScore);
  switch (level) {
    case 'high': return 'text-red-600';
    case 'medium': return 'text-yellow-600';
    case 'low': return 'text-green-600';
  }
}

export function calculateDashboardStats(transactions: Transaction[]): DashboardStats {
  const totalTransactions = transactions.length;
  const fraudDetected = transactions.filter(t => t.prediction === 'Fraud').length;
  const legitimateTransactions = totalTransactions - fraudDetected;
  const fraudRate = totalTransactions > 0 ? (fraudDetected / totalTransactions) * 100 : 0;
  
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
  const blockedAmount = transactions
    .filter(t => t.prediction === 'Fraud')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const avgConfidence = transactions.reduce((sum, t) => sum + (t.confidence || 0), 0) / totalTransactions || 0;
  
  return {
    totalTransactions,
    fraudDetected,
    legitimateTransactions,
    fraudRate: Math.round(fraudRate * 100) / 100,
    avgConfidence: Math.round(avgConfidence * 100) / 100,
    totalAmount,
    blockedAmount
  };
}

export function maskCardNumber(cardNumber: string): string {
  return cardNumber.replace(/\d(?=\d{4})/g, '*');
}

export function generateRandomIP(): string {
  return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
}

export function generateDeviceId(): string {
  return `device-${Math.random().toString(36).substr(2, 9)}`;
}
