import { Navigate, Route, Routes } from 'react-router-dom'
import { RotaProtegida } from './sessao'
import Layout from './components/Layout'
import Entrar from './pages/Entrar'
import CriarConta from './pages/CriarConta'
import Produtos from './pages/Produtos'
import Fornecedores from './pages/Fornecedores'

export default function App() {
  return (
    <Routes>
      <Route path="/entrar" element={<Entrar />} />
      <Route path="/criar-conta" element={<CriarConta />} />
      <Route element={<RotaProtegida />}>
        <Route element={<Layout />}>
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/fornecedores" element={<Fornecedores />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/produtos" replace />} />
    </Routes>
  )
}
