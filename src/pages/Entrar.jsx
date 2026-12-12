import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { api, mensagemDeErro, token } from '../api'
import TelaDividida from '../components/TelaDividida'
import { Campo, MensagemErro } from '../components/pecas'
import { IconeCheck } from '../icones'

export default function Entrar() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const navegar = useNavigate()
  const { state } = useLocation()

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      const { data } = await api.post('/auth/login', { email, senha })
      token.guardar(data.token)
      navegar('/produtos', { replace: true })
    } catch (err) {
      setErro(mensagemDeErro(err, { 401: 'E-mail ou senha inválidos.' }))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaDividida>
      <h2 className="form-titulo">Bem-vindo de volta</h2>
      <p className="form-sub">Entre para gerenciar seus produtos e fornecedores.</p>

      {state?.contaCriada && (
        <div className="aviso aviso-fixo" role="status">
          <IconeCheck tamanho={18} /> Conta criada! Entre com seu e-mail e senha.
        </div>
      )}
      <MensagemErro texto={erro} />

      <form onSubmit={enviar} className="form">
        <Campo rotulo="E-mail">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@empresa.com" autoComplete="email" required />
        </Campo>
        <Campo rotulo="Senha">
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Sua senha" autoComplete="current-password" required />
        </Campo>
        <button className="botao botao-primario botao-cheio" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p className="form-rodape">
        Ainda não tem conta? <Link to="/criar-conta">Criar conta</Link>
      </p>
    </TelaDividida>
  )
}
