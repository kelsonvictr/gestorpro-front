import axios from 'axios'

const CHAVE_TOKEN = 'gestorpro_token'

export const token = {
  ler: () => localStorage.getItem(CHAVE_TOKEN),
  guardar: (valor) => localStorage.setItem(CHAVE_TOKEN, valor),
  apagar: () => localStorage.removeItem(CHAVE_TOKEN),
}

// Todas as chamadas começam com /api (o Vite e a Vercel repassam para a API)
export const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const valor = token.ler()
  if (valor) config.headers.Authorization = `Bearer ${valor}`
  return config
})

// 401 fora da tela de entrar/criar conta: limpa a sessão e volta para Entrar
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const url = erro.config?.url || ''
    const ehAutenticacao = url.startsWith('/auth/login') || url.startsWith('/auth/registrar')
    if (erro.response?.status === 401 && !ehAutenticacao) {
      token.apagar()
      if (window.location.pathname !== '/entrar') window.location.assign('/entrar')
    }
    return Promise.reject(erro)
  },
)

const FRASES_POR_STATUS = {
  400: 'Confira os dados informados.',
  401: 'Sua sessão expirou. Entre novamente.',
  403: 'Você não tem permissão para fazer isso.',
  404: 'Não encontramos o que você procurou.',
  409: 'Já existe um registro com esses dados.',
}

// Usa o texto da API; se ela não mandar, usa uma frase conforme o status
export function mensagemDeErro(erro, frases = {}) {
  if (!erro.response) return 'Não foi possível falar com o servidor. Tente novamente.'
  const { status, data } = erro.response
  if (data && typeof data === 'object') {
    if (typeof data.mensagem === 'string' && data.mensagem) return data.mensagem
    if (typeof data.message === 'string' && data.message) return data.message
    // erros de validação chegam como { campo: "mensagem" }
    if (data.status === undefined && data.error === undefined) {
      const textos = Object.values(data).filter((v) => typeof v === 'string')
      if (textos.length) return textos.join(' · ')
    }
  }
  if (frases[status]) return frases[status]
  if (FRASES_POR_STATUS[status]) return FRASES_POR_STATUS[status]
  if (status >= 500) return 'O servidor teve um problema. Tente novamente em instantes.'
  return 'Algo deu errado. Tente novamente.'
}
