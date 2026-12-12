import { useEffect } from 'react'

// Janela de confirmação para ações sem volta (excluir)
export default function Confirmacao({ titulo, texto, rotulo, carregando, aoConfirmar, aoCancelar }) {
  useEffect(() => {
    const aoTeclar = (e) => e.key === 'Escape' && aoCancelar()
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aoCancelar])

  return (
    <div className="fundo-painel centro" onMouseDown={(e) => e.target === e.currentTarget && aoCancelar()}>
      <section className="confirmacao" role="alertdialog" aria-modal="true" aria-label={titulo}>
        <h2>{titulo}</h2>
        <p>{texto}</p>
        <div className="confirmacao-acoes">
          <button className="botao botao-claro" onClick={aoCancelar} disabled={carregando}>
            Cancelar
          </button>
          <button className="botao botao-perigo" onClick={aoConfirmar} disabled={carregando} autoFocus>
            {carregando ? 'Excluindo...' : rotulo}
          </button>
        </div>
      </section>
    </div>
  )
}
