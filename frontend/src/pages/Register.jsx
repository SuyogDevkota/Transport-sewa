import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Register.css'

const TRUCK_TYPES = ['10 Wheeler', '14 Wheeler', 'Container', 'Trailer']

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Register() {
  const { register, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setFieldErrors({})
    const fd = new FormData(e.target)
    const factoryName = String(fd.get('factoryName') || '').trim()
    const gstin = String(fd.get('gstin') || '').trim()
    const email = String(fd.get('email') || '').trim()
    const phone = String(fd.get('phone') || '').trim()
    const password = String(fd.get('password') || '')
    const confirm = String(fd.get('confirmPassword') || '')
    const address = String(fd.get('address') || '').trim()
    const preferredTruckTypes = String(fd.get('preferredTruckTypes') || '')

    const fe = {}
    if (!factoryName) fe.factoryName = 'Required'
    if (!gstin) fe.gstin = 'Required'
    if (!email) fe.email = 'Required'
    else if (!validateEmail(email)) fe.email = 'Invalid email'
    if (!phone) fe.phone = 'Required'
    if (!address) fe.address = 'Required'
    if (password.length < 6) fe.password = 'Min 6 characters'
    if (password !== confirm) fe.confirmPassword = 'Passwords do not match'
    if (Object.keys(fe).length) {
      setFieldErrors(fe)
      return
    }

    setLoading(true)
    try {
      await register({
        factoryName,
        gstin,
        email,
        phone,
        password,
        address,
        preferredTruckTypes,
      })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="container register-page__inner">
        <div className="register-page__card card">
          <h1 className="register-page__title">Factory Register</h1>
          <p className="register-page__lead">Create your T-Sewa factory account (demo — stored locally).</p>

          {error && <div className="register-page__banner register-page__banner--error">{error}</div>}

          <form className="register-page__form" onSubmit={onSubmit} noValidate>
            <div className="register-page__row">
              <div>
                <label className="label" htmlFor="reg-factoryName">
                  Factory Name
                </label>
                <input id="reg-factoryName" name="factoryName" className="input" />
                {fieldErrors.factoryName && <p className="field-error">{fieldErrors.factoryName}</p>}
              </div>
              <div>
                <label className="label" htmlFor="reg-gstin">
                  GSTIN
                </label>
                <input id="reg-gstin" name="gstin" className="input" />
                {fieldErrors.gstin && <p className="field-error">{fieldErrors.gstin}</p>}
              </div>
            </div>

            <div className="register-page__row">
              <div>
                <label className="label" htmlFor="reg-email">
                  Email
                </label>
                <input id="reg-email" name="email" type="email" className="input" autoComplete="email" />
                {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
              </div>
              <div>
                <label className="label" htmlFor="reg-phone">
                  Phone
                </label>
                <input id="reg-phone" name="phone" className="input" />
                {fieldErrors.phone && <p className="field-error">{fieldErrors.phone}</p>}
              </div>
            </div>

            <div className="register-page__row">
              <div>
                <label className="label" htmlFor="reg-password">
                  Password
                </label>
                <input id="reg-password" name="password" type="password" className="input" autoComplete="new-password" />
                {fieldErrors.password && <p className="field-error">{fieldErrors.password}</p>}
              </div>
              <div>
                <label className="label" htmlFor="reg-confirm">
                  Confirm Password
                </label>
                <input id="reg-confirm" name="confirmPassword" type="password" className="input" autoComplete="new-password" />
                {fieldErrors.confirmPassword && <p className="field-error">{fieldErrors.confirmPassword}</p>}
              </div>
            </div>

            <div>
              <label className="label" htmlFor="reg-address">
                Address
              </label>
              <textarea id="reg-address" name="address" className="textarea" rows={3} />
              {fieldErrors.address && <p className="field-error">{fieldErrors.address}</p>}
            </div>

            <div>
              <label className="label" htmlFor="reg-truck">
                Preferred Truck Types
              </label>
              <select id="reg-truck" name="preferredTruckTypes" className="select" defaultValue={TRUCK_TYPES[0]}>
                {TRUCK_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn--primary register-page__submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="register-page__spin" size={20} aria-hidden />
                  Creating…
                </>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          <p className="register-page__foot">
            Already have an account? <Link to="/login">Factory Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
