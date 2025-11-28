import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Budgets from './pages/Budgets'
import Reports from './pages/Reports'
import { useState, useEffect } from 'react'
import axios from 'axios'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token
      setUser(JSON.parse(localStorage.getItem('user') || '{}'))
    }
  }, [])

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
      <Route path="/" element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} />
      <Route path="/profile" element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" />} />
      <Route path="/budgets" element={user ? <Budgets user={user} /> : <Navigate to="/login" />} />
      <Route path="/reports" element={user ? <Reports user={user} /> : <Navigate to="/login" />} />
    </Routes>
  )
}