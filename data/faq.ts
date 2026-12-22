import { MODULES } from './curriculum'
import { buildChord, notesEs, CIRCLE, SHARP_ORDER, FLAT_ORDER, type ChordTypeId } from '@/lib/music'

export type Faq = { id: string; level: number; q: string; a: string }

// ARREGLADO: antes usaba m.topics y t.text (viejo). Ahora usa m.concepts y t.what (nuevo)
const topicFaqs: Faq[] = MODULES.flatMap((m) =>
  (m.concepts ?? []).map((t: any, i: number) => ({
    id: `t-${m.id}-${i}`,
    level: m.level,
    q: `¿Qué es "${t.title}"?`,
    a: `${t.what} Ejemplo: ${t.example} Cómo emplearlo: ${t.howToUse}`,
  })),
)

const chordFaq = (level: number, t: ChordTypeId, roots: number[]): Faq[] =>
  roots.map((pc) => {
    const c = buildChord(pc, t)
    return {
      id: `c-${c.id}`,
      level,
      q: `¿Qué notas tiene ${c.symbol}?`,
      a: `${c.symbol} = ${notesEs(c.notes)} (${c.notes.map((n) => n.en).join('-')}). ${c.type.description}`,
    }
  })

const ALL = Array.from({ length: 12 }, (_, i) => i)
const SIX = [0, 2, 4, 5, 7, 9]

const keyFaqs: Faq[] = CIRCLE.map((k) => {
  const list = (k.type === '#' ? SHARP_ORDER : FLAT_ORDER).slice(0, k.sig)
  const word = k.type === '#' ? 'sostenido' : 'bemol'
  const plural = k.sig === 1 ? word : k.type === '#' ? 'sostenidos' : 'bemoles'
  return {
    id: `k-${k.pc}`,
    level: 4,
    q: `¿Cuántas alteraciones tiene el tono de ${k.label}?`,
    a: k.sig === 0 ? 'Do mayor no tiene sostenidos ni bemoles: solo teclas blancas.' : `${k.sig} ${plural}: ${list.join(', ')}.${'note' in k && k.note ? ' ' + k.note + '.' : ''}`,
  }
})

const general: [number, string, string][] = [
  [1, '¿Necesito saber leer partitura para aprender?', 'No. Con acordes y cifrado puedes tocar canciones desde el primer día.'],
  [1, '¿Cuánto debo practicar al día?', 'De 15 a 30 minutos diarios es mejor que 3 horas un solo día.'],
  [1, '¿Qué piano me compro para empezar?', 'Un digital de 61 o 88 teclas sensibles al toque, con entrada de pedal.'],
  [1, '¿Cuántas teclas tiene un piano completo?', '88 teclas: 52 blancas y 36 negras.'],
  [1, '¿Es tarde para aprender de adulto?', 'Nunca. Los adultos avanzan rápido porque entienden la teoría.'],
  [1, '¿Por qué me duelen las manos?', 'Tensión. Relaja muñecas y hombros, y descansa cada 20 minutos.'],
  [1, '¿Necesito pedal?', 'Ayuda mucho. Un pedal de sustain básico basta para empezar.'],
  [2, '¿Qué es el cifrado?', 'Escribir notas y acordes con letras: C D E F G A B.'],
  [2, '¿Por qué hay dos nombres para una tecla negra?', 'Depende de si subes (#) o bajas (b) desde la blanca vecina.'],
  [2, '¿Cómo saco el tono de una canción?', 'Busca la nota donde la canción "descansa" al final; ese suele ser el tono.'],
  [2, '¿Qué es un compás?', 'Un grupo de tiempos, casi siempre 4. Se cuenta 1-2-3-4.'],
  [2, '¿Qué es BPM?', 'Pulsos por minuto: la velocidad de la canción.'],
  [2, '¿Para qué sirve el metrónomo?', 'Para tocar a tiempo sin acelerar ni frenar.'],
  [3, '¿Qué app uso para grabarme?', 'La grabadora de voz o la cámara de tu celular es suficiente.'],
  [3, '¿Cómo saco acordes de oído?', 'Escucha el bajo, encuentra esa nota y prueba mayor o menor encima.'],
  [3, '¿Cuándo uso maj7 en vez de mayor?', 'Cuando quieres un sonido suave y moderno, en baladas o pop.'],
  [3, '¿Cómo toco con una banda?', 'Deja el bajo al bajista y toca acordes en el registro medio.'],
  [3, '¿Cuándo uso sus4?', 'Antes de resolver al acorde mayor, por ejemplo al entrar al coro.'],
  [4, '¿Cómo transporto una canción?', 'Piensa en números (1-5-6-4) y aplícalos al nuevo tono.'],
  [4, '¿Qué es un tritono?', 'Una distancia de 6 semitonos, como Si-Fa. Es la tensión del acorde 7.'],
  [4, '¿Cómo me preparo para tocar en vivo?', 'Toca la canción completa sin parar varias veces y ten un final listo.'],
  [4, '¿Qué hago si el cantante cambia el tono?', 'Muévete en el círculo: un paso a la derecha sube, a la izquierda baja.'],
]

const generalFaqs: Faq[] = general.map(([level, q, a], i) => ({ id: `g-${i}`, level, q, a }))

export const FAQS: Faq[] = [
  ...topicFaqs,
  ...chordFaq(1, 'mayor', ALL),
  ...chordFaq(1, 'menor', ALL),
  ...chordFaq(2, '7', ALL),
  ...chordFaq(2, 'maj7', ALL),
  ...chordFaq(2, 'dim', SIX),
  ...chordFaq(2, 'aug', SIX),
  ...chordFaq(2, 'sus4', SIX),
  ...chordFaq(3, 'm7', ALL),
  ...chordFaq(3, 'sus2', SIX),
  ...chordFaq(3, 'add9', ALL),
  ...chordFaq(3, '9', SIX),
  ...chordFaq(4, '11', SIX),
  ...chordFaq(4, '13', SIX),
  ...keyFaqs,
  ...generalFaqs,
].slice(0, 300)
