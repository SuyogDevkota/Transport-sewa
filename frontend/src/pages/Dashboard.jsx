import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown, MapPin, Package } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { addBooking, createBookingId, getBookingsByFactory } from '../utils/localStorageHelpers'
import './Dashboard.css'

const TRUCK_TYPES = ['10 Wheeler', '14 Wheeler', 'Container', 'Trailer']

export default function Dashboard() {
  const { factory } = useAuth()
  const location = useLocation()
  const [listVersion, setListVersion] = useState(0)
  const [toast, setToast] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')
  const [coords, setCoords] = useState({ lat: 19.076, lng: 72.8777 })
  const [etaMins, setEtaMins] = useState(15)

  const factoryId = factory?.id ?? ''
  const bookings = useMemo(() => {
    void listVersion
    if (!factoryId) return []
    return getBookingsByFactory(factoryId)
  }, [factoryId, listVersion])

  const reloadBookings = () => setListVersion((v) => v + 1)

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash === 'book-truck' || hash === 'booking-history') {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [location.hash])

  const activeBooking = useMemo(
    () => bookings.find((b) => b.status === 'active'),
    [bookings]
  )

  useEffect(() => {
    if (!activeBooking) return
    const t = setInterval(() => {
      setCoords((c) => ({
        lat: +(c.lat + (Math.random() - 0.5) * 0.006).toFixed(5),
        lng: +(c.lng + (Math.random() - 0.5) * 0.006).toFixed(5),
      }))
      setEtaMins((m) => {
        const n = m + Math.floor((Math.random() - 0.5) * 5)
        return Math.min(40, Math.max(8, n))
      })
    }, 5000)
    return () => clearInterval(t)
  }, [activeBooking])

  const stats = useMemo(() => {
    const total = bookings.length
    const active = bookings.filter((b) =>
      ['pending', 'active', 'in-transit'].includes(b.status)
    ).length
    const spent =
      bookings.filter((b) => b.status === 'completed').length * 42000 + bookings.length * 2500
    return { total, active, spent }
  }, [bookings])

  const filteredRows = useMemo(() => {
    let list = [...bookings]
    if (filterStatus !== 'all') list = list.filter((b) => b.status === filterStatus)
    list.sort((a, b) =>
      sortOrder === 'newest' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt
    )
    return list
  }, [bookings, filterStatus, sortOrder])

  function showToast(msg) {
    setToast(msg)
    window.setTimeout(() => setToast(''), 3200)
  }

  function onBookSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    addBooking({
      id: createBookingId(),
      factoryId: factory.id,
      pickup: String(fd.get('pickup')).trim(),
      drop: String(fd.get('drop')).trim(),
      date: String(fd.get('date')),
      truckType: String(fd.get('truckType')),
      weight: Number(fd.get('weight')),
      status: 'pending',
      driverAssigned: null,
      vehicleNumber: null,
      createdAt: Date.now(),
    })
    reloadBookings()
    e.target.reset()
    showToast('Booking confirmed and saved locally.')
  }

  const driverLine = activeBooking
    ? `Driver: ${activeBooking.driverAssigned || 'Rajesh'} (${activeBooking.vehicleNumber || 'KA-01-AB-1234'})`
    : 'Driver: Rajesh (KA-01-AB-1234)'

  return (
    <div className="dashboard">
      {toast && <div className="dashboard__toast" role="status">{toast}</div>}

      <p className="dashboard__welcome">
        Welcome back, <strong>{factory.factoryName}</strong>
      </p>

      <div className="dashboard__stats">
        <div className="dashboard__stat card">
          <p className="dashboard__stat-label">Total Trips</p>
          <p className="dashboard__stat-value">{stats.total}</p>
        </div>
        <div className="dashboard__stat card">
          <p className="dashboard__stat-label">Active Bookings</p>
          <p className="dashboard__stat-value">{stats.active}</p>
        </div>
        <div className="dashboard__stat card">
          <p className="dashboard__stat-label">Total Spent (mock)</p>
          <p className="dashboard__stat-value dashboard__stat-value--money">
            ₹{stats.spent.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <details className="dashboard__panel card" id="book-truck" open>
        <summary className="dashboard__summary">
          <span className="dashboard__summary-left">
            <Package size={20} aria-hidden />
            Book Truck
          </span>
          <ChevronDown className="dashboard__chevron" size={20} aria-hidden />
        </summary>
        <form className="dashboard__form" onSubmit={onBookSubmit}>
          <div className="dashboard__form-grid">
            <div>
              <label className="label" htmlFor="bk-pickup">Pickup Location</label>
              <input id="bk-pickup" name="pickup" className="input" required />
            </div>
            <div>
              <label className="label" htmlFor="bk-drop">Drop Location</label>
              <input id="bk-drop" name="drop" className="input" required />
            </div>
            <div>
              <label className="label" htmlFor="bk-date">Date &amp; Time</label>
              <input id="bk-date" name="date" type="datetime-local" className="input" required />
            </div>
            <div>
              <label className="label" htmlFor="bk-type">Truck Type</label>
              <select id="bk-type" name="truckType" className="select" defaultValue={TRUCK_TYPES[0]}>
                {TRUCK_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="bk-weight">Load Weight (kg)</label>
              <input id="bk-weight" name="weight" type="number" min="100" step="50" className="input" required />
            </div>
          </div>
          <button type="submit" className="btn btn--primary dashboard__book-btn">
            Submit booking
          </button>
        </form>
      </details>

      <section className="dashboard__panel card dashboard__track" aria-labelledby="track-title">
        <div className="dashboard__track-head">
          <MapPin className="dashboard__track-icon" size={22} aria-hidden />
          <h2 id="track-title" className="dashboard__track-title">Live Tracking (mock)</h2>
        </div>
        {!activeBooking ? (
          <p className="dashboard__track-empty">No active booking for tracking.</p>
        ) : (
          <>
            <div className="dashboard__map-wrap">
              <iframe
                title="OpenStreetMap preview"
                className="dashboard__map-frame"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.82%2C19.04%2C72.92%2C19.12&layer=mapnik"
              />
              <div
                className="dashboard__map-pin"
                style={{
                  left: `${Math.min(88, Math.max(12, 18 + ((coords.lng - 72.82) / 0.14) * 65))}%`,
                  top: `${Math.min(82, Math.max(14, 22 + ((19.12 - coords.lat) / 0.12) * 55))}%`,
                }}
              />
            </div>
            <ul className="dashboard__track-meta">
              <li><strong>{driverLine}</strong></li>
              <li>ETA: Arriving in {etaMins} mins</li>
              <li>Speed / status: In transit</li>
              <li className="dashboard__track-coords">
                Coords: {coords.lat}°N, {coords.lng}°E (simulated)
              </li>
            </ul>
          </>
        )}
      </section>

      <section className="dashboard__panel card" id="booking-history">
        <div className="dashboard__history-head">
          <h2 className="dashboard__history-title">Booking History</h2>
          <div className="dashboard__filters">
            <label className="dashboard__filter">
              <span>Status</span>
              <select
                className="select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="in-transit">In transit</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <label className="dashboard__filter">
              <span>Sort</span>
              <select
                className="select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
          </div>
        </div>
        <div className="dashboard__table-wrap">
          <table className="dashboard__table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Date</th>
                <th>Route</th>
                <th>Truck</th>
                <th>Weight (kg)</th>
                <th>Status</th>
                <th>Driver</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="dashboard__table-empty">No bookings match filters.</td>
                </tr>
              ) : (
                filteredRows.map((b) => (
                  <tr key={b.id}>
                    <td className="dashboard__mono">{b.id}</td>
                    <td>{new Date(b.date).toLocaleString()}</td>
                    <td>
                      {b.pickup} → {b.drop}
                    </td>
                    <td>{b.truckType}</td>
                    <td>{b.weight}</td>
                    <td>
                      <span className={`dashboard__badge dashboard__badge--${b.status}`}>{b.status}</span>
                    </td>
                    <td>
                      {b.status === 'completed'
                        ? b.driverAssigned || 'Rajesh'
                        : b.driverAssigned || '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
