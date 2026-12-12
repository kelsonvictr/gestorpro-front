import { IconeEscudo, IconeGrafico, IconeMarca, IconeOrganizar } from '../icones'

const BENEFICIOS = [
  { icone: <IconeGrafico />, titulo: 'Estoque sempre à vista', texto: 'Veja o valor em estoque e o que está acabando.' },
  { icone: <IconeOrganizar />, titulo: 'Fornecedores organizados', texto: 'Cada produto ligado a quem entrega.' },
  { icone: <IconeEscudo />, titulo: 'Acesso seguro', texto: 'Só quem tem conta entra nos seus dados.' },
]

// Tela de entrar/criar conta: painel escuro de um lado, formulário do outro
export default function TelaDividida({ children }) {
  return (
    <div className="dividida">
      <aside className="dividida-marca">
        <div className="marca">
          <span className="marca-icone"><IconeMarca /></span>
          <span className="marca-nome">GestorPRO</span>
        </div>
        <div className="dividida-texto">
          <h1>Controle o que entra, o que sai e quem fornece.</h1>
          <ul className="beneficios">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo}>
                <span className="beneficio-icone">{b.icone}</span>
                <div>
                  <strong>{b.titulo}</strong>
                  <p>{b.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <main className="dividida-form">
        <div className="form-caixa">{children}</div>
      </main>
    </div>
  )
}
