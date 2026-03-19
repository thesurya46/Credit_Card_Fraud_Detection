# ⚡ FraudShield AI - Quick Start Guide

Get up and running with FraudShield AI in under 5 minutes!

---

## 🚀 Installation

### Prerequisites
- Node.js 18 or higher
- npm, pnpm, or yarn

### Step 1: Clone or Download
```bash
# If using Git
git clone https://github.com/yourusername/fraudshield-ai.git
cd fraudshield-ai

# Or download and extract ZIP
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
Navigate to: **http://localhost:5173**

---

## 🎯 First Use

### Try a Fraud Detection

1. **Click "Analyze Transaction"** on the home page

2. **Fill in the form** with this sample fraud case:
   ```
   Amount: $5000
   Merchant Category: Jewelry
   Merchant Name: Diamond Palace
   Card Number: 4532 1234 5678 9010
   CVV: 123
   Location: International - Nigeria
   Time Since Last Transaction: 30
   Transaction Type: Online
   ```

3. **Click "Analyze for Fraud"**

4. **View Results** - Should show:
   - ✅ Prediction: Fraud
   - ✅ Confidence: >75%
   - ✅ Risk Score: High
   - ✅ Multiple risk factors

### Try a Legitimate Transaction

1. **Go back** and try a legitimate transaction:
   ```
   Amount: $45.99
   Merchant Category: Groceries
   Merchant Name: Whole Foods
   Card Number: 4532 1234 5678 9010
   CVV: 456
   Location: New York, NY
   Time Since Last Transaction: 7200
   Transaction Type: In-Person
   ```

2. **Should show**:
   - ✅ Prediction: Legitimate
   - ✅ Confidence: >80%
   - ✅ Risk Score: Low

### View Analytics

1. **Click "Dashboard"** in navigation

2. **See your analyzed transactions** with charts and statistics

3. **Try "Show Demo Data"** to see 100 sample transactions

---

## 📱 Features at a Glance

### 🏠 Home Page
- Overview of FraudShield AI
- Key features and statistics
- Quick access to analyze and dashboard

### 💳 Analyze Transaction
- Comprehensive input form
- Real-time validation
- Instant fraud analysis

### 📊 Results
- Clear fraud/legitimate indication
- Confidence score
- Risk factors breakdown
- Model information

### 📈 Dashboard
- Transaction statistics
- Interactive charts
- Transaction history
- Export data functionality

---

## 🛠️ Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests (if configured)
npm test
```

---

## 📖 Next Steps

### Learn More
- Read the [README.md](./README.md) for complete overview
- Check [USER_GUIDE.md](./USER_GUIDE.md) for detailed usage
- View [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details

### Deploy
- Follow [DEPLOYMENT.md](./DEPLOYMENT.md) to deploy to production
- Quick deploy to Vercel: `vercel --prod`

### Customize
- Modify fraud detection algorithm in `/src/app/utils/fraudDetection.ts`
- Update UI in page components: `/src/app/pages/`
- Adjust thresholds in `/src/app/utils/constants.ts`

---

## 🎓 Test Scenarios

### High Risk (Should flag as Fraud)
| Field | Value |
|-------|-------|
| Amount | $5,000+ |
| Category | Gambling/Jewelry |
| Location | International - Nigeria |
| Time | <60 seconds |

### Low Risk (Should mark as Legitimate)
| Field | Value |
|-------|-------|
| Amount | $20-100 |
| Category | Groceries/Gas |
| Location | New York, NY |
| Time | >3600 seconds |

### Medium Risk (Edge Case)
| Field | Value |
|-------|-------|
| Amount | $500-1000 |
| Category | Online Shopping |
| Location | Los Angeles, CA |
| Time | 180 seconds |

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run build
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `H` | Go to Home |
| `P` | Go to Predict |
| `D` | Go to Dashboard |

---

## 💡 Pro Tips

1. **Demo Data**: Use "Show Demo Data" on dashboard to see 100 sample transactions
2. **Export**: Download your transaction history as JSON from dashboard
3. **Shortcuts**: Press `P` to quickly jump to analyze page
4. **Mobile**: Works great on mobile devices - try it!
5. **Clear History**: Use "Clear History" to start fresh

---

## 🆘 Getting Help

- **Documentation**: Check the `/docs` folder
- **Issues**: Open a GitHub issue
- **Email**: support@fraudshield-ai.com

---

## ✅ Quick Checklist

After setup, verify:
- [ ] Home page loads correctly
- [ ] Can navigate between pages
- [ ] Form validation works
- [ ] Can analyze a transaction
- [ ] Results display properly
- [ ] Dashboard shows data
- [ ] Charts render correctly
- [ ] Can export data

---

## 🎉 You're All Set!

FraudShield AI is ready to use. Start analyzing transactions and exploring the dashboard!

**Enjoy detecting fraud! 🛡️**

---

**Need more details?** See the complete [README.md](./README.md)

**Want to deploy?** Follow the [DEPLOYMENT.md](./DEPLOYMENT.md) guide

**Questions?** Check the [USER_GUIDE.md](./USER_GUIDE.md)
