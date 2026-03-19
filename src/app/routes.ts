import { createBrowserRouter } from 'react-router';
import HomePage from './pages/HomePage';
import PredictPage from './pages/PredictPage';
import ResultsPage from './pages/ResultsPage';
import DashboardPage from './pages/DashboardPage';
import NotFound from './pages/NotFound';
import Layout from './Layout';
import LoginPage from './pages/LoginPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'predict', Component: PredictPage },
      { path: 'results', Component: ResultsPage },
      { path: 'dashboard', Component: DashboardPage },
      { path: '*', Component: NotFound }
    ]
  },
  {
    path: '/login',
    Component: LoginPage
  }
]);
