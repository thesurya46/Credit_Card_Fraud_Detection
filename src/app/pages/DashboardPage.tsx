import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2, DollarSign, Activity, Download, Trash2, Clock, Play, Pause, Upload } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Transaction } from '../types';
import { formatCurrency, formatDate, calculateDashboardStats, getRiskLevel } from '../utils/helpers';
import { generateMockTransactions, getModelMetrics, bulkDetect } from '../utils/fraudDetection';
import { BatchUpload } from '../components/BatchUpload';
import confetti from 'canvas-confetti';

interface BatchResult {
  processed: number;
  fraudDetected: number;
  errors: number;
  results: Array<{ transaction: Transaction; result: ReturnType<typeof getModelMetrics> }>;
}

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showMockData, setShowMockData] = useState(false);
  const [liveRefresh, setLiveRefresh] = useState(false);
  const [batchVisible, setBatchVisible] = useState(false);

  useEffect(() => {
    loadTransactions();
    if (stats.fraudDetected > 0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#f59e0b', '#fbbf24']
      });
    }
  }, [showMockData]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (liveRefresh && showMockData) {
      interval = setInterval(() => {
        loadTransactions();
      }, 10000);
    }
    return () => clearInterval(interval);
  }, [liveRefresh, showMockData]);

  const loadTransactions = () => {
    let txns: Transaction[] = [];
    
    if (showMockData) {
      txns = generateMockTransactions(100);
    } else {
      const history = localStorage.getItem('transactionHistory');
      txns = history ? JSON.parse(history) : [];
    }
    
    setTransactions(txns);
  };

  const handleBatchComplete = useCallback((batchResult: BatchResult) => {
    const history = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
    batchResult.results.forEach(({ transaction }) => {
      history.unshift(transaction);
    });
    localStorage.setItem('transactionHistory', JSON.stringify(history.slice(0, 100)));
    loadTransactions();
    setBatchVisible(false);
  }, []);

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear all transaction history?')) {
      localStorage.removeItem('transactionHistory');
      setShowMockData(false);
      loadTransactions();
    }
  };

  const exportData = () => {
    const data = JSON.stringify(transactions, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fraudshield-transactions-${Date.now()}.json`;
    a.click();
  };

  const stats = calculateDashboardStats(transactions);
  const metrics = getModelMetrics();

  // Prepare chart data
  const fraudVsLegitData = [
    { name: 'Legitimate', value: stats.legitimateTransactions, color: '#22c55e' },
    { name: 'Fraud', value: stats.fraudDetected, color: '#ef4444' }
  ];

  const confusionMatrixData = [
    { name: 'True Positive', value: metrics.confusionMatrix.truePositive, color: '#22c55e' },
    { name: 'True Negative', value: metrics.confusionMatrix.trueNegative, color: '#3b82f6' },
    { name: 'False Positive', value: metrics.confusionMatrix.falsePositive, color: '#f59e0b' },
    { name: 'False Negative', value: metrics.confusionMatrix.falseNegative, color: '#ef4444' }
  ];

  const modelPerformanceData = [
    { metric: 'Accuracy', value: metrics.accuracy * 100 },
    { metric: 'Precision', value: metrics.precision * 100 },
    { metric: 'Recall', value: metrics.recall * 100 },
    { metric: 'F1 Score', value: metrics.f1Score * 100 }
  ];

  // Risk distribution
  const riskDistribution = transactions.reduce((acc, txn) => {
    const level = getRiskLevel(txn.riskScore || 0);
    acc[level] = (acc[level] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const riskDistributionData = [
    { name: 'Low Risk', value: riskDistribution.low || 0, color: '#22c55e' },
    { name: 'Medium Risk', value: riskDistribution.medium || 0, color: '#f59e0b' },
    { name: 'High Risk', value: riskDistribution.high || 0, color: '#ef4444' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-slate-600">Real-time fraud detection insights and performance metrics</p>
          </div>
        <div className="flex flex-wrap gap-2">
            <Button 
              variant="outline" 
              onClick={() => setBatchVisible(!batchVisible)} 
              className="gap-2"
            >
              <Upload className="size-4" />
              {batchVisible ? 'Hide' : 'Batch Upload'}
            </Button>
            {transactions.length > 0 && (
              <>
                <Button variant="outline" onClick={exportData} className="gap-2">
                  <Download className="size-4" />
                  Export
                </Button>
                <Button variant="outline" onClick={clearHistory} className="gap-2">
                  <Trash2 className="size-4" />
                  Clear
                </Button>
              </>
            )}
            <Button
              variant={showMockData ? 'default' : 'outline'}
              onClick={() => setShowMockData(!showMockData)}
              className="gap-2"
            >
              {showMockData ? (
                <>
                  <Pause className="size-4" />
                  Pause Demo
                </>
              ) : (
                <>
                  <Play className="size-4" />
                  Demo Data
                </>
              )}
            </Button>
            {showMockData && (
              <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-slate-900/50 rounded-lg">
                <Switch 
                  checked={liveRefresh}
                  onCheckedChange={setLiveRefresh}
                  id="live-refresh"
                />
                <label htmlFor="live-refresh" className="text-sm font-medium flex items-center gap-1">
                  <Clock className="size-4" />
                  Live Refresh (10s)
                </label>
              </div>
            )}
          </div>
        </div>

        {batchVisible && (
          <div className="mb-8">
            <BatchUpload onComplete={handleBatchComplete} />
          </div>
        )}

        {transactions.length === 0 && !showMockData && !batchVisible ? (
          <Card className="text-center p-12">
            <CardContent>
              <BarChart3 className="size-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No Transactions Yet</h2>
              <p className="text-slate-600 mb-6">
                Start analyzing transactions to see insights and analytics here
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/predict">
                  <Button className="gap-2">
                    Analyze Transaction
                  </Button>
                </Link>
                <Button variant="outline" onClick={() => setShowMockData(true)}>
                  View Demo Data
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
                  <Activity className="size-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalTransactions}</div>
                  <p className="text-xs text-slate-500 mt-1">Analyzed transactions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Fraud Detected</CardTitle>
                  <AlertTriangle className="size-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{stats.fraudDetected}</div>
                  <p className="text-xs text-slate-500 mt-1">{stats.fraudRate.toFixed(2)}% fraud rate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Legitimate</CardTitle>
                  <CheckCircle2 className="size-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.legitimateTransactions}</div>
                  <p className="text-xs text-slate-500 mt-1">Verified transactions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Amount Blocked</CardTitle>
                  <DollarSign className="size-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.blockedAmount)}</div>
                  <p className="text-xs text-slate-500 mt-1">Fraudulent amounts</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 1 */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Fraud vs Legitimate */}
              <Card>
                <CardHeader>
                  <CardTitle>Fraud vs Legitimate Distribution</CardTitle>
                  <CardDescription>Transaction classification breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={fraudVsLegitData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {fraudVsLegitData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Risk Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Risk Level Distribution</CardTitle>
                  <CardDescription>Transactions by risk category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={riskDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {riskDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Model Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Model Performance Metrics</CardTitle>
                  <CardDescription>ML model evaluation scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={modelPerformanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
                      <Bar dataKey="value" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Confusion Matrix */}
              <Card>
                <CardHeader>
                  <CardTitle>Confusion Matrix</CardTitle>
                  <CardDescription>Model prediction accuracy breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={confusionMatrixData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8">
                        {confusionMatrixData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Model Metrics Cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-blue-900">Accuracy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">
                    {(metrics.accuracy * 100).toFixed(2)}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-green-900">Precision</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">
                    {(metrics.precision * 100).toFixed(2)}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-purple-900">Recall</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">
                    {(metrics.recall * 100).toFixed(2)}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-orange-900">F1 Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">
                    {(metrics.f1Score * 100).toFixed(2)}%
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Transaction History Table */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  Latest {Math.min(20, transactions.length)} analyzed transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Merchant</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Risk Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Confidence</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.slice(0, 20).map((txn) => (
                        <TableRow key={txn.id}>
                          <TableCell className="font-mono text-xs">{txn.id}</TableCell>
                          <TableCell className="text-xs">{formatDate(txn.timestamp)}</TableCell>
                          <TableCell className="font-medium">{formatCurrency(txn.amount)}</TableCell>
                          <TableCell>
                            <div className="text-sm">{txn.merchantName}</div>
                            <div className="text-xs text-slate-500">{txn.merchantCategory}</div>
                          </TableCell>
                          <TableCell className="text-sm">{txn.location}</TableCell>
                          <TableCell>
                            <Badge variant={
                              getRiskLevel(txn.riskScore || 0) === 'high' ? 'destructive' :
                              getRiskLevel(txn.riskScore || 0) === 'medium' ? 'default' :
                              'secondary'
                            }>
                              {((txn.riskScore || 0) * 100).toFixed(0)}%
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={txn.prediction === 'Fraud' ? 'destructive' : 'default'}>
                              {txn.prediction}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {((txn.confidence || 0) * 100).toFixed(0)}%
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
