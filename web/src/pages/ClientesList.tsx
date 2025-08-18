import { useEffect, useState } from 'react'
import { listClientes, deleteCliente, type Cliente } from '../api/clientes'
import { Link, useNavigate } from 'react-router-dom'

export default function ClientesList() {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [data, setData] = useState<{content: Cliente[], totalPages: number, number: number}>({content:[], totalPages:0, number:0})
  const nav = useNavigate()

  async function load() {
    const res = await listClientes(q, page, size, 'id,desc')
    setData({ content: res.content, totalPages: res.totalPages, number: res.number })
  }

  useEffect(() => { load() }, [page]) // cargar al cambiar pag
  // buscar al presionar enter o botón
  function onSearch(e: React.FormEvent) { e.preventDefault(); setPage(0); load() }

  async function onDelete(id: number) {
    if (!confirm('¿Eliminar cliente?')) return
    await deleteCliente(id)
    load()
  }

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>Clientes</h1>

      <form onSubmit={onSearch} style={{ margin: '12px 0', display:'flex', gap:8 }}>
        <input placeholder="Buscar por nombre, RUC, teléfono, correo..." value={q} onChange={e=>setQ(e.target.value)} style={{ flex:1, padding:8 }} />
        <button type="submit">Buscar</button>
        <button type="button" onClick={()=>nav('/clientes/nuevo')}>Nuevo</button>
      </form>

      <table width="100%" cellPadding={8} style={{ borderCollapse:'collapse' }}>
        <thead>
          <tr style={{ background:'#f6f6f6' }}>
            <th align="left">Nombre</th>
            <th align="left">Apellido</th>
            <th align="left">RUC</th>
            <th align="left">Teléfono</th>
            <th align="left">Correo</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
        {data.content.map(c => (
          <tr key={c.id} style={{ borderTop:'1px solid #eee' }}>
            <td>{c.nombre}</td>
            <td>{c.apellido}</td>
            <td>{c.ruc}</td>
            <td>{c.telefono}</td>
            <td>{c.correo}</td>
            <td align="right" style={{ whiteSpace:'nowrap' }}>
              <button onClick={()=>nav(`/clientes/${c.id}`)}>Editar</button>{' '}
              <button onClick={()=>onDelete(c.id!)} style={{ color:'crimson' }}>Eliminar</button>
            </td>
          </tr>
        ))}
        {data.content.length===0 && <tr><td colSpan={6} style={{ padding:16, textAlign:'center', color:'#888' }}>Sin resultados</td></tr>}
        </tbody>
      </table>

      <div style={{ marginTop:12, display:'flex', gap:8, alignItems:'center' }}>
        <button disabled={page<=0} onClick={()=>setPage(p=>p-1)}>Anterior</button>
        <span>Página {data.number+1} de {Math.max(data.totalPages,1)}</span>
        <button disabled={page>=data.totalPages-1} onClick={()=>setPage(p=>p+1)}>Siguiente</button>
      </div>
    </div>
  )
}
