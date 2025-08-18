import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createCliente, getCliente, updateCliente, type Cliente } from '../api/clientes'

const empty: Cliente = { nombre:'', apellido:'', razonSocial:'', ruc:'', direccion:'', telefono:'', correo:'' }

export default function ClienteForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const [c, setC] = useState<Cliente>(empty)
  const isEdit = !!id

  useEffect(() => {
    if (isEdit) getCliente(Number(id)).then(setC)
  }, [id])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isEdit) await updateCliente(Number(id), c)
    else await createCliente(c)
    nav('/clientes')
  }

  return (
    <div style={{ padding:24, fontFamily:'system-ui', maxWidth:640 }}>
      <h1>{isEdit ? 'Editar' : 'Nuevo'} Cliente</h1>
      <form onSubmit={onSubmit} style={{ display:'grid', gap:10 }}>
        <label>Nombre<input value={c.nombre} onChange={e=>setC({...c, nombre:e.target.value})} required maxLength={45} /></label>
        <label>Apellido<input value={c.apellido} onChange={e=>setC({...c, apellido:e.target.value})} required maxLength={45} /></label>
        <label>Razón social<input value={c.razonSocial} onChange={e=>setC({...c, razonSocial:e.target.value})} required maxLength={200} /></label>
        <label>RUC<input value={c.ruc} onChange={e=>setC({...c, ruc:e.target.value})} required maxLength={20} /></label>
        <label>Dirección<input value={c.direccion} onChange={e=>setC({...c, direccion:e.target.value})} required maxLength={100} /></label>
        <label>Teléfono<input value={c.telefono} onChange={e=>setC({...c, telefono:e.target.value})} required maxLength={20} /></label>
        <label>Correo<input type="email" value={c.correo} onChange={e=>setC({...c, correo:e.target.value})} required maxLength={50} /></label>
        <div style={{ display:'flex', gap:8, marginTop:8 }}>
          <button type="submit">{isEdit ? 'Guardar' : 'Crear'}</button>
          <button type="button" onClick={()=>nav('/clientes')}>Cancelar</button>
        </div>
      </form>
    </div>
  )
}
