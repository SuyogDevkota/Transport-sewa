/**
 * T-Sewa — localStorage persistence helpers.
 * Keys: factories, bookings, loggedInFactory
 */

const KEYS = {
  factories: 'factories',
  bookings: 'bookings',
  loggedIn: 'loggedInFactory',
}

function safeParse(json, fallback) {
  if (json == null || json === '') return fallback
  try {
    const value = JSON.parse(json)
    if (value === null || value === undefined) return fallback
    return value
  } catch {
    return fallback
  }
}

export function getFactories() {
  const data = safeParse(localStorage.getItem(KEYS.factories), [])
  return Array.isArray(data) ? data : []
}

export function saveFactories(list) {
  localStorage.setItem(KEYS.factories, JSON.stringify(list))
}

export function getBookings() {
  const data = safeParse(localStorage.getItem(KEYS.bookings), [])
  return Array.isArray(data) ? data : []
}

export function saveBookings(list) {
  localStorage.setItem(KEYS.bookings, JSON.stringify(list))
}

/** Hydrates full factory from `factories` by stored id (password lives only in factories list). */
export function getLoggedInFactory() {
  const raw = safeParse(localStorage.getItem(KEYS.loggedIn), null)
  if (!raw) return null
  if (raw.id) {
    const full = getFactories().find((f) => f.id === raw.id)
    return full || null
  }
  return null
}

export function setLoggedInFactory(factory) {
  if (!factory) {
    localStorage.removeItem(KEYS.loggedIn)
    return
  }
  localStorage.setItem(KEYS.loggedIn, JSON.stringify({ id: factory.id }))
}

export function clearSession() {
  localStorage.removeItem(KEYS.loggedIn)
}

export function addFactory(factory) {
  const list = getFactories()
  list.push(factory)
  saveFactories(list)
  return factory
}

export function updateFactoryById(id, patch) {
  const list = getFactories()
  const idx = list.findIndex((f) => f.id === id)
  if (idx === -1) return null
  list[idx] = { ...list[idx], ...patch }
  saveFactories(list)
  return list[idx]
}

export function removeFactoryById(id) {
  saveFactories(getFactories().filter((f) => f.id !== id))
  saveBookings(getBookings().filter((b) => b.factoryId !== id))
}

export function addBooking(booking) {
  const all = getBookings()
  all.push(booking)
  saveBookings(all)
  return booking
}

export function updateBooking(id, patch) {
  const all = getBookings()
  const idx = all.findIndex((b) => b.id === id)
  if (idx === -1) return null
  all[idx] = { ...all[idx], ...patch }
  saveBookings(all)
  return all[idx]
}

export function getBookingsByFactory(factoryId) {
  return getBookings().filter((b) => b.factoryId === factoryId)
}

export function createBookingId() {
  return 'bk_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export function createFactoryId() {
  return 'fc_' + Math.random().toString(36).slice(2, 11)
}

/** Seed demo factories + bookings when storage is empty */
export function seedIfEmpty() {
  if (getFactories().length > 0) return

  const f1 = {
    id: 'f_seed_abc',
    factoryName: 'ABC Steels',
    gstin: '27AAAAA0000A1Z5',
    email: 'factory1@test.com',
    password: '123456',
    phone: '+91 98765 11111',
    address: 'MIDC Industrial Area, Pune, Maharashtra',
    preferredTruckTypes: '10 Wheeler',
  }
  const f2 = {
    id: 'f_seed_pqr',
    factoryName: 'PQR Textiles',
    gstin: '29BBBBB1111B1Z1',
    email: 'factory2@test.com',
    password: '123456',
    phone: '+91 98765 22222',
    address: 'Textile Park, Surat, Gujarat',
    preferredTruckTypes: 'Container',
  }

  const now = Date.now()
  const day = 86400000

  const bookings = [
    {
      id: createBookingId(),
      factoryId: f1.id,
      pickup: 'Pune Plant',
      drop: 'JNPT Nhava Sheva',
      date: new Date(now - day * 2).toISOString().slice(0, 16),
      truckType: '10 Wheeler',
      weight: 12000,
      status: 'completed',
      driverAssigned: 'Rajesh',
      vehicleNumber: 'KA-01-AB-1234',
      createdAt: now - day * 3,
    },
    {
      id: createBookingId(),
      factoryId: f1.id,
      pickup: 'Pune Plant',
      drop: 'Nagpur Depot',
      date: new Date(now + day).toISOString().slice(0, 16),
      truckType: '14 Wheeler',
      weight: 18000,
      status: 'active',
      driverAssigned: 'Rajesh',
      vehicleNumber: 'KA-01-AB-1234',
      createdAt: now - day * 0.5,
    },
    {
      id: createBookingId(),
      factoryId: f1.id,
      pickup: 'Chakan',
      drop: 'Mumbai',
      date: new Date(now - day * 10).toISOString().slice(0, 16),
      truckType: 'Container',
      weight: 22000,
      status: 'pending',
      driverAssigned: null,
      vehicleNumber: null,
      createdAt: now - day * 11,
    },
    {
      id: createBookingId(),
      factoryId: f2.id,
      pickup: 'Surat Mill',
      drop: 'Ahmedabad',
      date: new Date(now - day).toISOString().slice(0, 16),
      truckType: 'Trailer',
      weight: 24000,
      status: 'in-transit',
      driverAssigned: 'Suresh',
      vehicleNumber: 'GJ-05-CD-9876',
      createdAt: now - day * 1.2,
    },
    {
      id: createBookingId(),
      factoryId: f2.id,
      pickup: 'Surat',
      drop: 'Mundra Port',
      date: new Date(now - day * 6).toISOString().slice(0, 16),
      truckType: 'Container',
      weight: 20000,
      status: 'completed',
      driverAssigned: 'Rajesh',
      vehicleNumber: 'MH-12-XY-4455',
      createdAt: now - day * 7,
    },
    {
      id: createBookingId(),
      factoryId: f2.id,
      pickup: 'Surat',
      drop: 'Vadodara',
      date: new Date(now + day * 2).toISOString().slice(0, 16),
      truckType: '10 Wheeler',
      weight: 8000,
      status: 'pending',
      driverAssigned: null,
      vehicleNumber: null,
      createdAt: now - day * 0.2,
    },
  ]

  saveFactories([f1, f2])
  saveBookings(bookings)
}
