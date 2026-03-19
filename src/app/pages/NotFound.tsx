import { Link } from 'react-router';
import { Home, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center size-24 rounded-full bg-red-100 mb-6">
          <AlertTriangle className="size-12 text-red-600" />
        </div>
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="gap-2">
            <Home className="size-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
