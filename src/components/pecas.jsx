import { useEffect } from 'react'
import { IconeAlerta, IconeCheck } from '../icones'

// Aviso verde que some sozinho
export function Aviso({ texto, aoSumir }) {
  useEffect(() => {
    if (!texto) return
    const t = setTimeout(aoSumir, 3500)
    return () => clearTimeout(t)
  }, [texto, aoSumir])
  if (!texto) return null
  return (
    <div className="aviso" role="status">
      <IconeCheck tamanho={18} /> {texto}
    </div>
  )
}

// Caixa de erro em vermelho
export function MensagemErro({ texto }) {
  if (!texto) return null
  return (
    <div className="erro" role="alert">
      <IconeAlerta tamanho={18} /> <span>{texto}</span>
    </div>
  )
}

// Campo de formulário com rótulo e erro
export function Campo({ rotulo, erro, children }) {
  return (
    <label className="campo">
      <span className="campo-rotulo">{rotulo}</span>
      {children}
      {erro && <span className="campo-erro">{erro}</span>}
    </label>
  )
}

// Tela vazia com ícone e botão de ação
export function Vazio({ icone, titulo, texto, rotuloBotao, aoClicar }) {
  return (
    <div className="vazio">
      <span className="vazio-icone">{icone}</span>
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {rotuloBotao && (
        <button className="botao botao-primario" onClick={aoClicar}>
          {rotuloBotao}
        </button>
      )}
    </div>
  )
}

// Blocos cinza piscando enquanto carrega
export function Esqueleto({ quantidade = 4, alto = 64 }) {
  return (
    <div className="esqueleto-lista" aria-busy="true" aria-label="Carregando">
      {Array.from({ length: quantidade }, (_, i) => (
        <div key={i} className="esqueleto" style={{ height: alto }} />
      ))}
    </div>
  )
}
