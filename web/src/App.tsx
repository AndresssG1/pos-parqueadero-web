import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import ProtectedRoute from './ProtectedRoute'
import ClientesList from './pages/ClientesList'
import ClienteForm from './pages/ClienteForm'

function Layout({ children }: { children: JSX.Element }) {
  return (
    <div style={{ fontFamily:'system-ui' }}>
      <nav style={{ padding:12, borderBottom:'1px solid #eee', display:'flex', gap:12 }}>
        <Link to="/">Home</Link>
        <Link to="/clientes">Clientes</Link>
      </nav>
      {children}
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={
        <ProtectedRoute><Layout><Home /></Layout></ProtectedRoute>
      } />
      <Route path="/clientes" element={
        <ProtectedRoute><Layout><ClientesList /></Layout></ProtectedRoute>
      } />
      <Route path="/clientes/nuevo" element={
        <ProtectedRoute><Layout><ClienteForm /></Layout></ProtectedRoute>
      } />
      <Route path="/clientes/:id" element={
        <ProtectedRoute><Layout><ClienteForm /></Layout></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
