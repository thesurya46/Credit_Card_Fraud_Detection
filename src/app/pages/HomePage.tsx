import { Link } from 'react-router';
import { Shield, TrendingUp, Lock, Zap, BarChart3, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

export default function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Advanced ML Detection',
      description: 'Powered by XGBoost and Random Forest algorithms with 98.47% accuracy'
    },
    {
      icon: Zap,
      title: 'Real-time Analysis',
      description: 'Process transactions in milliseconds with instant fraud alerts'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights with confusion matrix and performance metrics'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level encryption with secure API endpoints and data protection'
    },
    {
      icon: TrendingUp,
      title: 'High Precision',
      description: '95.12% precision rate minimizing false positives for smooth operations'
    },
    {
      icon: AlertTriangle,
      title: 'Risk Assessment',
      description: 'Multi-factor risk scoring with detailed fraud probability analysis'
    }
  ];

  const stats = [
    { value: '98.47%', label: 'Model Accuracy' },
    { value: '50K+', label: 'Transactions Analyzed' },
    { value: '<10ms', label: 'Processing Time' },
    { value: '95.12%', label: 'Precision Rate' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/10 to-purple-600/10" />
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-800 border border-purple-200 backdrop-blur-sm mb-6 shadow-lg hover:scale-105 transition-all">
              <Shield className="size-5 animate-pulse" />
              <span className="text-sm font-semibold">Neon 3D Edition - 98.47% Accuracy</span>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="perspective-[1000px] relative mx-auto mb-8"
              style={{ perspective: 1000 }}
            >
              <motion.div 
                animate={{ rotateY: [0, -10, 10, 0] }}
                transition={{ 
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="relative group cursor-default"
              >
                <div className="relative w-64 h-64 mx-auto group-hover:rotate-y-180 transition-all duration-1000 preserve-3d">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-indigo-400 rounded-3xl shadow-2xl border-4 border-purple-500/50 backdrop-blur-xl preserve-3d rotate-y-0 group-hover:rotate-y-180 transition-transform duration-1000">
                    <Shield className="absolute inset-0 m-8 size-48 text-white drop-shadow-2xl animate-spin-slow" style={{ '--speed': '30s' }} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-blue-500 to-purple-500 rounded-3xl shadow-2xl border-4 border-indigo-400/50 backdrop-blur-xl rotate-y-180 preserve-3d opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold drop-shadow-2xl">
                      FraudShield AI
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg animate-pulse">
              FraudShield NEON
            </h1>
            
            <p className="text-2xl text-transparent bg-gradient-to-r from-slate-600 via-slate-500 to-slate-400 bg-clip-text mb-12 max-w-3xl mx-auto drop-shadow-md animate-gradient-xy">
              Enterprise 3D Neon Fraud Detection - Real-time ML with Stunning Visuals
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center">
              <Link to="/predict">
                <Button size="xl" className="gap-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-xl shadow-2xl border-2 border-purple-400/50 h-16 px-12 font-bold drop-shadow-lg hover:drop-shadow-2xl hover:scale-105 transition-all">
                  <Shield className="size-7" />
                  Analyze Now
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="xl" variant="outline" className="gap-3 border-2 border-indigo-400/50 text-xl h-16 px-12 font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all bg-white/20 backdrop-blur-sm">
                  <BarChart3 className="size-7" />
                  Neon Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 -mt-12 mb-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-2">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Built with cutting-edge technology and industry best practices for maximum protection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="size-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <feature.icon className="size-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our ML pipeline processes transactions through multiple stages for accurate fraud detection
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Input', desc: 'Enter transaction details' },
              { step: '02', title: 'Process', desc: 'Feature engineering & scaling' },
              { step: '03', title: 'Predict', desc: 'XGBoost model analysis' },
              { step: '04', title: 'Result', desc: 'Get fraud probability & insights' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="size-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Protect Your Transactions?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Start analyzing transactions with our advanced fraud detection system. 
              Get instant results with detailed risk assessments.
            </p>
            <Link to="/predict">
              <Button size="lg" variant="secondary" className="gap-2">
                <Shield className="size-5" />
                Start Detection Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
