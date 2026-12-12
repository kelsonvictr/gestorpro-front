import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { api, token } from '../api'
import { iniciais } from '../formatar'
import { IconeCaixa, IconeCaminhao, IconeMarca, IconeSair } from '../icones'

// Menu lateral (no celular vira barra embaixo) + área da página
export default function Layout() {
  const [usuario, setUsuario] = useState(null)
  const navegar = useNavigate()

  useEffect(() => {
    api.get('/auth/eu').then((r) => setUsuario(r.data)).catch(() => {})
  }, [])

  function sair() {
    token.apagar()
    navegar('/entrar', { replace: true })
  }

  const links = (
    <>
      <NavLink to="/produtos" className="menu-link">
        <IconeCaixa /> <span>Produtos</span>
      </NavLink>
      <NavLink to="/fornecedores" className="menu-link">
        <IconeCaminhao /> <span>Fornecedores</span>
      </NavLink>
    </>
  )

  return (
    <div className="app">
      <aside className="lateral">
        <div className="marca">
          <span className="marca-icone"><IconeMarca /></span>
          <span className="marca-nome">GestorPRO</span>
        </div>
        <nav className="menu">{links}</nav>
        <div className="usuario">
          <span className="avatar">{iniciais(usuario?.nome)}</span>
          <div className="usuario-dados">
            <strong>{usuario?.nome || '...'}</strong>
            <small>{usuario?.email || ''}</small>
          </div>
          <button className="botao-icone" onClick={sair} title="Sair" aria-label="Sair">
            <IconeSair />
          </button>
        </div>
      </aside>

      <header className="topo-mobile">
        <div className="marca">
          <span className="marca-icone"><IconeMarca /></span>
          <span className="marca-nome">GestorPRO</span>
        </div>
        <div className="topo-mobile-usuario">
          <div className="usuario-dados">
            <strong>{usuario?.nome || '...'}</strong>
            <small>{usuario?.email || ''}</small>
          </div>
          <button className="botao-icone" onClick={sair} aria-label="Sair">
            <IconeSair />
          </button>
        </div>
      </header>

      <nav className="barra-mobile">{links}</nav>

      <main className="conteudo">
        <Outlet />
      </main>
    </div>
  )
}
