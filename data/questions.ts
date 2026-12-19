import { MODULES } from './curriculum'
import { buildChord, buildScale, notesEs, rootSymbol, SHARP_ES, FLAT_ES, type ChordTypeId } from '@/lib/music'

export type Question = {
  id: string
  level: number
  module: number
  q: string
  options: string[]
  answer: number
  why: string
}

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const rand = rng(42)

export function shuffle<T>(arr: T[], r: () => number = Math.random) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type Draft = { q: string; correct: string; wrong: string[]; why: string }

function mk(q: string, correct: string, wrong: string[], why: string): Draft {
  return { q, correct, wrong, why }
}

const chordNotes = (pc: number, t: ChordTypeId) => notesEs(buildChord(pc, t).notes)
const sym = (pc: number, t: ChordTypeId) => buildChord(pc, t).symbol

function chordQ(pc: number, t: ChordTypeId, why: string): Draft {
  const correct = chordNotes(pc, t)
  const pool: [number, ChordTypeId][] = [
    [pc, t === 'mayor' ? 'menor' : 'mayor'],
    [(pc + 2) % 12, t],
    [(pc + 5) % 12, t],
    [pc, t === 'sus4' ? 'sus2' : 'sus4'],
    [(pc + 7) % 12, t],
  ]
  const wrong = pool.map(([p, ty]) => chordNotes(p, ty)).filter((w) => w !== correct)
  return mk(`¿Qué notas tiene ${sym(pc, t)}?`, correct, wrong, why.replace('%', `${sym(pc, t)} es ${correct}`))
}

const NAT = [0, 2, 4, 5, 7, 9, 11]
const MAJ_KEYS = [0, 7, 2, 9, 4, 5, 10]

function degreeChord(key: number, deg: number) {
  const offsets = [0, 2, 4, 5, 7, 9]
  const types: ChordTypeId[] = ['mayor', 'menor', 'menor', 'mayor', 'mayor', 'menor']
  return sym((key + offsets[deg - 1]) % 12, types[deg - 1])
}

const THEORY: Record<number, Draft[]> = {
  1: [
    mk('¿Qué nota está justo antes del grupo de 2 negras?', 'Do', ['Fa', 'Mi', 'Sol'], 'El Do vive antes de las 2 negras.'),
    mk('¿Qué nota está justo antes del grupo de 3 negras?', 'Fa', ['Do', 'Si', 'La'], 'El Fa vive antes de las 3 negras.'),
    mk('¿Cuántas notas naturales hay?', '7', ['5', '8', '12'], 'Son 7: Do Re Mi Fa Sol La Si.'),
    mk('¿Cuántas teclas tiene una octava contando blancas y negras?', '12', ['7', '8', '10'], 'Una octava tiene 7 blancas y 5 negras: 12.'),
    mk('¿Qué hace el sostenido (#)?', 'Sube medio tono', ['Baja medio tono', 'Sube un tono', 'Alarga la nota'], 'El # sube la nota medio tono.'),
    mk('¿Qué hace el bemol (b)?', 'Baja medio tono', ['Sube medio tono', 'Baja un tono', 'Silencia la nota'], 'El b baja la nota medio tono.'),
    mk('¿Qué nota sigue después de Si?', 'Do', ['La', 'Re', 'Mi'], 'Después de Si vuelve a empezar Do.'),
    mk('¿Dónde están las notas graves?', 'A la izquierda', ['A la derecha', 'En el centro', 'En las negras'], 'Los graves están a la izquierda del teclado.'),
    ...[1, 3, 6, 8, 10].map((pc) =>
      mk(`¿Qué otro nombre tiene ${SHARP_ES[pc]}?`, FLAT_ES[pc], [FLAT_ES[(pc + 2) % 12] || 'Mib', SHARP_ES[(pc + 1) % 12], FLAT_ES[(pc + 10) % 12]].filter((x) => x !== FLAT_ES[pc]), `Una negra tiene dos nombres: ${SHARP_ES[pc]} = ${FLAT_ES[pc]}.`),
    ),
  ],
  2: [
    ...['pulgar', 'índice', 'medio', 'anular', 'meñique'].map((d, i, all) =>
      mk(`¿Qué dedo es el número ${i + 1}?`, d, all.filter((x) => x !== d).slice(0, 3), `Dedo ${i + 1} = ${d}, igual en ambas manos.`),
    ),
    mk('¿Qué dedo pasa por debajo en una escala?', 'El pulgar (1)', ['El meñique (5)', 'El medio (3)', 'El índice (2)'], 'El pulgar pasa por debajo para seguir la escala.'),
    mk('¿Cómo deben estar los dedos al tocar?', 'Curvos, como tomando una pelota', ['Planos y rectos', 'Tensos y duros', 'Con la uña'], 'Dedos curvos dan control y buen sonido.'),
    mk('¿Qué mano suele tocar el bajo?', 'La izquierda', ['La derecha', 'Ninguna', 'Las dos siempre'], 'La izquierda toca el bajo.'),
    mk('En la mano izquierda, ¿qué dedo es el 1?', 'El pulgar', ['El meñique', 'El índice', 'El anular'], 'En las dos manos el 1 es el pulgar.'),
    mk('¿Qué dedos tocan una octava en la izquierda?', 'Meñique y pulgar (5 y 1)', ['Índice y medio', 'Pulgar e índice', 'Medio y anular'], 'Octava: meñique y pulgar, misma nota.'),
  ],
  3: [
    ...['C', 'D', 'E', 'F', 'G', 'A', 'B'].map((l, i) =>
      mk(`En cifrado, ¿qué nota es ${l}?`, ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'][i], ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].filter((_, j) => j !== i).slice(i % 3, (i % 3) + 3), `${l} = ${['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'][i]} en cifrado americano.`),
    ),
    mk('¿Cuántos semitonos hay de Do a Mi?', '4', ['3', '2', '5'], 'Do-Do#-Re-Re#-Mi: son 4 semitonos (3ra mayor).'),
    mk('¿Cuántos semitonos hay de Do a Sol?', '7', ['5', '6', '8'], 'Do a Sol son 7 semitonos (5ta justa).'),
    mk('¿Cuántos semitonos hay de Mi a Fa?', '1', ['2', '0', '3'], 'Mi-Fa no tiene negra en medio: 1 semitono.'),
    mk('¿Cuántos semitonos hay de La a Do?', '3', ['4', '2', '5'], 'La-La#-Si-Do: 3 semitonos (3ra menor).'),
    mk('¿Cuál es la fórmula de la escala mayor?', 'T-T-S-T-T-T-S', ['T-S-T-T-S-T-T', 'T-T-T-S-T-T-S', 'S-T-T-T-S-T-T'], 'La escala mayor es T-T-S-T-T-T-S.'),
    mk('¿Un tono equivale a cuántos semitonos?', '2', ['1', '3', '4'], 'Un tono son 2 semitonos.'),
  ],
  4: [
    ...NAT.map((pc) => chordQ(pc, 'mayor', '% porque es mayor (4+3).')),
    ...NAT.map((pc) => chordQ(pc, 'menor', '% porque es menor (3+4).')),
    mk('¿Qué cambia entre C y Cm?', 'La nota del medio baja medio tono', ['La nota de abajo sube', 'Se agrega una nota', 'Todo el acorde baja'], 'Mayor a menor: baja la 3ra un semitono.'),
    mk('¿Cuántas notas tiene un acorde básico?', '3', ['2', '4', '5'], 'Una tríada tiene 3 notas.'),
    mk('¿Qué regla forma un acorde mayor?', '4+3 semitonos', ['3+4 semitonos', '3+3 semitonos', '4+4 semitonos'], 'Mayor: 4 semitonos y luego 3.'),
  ],
  5: [
    mk('¿Qué hace el metrónomo?', 'Marca el pulso exacto', ['Toca la canción', 'Cambia los acordes', 'Apaga el piano'], 'El metrónomo te corrige si te aceleras o atrasas.'),
    mk('¿Cuánto dura una corchea?', 'Medio tiempo', ['1 tiempo', '2 tiempos', '4 tiempos'], 'En un tiempo caben 2 corcheas.'),
    mk('¿Qué es acentuar?', 'Tocar algunos golpes más fuerte', ['Tocar todo igual', 'Tocar suave siempre', 'No tocar'], 'Acentuar el 2 y el 4 le da groove.'),
    mk('¿Qué es la síncopa?', 'Acentuar entre los tiempos, donde no se espera', ['Tocar todo en el tiempo', 'Tocar lento', 'Tocar sin ritmo'], 'Síncopa es lo que hace que suene a pop y latin.'),
    mk('¿Qué es el tresillo?', '3 notas en el tiempo de 2', ['2 notas en tiempo de 3', '1 nota larga', 'Un acorde'], 'Tresillo suena a swing y balada con feeling.'),
    mk('¿Cuál es el error más común en ritmo?', 'Acelerarse', ['Tocar lento', 'Contar en voz alta', 'Usar metrónomo'], 'Casi todos se aceleran sin darse cuenta.'),
    mk('¿Por qué contar en voz alta?', 'Te obliga a estar a tiempo', ['Para cansarte', 'Para sonar fuerte', 'No sirve'], 'Si no cuentas, te pierdes.'),
    mk('¿Qué es el silencio en música?', 'También es música, da respiro', ['Un error', 'No tocar nunca', 'Un acorde'], 'El silencio hace que lo siguiente suene más fuerte.'),
  ],
  6: [
    mk('¿Qué toca la izquierda al acompañar?', 'El bajo, la raíz', ['La melodía', 'Nada', 'El pedal'], 'Sin bajo, el acompañamiento suena vacío.'),
    mk('¿Qué es un arpegio?', 'Tocar las notas del acorde una por una', ['Tocar muy fuerte', 'Tocar sin pedal', 'Tocar dos acordes juntos'], 'Arpegio = acorde desarmado.'),
    mk('¿Cuándo se cambia el pedal?', 'Al tocar el acorde nuevo: suelta y pisa', ['Nunca', 'Antes de tocar', 'Solo al final'], 'Toca el acorde nuevo, suelta y vuelve a pisar.'),
    mk('¿Qué es una intro?', 'Lo que tocas antes de que entre la voz', ['El final', 'Un acorde', 'El pedal'], 'La intro prepara el ambiente y dice el tono.'),
    mk('¿Cómo debe ser un final?', 'Claro, dejando sonar el último acorde', ['Cortado de golpe', 'Sin acorde', 'Muy rápido'], 'Deja sonar el último acorde, no lo cortes.'),
    mk('¿Qué es tocar octavas en la izquierda?', 'Tocar la raíz en octava con 5 y 1', ['Tocar una sola nota', 'Tocar con la derecha', 'No tocar'], 'Da sonido lleno sin tocar más notas.'),
    mk('¿Cómo debe sonar el acompañamiento?', 'Más suave que la voz', ['Más fuerte que la voz', 'Igual que la voz', 'Sin ritmo'], 'Si tapas la voz, no estás acompañando.'),
    mk('¿Qué es dinámica suave y fuerte?', 'Verso suave, coro fuerte', ['Todo igual', 'Todo fuerte', 'Todo suave'], 'Las dinámicas le dan vida a la canción.'),
  ],
  7: [
    ...[0, 5, 7, 2].map((pc) => chordQ(pc, 'maj7', '% porque maj7 agrega la 7ma mayor.')),
    ...[0, 7, 2, 9].map((pc) => chordQ(pc, 'sus4', '% porque sus4 cambia la 3ra por la 4ta.')),
    ...[11, 2, 4].map((pc) => chordQ(pc, 'dim', '% porque son dos terceras menores.')),
    ...[0, 5, 7].map((pc) => chordQ(pc, 'aug', '% porque son dos terceras mayores.')),
    mk('¿Qué significa C/G?', 'Acorde C con Sol en el bajo', ['Acorde C y luego G', 'C menor con Sol', 'Mitad de C'], 'La nota después de la barra es el bajo.'),
    mk('¿Cuál es la 1ra inversión de C?', 'Mi - Sol - Do', ['Sol - Do - Mi', 'Do - Mi - Sol', 'Do - Sol - Mi'], 'La 1ra inversión empieza en la 3ra: Mi-Sol-Do.'),
    mk('¿Qué es una tríada?', 'Acorde de 3 notas: raíz, 3ra y 5ta', ['Acorde de 2 notas', 'Un ritmo', 'Una escala'], 'Es la base de todos los acordes.'),
    mk('¿Para qué sirven las inversiones?', 'Para no saltar con la mano', ['Para cambiar de canción', 'Para tocar más fuerte', 'Para afinar'], 'Usas la inversión más cercana.'),
  ],
  8: [
    ...[7, 2, 5, 9].map((pc) => {
      const c = notesEs(buildScale(pc, 'mayor').notes.slice(0, 7))
      const w = [notesEs(buildScale(pc, 'menor').notes.slice(0, 7)), notesEs(buildScale((pc + 7) % 12, 'mayor').notes.slice(0, 7)), notesEs(buildScale(pc, 'armonica').notes.slice(0, 7))]
      return mk(`¿Cuál es la escala mayor de ${SHARP_ES[pc]}?`, c, w, `${SHARP_ES[pc]} mayor sigue T-T-S-T-T-T-S: ${c}.`)
    }),
    ...[0, 7, 2].map((pc) => {
      const c = notesEs(buildScale(pc, 'pentatonica').notes.slice(0, 5))
      const w = [notesEs(buildScale((pc + 5) % 12, 'pentatonica').notes.slice(0, 5)), notesEs(buildScale(pc, 'mayor').notes.slice(0, 5)), notesEs(buildScale((pc + 2) % 12, 'pentatonica').notes.slice(0, 5))]
      return mk(`¿Cuál es la pentatónica de ${SHARP_ES[pc]}?`, c, w, `Pentatónica = mayor sin 4ta ni 7ma: ${c}.`)
    }),
    mk('¿Cuál es el relativo menor de Do mayor?', 'La menor', ['Mi menor', 'Re menor', 'Do menor'], 'Do mayor y La menor comparten notas.'),
    mk('¿Cuál es el relativo menor de Sol mayor?', 'Mi menor', ['La menor', 'Si menor', 'Sol menor'], 'Bajas 3 semitonos desde Sol: Mi menor.'),
    mk('¿Qué nota cambia en la menor armónica de La?', 'Sol sube a Sol#', ['Fa sube a Fa#', 'Do baja a Si', 'Mi baja a Mib'], 'La armónica sube la 7ma: Sol#.'),
    mk('¿Cuántas notas tiene la pentatónica?', '5', ['7', '6', '4'], 'Penta = 5 notas.'),
  ],
  9: [
    ...[0, 7, 2, 5, 9].flatMap((key) =>
      [4, 5].map((deg) => {
        const c = degreeChord(key, deg)
        const w = [1, 2, 3, 6].filter((d) => d !== deg).map((d) => degreeChord(key, d)).slice(0, 3)
        return mk(`En ${SHARP_ES[key]} mayor, ¿cuál es el acorde ${deg}?`, c, w, `En ${SHARP_ES[key]}: 1=${degreeChord(key, 1)}, 4=${degreeChord(key, 4)}, 5=${degreeChord(key, 5)}.`)
      }),
    ),
    mk('¿Qué cadencia es G-C?', 'Perfecta (5-1)', ['Amén (4-1)', 'Rota', 'Ninguna'], 'G-C es 5-1: cadencia perfecta.'),
    mk('¿Qué cadencia es F-C?', 'Amén (4-1)', ['Perfecta (5-1)', 'Jazz', 'Rota'], 'F-C es 4-1: cadencia plagal o Amén.'),
    mk('¿Qué progresión es típica del pop?', '1-5-6-4', ['2-5-1', '1-1-1-1', '7-3-6'], 'El pop usa mucho 1-5-6-4.'),
    mk('¿Por qué aprender con números?', 'Para tocar en cualquier tono', ['Para memorizar letras', 'Para no tocar', 'Para sonar fuerte'], 'Con números puedes cambiar de tono sin pensar en letras.'),
  ],
  10: [
    ...MAJ_KEYS.map((key) => {
      const c = [1, 5, 1].map((d) => degreeChord(key, d)).join(' - ')
      const w = [[1, 4, 1], [1, 6, 1], [4, 5, 6]].map((ds) => ds.map((d) => degreeChord(key, d)).join(' - '))
      return mk(`¿Cuál es el final pro (1-5-1) en ${SHARP_ES[key]}?`, c, w, `Final pro en ${SHARP_ES[key]}: ${c}.`)
    }),
    mk('¿Qué toca normalmente la mano izquierda al acompañar?', 'El bajo', ['La melodía', 'Nada', 'Adornos'], 'La izquierda toca el bajo.'),
    mk('¿Qué es un relleno?', 'Notas en las pausas de la voz', ['Notas encima de la voz', 'Un acorde fuerte', 'Un error'], 'Nunca encima de la voz, solo en los huecos.'),
    mk('¿Cuál es el error al acompañar?', 'Tapar al cantante', ['Tocar suave', 'Escuchar', 'Usar pedal'], 'Tu trabajo es que el cantante suene bien.'),
  ],
  11: [
    mk('¿Qué es el oído musical?', 'Reconocer notas y acordes solo escuchando', ['Un don con el que se nace', 'Tocar rápido', 'Leer partitura'], 'No es un don, se entrena con práctica diaria.'),
    mk('¿Cómo suena un mayor?', 'Alegre', ['Triste', 'Sin sonido', 'Igual que menor'], 'Mayor alegre, menor triste.'),
    mk('¿Cómo suena un menor?', 'Triste', ['Alegre', 'Sin sonido', 'Igual que mayor'], 'Menor suena triste.'),
    mk('¿Por qué cantar lo que tocas?', 'Entrena tu oído y memoria', ['Para sonar fuerte', 'Para no tocar', 'No sirve'], 'Si puedes cantarlo, puedes tocarlo.'),
    mk('¿Qué es transcribir?', 'Escuchar una melodía y tocarla', ['Escribir sin escuchar', 'Tocar sin escuchar', 'Copiar'], 'Empieza con melodías de 3 notas.'),
    mk('¿Cuánto practicar oído al día?', '5 minutos todos los días', ['1 hora una vez al mes', 'Nunca', 'Solo en examen'], '5 minutos al día valen más que 1 hora a la semana.'),
    mk('¿Qué te dice el bajo?', 'En qué acorde estás', ['Nada', 'El ritmo', 'El pedal'], 'Si escuchas el bajo, sabes el acorde.'),
    mk('¿Cuál es el error al entrenar oído?', 'Adivinar sin escuchar', ['Escuchar 3 veces', 'Cantar', 'Practicar diario'], 'No adivines, escucha con calma.'),
  ],
  12: [
    ...[0, 7, 2].map((pc) => chordQ(pc, 'sus2', '% porque sus2 cambia la 3ra por la 2da.')),
    ...[0, 5, 7].map((pc) => chordQ(pc, 'add9', '% porque add9 agrega la 9na.')),
    ...[9, 2, 4].map((pc) => chordQ(pc, 'm7', '% porque m7 es menor con 7ma menor.')),
    ...[0, 7].map((pc) => chordQ(pc, '9', '% porque el 9 suma 7ma menor y 9na.')),
    mk('¿Qué son las tensiones?', 'Notas extra 9, 11, 13 que dan color', ['Acordes sin color', 'Ritmos', 'Pedales'], 'No cambian el acorde, solo lo decoran.'),
    mk('¿Cuál es el error con acordes modernos?', 'Usar muchos colores sin sentido', ['Usar uno por frase', 'Usar voicings', 'Usar sus'], 'Menos es más, un color por frase.'),
  ],
  13: [
    ...[0, 5, 7, 2, 9].map((pc) => {
      const ch = buildChord(pc, pc === 2 || pc === 9 ? 'menor' : 'mayor')
      const n = ch.notes.map((x) => x.es)
      const c = [n[1], n[2], n[0]].join(' - ')
      return mk(`¿Cuál es la 1ra inversión de ${ch.symbol}?`, c, [[n[2], n[0], n[1]].join(' - '), n.join(' - '), [n[0], n[2], n[1]].join(' - ')], `1ra inversión: empieza en la 3ra, ${c}.`)
    }),
    ...[0, 5, 7].map((pc) => {
      const n = buildChord(pc, 'mayor').notes.map((x) => x.es)
      const c = [n[2], n[0], n[1]].join(' - ')
      return mk(`¿Cuál es la 2da inversión de ${rootSymbol(pc)}?`, c, [[n[1], n[2], n[0]].join(' - '), n.join(' - '), [n[1], n[0], n[2]].join(' - ')], `2da inversión: empieza en la 5ta, ${c}.`)
    }),
    mk('¿Qué notas definen un acorde de séptima?', 'La 3ra y la 7ma', ['La raíz y la 5ta', 'Solo la raíz', 'La 5ta y la 9na'], 'Las notas guía son 3ra y 7ma.'),
    mk('¿Qué es un voicing?', 'Cómo acomodas las notas del acorde', ['Un ritmo', 'Un pedal', 'Una escala'], 'El mismo acorde puede sonar muy distinto.'),
  ],
  14: [
    mk('¿Qué progresión es típica del pop?', '1-5-6-4', ['2-5-1', '1-1-1-1', '7-3-6'], 'El pop usa mucho 1-5-6-4.'),
    mk('¿Qué progresión es clave en el jazz?', '2-5-1', ['1-5-6-4', '1-4-1', '6-4-1'], 'El jazz se basa en 2-5-1.'),
    mk('¿Cuántos compases tiene el blues clásico?', '12', ['8', '16', '4'], 'Es el blues de 12 compases.'),
    mk('¿Qué acordes usa mucho el worship?', 'Add9 y sus', ['Disminuidos', 'Solo tríadas graves', 'Aumentados'], 'Worship suena abierto con add9 y sus.'),
    mk('¿Qué caracteriza al gospel?', 'Color, cromatismos y bajos que caminan', ['Solo dos acordes', 'Sin ritmo', 'Notas sueltas'], 'Gospel = mucho color y groove.'),
    mk('¿Qué ritmo es latino?', 'Montuno', ['Swing', 'Vals', 'Marcha'], 'El montuno es un patrón latino sincopado.'),
    mk('¿Cómo suena una balada?', 'Lenta con arpegios y pedal', ['Rápida y cortada', 'Sin acordes', 'Solo en graves'], 'Balada = lenta y fluida.'),
    mk('¿Qué tipo de acordes usa el blues?', 'De séptima', ['Disminuidos', 'Suspendidos', 'Aumentados'], 'El blues usa C7, F7 y G7.'),
    mk('¿Qué ritmo romántico usa séptimas y novenas lento?', 'Bolero', ['Rock', 'Marcha', 'Reggaetón'], 'El bolero es lento y muy expresivo.'),
    mk('¿Qué tiene el swing del jazz?', 'Corcheas desiguales, largo-corto', ['Notas iguales', 'Sin tiempo', 'Solo negras'], 'El swing alarga la primera corchea.'),
  ],
  15: [
    ...[0, 7, 2, 5, 9].map((pc) => {
      const c = notesEs(buildScale(pc, 'pentatonica').notes.slice(0, 5))
      const w = [notesEs(buildScale((pc + 7) % 12, 'pentatonica').notes.slice(0, 5)), notesEs(buildScale(pc, 'blues').notes.slice(0, 5)), notesEs(buildScale((pc + 4) % 12, 'pentatonica').notes.slice(0, 5))]
      return mk(`Para improvisar en ${SHARP_ES[pc]}, ¿qué pentatónica usas?`, c, w, `Pentatónica de ${SHARP_ES[pc]}: ${c}.`)
    }),
    mk('¿Cuál es la escala de blues de Do?', 'Do - Mib - Fa - Fa# - Sol - Sib', ['Do - Re - Mi - Sol - La', 'Do - Mi - Sol - Si', 'Do - Re - Mib - Fa - Sol'], 'Do blues: Do-Mib-Fa-Fa#-Sol-Sib.'),
    mk('Sobre F, ¿qué notas son seguras?', 'Fa, La y Do', ['Si, Re y Fa#', 'Do#, Mi y Sol#', 'Sib, Re y Fa#'], 'Las notas del acorde F siempre funcionan.'),
    mk('¿Qué es una frase musical?', 'Una idea corta con pregunta y respuesta', ['Un acorde largo', 'Una escala completa', 'El pedal'], 'Frase = idea corta con sentido.'),
    mk('¿Qué es un adorno?', 'Una nota rápida que decora otra', ['Un acorde largo', 'Un pedal', 'Un error'], 'Adornos: notas de paso, mordentes, glissandos.'),
    mk('¿Cómo empezar a improvisar?', 'Con pocas notas', ['Con todas las notas', 'Muy rápido', 'Sin escuchar'], 'Pocas notas y bien puestas.'),
  ],
  16: [
    mk('¿Qué es clave de sol?', 'Para la mano derecha, agudos', ['Para la izquierda', 'Un acorde', 'Un ritmo'], 'Sol derecha, Fa izquierda.'),
    mk('¿Qué es clave de fa?', 'Para la mano izquierda, graves', ['Para la derecha', 'Un acorde', 'Un ritmo'], 'Fa es graves.'),
    mk('¿Qué es 4/4?', '4 tiempos por compás', ['3 tiempos', '6 tiempos', '1 tiempo'], '4/4 tiene 4, 3/4 tiene 3 como vals.'),
    mk('¿Qué es una ligadura?', 'Une dos notas y las hace durar más', ['Separa notas', 'Un acorde', 'Un ritmo'], 'La ligadura alarga.'),
    mk('¿Qué hace el puntillo?', 'Agrega la mitad del valor', ['Quita valor', 'No hace nada', 'Cambia el tono'], 'Blanca con puntillo dura 3 tiempos.'),
    mk('¿Cuál es el error al leer?', 'No contar', ['Contar en voz alta', 'Usar metrónomo', 'Leer lento'], 'Sin contar, te pierdes.'),
    mk('¿Cómo se ven los acordes en partitura?', 'Notas apiladas', ['Una sola nota', 'Sin notas', 'Solo ritmo'], 'Léelas como bloque, es un acorde.'),
    mk('¿Cómo se lee con dos manos?', 'Primero cada mano sola, luego juntas lento', ['Juntas rápido', 'Solo derecha', 'Sin practicar'], 'Primero separado, luego junto.'),
  ],
  17: [
    ...([[2, 'A7'], [4, 'B7'], [5, 'C7'], [7, 'D7'], [9, 'E7']] as [number, string][]).map(([pc, d]) => {
      const target = buildChord(pc, pc === 5 || pc === 7 ? 'mayor' : 'menor').symbol
      const wrong = ['A7', 'B7', 'C7', 'D7', 'E7', 'G7'].filter((x) => x !== d).slice(0, 3)
      return mk(`¿Qué dominante secundario lleva a ${target}?`, d, wrong, `${d} es el 5 de ${target}, por eso lo lleva.`)
    }),
    ...([['G7', 'Db7'], ['D7', 'Ab7'], ['A7', 'Eb7'], ['C7', 'F#7']] as [string, string][]).map(([a, b]) =>
      mk(`¿Cuál es el sustituto tritonal de ${a}?`, b, ['Db7', 'Ab7', 'Eb7', 'F#7', 'Bb7'].filter((x) => x !== b).slice(0, 3), `${b} está a 6 semitonos de ${a} y comparte su tensión.`),
    ),
    mk('¿Qué es el intercambio modal?', 'Tomar acordes del tono menor paralelo', ['Cambiar de instrumento', 'Tocar sin bajo', 'Subir la velocidad'], 'Ej: Fm prestado en Do mayor.'),
    mk('¿Qué acorde ayuda a modular de Do a Re?', 'A7', ['F', 'Em', 'Bdim'], 'A7 es el 5 de Re y te lleva allí.'),
    mk('¿Qué es un acorde alterado?', 'Dominante con 5ta o 9na alteradas', ['Acorde simple', 'Un ritmo', 'Una escala'], 'G7#5 suena con mucha tensión.'),
    mk('¿Qué es un acorde de paso?', 'Acorde breve entre dos principales', ['Acorde largo', 'Un ritmo', 'Un pedal'], 'Suaviza el cambio, como C-C/E-F.'),
  ],
  18: [
    mk('¿Qué sonido es tipo nube, ideal para worship?', 'Pad', ['Organ', 'Grand Piano', 'Bass'], 'El Pad crea un colchón de fondo.'),
    mk('¿Qué hace la función Split?', 'Divide el teclado en dos sonidos', ['Mezcla dos sonidos', 'Graba', 'Sube el volumen'], 'Split: bajo a la izquierda, piano a la derecha.'),
    mk('¿Qué hace Dual o Layer?', 'Suena dos sonidos a la vez', ['Divide el teclado', 'Apaga el piano', 'Cambia de tono'], 'Layer suma dos sonidos, ej. Piano+Strings.'),
    mk('¿Qué efecto da sensación de espacio?', 'Reverb', ['EQ', 'Transpose', 'Metrónomo'], 'Reverb simula una sala.'),
    mk('¿Para qué sirve el MIDI USB?', 'Conectar el piano al celular o PC', ['Cargar la batería', 'Afinar', 'Cambiar teclas'], 'MIDI USB conecta con apps.'),
    mk('¿Qué sonido es típico del soul de los 70?', 'Electric Piano Rhodes', ['Strings', 'Pad', 'Organ'], 'Rhodes es cálido y clásico.'),
    mk('Si hay bajista, ¿qué ajustas en la EQ?', 'Bajas los graves', ['Subes los graves', 'Quitas los agudos', 'Nada'], 'Así no chocas con el bajo.'),
    mk('¿Qué sonido es el más versátil?', 'Grand Piano', ['Pad', 'Choir', 'Synth'], 'El piano de cola sirve para casi todo.'),
    mk('¿Para qué sirven los ritmos del teclado?', 'Practicar a tiempo', ['Afinar', 'Cambiar de sonido', 'Grabar video'], 'Te mantienen en el pulso.'),
  ],
  19: [
    mk('¿Qué es un remate?', 'El golpe final de una frase', ['Un acorde suave', 'La intro', 'Un error'], 'El remate da energía al cierre.'),
    mk('¿Qué es un intermedio?', 'Un puente instrumental entre partes', ['El final', 'La primera nota', 'El pedal'], 'Une verso y coro sin voz.'),
    mk('¿Qué final suave es elegante?', 'Cmaj7 lento', ['Cdim rápido', 'Bdim', 'C+ cortado'], 'Cmaj7 lento cierra con dulzura.'),
    mk('¿Cuál es el orden típico de una canción?', 'Intro, verso, coro, puente, final', ['Final, coro, intro', 'Coro, coro, coro', 'Puente, intro, verso'], 'Esa es la estructura más común.'),
    mk('¿Con qué empezar a componer?', 'Con 4 acordes y una melodía', ['Con 20 acordes', 'Sin acordes', 'Con el final'], 'Simple funciona mejor.'),
    mk('Al acompañar a un cantante, ¿qué haces?', 'Dejas espacios y lo sigues', ['Tocas encima de la voz', 'Aceleras', 'Tocas solo'], 'Escucha más de lo que tocas.'),
    mk('¿Qué exige tocar con pistas?', 'Tempo perfecto', ['Tocar sin ritmo', 'Más pedal', 'Tocar más fuerte'], 'La pista no te espera.'),
    mk('¿Qué es un arreglo?', 'Decidir qué toca cada mano y cuándo', ['Arreglar el piano', 'Afinar', 'Una escala'], 'Arreglar es planear la música.'),
    mk('¿Qué es la composición?', 'Crear canciones con progresión y melodía', ['Copiar una canción', 'Afinar el piano', 'Tocar escalas'], 'Componer es crear tu propia música.'),
    mk('¿Qué intro es fácil y efectiva?', 'La progresión del coro suave', ['Un acorde disminuido', 'Silencio', 'Una escala cromática'], 'Usar el coro prepara la canción.'),
  ],
  20: [
    mk('¿Cómo se tocan verso y coro?', 'Verso suave, coro fuerte', ['Todo fuerte', 'Todo suave', 'Verso fuerte, coro suave'], 'Las dinámicas hacen crecer la canción.'),
    mk('¿Cómo subir la velocidad?', 'Lento primero y subir de 5 en 5 BPM', ['Empezar rápido', 'Sin metrónomo', 'Saltar partes'], 'Lento es rápido.'),
    mk('Si fallas en vivo, ¿qué haces?', 'Sigues sin parar', ['Te detienes', 'Empiezas de nuevo', 'Haces caras'], 'Nadie lo nota si no paras.'),
    mk('Si te pierdes en vivo, ¿qué tocas?', 'Solo el bajo con la izquierda', ['Un solo', 'Nada', 'Acordes al azar'], 'Quédate en el bajo hasta ubicarte.'),
    mk('¿Para qué sirve el metrónomo?', 'Mantener el tempo firme', ['Afinar', 'Cambiar sonido', 'Subir volumen'], 'El metrónomo te enseña a no acelerar.'),
    mk('¿Por qué memorizar con números?', 'Para cambiar de tono fácil', ['Porque es más largo', 'Para no usar acordes', 'No sirve'], '1-5-6-4 funciona en cualquier tono.'),
    mk('¿Cómo se practica la independencia?', 'Manos separadas y luego juntas', ['Siempre juntas', 'Solo la derecha', 'Rápido desde el inicio'], 'Primero separadas, luego juntas.'),
    mk('¿Qué es la adaptación?', 'Cambiar tono o estilo según quien cante', ['Tocar siempre igual', 'No escuchar', 'Usar solo un tono'], 'Un buen pianista se adapta.'),
    mk('¿Qué es la expresión?', 'Dar emoción con tiempo, pedal y volumen', ['Tocar todo igual', 'Tocar más notas', 'Tocar sin pedal'], 'Expresión = emoción.'),
  ],
  21: [
    mk('¿Qué es groove?', 'Sensación de que la música te mueve', ['Tocar cuadrado', 'Tocar sin ritmo', 'Un acorde'], 'No es tocar perfecto, es tocar con sensación.'),
    mk('¿Qué es swing?', 'Corcheas con vaivén, larga-corta', ['Corcheas parejas', 'Sin ritmo', 'Un acorde'], 'Así suena jazz y blues.'),
    mk('¿Qué es subdivisión?', 'Contar los tiempos pequeños dentro de cada tiempo', ['Contar solo 1-2-3-4', 'No contar', 'Un acorde'], '1-y-2-y-3-y-4-y.'),
    mk('¿Qué es tocar cuadrado?', 'Tocar todo parejo, sin groove', ['Tocar con groove', 'Tocar con swing', 'Tocar con acentos'], 'Para no sonar cuadrado, acentúa el 2 y el 4.'),
    mk('¿Qué es polirritmia 3 contra 2?', 'Una mano toca 3 y la otra 2 al mismo tiempo', ['Las dos tocan igual', 'Sin ritmo', 'Un acorde'], 'Entrena tu cerebro.'),
    mk('¿Qué es click en vivo?', 'Metrónomo en el oído para no perderse', ['Un acorde', 'Un pedal', 'Un ritmo sin tiempo'], 'Practica con click.'),
    mk('¿Cómo cambia el tempo la emoción?', 'Lento suena triste, rápido alegre', ['No cambia nada', 'Siempre igual', 'No importa'], 'Elige tempo según lo que quieres transmitir.'),
    mk('¿Qué es síncopa avanzada?', 'Acentuar entre tiempos en patrones complejos', ['Tocar en el tiempo', 'Tocar lento', 'Sin ritmo'], 'Así suena latin, gospel y funk.'),
  ],
  22: [
    mk('¿Qué haces al entrar al escenario?', 'Entras tranquilo, sonríes, respiras', ['Entras corriendo', 'Empiezas sin respirar', 'No miras'], 'No empieces corriendo.'),
    mk('¿Qué haces si fallas en vivo?', 'Sigues', ['Paras', 'Te vas', 'Pones cara de error'], 'Si sigues, nadie lo nota.'),
    mk('¿Cuál es el error en vivo?', 'Tocar muy fuerte por nervios', ['Tocar suave', 'Escuchar monitor', 'Mirar al público'], 'Toca al 70%, no al 100%.'),
    mk('¿Qué es el monitor?', 'Lo que te devuelve tu sonido', ['Un pedal', 'Un acorde', 'Un ritmo'], 'Si no te escuchas, pide que te suban un poquito.'),
    mk('¿Cómo debe ser el final en vivo?', 'Claro, fuerte, deja sonar y levanta manos', ['Cortado', 'Sin acorde', 'Dudoso'], 'Que la gente sepa que terminó.'),
    mk('¿Por qué tocar frente a alguien antes?', 'Para entrenar los nervios', ['Para no practicar', 'No sirve', 'Para presumir'], 'Toca frente a familia antes de vivo.'),
    mk('¿Cómo te comunicas con la banda?', 'Con miradas y gestos', ['Gritando', 'Sin mirar', 'No te comunicas'], 'Avisa con la cabeza.'),
    mk('¿Qué debes llevar al escenario?', 'Tus cables, pedal y adaptador', ['Nada', 'Solo piano', 'Depender de otros'], 'El profesional lleva todo.'),
  ],
  23: [
    mk('¿Qué es grabar?', 'Guardar tu música para que otros la escuchen', ['Tocar en vivo', 'No tocar', 'Un acorde'], 'Puedes grabar con celular.'),
    mk('¿Qué es MIDI?', 'Información: qué nota, cuánto duró, con qué fuerza', ['Sonido grabado', 'Un acorde', 'Un ritmo'], 'Con MIDI puedes cambiar el sonido después.'),
    mk('¿Qué es audio?', 'Sonido grabado, no lo puedes cambiar', ['Información', 'Un acorde', 'Un ritmo'], 'Audio no se puede cambiar, MIDI sí.'),
    mk('¿Cuál es el error al grabar?', 'Grabar con ruido de fondo', ['Grabar en silencio', 'Usar celular', 'Escucharte'], 'Graba en silencio, puertas cerradas.'),
    mk('¿Qué es editar?', 'Cortar errores, ajustar volumen, poner reverb', ['Hacer trampa', 'No grabar', 'Tocar mal'], 'Editar es limpiar tu grabación.'),
    mk('¿Qué es mezclar?', 'Equilibrar piano, voz, bajo', ['Subir todo', 'Bajar todo', 'No tocar'], 'Que ninguno tape al otro.'),
    mk('¿Cuánto reverb en grabación?', '20-30%', ['80-100%', '0%', '100%'], 'Mucho suena a iglesia vacía.'),
    mk('¿Qué es un cover?', 'Tocar una canción que ya existe con tu estilo', ['Crear canción nueva', 'Copiar sin crédito', 'No tocar'], 'Es la mejor forma de practicar grabación.'),
  ],
  24: [
    mk('¿Qué es tu estilo?', 'Tu forma de tocar: acordes, ritmo, dinámicas', ['Copiar a otro', 'Tocar sin pensar', 'Un acorde'], 'No se copia, se construye con el tiempo.'),
    mk('¿Cuánto tocar al día?', '20 minutos todos los días', ['2 horas un día a la semana', '0 minutos', 'Solo en examen'], 'La constancia hace al maestro.'),
    mk('¿Con quién compararte?', 'Contigo de hace 3 meses', ['Con otros', 'Con profesionales', 'Con nadie'], 'Compararte con otros te frustra.'),
    mk('¿Cuál es el reto final?', '3 canciones + improvisación 1 min + grabarlo', ['1 acorde', 'No tocar', 'Solo teoría'], 'Si lo logras, ¡eres Maestro!'),
    mk('¿Cuántas canciones debe tener tu repertorio dominado?', '10 perfectas, no 50 a medias', ['50 a medias', '0', '1'], 'Mejor 10 perfectas.'),
    mk('¿Qué hacer cuando no tienes ganas?', 'Tocar 10 minutos aunque sea', ['No tocar', 'Dejar el piano', 'Esperar motivación'], 'La motivación se acaba, la disciplina queda.'),
  ],
}

const TARGET = [16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16]

function topicDrafts(moduleIndex: number): Draft[] {
  const mod = MODULES[moduleIndex]
  const first = (t: string) => t.split('. ')[0].replace(/\.$/, '') + '.'
  return mod.topics.map((t, i) => {
    const others = mod.topics.filter((_, j) => j !== i)
    const picks = shuffle(others, rand).slice(0, 3).map((o) => first(o.text))
    return mk(`¿Cuál frase describe "${t.title}"?`, first(t.text), picks, t.text)
  })
}

export const QUESTIONS: Question[] = MODULES.flatMap((mod, idx) => {
  const target = TARGET[idx % 24]
  const theory = THEORY[mod.id] ?? []
  const topics = topicDrafts(idx)
  const drafts: Draft[] = []
  const max = Math.max(theory.length, topics.length)
  for (let i = 0; i < max && drafts.length < target; i++) {
    if (theory[i]) drafts.push(theory[i])
    if (drafts.length < target && topics[i]) drafts.push(topics[i])
  }
  return drafts.slice(0, target).map((d, i) => {
    const wrong = [...new Set(d.wrong.filter((w) => w !== d.correct))].slice(0, 3)
    const options = shuffle([d.correct, ...wrong], rand)
    return {
      id: `${mod.id}-${i + 1}`,
      level: mod.level,
      module: mod.id,
      q: d.q,
      options,
      answer: options.indexOf(d.correct),
      why: d.why,
    }
  })
})
