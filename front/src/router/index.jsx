import { Navigate, Outlet } from 'react-router-dom';
import Login     from '../pages/Login';
import Register  from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Templates from '../pages/Templates';
import DataFiles from '../pages/DataFiles';
import Generate  from '../pages/Generate';
import History   from '../pages/History';
import Settings  from '../pages/Settings';
import Pricing   from '../pages/Pricing';

export const routes = [
  { path: '/login',    element: <Login />    },
  { path: '/register', element: <Register /> },
  { path: '/',         element: <Dashboard /> },
  { path: '/dashboard',element: <Dashboard /> },
  { path: '/templates',element: <Templates /> },
  { path: '/data',     element: <DataFiles /> },
  { path: '/generate', element: <Generate />  },
  { path: '/history',  element: <History />   },
  { path: '/settings', element: <Settings />  },
  { path: '/pricing',  element: <Pricing />   },
  { path: '*',         element: <Navigate to="/" replace /> },
];
