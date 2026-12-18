import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'

import App from './App.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Leads from './pages/Leads.jsx';
import Agents from './pages/Agents.jsx';
import Reports from './pages/Reports.jsx';
import LeadDetails from './pages/LeadDetails.jsx';

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'leads',
        element: <Leads />
      },
      {
        path: 'agents',
        element: <Agents />
      },
      {
        path: 'reports',
        element: <Reports />
      },
      {
        path: 'leads/:id',
        element: <LeadDetails />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
