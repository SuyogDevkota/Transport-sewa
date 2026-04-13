/* eslint-disable react-refresh/only-export-components -- hook exported next to provider (spec) */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  addFactory,
  clearSession,
  createFactoryId,
  getFactories,
  getLoggedInFactory,
  removeFactoryById,
  seedIfEmpty,
  setLoggedInFactory,
  updateFactoryById,
} from '../utils/localStorageHelpers'

const AuthContext = createContext(null)

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function readSessionFromStorage() {
  seedIfEmpty()
  return getLoggedInFactory()
}

export function AuthProvider({ children }) {
  const [factory, setFactory] = useState(() => readSessionFromStorage())

  const refreshSession = useCallback(() => {
    setFactory(getLoggedInFactory())
  }, [])

  const login = useCallback(async (email, password) => {
    await delay(650)
    const found = getFactories().find(
      (f) => f.email.toLowerCase() === String(email).trim().toLowerCase()
    )
    if (!found || found.password !== password) {
      throw new Error('Invalid email or password.')
    }
    setLoggedInFactory(found)
    setFactory(found)
  }, [])

  const register = useCallback(async (payload) => {
    await delay(500)
    if (getFactories().some((f) => f.email.toLowerCase() === payload.email.toLowerCase())) {
      throw new Error('An account with this email already exists.')
    }
    const record = {
      id: createFactoryId(),
      factoryName: payload.factoryName,
      gstin: payload.gstin,
      email: payload.email.trim(),
      phone: payload.phone,
      password: payload.password,
      address: payload.address,
      preferredTruckTypes: payload.preferredTruckTypes,
    }
    addFactory(record)
    setLoggedInFactory(record)
    setFactory(record)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setFactory(null)
  }, [])

  const updateProfile = useCallback(
    (patch) => {
      if (!factory) return null
      const updated = updateFactoryById(factory.id, patch)
      if (updated) {
        setLoggedInFactory(updated)
        setFactory(updated)
      }
      return updated
    },
    [factory]
  )

  const deleteAccount = useCallback(() => {
    if (!factory) return
    removeFactoryById(factory.id)
    clearSession()
    setFactory(null)
  }, [factory])

  const value = useMemo(
    () => ({
      factory,
      isLoggedIn: Boolean(factory),
      login,
      register,
      logout,
      refreshSession,
      updateProfile,
      deleteAccount,
    }),
    [factory, login, register, logout, refreshSession, updateProfile, deleteAccount]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
