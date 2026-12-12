// Ícones em SVG de traço fino, desenhados aqui mesmo
function Icone({ tamanho = 20, children }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const IconeCaixa = (p) => (
  <Icone {...p}>
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
  </Icone>
)
export const IconeCaminhao = (p) => (
  <Icone {...p}>
    <path d="M3 6h11v10H3z" />
    <path d="M14 10h4l3 3v3h-7" />
    <circle cx="7.5" cy="17.5" r="1.8" />
    <circle cx="17.5" cy="17.5" r="1.8" />
  </Icone>
)
export const IconeSair = (p) => (
  <Icone {...p}>
    <path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5" />
    <path d="M15 8l4 4-4 4M19 12H9" />
  </Icone>
)
export const IconeBusca = (p) => (
  <Icone {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4-4" />
  </Icone>
)
export const IconeMais = (p) => (
  <Icone {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icone>
)
export const IconeFechar = (p) => (
  <Icone {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icone>
)
export const IconeCheck = (p) => (
  <Icone {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icone>
)
export const IconeAlerta = (p) => (
  <Icone {...p}>
    <path d="M12 4l9 16H3z" />
    <path d="M12 10v4M12 17.2v.1" />
  </Icone>
)
export const IconeCarteira = (p) => (
  <Icone {...p}>
    <path d="M4 7a2 2 0 012-2h11v3" />
    <path d="M4 7v10a2 2 0 002 2h13a1 1 0 001-1V9a1 1 0 00-1-1H6a2 2 0 01-2-1z" />
    <circle cx="16" cy="13.5" r="1.1" />
  </Icone>
)
export const IconeLixeira = (p) => (
  <Icone {...p}>
    <path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5" />
  </Icone>
)
export const IconeTelefone = (p) => (
  <Icone {...p}>
    <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 005.7 5.7L16 13l4 1.5v3a2 2 0 01-2 2A14 14 0 014.5 6a2 2 0 012-2z" />
  </Icone>
)
export const IconeEscudo = (p) => (
  <Icone {...p}>
    <path d="M12 3l7 3v5.5c0 4.2-2.9 7.6-7 9.5-4.1-1.9-7-5.3-7-9.5V6z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </Icone>
)
export const IconeGrafico = (p) => (
  <Icone {...p}>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 15l3.5-4 3 2.5L19 8" />
  </Icone>
)
export const IconeOrganizar = (p) => (
  <Icone {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <path d="M13 16.5h7M16.5 13v7" />
  </Icone>
)
export const IconeMarca = ({ tamanho = 20 }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
  </svg>
)
