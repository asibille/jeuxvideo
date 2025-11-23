import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth() // On utilise user pour vérifier la connexion

  return (
    <div className="nav" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 24px', background: '#0f172a', color: '#fff', alignItems: 'center' }}>
      <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>MaCollectionJeux</div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {user ? (
          <>
            <Link to="/games" style={{ color: '#fff', textDecoration: 'none' }}>Jeux</Link>
            <div className="small">{user?.name || user?.email}</div>
            <button
              onClick={logout}
              className="btn"
              style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: '#fff', textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </div>
  )
}
