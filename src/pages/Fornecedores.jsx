import { useCallback, useEffect, useState } from 'react'
import { api, mensagemDeErro } from '../api'
import { iniciais, mascararCnpj } from '../formatar'
import Painel from '../components/Painel'
import { Aviso, Campo, Esqueleto, MensagemErro, Vazio } from '../components/pecas'
import { IconeCaminhao, IconeMais, IconeTelefone } from '../icones'

const VAZIO = { nome: '', cnpj: '', categoria: '', telefone: '' }

export default function Fornecedores() {
  const [lista, setLista] = useState(null)
  const [erroLista, setErroLista] = useState('')
  const [aberto, setAberto] = useState(false)
  const [aviso, setAviso] = useState('')
  const esconderAviso = useCallback(() => setAviso(''), [])

  const carregar = useCallback(async () => {
    try {
      const { data } = await api.get('/fornecedores')
      setLista(data)
    } catch (e) {
      setErroLista(mensagemDeErro(e))
      setLista([])
    }
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  return (
    <>
      <div className="pagina-topo">
        <div>
          <h1>Fornecedores</h1>
          <p className="pagina-sub">Quem entrega os produtos do seu estoque.</p>
        </div>
        <button className="botao botao-primario" onClick={() => setAberto(true)}>
          <IconeMais tamanho={18} /> Novo fornecedor
        </button>
      </div>

      <MensagemErro texto={erroLista} />

      {lista === null ? (
        <div className="grade-cartoes">
          {[0, 1, 2].map((i) => <div key={i} className="esqueleto" style={{ height: 150 }} />)}
        </div>
      ) : lista.length === 0 && !erroLista ? (
        <div className="cartao">
          <Vazio
            icone={<IconeCaminhao tamanho={28} />}
            titulo="Nenhum fornecedor ainda"
            texto="Cadastre o primeiro fornecedor para poder ligar produtos a ele."
            rotuloBotao="Novo fornecedor"
            aoClicar={() => setAberto(true)}
          />
        </div>
      ) : (
        <div className="grade-cartoes">
          {lista.map((f) => (
            <article key={f.id} className="cartao cartao-fornecedor">
              <div className="fornecedor-topo">
                <span className="avatar avatar-grande">{iniciais(f.nome)}</span>
                <div className="fornecedor-nome">
                  <h3>{f.nome}</h3>
                  <span className="fornecedor-cnpj">{f.cnpj}</span>
                </div>
              </div>
              <div className="fornecedor-base">
                <span className="etiqueta">{f.categoria}</span>
                {f.telefone && (
                  <span className="fornecedor-tel">
                    <IconeTelefone tamanho={16} /> {f.telefone}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {aberto && (
        <FormularioFornecedor
          aoFechar={() => setAberto(false)}
          aoSalvar={async () => {
            setAberto(false)
            setAviso('Fornecedor cadastrado com sucesso.')
            await carregar()
          }}
        />
      )}
      <Aviso texto={aviso} aoSumir={esconderAviso} />
    </>
  )
}

function FormularioFornecedor({ aoFechar, aoSalvar }) {
  const [dados, setDados] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const mudar = (campo) => (e) => {
    const valor = campo === 'cnpj' ? mascararCnpj(e.target.value) : e.target.value
    setDados({ ...dados, [campo]: valor })
  }

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    const novos = {}
    if (!dados.nome.trim()) novos.nome = 'O nome é obrigatório'
    if (!dados.cnpj.trim()) novos.cnpj = 'O CNPJ é obrigatório'
    if (!dados.categoria.trim()) novos.categoria = 'A categoria é obrigatória'
    setErros(novos)
    if (Object.keys(novos).length) return
    setEnviando(true)
    try {
      await api.post('/fornecedores', {
        nome: dados.nome.trim(),
        cnpj: dados.cnpj.trim(),
        categoria: dados.categoria.trim(),
        telefone: dados.telefone.trim() || null,
      })
      await aoSalvar()
    } catch (err) {
      setErro(mensagemDeErro(err))
      setEnviando(false)
    }
  }

  return (
    <Painel titulo="Novo fornecedor" aoFechar={aoFechar}>
      <MensagemErro texto={erro} />
      <form onSubmit={enviar} className="form" noValidate>
        <Campo rotulo="Nome *" erro={erros.nome}>
          <input value={dados.nome} onChange={mudar('nome')} placeholder="Ex.: Distribuidora Aurora" autoFocus />
        </Campo>
        <Campo rotulo="CNPJ *" erro={erros.cnpj}>
          <input value={dados.cnpj} onChange={mudar('cnpj')} placeholder="00.000.000/0000-00" inputMode="numeric" />
        </Campo>
        <Campo rotulo="Categoria *" erro={erros.categoria}>
          <input value={dados.categoria} onChange={mudar('categoria')} placeholder="Ex.: Bebidas" />
        </Campo>
        <Campo rotulo="Telefone">
          <input value={dados.telefone} onChange={mudar('telefone')} placeholder="(11) 99999-0000" inputMode="tel" />
        </Campo>
        <div className="painel-acoes">
          <button type="button" className="botao botao-claro" onClick={aoFechar}>Cancelar</button>
          <button className="botao botao-primario" disabled={enviando}>
            {enviando ? 'Salvando...' : 'Salvar fornecedor'}
          </button>
        </div>
      </form>
    </Painel>
  )
}
