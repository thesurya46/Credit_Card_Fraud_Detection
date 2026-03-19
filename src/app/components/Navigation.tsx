import { Link, useLocation } from 'react-router';
import { Shield, Home, BarChart3, CreditCard, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from '../ui/theme-toggle';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navigation() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme } = useTheme();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/predict', label: 'Analyze', icon: CreditCard },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 }
  ];

  return (
    <nav className={`border-b backdrop-blur-sm sticky top-0 z-50 transition-colors ${
      theme === 'dark' 
        ? 'bg-slate-900/95 border-slate-800 supports-[backdrop-filter:blur(20px)]:bg-slate-900/80' 
        : 'bg-white/80 border-slate-200/80 supports-[backdrop-filter:blur(20px)]:bg-white/70'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className={`size-10 rounded-xl flex items-center justify-center shadow-lg transition-all ${
              theme === 'dark' 
                ? 'bg-gradient-to-br from-slate-700 to-slate-600' 
                : 'bg-gradient-to-br from-blue-600 to-indigo-600'
            }`}>
              <Shield className="size-6 text-white drop-shadow-sm" />
            </div>
            <span className={`transition-all ${
              theme === 'dark' 
                ? 'bg-gradient-to-r from-slate-300 to-slate-200 bg-clip-text text-transparent' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'
            }`}>
              FraudShield AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    className={`gap-2 transition-all ${isActive ? 'shadow-lg' : 'hover:shadow-md'}`}
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="h-9 w-9 p-0"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            theme === 'dark' ? 'bg-slate-900/95 backdrop-blur-sm' : 'bg-white/90 backdrop-blur-sm'
          } border-t border-slate-200/50 dark:border-slate-800/50`}>
            <div className="flex flex-col p-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      isActive 
                        ? 'bg-blue-500 text-white shadow-lg' 
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="size-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
