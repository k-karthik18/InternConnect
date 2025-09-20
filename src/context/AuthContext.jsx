import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const stored = localStorage.getItem('auth')
      return stored ? JSON.parse(stored) : { isAuthenticated: false, role: null, user: null }
    } catch {
      return { isAuthenticated: false, role: null, user: null }
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('auth', JSON.stringify(auth))
    } catch {}
  }, [auth])

  const login = (role = 'student', user = null) => {
    setAuth({ isAuthenticated: true, role, user })
  }

  const logout = () => {
    setAuth({ isAuthenticated: false, role: null, user: null })
  }

  const value = useMemo(() => ({ ...auth, login, logout }), [auth])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
