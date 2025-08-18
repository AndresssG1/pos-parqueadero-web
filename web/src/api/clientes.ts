import { apiFetch } from '../auth'

export type Cliente = {
  id?: number
  nombre: string
  apellido: string
  razonSocial: string
  ruc: string
  direccion: string
  telefono: string
  correo: string
}

export type Page<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

export async function listClientes(q: string, page = 0, size = 10, sort = 'id,desc') {
  const params = new URLSearchParams({ page: String(page), size: String(size), sort })
  if (q) params.set('q', q)
  return apiFetch<Page<Cliente>>(`/api/clientes?${params.toString()}`)
}

export async function getCliente(id: number) {
  return apiFetch<Cliente>(`/api/clientes/${id}`)
}

export async function createCliente(c: Cliente) {
  return apiFetch<Cliente>(`/api/clientes`, { method: 'POST', body: JSON.stringify(c) })
}

export async function updateCliente(id: number, c: Cliente) {
  return apiFetch<Cliente>(`/api/clientes/${id}`, { method: 'PUT', body: JSON.stringify(c) })
}

export async function deleteCliente(id: number) {
  await apiFetch<void>(`/api/clientes/${id}`, { method: 'DELETE' })
}
