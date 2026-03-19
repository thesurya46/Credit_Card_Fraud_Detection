import { useCallback, useState } from 'react';
import { ShieldAlert, Upload, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Transaction } from '../types';
import { detectFraud } from '../utils/fraudDetection';
import { generateMockTransactions } from '../utils/fraudDetection';

interface BatchResult {
  processed: number;
  fraudDetected: number;
  errors: number;
  results: Array<{ transaction: Transaction; result: ReturnType<typeof detectFraud> }>;
}

export function BatchUpload({ onComplete }: { onComplete?: (results: BatchResult) => void }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<BatchResult | null>(null);

  const parseCSV = useCallback((file: File): Transaction[] => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const csv = e.target?.result as string;
        const lines = csv.split('\n').slice(1); // Skip header
        const transactions: Transaction[] = [];
        
        lines.forEach((line, index) => {
          if (!line.trim()) return;
          try {
            const [amountStr, category, merchant, locationStr, timeStr, isOnlineStr] = line.split(',');
            const amount = parseFloat(amountStr);
            const time = parseInt(timeStr);
            const isOnline = isOnlineStr.toLowerCase() === 'true';
            
            transactions.push({
              id: `BATCH_${Date.now()}_${index}`,
              timestamp: Date.now(),
              amount,
              merchantCategory: category.trim(),
              merchantName: merchant.trim(),
              cardNumber: '**** **** **** ****',
              cvv: '***',
              location: locationStr.trim(),
              deviceId: `batch_device_${index}`,
              ipAddress: '192.168.1.1',
              time,
              isOnline,
            });
          } catch {}
        });
        resolve(transactions);
      };
      reader.readAsText(file);
    });
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      await processBatch(file);
    }
  }, []);

  const processBatch = async (file: File) => {
    setUploading(true);
    setProgress(0);
    const transactions = await parseCSV(file);
    
    const batchResults: BatchResult['results'] = [];
    for (let i = 0; i < transactions.length; i++) {
      const txn = transactions[i];
      const result = detectFraud(txn);
      batchResults.push({ transaction: { ...txn, ...result }, result });
      setProgress(((i + 1) / transactions.length) * 100);
      await new Promise(resolve => setTimeout(resolve, 50)); // Throttle
    }
    
    const batchResult: BatchResult = {
      processed: batchResults.length,
      fraudDetected: batchResults.filter(r => r.result.prediction === 'Fraud').length,
      errors: 0,
      results: batchResults,
    };
    
    setResult(batchResult);
    onComplete?.(batchResult);
    setUploading(false);
  };

  if (uploading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Processing Batch Upload...</CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="w-full" />
          <p className="text-sm text-slate-600 mt-2">{Math.round(progress)}% complete</p>
        </CardContent>
      </Card>
    );
  }

  if (result) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="size-5 text-green-600" />
            Batch Processing Complete
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center p-4 bg-green-50 rounded-lg">
            <div><strong>{result.processed}</strong> processed</div>
            <div><strong className="text-red-600">{result.fraudDetected}</strong> fraud detected</div>
          </div>
          <Button variant="outline" onClick={() => setResult(null)}>Upload Another</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`${dragActive ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="size-5" />
          Batch CSV Upload
        </CardTitle>
        <CardDescription>
          Drag & drop CSV or click to select. Expected format: amount,category,merchant,location,time,isOnline
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <FileText className="size-12 mx-auto mb-4 text-slate-400" />
          <p className="text-lg font-medium mb-1">Drop CSV here or click to browse</p>
          <p className="text-sm text-slate-500">Supports up to 1000 transactions</p>
        </div>
        <input
          id="file-upload"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => e.target.files && processBatch(e.target.files[0])}
        />
        <p className="text-xs text-slate-500 mt-4 text-center">
          <ShieldAlert className="size-4 inline mr-1" />
          Demo feature - transactions saved to local history
        </p>
      </CardContent>
    </Card>
  );
}
