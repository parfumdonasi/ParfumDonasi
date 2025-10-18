import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import HomePage from './pages/HomePage.jsx'
import DonationFlow from './pages/DonationFlow.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import MosqueGallery from './pages/MosqueGallery.jsx'
import CommunityStories from './pages/CommunityStories.jsx'
import Transparency from './pages/Transparency.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'donate', element: <DonationFlow /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'admin', element: <AdminPanel /> },
      { path: 'gallery', element: <MosqueGallery /> },
      { path: 'stories', element: <CommunityStories /> },
      { path: 'transparency', element: <Transparency /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
