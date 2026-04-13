import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Trash2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Profile.css'

export default function Profile() {
  const { factory, updateProfile, deleteAccount } = useAuth()
  const navigate = useNavigate()
  const [phone, setPhone] = useState(factory.phone)
  const [address, setAddress] = useState(factory.address)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    setPhone(factory.phone)
    setAddress(factory.address)
  }, [factory])

  async function onSave(e) {
    e.preventDefault()
    setErr('')
    setMsg('')
    setSaving(true)
    await new Promise((r) => setTimeout(r, 500))
    updateProfile({ phone: phone.trim(), address: address.trim() })
    setSaving(false)
    setMsg('Profile updated.')
  }

  function onPasswordMock(e) {
    e.preventDefault()
    setMsg('Password change is simulated (no backend).')
    e.target.reset()
  }

  function onDelete() {
    if (!window.confirm('Delete this factory account? This removes local demo data for this user.')) return
    deleteAccount()
    navigate('/', { replace: true })
  }

  return (
    <div className="profile-page">
      <h1 className="profile-page__title">Profile</h1>
      <p className="profile-page__lead">Manage your factory details stored in this browser.</p>

      {msg && <div className="profile-page__banner profile-page__banner--ok">{msg}</div>}
      {err && <div className="profile-page__banner profile-page__banner--err">{err}</div>}

      <div className="profile-page__grid">
        <div className="profile-page__card card">
          <h2 className="profile-page__section-title">Factory information</h2>
          <form className="profile-page__form" onSubmit={onSave}>
            <div>
              <label className="label">Factory name</label>
              <input className="input" value={factory.factoryName} disabled />
            </div>
            <div>
              <label className="label">GSTIN</label>
              <input className="input" value={factory.gstin} disabled />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" value={factory.email} disabled />
            </div>
            <div>
              <label className="label" htmlFor="prof-phone">Phone</label>
              <input
                id="prof-phone"
                className="input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="prof-address">Address</label>
              <textarea
                id="prof-address"
                className="textarea"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Preferred truck types</label>
              <input className="input" value={factory.preferredTruckTypes} disabled />
            </div>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="profile-page__spin" size={18} aria-hidden />
                  Saving…
                </>
              ) : (
                'Save changes'
              )}
            </button>
          </form>
        </div>

        <div className="profile-page__card card">
          <h2 className="profile-page__section-title">Change password (mock)</h2>
          <p className="profile-page__hint">UI only — nothing is sent to a server.</p>
          <form className="profile-page__form" onSubmit={onPasswordMock}>
            <div>
              <label className="label" htmlFor="pw-old">Current password</label>
              <input id="pw-old" type="password" className="input" autoComplete="off" />
            </div>
            <div>
              <label className="label" htmlFor="pw-new">New password</label>
              <input id="pw-new" type="password" className="input" autoComplete="off" />
            </div>
            <button type="submit" className="btn btn--outline">Update password</button>
          </form>

          <hr className="profile-page__hr" />

          <h2 className="profile-page__section-title profile-page__danger-title">Delete account (mock)</h2>
          <p className="profile-page__hint">Removes this factory and its bookings from localStorage.</p>
          <button type="button" className="profile-page__delete btn" onClick={onDelete}>
            <Trash2 size={18} aria-hidden />
            Delete account
          </button>
        </div>
      </div>
    </div>
  )
}
