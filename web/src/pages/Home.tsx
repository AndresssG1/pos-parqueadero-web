import { clearToken, apiFetch } from '../auth'
import { useEffect, useState } from 'react'

export default function Home() {
  const [me, setMe] = useState<any>(null)
  useEffect(() => { apiFetch('/api/auth/me').then(setMe).catch(() => setMe(null)) }, [])
  return (
    <div style={{ fontFamily: 'system-ui', margin: 24 }}>
      <h1>POS Parqueadero — Home</h1>
      <p>Estás autenticado.</p>
      {me && <div style={{ padding:12, border:'1px solid #eee', borderRadius:8 }}>
        <div><b>Usuario:</b> {me.username}</div>
        <div><b>Roles:</b> {Array.isArray(me.roles) ? me.roles.join(', ') : ''}</div>
      </div>}
      <button onClick={() => { clearToken(); window.location.href = '/login' }} style={{ marginTop: 16 }}>
        Cerrar sesión
      </button>
    </div>
  )
}
