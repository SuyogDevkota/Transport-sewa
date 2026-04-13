import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Truck, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import './Header.css'

export default function Header() {
  const { isLoggedIn, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" onClick={close}>
          <span className="header__logo-icon" aria-hidden>
            <Truck size={22} strokeWidth={2.2} />
          </span>
          <span className="header__logo-text">
            <span className="header__emoji" aria-hidden>
              🚚
            </span>{' '}
            T-Sewa
          </span>
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`header__nav ${open ? 'header__nav--open' : ''}`}>
          <NavLink to="/" className="header__link" end onClick={close}>
            Home
          </NavLink>
          {isLoggedIn && (
            <NavLink to="/dashboard" className="header__link" onClick={close}>
              Dashboard
            </NavLink>
          )}
          {isLoggedIn ? (
            <button type="button" className="header__link header__link--btn" onClick={() => { logout(); close(); }}>
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className="header__link" onClick={close}>
                Login
              </NavLink>
              <Link to="/register" className="btn btn--primary header__cta" onClick={close}>
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
      {open && <button type="button" className="header__backdrop" aria-label="Close menu" onClick={close} />}
    </header>
  )
}
