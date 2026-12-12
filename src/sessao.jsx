import { Navigate, Outlet } from 'react-router-dom'
import { token } from './api'

// Só deixa passar quem tem token guardado
export function RotaProtegida() {
  if (!token.ler()) return <Navigate to="/entrar" replace />
  return <Outlet />
}
