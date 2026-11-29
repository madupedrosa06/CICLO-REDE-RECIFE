// Cálculo do "melhor caminho seguro" na última milha.
// 1. Pede rotas de bicicleta (patinete anda como bike) ao OSRM público, com alternativas.
// 2. Dá uma nota de segurança para cada rota usando src/data/trechos-seguranca.json.
// 3. Devolve a mais curta e a mais segura. Se a internet/API falhar, usa a rota de reserva.
import trechosJson from '../data/trechos-seguranca.json'
import type { LatLng, Rota, Trecho } from '../types'
import { comprimento, distancia, distanciaALinha } from '../lib/geo'

const trechos = trechosJson.trechos as Trecho[]
const reservas = trechosJson.rotasReserva as { de: string; para: string; curto: LatLng[]; seguro: LatLng[] }[]

const OSRM = 'https://routing.openstreetmap.de/routed-bike/route/v1/bike'
const RAIO_TRECHO = 60 // metros: quão perto a rota precisa passar para "usar" o trecho (v0.2: era 45; as rotas reais passam um pouco fora das coordenadas aproximadas)

/** Nota da rota: soma de cada pedaço × peso do trecho mais influente por perto. */
export function avaliar(pontos: LatLng[], simulada = false): Rota {
  let pontuacao = 0, metrosSeguros = 0, metrosPerigosos = 0
  const avisos = new Set<string>()
  for (let i = 1; i < pontos.length; i++) {
    const a = pontos[i - 1], b = pontos[i]
    const meio: LatLng = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const perto = trechos.filter(t => distanciaALinha(meio, t.pontos) <= RAIO_TRECHO)
    // trecho perigoso domina; senão vale o melhor trecho seguro
    const perigoso = perto.filter(t => t.peso > 1).sort((x, y) => y.peso - x.peso)[0]
    const bom = perto.filter(t => t.peso <= 1).sort((x, y) => x.peso - y.peso)[0]
    const escolhido = perigoso ?? bom
    const d = distancia(a, b)
    pontuacao += d * (escolhido?.peso ?? 1)
    if (perigoso) metrosPerigosos += d
    else if (bom) metrosSeguros += d
    perto.forEach(t => t.aviso && avisos.add(t.aviso))
  }
  return { pontos, distancia: comprimento(pontos), pontuacao, metrosSeguros, metrosPerigosos, avisos: [...avisos], simulada }
}

async function pedirOsrm(de: LatLng, para: LatLng, vias: LatLng[] = []): Promise<LatLng[][]> {
  const coords = [de, ...vias, para].map(p => `${p[1]},${p[0]}`).join(';')
  const url = `${OSRM}/${coords}?alternatives=${vias.length ? 'false' : '3'}&overview=full&geometries=geojson`
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), 6000)
  try {
    const r = await fetch(url, { signal: ctrl.signal })
    if (!r.ok) throw new Error('OSRM ' + r.status)
    const j = await r.json()
    return (j.routes ?? []).map((rt: { geometry: { coordinates: [number, number][] } }) =>
      rt.geometry.coordinates.map(([lng, lat]) => [lat, lng] as LatLng))
  } finally { clearTimeout(t) }
}

/**
 * Pontos de passagem pelos trechos seguros, para forçar alternativas mais seguras.
 * v0.2: antes só aceitava trechos a menos de 80% da distância em linha reta das duas pontas.
 * Na prática quase nenhum trecho passava no filtro (ex.: Joana Bezerra até a Rua Imperial),
 * o app pedia só uma rota e o Mais curto saía sempre igual ao Mais seguro.
 * Agora escolhe os trechos com o menor desvio (ida até o trecho + trecho até o destino − reta),
 * aceitando desvio de até a própria distância em linha reta mais 500 m. Cada alternativa passa
 * pelos pontos do trecho, na ordem de quem sai da origem, para a rota seguir o trecho seguro inteiro.
 */
export function viasSeguras(de: LatLng, para: LatLng): LatLng[][] {
  const reta = distancia(de, para)
  return trechos
    .filter(t => t.peso < 1)
    .map(t => {
      const meio = t.pontos[Math.floor(t.pontos.length / 2)]
      const pontos = distancia(de, t.pontos[0]) <= distancia(de, t.pontos[t.pontos.length - 1]) ? t.pontos : [...t.pontos].reverse()
      return { meio, pontos, desvio: distancia(de, meio) + distancia(meio, para) - reta }
    })
    .filter(v => v.desvio <= reta + 500 && distancia(de, v.meio) > 30 && distancia(para, v.meio) > 30)
    .sort((a, b) => a.desvio - b.desvio)
    .slice(0, 3)
    .map(v => v.pontos.filter(p => distancia(p, de) > 30 && distancia(p, para) > 30))
    .filter(v => v.length > 0)
}

export interface ResultadoRotas { curta: Rota; segura: Rota }

/**
 * RN08 (v0.2): o Mais curto é a rota de menor distância. O Mais seguro, entre as rotas com até 60% a mais
 * que a curta (inclusive), é a que passa menos metros por trechos perigosos; empatando, a que passa mais
 * metros por trechos seguros; empatando de novo, a de menor nota (RN07).
 * Antes a escolha era só pela nota, e como rua sem informação vale 1, quase sempre ganhava a mais curta.
 */
export function escolher(rotas: Rota[]): ResultadoRotas {
  const curta = [...rotas].sort((a, b) => a.distancia - b.distancia)[0]
  const segura = rotas
    .filter(r => r.distancia <= curta.distancia * 1.6)
    .sort((a, b) => (a.metrosPerigosos - b.metrosPerigosos) || (b.metrosSeguros - a.metrosSeguros) || (a.pontuacao - b.pontuacao))[0]
  return { curta, segura }
}

export async function calcularRotas(de: LatLng, para: LatLng, ids?: { de: string; para: string }): Promise<ResultadoRotas> {
  try {
    const candidatas = await pedirOsrm(de, para)
    const extras = await Promise.allSettled(viasSeguras(de, para).map(vias => pedirOsrm(de, para, vias)))
    extras.forEach(r => { if (r.status === 'fulfilled') candidatas.push(...r.value) })
    if (!candidatas.length) throw new Error('sem rotas')
    return escolher(candidatas.map(p => avaliar(p)))
  } catch {
    const reserva = ids && reservas.find(r => r.de === ids.de && r.para === ids.para)
    if (reserva) return { curta: avaliar(reserva.curto, true), segura: avaliar(reserva.seguro, true) }
    // Sem o serviço de rotas: a curta é a linha reta e a segura passa pelo trecho seguro de menor desvio,
    // respeitando o limite de 60% a mais (RN08). Assim o Mais seguro não sai igual ao Mais curto.
    const reta = avaliar([de, para], true)
    return escolher([reta, ...viasSeguras(de, para).map(vias => avaliar([de, ...vias, para], true))])
  }
}

/** Busca de endereço no Recife (Nominatim / OpenStreetMap). */
export async function buscarEndereco(texto: string): Promise<{ nome: string; ponto: LatLng }[]> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=br&viewbox=-35.02,-7.93,-34.85,-8.16&bounded=1&q=${encodeURIComponent(texto + ', Recife')}`
  const r = await fetch(url, { headers: { 'Accept-Language': 'pt-BR' } })
  if (!r.ok) return []
  const j: { display_name: string; lat: string; lon: string }[] = await r.json()
  return j.map(x => ({ nome: x.display_name.split(',').slice(0, 3).join(','), ponto: [Number(x.lat), Number(x.lon)] as LatLng }))
}
