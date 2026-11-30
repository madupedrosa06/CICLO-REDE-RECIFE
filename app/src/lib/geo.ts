import type { LatLng } from '../types'

const R = 6371000

/** Distância em metros entre dois pontos (fórmula de Haversine). */
export function distancia(a: LatLng, b: LatLng): number {
  const rad = Math.PI / 180
  const dLat = (b[0] - a[0]) * rad
  const dLng = (b[1] - a[1]) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function comprimento(pontos: LatLng[]): number {
  let total = 0
  for (let i = 1; i < pontos.length; i++) total += distancia(pontos[i - 1], pontos[i])
  return total
}

/** Distância aproximada (m) de um ponto até um segmento, numa projeção plana local. */
export function distanciaAoSegmento(p: LatLng, a: LatLng, b: LatLng): number {
  const kx = 111320 * Math.cos((p[0] * Math.PI) / 180)
  const ky = 110540
  const ax = (a[1] - p[1]) * kx, ay = (a[0] - p[0]) * ky
  const bx = (b[1] - p[1]) * kx, by = (b[0] - p[0]) * ky
  const dx = bx - ax, dy = by - ay
  const len = dx * dx + dy * dy
  let t = len === 0 ? 0 : -(ax * dx + ay * dy) / len
  t = Math.max(0, Math.min(1, t))
  const cx = ax + t * dx, cy = ay + t * dy
  return Math.sqrt(cx * cx + cy * cy)
}

export function distanciaALinha(p: LatLng, linha: LatLng[]): number {
  let min = Infinity
  for (let i = 1; i < linha.length; i++) min = Math.min(min, distanciaAoSegmento(p, linha[i - 1], linha[i]))
  return min
}

/**
 * Distância como aparece na tela (RNF04): até 1 km, de 10 em 10 m; acima, de 100 em 100 m.
 * v0.2: o tempo passa a ser calculado com esse mesmo valor, para a conta feita à mão
 * a partir da tela bater com o app (correção do T05).
 */
export function arredondarDistancia(m: number): number {
  return m < 1000 ? Math.round(m / 10) * 10 : Math.round(m / 100) * 100
}

export function formatarDistancia(m: number): string {
  const r = arredondarDistancia(m)
  return r < 1000 ? `${r} m` : `${(r / 1000).toFixed(1).replace('.', ',')} km`
}

/** Minutos estimados (RN09): patinete 12 km/h, a pé 4,5 km/h, arredondado, mínimo 1 min. */
export function minutos(m: number, modo: 'patinete' | 'pe'): number {
  const kmh = modo === 'patinete' ? 12 : 4.5
  // conta em números inteiros (metros × 60 ÷ metros por hora) para 3,3 km ÷ 12 km/h dar 16,5 exato e arredondar para 17,
  // como na conta à mão; com 3,3 / 12 * 60 o computador chega a 16,4999... e arredondava para 16
  return Math.max(1, Math.round((arredondarDistancia(m) * 60) / (kmh * 1000)))
}

/** Quanto, em %, a rota a é maior que a rota b (RN08: o mais seguro pode ter até 60% a mais). */
export function percentualAMais(a: number, b: number): number {
  // usa as distâncias mostradas na tela, para bater com a conta à mão (3,8 km e 3,3 km dão 15%)
  const ra = arredondarDistancia(a), rb = arredondarDistancia(b)
  return rb > 0 ? Math.round(((ra - rb) * 100) / rb) : 0
}
