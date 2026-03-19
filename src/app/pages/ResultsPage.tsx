import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AlertTriangle, CheckCircle2, Shield, ArrowLeft, TrendingUp, Clock, MapPin, Store, CreditCard, History } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Transaction, PredictionResult } from '../types';
import { detectFraud } from '../utils/fraudDetection';
import { formatCurrency, formatDate, getRiskLevel } from '../utils/helpers';

export default function ResultsPage() {
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  useEffect(() => {
    // Get transaction from session storage
    const transactionData = sessionStorage.getItem('currentTransaction');
    
    if (!transactionData) {
      navigate('/predict');
      return;
    }

    const txn: Transaction = JSON.parse(transactionData);
    setTransaction(txn);

    // Run fraud detection
    const prediction = detectFraud(txn);
    setResult(prediction);

    // Save to history
    const history = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
    const updatedTxn = {
      ...txn,
      prediction: prediction.prediction,
      confidence: prediction.confidence,
      riskScore: prediction.riskScore,
      riskFactors: prediction.riskFactors
    };
    history.unshift(updatedTxn);
    // Keep only last 50 transactions
    localStorage.setItem('transactionHistory', JSON.stringify(history.slice(0, 50)));
  }, [navigate]);

  if (!transaction || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="size-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isFraud = result.prediction === 'Fraud';
  const riskLevel = getRiskLevel(result.riskScore);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <Link to="/predict">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="size-4" />
            New Analysis
          </Button>
        </Link>

        {/* Main Result Card */}
        <Card className={`border-2 mb-6 ${isFraud ? 'border-red-300 bg-red-50' : 'border-green-300 bg-green-50'}`}>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                {isFraud ? (
                  <div className="size-16 rounded-full bg-red-600 flex items-center justify-center">
                    <AlertTriangle className="size-8 text-white" />
                  </div>
                ) : (
                  <div className="size-16 rounded-full bg-green-600 flex items-center justify-center">
                    <CheckCircle2 className="size-8 text-white" />
                  </div>
                )}
                <div>
                  <h1 className={`text-3xl font-bold ${isFraud ? 'text-red-900' : 'text-green-900'}`}>
                    {isFraud ? 'Fraudulent Transaction Detected' : 'Transaction Verified'}
                  </h1>
                  <p className={`text-lg ${isFraud ? 'text-red-700' : 'text-green-700'}`}>
                    {isFraud 
                      ? 'This transaction has been flagged as potentially fraudulent' 
                      : 'This transaction appears to be legitimate'}
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className={`text-5xl font-bold ${isFraud ? 'text-red-600' : 'text-green-600'}`}>
                  {Math.round(result.confidence * 100)}%
                </div>
                <div className="text-sm text-slate-600 font-medium">Confidence</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Score and Model Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Risk Score */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="size-5" />
                Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Risk Score</span>
                  <span className={`text-sm font-bold ${
                    riskLevel === 'high' ? 'text-red-600' : 
                    riskLevel === 'medium' ? 'text-yellow-600' : 
                    'text-green-600'
                  }`}>
                    {Math.round(result.riskScore * 100)}%
                  </span>
                </div>
                <Progress value={result.riskScore * 100} className="h-3" />
              </div>
              
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-slate-600">Risk Level</span>
                <Badge variant={
                  riskLevel === 'high' ? 'destructive' : 
                  riskLevel === 'medium' ? 'default' : 
                  'secondary'
                } className="uppercase">
                  {riskLevel}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Model Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="size-5" />
                Model Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Model Version</span>
                <span className="text-sm font-medium">{result.modelVersion}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Processing Time</span>
                <span className="text-sm font-medium">{result.processingTime}ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Model Accuracy</span>
                <span className="text-sm font-medium">98.47%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Precision</span>
                <span className="text-sm font-medium">95.12%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Factors */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5" />
              Risk Factors Analysis
            </CardTitle>
            <CardDescription>
              Factors contributing to the fraud detection decision
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result.riskFactors.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-3">
                {result.riskFactors.map((factor, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 border">
                    <div className={`size-2 rounded-full mt-1.5 ${isFraud ? 'bg-red-500' : 'bg-blue-500'}`} />
                    <span className="text-sm">{factor}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-600">No specific risk factors identified.</p>
            )}
          </CardContent>
        </Card>

        {/* Transaction Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="size-5" />
              Transaction Details
            </CardTitle>
            <CardDescription>
              Analyzed transaction information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="size-4 text-slate-500" />
                  <div>
                    <div className="text-xs text-slate-500">Amount</div>
                    <div className="font-semibold text-lg">{formatCurrency(transaction.amount)}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Store className="size-4 text-slate-500" />
                  <div>
                    <div className="text-xs text-slate-500">Merchant</div>
                    <div className="font-medium">{transaction.merchantName}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="size-4 text-slate-500">📊</div>
                  <div>
                    <div className="text-xs text-slate-500">Category</div>
                    <div className="font-medium">{transaction.merchantCategory}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-slate-500" />
                  <div>
                    <div className="text-xs text-slate-500">Location</div>
                    <div className="font-medium">{transaction.location}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-slate-500" />
                  <div>
                    <div className="text-xs text-slate-500">Time Since Last Transaction</div>
                    <div className="font-medium">{transaction.time} seconds</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="size-4 text-slate-500">🌐</div>
                  <div>
                    <div className="text-xs text-slate-500">Transaction Type</div>
                    <div className="font-medium">{transaction.isOnline ? 'Online' : 'In-Person'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t text-xs text-slate-500">
              <div className="flex justify-between">
                <span>Transaction ID: {transaction.id}</span>
                <span>{formatDate(transaction.timestamp)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <Link to="/predict" className="flex-1">
            <Button className="w-full gap-2" size="lg">
              <Shield className="size-5" />
              Analyze Another Transaction
            </Button>
          </Link>
          <Link to="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full gap-2" size="lg">
              <History className="size-5" />
              View Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
