import { Outlet, useNavigate } from 'react-router';
import Navigation from './components/Navigation';
import { useAuth } from './context/AuthContext';
import { useEffect } from 'react';
import { useTheme } from './context/ThemeContext';

export default function Layout() {
  const { theme } = useTheme();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 ${
      theme === 'light' ? 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-slate-900' :
      theme === 'dark' ? 'bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100' :
      theme === 'neon' ? 'bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 text-white' :
      theme === 'rainbow' ? 'bg-gradient-to-br from-red-500 via-purple-500 to-blue-500 text-white animate-pulse' :
      ''
    }`}>
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className={`border-t py-8 transition-all ${
        theme === 'light' ? 'bg-white/80 border-slate-200/50 backdrop-blur-sm' :
        theme === 'dark' ? 'bg-slate-900/50 border-slate-800 backdrop-blur-sm' :
        'bg-black/30 border-purple-500/50 backdrop-blur-xl shadow-2xl'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
              <strong className={theme === 'neon' ? 'text-purple-400 drop-shadow-lg' : theme === 'rainbow' ? 'text-indigo-300 drop-shadow-lg' : theme === 'dark' ? 'text-slate-200' : ''}>
                FraudShield AI (Neon Edition)
              </strong> - 3D Animated Fraud Detection (2024)
            </div>
            <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
              <span>XGBoost v2.3.1</span>
              <span>98.47% Accuracy</span>
              <span>Theme: {theme}</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
