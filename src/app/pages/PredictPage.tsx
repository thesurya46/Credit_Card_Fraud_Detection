import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Shield, CreditCard, MapPin, Store, Clock, Wifi, Smartphone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Switch } from '../components/ui/switch';
import { Transaction } from '../types';
import { MERCHANT_CATEGORIES, LOCATIONS } from '../utils/constants';
import { generateDeviceId, generateRandomIP } from '../utils/helpers';

export default function PredictPage() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    amount: '',
    merchantCategory: '',
    merchantName: '',
    cardNumber: '',
    cvv: '',
    location: '',
    timeSinceLastTransaction: '',
    isOnline: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Create transaction object
    const transaction: Transaction = {
      id: `TXN${Date.now()}`,
      timestamp: Date.now(),
      amount: parseFloat(formData.amount),
      merchantCategory: formData.merchantCategory,
      merchantName: formData.merchantName,
      cardNumber: formData.cardNumber,
      cvv: formData.cvv,
      location: formData.location,
      deviceId: generateDeviceId(),
      ipAddress: generateRandomIP(),
      time: parseInt(formData.timeSinceLastTransaction),
      isOnline: formData.isOnline
    };

    // Store in session storage and navigate to results
    sessionStorage.setItem('currentTransaction', JSON.stringify(transaction));
    
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/results');
    }, 1500);
  };

  const isFormValid = () => {
    return (
      formData.amount &&
      formData.merchantCategory &&
      formData.merchantName &&
      formData.cardNumber &&
      formData.cvv &&
      formData.location &&
      formData.timeSinceLastTransaction
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-4">
            <Shield className="size-4" />
            <span className="text-sm font-medium">Fraud Detection Analysis</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Analyze Transaction</h1>
          <p className="text-slate-600">
            Enter transaction details below for real-time fraud detection analysis
          </p>
        </div>

        {/* Form Card */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="size-5" />
              Transaction Details
            </CardTitle>
            <CardDescription>
              All fields are required for accurate fraud detection
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Transaction Amount */}
              <div className="space-y-2">
                <Label htmlFor="amount" className="flex items-center gap-2">
                  <CreditCard className="size-4" />
                  Transaction Amount (USD)
                </Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  className="text-lg"
                />
              </div>

              {/* Merchant Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="merchantCategory" className="flex items-center gap-2">
                    <Store className="size-4" />
                    Merchant Category
                  </Label>
                  <Select
                    value={formData.merchantCategory}
                    onValueChange={(value) => setFormData({ ...formData, merchantCategory: value })}
                    required
                  >
                    <SelectTrigger id="merchantCategory">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {MERCHANT_CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="merchantName">
                    Merchant Name
                  </Label>
                  <Input
                    id="merchantName"
                    type="text"
                    placeholder="e.g., Amazon, Walmart"
                    value={formData.merchantName}
                    onChange={(e) => setFormData({ ...formData, merchantName: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Card Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">
                    Card Number
                  </Label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="**** **** **** 1234"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    required
                    maxLength={19}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cvv">
                    CVV
                  </Label>
                  <Input
                    id="cvv"
                    type="password"
                    placeholder="***"
                    value={formData.cvv}
                    onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                    required
                    maxLength={3}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  Transaction Location
                </Label>
                <Select
                  value={formData.location}
                  onValueChange={(value) => setFormData({ ...formData, location: value })}
                  required
                >
                  <SelectTrigger id="location">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Since Last Transaction */}
              <div className="space-y-2">
                <Label htmlFor="timeSinceLastTransaction" className="flex items-center gap-2">
                  <Clock className="size-4" />
                  Time Since Last Transaction (seconds)
                </Label>
                <Input
                  id="timeSinceLastTransaction"
                  type="number"
                  min="0"
                  placeholder="e.g., 3600 (1 hour)"
                  value={formData.timeSinceLastTransaction}
                  onChange={(e) => setFormData({ ...formData, timeSinceLastTransaction: e.target.value })}
                  required
                />
                <p className="text-sm text-slate-500">
                  Enter the number of seconds since the previous transaction
                </p>
              </div>

              {/* Online Transaction Toggle */}
              <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <Wifi className="size-5 text-slate-600" />
                  <div>
                    <Label htmlFor="isOnline" className="cursor-pointer">
                      Online Transaction
                    </Label>
                    <p className="text-sm text-slate-500">
                      Toggle if this is an online/e-commerce transaction
                    </p>
                  </div>
                </div>
                <Switch
                  id="isOnline"
                  checked={formData.isOnline}
                  onCheckedChange={(checked) => setFormData({ ...formData, isOnline: checked })}
                />
              </div>

              {/* Device Info Display */}
              <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                <div className="flex items-start gap-2">
                  <Smartphone className="size-5 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900 mb-1">Device Information</p>
                    <p className="text-blue-700">
                      Device fingerprinting and IP address will be automatically detected and analyzed by the system
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full gap-2"
                size="lg"
                disabled={!isFormValid() || isProcessing}
              >
                {isProcessing ? (
                  <>
                    <div className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing Transaction...
                  </>
                ) : (
                  <>
                    <Shield className="size-5" />
                    Analyze for Fraud
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This is a demonstration system. In production, card details would be tokenized and encrypted using PCI-DSS compliant methods. Never enter real card information in demo environments.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
