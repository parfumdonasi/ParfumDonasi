import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex gap-4 flex-wrap">
          <NavLink to="/" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Homepage</NavLink>
          <NavLink to="/donate" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Donation Flow</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>User Dashboard</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Mosque Gallery</NavLink>
          <NavLink to="/admin" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Admin Panel</NavLink>
          <NavLink to="/stories" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Community Stories</NavLink>
          <NavLink to="/transparency" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Transparansi Dana Donasi</NavLink>
          <div className="ml-auto flex gap-3">
            <NavLink to="/login" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Login</NavLink>
            <NavLink to="/register" className={({ isActive }) => isActive ? 'font-semibold text-blue-600' : 'text-gray-700'}>Register</NavLink>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default App
