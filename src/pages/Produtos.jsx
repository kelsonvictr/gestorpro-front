import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, mensagemDeErro } from '../api'
import { formatarReais } from '../formatar'
import Painel from '../components/Painel'
import Confirmacao from '../components/Confirmacao'
import { Aviso, Campo, Esqueleto, MensagemErro, Vazio } from '../components/pecas'
import { IconeAlerta, IconeBusca, IconeCaixa, IconeCarteira, IconeLixeira, IconeMais } from '../icones'

const VAZIO = { nome: '', preco: '', estoque: '', categoria: '', fornecedorId: '' }

function SeloEstoque({ estoque }) {
  if (estoque === 0) return <span className="selo selo-vermelho">Sem estoque</span>
  if (estoque < 10) return <span className="selo selo-ambar">{estoque} un. · baixo</span>
  return <span className="selo selo-verde">{estoque} un.</span>
}

export default function Produtos() {
  const [produtos, setProdutos] = useState(null)
  const [fornecedores, setFornecedores] = useState([])
  const [erroLista, setErroLista] = useState('')
  const [busca, setBusca] = useState('')
  const [aberto, setAberto] = useState(false)
  const [excluir, setExcluir] = useState(null)
  const [excluindo, setExcluindo] = useState(false)
  const [aviso, setAviso] = useState('')
  const esconderAviso = useCallback(() => setAviso(''), [])

  const carregar = useCallback(async () => {
    try {
      const [p, f] = await Promise.all([api.get('/produtos'), api.get('/fornecedores')])
      setProdutos(p.data)
      setFornecedores(f.data)
    } catch (e) {
      setErroLista(mensagemDeErro(e))
      setProdutos((atual) => atual ?? [])
    }
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  const indicadores = useMemo(() => {
    const lista = produtos || []
    return {
      total: lista.length,
      valor: lista.reduce((soma, p) => soma + Number(p.preco) * p.estoque, 0),
      semEstoque: lista.filter((p) => p.estoque === 0).length,
    }
  }, [produtos])

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return produtos || []
    return (produtos || []).filter((p) =>
      [p.nome, p.fornecedorNome, p.categoria].some((t) => (t || '').toLowerCase().includes(termo)),
    )
  }, [produtos, busca])

  async function confirmarExclusao() {
    setExcluindo(true)
    try {
      await api.delete(`/produtos/${excluir.id}`)
      setExcluir(null)
      setAviso('Produto excluído.')
      await carregar()
    } catch (e) {
      setExcluir(null)
      setErroLista(mensagemDeErro(e))
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <>
      <div className="pagina-topo">
        <div>
          <h1>Produtos</h1>
          <p className="pagina-sub">Acompanhe o estoque e o valor de cada item.</p>
        </div>
        <button className="botao botao-primario" onClick={() => setAberto(true)}>
          <IconeMais tamanho={18} /> Novo produto
        </button>
      </div>

      <div className="indicadores">
        <div className="cartao indicador">
          <span className="indicador-icone"><IconeCaixa /></span>
          <div>
            <small>Produtos cadastrados</small>
            <strong>{produtos === null ? '–' : indicadores.total}</strong>
          </div>
        </div>
        <div className="cartao indicador">
          <span className="indicador-icone"><IconeCarteira /></span>
          <div>
            <small>Valor total em estoque</small>
            <strong>{produtos === null ? '–' : formatarReais(indicadores.valor)}</strong>
          </div>
        </div>
        <div className="cartao indicador">
          <span className="indicador-icone"><IconeAlerta /></span>
          <div>
            <small>Sem estoque</small>
            <strong>{produtos === null ? '–' : indicadores.semEstoque}</strong>
          </div>
        </div>
      </div>

      <MensagemErro texto={erroLista} />

      <div className="cartao lista">
        <div className="lista-busca">
          <IconeBusca tamanho={18} />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, fornecedor ou categoria"
            aria-label="Buscar produtos"
          />
        </div>

        {produtos === null ? (
          <Esqueleto quantidade={5} />
        ) : produtos.length === 0 ? (
          <Vazio
            icone={<IconeCaixa tamanho={28} />}
            titulo="Nenhum produto ainda"
            texto="Cadastre seu primeiro produto para começar a controlar o estoque."
            rotuloBotao="Novo produto"
            aoClicar={() => setAberto(true)}
          />
        ) : filtrados.length === 0 ? (
          <Vazio
            icone={<IconeBusca tamanho={28} />}
            titulo="Nada encontrado"
            texto={`Nenhum produto combina com "${busca}".`}
            rotuloBotao="Limpar busca"
            aoClicar={() => setBusca('')}
          />
        ) : (
          <div className="linhas">
            <div className="linha linha-cabecalho" aria-hidden="true">
              <span>Produto</span>
              <span>Categoria</span>
              <span>Preço</span>
              <span>Estoque</span>
              <span />
            </div>
            {filtrados.map((p) => (
              <div key={p.id} className="linha">
                <div className="linha-nome">
                  <strong>{p.nome}</strong>
                  <small>{p.fornecedorNome}</small>
                </div>
                <div>{p.categoria ? <span className="etiqueta">{p.categoria}</span> : <span className="mudo">—</span>}</div>
                <div className="linha-preco">{formatarReais(p.preco)}</div>
                <div><SeloEstoque estoque={p.estoque} /></div>
                <div className="linha-acao">
                  <button className="botao-icone perigo" onClick={() => setExcluir(p)} aria-label={`Excluir ${p.nome}`} title="Excluir">
                    <IconeLixeira />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {aberto && (
        <FormularioProduto
          fornecedores={fornecedores}
          aoFechar={() => setAberto(false)}
          aoSalvar={async () => {
            setAberto(false)
            setAviso('Produto cadastrado com sucesso.')
            await carregar()
          }}
        />
      )}
      {excluir && (
        <Confirmacao
          titulo="Excluir produto?"
          texto={`"${excluir.nome}" será removido. Essa ação não pode ser desfeita.`}
          rotulo="Excluir"
          carregando={excluindo}
          aoConfirmar={confirmarExclusao}
          aoCancelar={() => setExcluir(null)}
        />
      )}
      <Aviso texto={aviso} aoSumir={esconderAviso} />
    </>
  )
}

function FormularioProduto({ fornecedores, aoFechar, aoSalvar }) {
  const [dados, setDados] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const mudar = (campo) => (e) => setDados({ ...dados, [campo]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    const novos = {}
    if (!dados.nome.trim()) novos.nome = 'O nome é obrigatório'
    if (!(Number(dados.preco) > 0)) novos.preco = 'O preço deve ser maior que zero'
    if (dados.estoque === '' || Number(dados.estoque) < 0 || !Number.isInteger(Number(dados.estoque)))
      novos.estoque = 'Informe um estoque inteiro, zero ou mais'
    if (!dados.fornecedorId) novos.fornecedorId = 'O fornecedor é obrigatório'
    setErros(novos)
    if (Object.keys(novos).length) return
    setEnviando(true)
    try {
      await api.post('/produtos', {
        nome: dados.nome.trim(),
        preco: Number(dados.preco),
        estoque: Number(dados.estoque),
        categoria: dados.categoria.trim() || null,
        fornecedorId: Number(dados.fornecedorId),
      })
      await aoSalvar()
    } catch (err) {
      setErro(mensagemDeErro(err))
      setEnviando(false)
    }
  }

  return (
    <Painel titulo="Novo produto" aoFechar={aoFechar}>
      <MensagemErro texto={erro} />
      <form onSubmit={enviar} className="form" noValidate>
        <Campo rotulo="Nome *" erro={erros.nome}>
          <input value={dados.nome} onChange={mudar('nome')} placeholder="Ex.: Café torrado 500 g" autoFocus />
        </Campo>
        <div className="form-duplo">
          <Campo rotulo="Preço (R$) *" erro={erros.preco}>
            <input type="number" min="0" step="0.01" value={dados.preco} onChange={mudar('preco')} placeholder="0,00" inputMode="decimal" />
          </Campo>
          <Campo rotulo="Estoque *" erro={erros.estoque}>
            <input type="number" min="0" step="1" value={dados.estoque} onChange={mudar('estoque')} placeholder="0" inputMode="numeric" />
          </Campo>
        </div>
        <Campo rotulo="Categoria">
          <input value={dados.categoria} onChange={mudar('categoria')} placeholder="Ex.: Alimentos" />
        </Campo>
        <Campo rotulo="Fornecedor *" erro={erros.fornecedorId}>
          <select value={dados.fornecedorId} onChange={mudar('fornecedorId')}>
            <option value="">Selecione um fornecedor</option>
            {fornecedores.map((f) => (
              <option key={f.id} value={f.id}>{f.nome}</option>
            ))}
          </select>
          {fornecedores.length === 0 && (
            <span className="campo-dica">
              Nenhum fornecedor cadastrado. <Link to="/fornecedores">Cadastre um fornecedor</Link> primeiro.
            </span>
          )}
        </Campo>
        <div className="painel-acoes">
          <button type="button" className="botao botao-claro" onClick={aoFechar}>Cancelar</button>
          <button className="botao botao-primario" disabled={enviando}>
            {enviando ? 'Salvando...' : 'Salvar produto'}
          </button>
        </div>
      </form>
    </Painel>
  )
}
