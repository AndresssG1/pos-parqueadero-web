import { FormEvent, useState } from 'react'
import { apiFetch, saveToken } from '../auth'

export default function Login() {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const res = await apiFetch<{ token: string, username: string, roles: string[] }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      })
      saveToken(res.token)
      window.location.href = '/'
    } catch {
      setError('Usuario o contraseña inválidos')
    }
  }

  return (
    <div style={{ display:'grid', placeItems:'center', minHeight:'100vh', fontFamily:'system-ui' }}>
      <form onSubmit={onSubmit} style={{ width: 320, padding: 24, border:'1px solid #ddd', borderRadius: 12 }}>
        <h1 style={{ fontSize: 24, marginBottom: 16 }}>Iniciar sesión</h1>
        <label>Usuario</label>
        <input value={username} onChange={e=>setUsername(e.target.value)} style={{ width:'100%', margin:'6px 0 12px', padding:8 }} />
        <label>Contraseña</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{ width:'100%', margin:'6px 0 12px', padding:8 }} />
        {error && <div style={{ color:'crimson', marginBottom: 12 }}>{error}</div>}
        <button type="submit" style={{ width:'100%', padding:10, borderRadius:8 }}>Entrar</button>
      </form>
    </div>
  )
}
