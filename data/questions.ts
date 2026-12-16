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
  3: [
    ...['pulgar', 'índice', 'medio', 'anular', 'meñique'].map((d, i, all) =>
      mk(`¿Qué dedo es el número ${i + 1}?`, d, all.filter((x) => x !== d).slice(0, 3), `Dedo ${i + 1} = ${d}, igual en ambas manos.`),
    ),
    mk('¿Qué dedo pasa por debajo en una escala?', 'El pulgar (1)', ['El meñique (5)', 'El medio (3)', 'El índice (2)'], 'El pulgar pasa por debajo para seguir la escala.'),
    mk('¿Cómo deben estar los dedos al tocar?', 'Curvos, como tomando una pelota', ['Planos y rectos', 'Tensos y duros', 'Con la uña'], 'Dedos curvos dan control y buen sonido.'),
    mk('¿Qué mano suele tocar el bajo?', 'La izquierda', ['La derecha', 'Ninguna', 'Las dos siempre'], 'La izquierda toca el bajo.'),
    mk('En la mano izquierda, ¿qué dedo es el 1?', 'El pulgar', ['El meñique', 'El índice', 'El anular'], 'En las dos manos el 1 es el pulgar.'),
    mk('¿Qué dedos tocan una octava en la izquierda?', 'Meñique y pulgar (5 y 1)', ['Índice y medio', 'Pulgar e índice', 'Medio y anular'], 'Octava: meñique y pulgar, misma nota.'),
  ],
  4: [
    ...NAT.map((pc) => chordQ(pc, 'mayor', '% porque es mayor (4+3).')),
    ...NAT.map((pc) => chordQ(pc, 'menor', '% porque es menor (3+4).')),
    mk('¿Qué cambia entre C y Cm?', 'La nota del medio baja medio tono', ['La nota de abajo sube', 'Se agrega una nota', 'Todo el acorde baja'], 'Mayor a menor: baja la 3ra un semitono.'),
    mk('¿Cuántas notas tiene un acorde básico?', '3', ['2', '4', '5'], 'Una tríada tiene 3 notas.'),
    mk('¿Qué regla forma un acorde mayor?', '4+3 semitonos', ['3+4 semitonos', '3+3 semitonos', '4+4 semitonos'], 'Mayor: 4 semitonos y luego 3.'),
  ],
  5: [
    ...[0, 5, 7, 2].map((pc) => chordQ(pc, 'maj7', '% porque maj7 agrega la 7ma mayor.')),
    ...[0, 7, 2, 9].map((pc) => chordQ(pc, 'sus4', '% porque sus4 cambia la 3ra por la 4ta.')),
    ...[11, 2, 4].map((pc) => chordQ(pc, 'dim', '% porque son dos terceras menores.')),
    ...[0, 5, 7].map((pc) => chordQ(pc, 'aug', '% porque son dos terceras mayores.')),
    mk('¿Qué significa C/G?', 'Acorde C con Sol en el bajo', ['Acorde C y luego G', 'C menor con Sol', 'Mitad de C'], 'La nota después de la barra es el bajo.'),
    mk('¿Cuál es la 1ra inversión de C?', 'Mi - Sol - Do', ['Sol - Do - Mi', 'Do - Mi - Sol', 'Do - Sol - Mi'], 'La 1ra inversión empieza en la 3ra: Mi-Sol-Do.'),
  ],
  6: [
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
  7: [
    ...[0, 7, 2, 5, 9].flatMap((key) =>
      [4, 5].map((deg) => {
        const c = degreeChord(key, deg)
        const w = [1, 2, 3, 6].filter((d) => d !== deg).map((d) => degreeChord(key, d)).slice(0, 3)
        return mk(`En ${SHARP_ES[key]} mayor, ¿cuál es el acorde ${deg}?`, c, w, `En ${SHARP_ES[key]}: 1=${degreeChord(key, 1)}, 4=${degreeChord(key, 4)}, 5=${degreeChord(key, 5)}.`)
      }),
    ),
    mk('¿Qué cadencia es G-C?', 'Perfecta (5-1)', ['Amén (4-1)', 'Rota', 'Ninguna'], 'G-C es 5-1: cadencia perfecta.'),
    mk('¿Qué cadencia es F-C?', 'Amén (4-1)', ['Perfecta (5-1)', 'Jazz', 'Rota'], 'F-C es 4-1: cadencia plagal o Amén.'),
  ],
  8: [
    ...MAJ_KEYS.map((key) => {
      const c = [1, 5, 1].map((d) => degreeChord(key, d)).join(' - ')
      const w = [[1, 4, 1], [1, 6, 1], [4, 5, 6]].map((ds) => ds.map((d) => degreeChord(key, d)).join(' - '))
      return mk(`¿Cuál es el final pro (1-5-1) en ${SHARP_ES[key]}?`, c, w, `Final pro en ${SHARP_ES[key]}: ${c}.`)
    }),
    mk('¿Qué toca normalmente la mano izquierda al acompañar?', 'El bajo', ['La melodía', 'Nada', 'Adornos'], 'La izquierda toca el bajo.'),
    mk('¿Qué es un arpegio?', 'Tocar las notas del acorde una por una', ['Tocar muy fuerte', 'Tocar sin pedal', 'Tocar dos acordes juntos'], 'Arpegio = acorde desarmado.'),
    mk('¿Cuándo se cambia el pedal?', 'Al tocar el acorde nuevo: suelta y pisa', ['Nunca', 'Antes de tocar', 'Solo al final'], 'Toca el acorde nuevo, suelta y vuelve a pisar.'),
  ],
  9: [
    ...[0, 7, 2].map((pc) => chordQ(pc, 'sus2', '% porque sus2 cambia la 3ra por la 2da.')),
    ...[0, 5, 7].map((pc) => chordQ(pc, 'add9', '% porque add9 agrega la 9na.')),
    ...[9, 2, 4].map((pc) => chordQ(pc, 'm7', '% porque m7 es menor con 7ma menor.')),
    ...[0, 7].map((pc) => chordQ(pc, '9', '% porque el 9 suma 7ma menor y 9na.')),
  ],
  10: [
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
    mk('¿Para qué sirven las inversiones?', 'Para no saltar con la mano', ['Para cambiar de canción', 'Para tocar más fuerte', 'Para afinar'], 'Usas la inversión más cercana.'),
  ],
  11: [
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
  12: [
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
  13: [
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
  ],
  14: [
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
  15: [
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
  16: [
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
}

const TARGET = [19, 19, 19, 18]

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
  const target = TARGET[idx % 4]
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
