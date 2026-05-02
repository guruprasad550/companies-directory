import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayoutContent from './layout';
import Dashboard from './componets/dashbaord/Dashboard';
import Companies from './componets/companies/Companies';
import Settings from './componets/settings/Settings';

const appRoutes = createBrowserRouter([
  {
    path: '/',
    element: <AppLayoutContent />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'companies',
        element: <Companies />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
    ],
  },
]);

export default appRoutes;