import { useState } from 'react'

export default function App() {
  const [msg] = useState('POS Parqueadero (web) — Skeleton listo')
  return (
    <div style={{ fontFamily: 'system-ui', margin: 24 }}>
      <h1>{msg}</h1>
      <p>Stack: React + Vite + TypeScript</p>
      <ul>
        <li>Rutas protegidas y login se añadirán en el siguiente paso.</li>
        <li>Consumo del API via fetch/React Query se integrará luego.</li>
      </ul>
    </div>
  )
}
