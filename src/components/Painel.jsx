import { useEffect } from 'react'
import { IconeFechar } from '../icones'

// Painel lateral (no celular sobe de baixo) usado nos cadastros
export default function Painel({ titulo, aoFechar, children }) {
  useEffect(() => {
    const aoTeclar = (e) => e.key === 'Escape' && aoFechar()
    document.addEventListener('keydown', aoTeclar)
    document.body.classList.add('sem-rolagem')
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.classList.remove('sem-rolagem')
    }
  }, [aoFechar])

  return (
    <div className="fundo-painel" onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <section className="painel" role="dialog" aria-modal="true" aria-label={titulo}>
        <header className="painel-topo">
          <h2>{titulo}</h2>
          <button className="botao-icone" onClick={aoFechar} aria-label="Fechar">
            <IconeFechar />
          </button>
        </header>
        <div className="painel-corpo">{children}</div>
      </section>
    </div>
  )
}
