// Silhueta dos sobrados coloridos do Recife Antigo e da Ponte Maurício de Nassau.
// O desenho se repete na largura toda; na tela larga aparecem mais casas, sem esticar.
const CASAS = [
  { w: 46, h: 62, c: '#D9A13B' }, { w: 40, h: 74, c: '#D9707E' },
  { w: 50, h: 58, c: '#4FA3A0' }, { w: 38, h: 80, c: '#2C5DA8' },
  { w: 48, h: 66, c: '#B5532F' }, { w: 42, h: 72, c: '#D9A13B' },
  { w: 46, h: 60, c: '#D9707E' }
]
const LARGURA_BLOCO = 480 // 310 de casas + 170 de ponte
const BLOCOS = 4

export function Sobrados({ className = '', corPonte = '#1F4E8C' }: { className?: string; corPonte?: string }) {
  const partes = []
  for (let b = 0; b < BLOCOS; b++) {
    const base = b * LARGURA_BLOCO
    let x = base
    for (let i = 0; i < CASAS.length; i++) {
      const k = CASAS[(i + b * 3) % CASAS.length]
      partes.push(
        <g key={`${b}-${i}`}>
          <path d={`M${x} 96 V${96 - k.h + 10} Q${x + k.w / 2} ${96 - k.h - 6} ${x + k.w} ${96 - k.h + 10} V96 Z`} fill={k.c} />
          <rect x={x + 3} y={96 - k.h + 8} width={k.w - 6} height="3" fill="#FBF5E9" opacity=".8" />
          {[0, 1].map(r => [0, 1].map(col => (
            <rect key={`${r}${col}`} x={x + 8 + col * (k.w - 24)} y={96 - k.h + 18 + r * 22} width="8" height="13" rx="4" fill="#FBF5E9" opacity=".9" />
          )))}
        </g>
      )
      x += k.w
    }
    // Ponte Maurício de Nassau
    const p0 = base + 310
    partes.push(
      <g key={`ponte-${b}`} stroke={corPonte} fill="none">
        <path d={`M${p0} 80 H${p0 + 170}`} strokeWidth="4" />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M${p0 + 8 + i * 42} 96 Q${p0 + 29 + i * 42} 70 ${p0 + 50 + i * 42} 96`} strokeWidth="4" />)}
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x={p0 + 4 + i * 42} y="62" width="4" height="18" fill={corPonte} stroke="none" />)}
      </g>
    )
  }
  return (
    <svg viewBox={`0 0 ${LARGURA_BLOCO * BLOCOS} 96`} className={className} aria-hidden="true" preserveAspectRatio="xMinYMax slice">
      {partes}
    </svg>
  )
}

/** Ícone de estação: fachada de sobrado. */
export function FachadaSvg({ cor = '#1F4E8C', tamanho = 36 }: { cor?: string; tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 44" aria-hidden="true">
      <path d="M4 42 V14 Q20 0 36 14 V42 Z" fill={cor} stroke="#FBF5E9" strokeWidth="2.5" />
      <rect x="10" y="17" width="6" height="9" rx="3" fill="#FBF5E9" />
      <rect x="24" y="17" width="6" height="9" rx="3" fill="#FBF5E9" />
      <rect x="16" y="29" width="8" height="13" rx="4" fill="#FBF5E9" />
    </svg>
  )
}
