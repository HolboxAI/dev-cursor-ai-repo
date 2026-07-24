import { createContext, useContext, useEffect, useState } from 'react'
import client from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('teapost_token')
    const stored = localStorage.getItem('teapost_user')
    if (token && stored) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  const persist = (data) => {
    localStorage.setItem('teapost_token', data.token)
    const profile = { id: data.userId, name: data.name, email: data.email, role: data.role }
    localStorage.setItem('teapost_user', JSON.stringify(profile))
    setUser(profile)
  }

  const login = async (email, password) => {
    const { data } = await client.post('/auth/login', { email, password })
    persist(data)
    return data
  }

  const register = async (name, email, password) => {
    const { data } = await client.post('/auth/register', { name, email, password })
    persist(data)
    return data
  }

  const logout = () => {
    localStorage.removeItem('teapost_token')
    localStorage.removeItem('teapost_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
