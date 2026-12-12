import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, mensagemDeErro } from '../api'
import TelaDividida from '../components/TelaDividida'
import { Campo, MensagemErro } from '../components/pecas'

export default function CriarConta() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const navegar = useNavigate()

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    if (senha.length < 6) return setErro('A senha deve ter no mínimo 6 caracteres')
    setEnviando(true)
    try {
      await api.post('/auth/registrar', { nome, email, senha })
      navegar('/entrar', { state: { contaCriada: true } })
    } catch (err) {
      setErro(mensagemDeErro(err, { 409: 'Este e-mail já está cadastrado.' }))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaDividida>
      <h2 className="form-titulo">Criar conta</h2>
      <p className="form-sub">Leva menos de um minuto.</p>
      <MensagemErro texto={erro} />
      <form onSubmit={enviar} className="form">
        <Campo rotulo="Nome">
          <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" autoComplete="name" required />
        </Campo>
        <Campo rotulo="E-mail">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@empresa.com" autoComplete="email" required />
        </Campo>
        <Campo rotulo="Senha">
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Mínimo de 6 caracteres" autoComplete="new-password" required />
        </Campo>
        <button className="botao botao-primario botao-cheio" disabled={enviando}>
          {enviando ? 'Criando...' : 'Criar conta'}
        </button>
      </form>
      <p className="form-rodape">
        Já tem conta? <Link to="/entrar">Entrar</Link>
      </p>
    </TelaDividida>
  )
}
