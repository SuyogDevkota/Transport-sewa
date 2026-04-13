import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, Package, ScrollText, User, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import './DashboardLayout.css'

export default function DashboardLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [drawer, setDrawer] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setDrawer(false)
  }

  const scrollTo = (hash) => {
    navigate('/dashboard' + hash)
    setDrawer(false)
    requestAnimationFrame(() => {
      const el = document.querySelector(hash)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const linkClass = ({ isActive }) =>
    'dashboard-layout__nav-link' + (isActive ? ' dashboard-layout__nav-link--active' : '')

  return (
    <div className="dashboard-layout">
      <button
        type="button"
        className="dashboard-layout__fab"
        aria-label="Open sidebar"
        onClick={() => setDrawer(true)}
      >
        <Menu size={22} />
      </button>

      <aside className={`dashboard-layout__sidebar ${drawer ? 'dashboard-layout__sidebar--open' : ''}`}>
        <div className="dashboard-layout__sidebar-head">
          <span className="dashboard-layout__sidebar-title">Factory Portal</span>
          <button
            type="button"
            className="dashboard-layout__close"
            aria-label="Close sidebar"
            onClick={() => setDrawer(false)}
          >
            <X size={22} />
          </button>
        </div>
        <nav className="dashboard-layout__nav">
          <NavLink to="/dashboard" end className={linkClass} onClick={() => setDrawer(false)}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <button type="button" className="dashboard-layout__nav-btn" onClick={() => scrollTo('#book-truck')}>
            <Package size={18} /> Book Truck
          </button>
          <button type="button" className="dashboard-layout__nav-btn" onClick={() => scrollTo('#booking-history')}>
            <ScrollText size={18} /> Booking History
          </button>
          <NavLink to="/profile" className={linkClass} onClick={() => setDrawer(false)}>
            <User size={18} /> Profile
          </NavLink>
        </nav>
        <button type="button" className="dashboard-layout__logout" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {drawer && (
        <button type="button" className="dashboard-layout__overlay" aria-label="Close menu" onClick={() => setDrawer(false)} />
      )}

      <div className="dashboard-layout__content">
        <Outlet />
      </div>
    </div>
  )
}
