export type QuestionKind = "play" | "listen" | "drag" | "choose" | "order"

export type Question = {
  id: string
  module: number
  level: number
  kind: QuestionKind
  q: string
  // para play: tecla o acorde que tiene que tocar. Ej: "C" , "Do" , "C-F-G"
  target?: string
  // para listen / choose / drag / order: opciones
  options?: string[]
  answer: number // indice de la correcta en options, o 0 si es play
  why: string
}

function play(module: number, level: number, id: number, q: string, target: string, why: string): Question {
  return { id: `M${module}-${id}`, module, level, kind: "play", q, target, answer: 0, why }
}

function listen(module: number, level: number, id: number, q: string, options: string[], answer: number, why: string): Question {
  return { id: `M${module}-${id}`, module, level, kind: "listen", q, options, answer, why }
}

function choose(module: number, level: number, id: number, q: string, options: string[], answer: number, why: string): Question {
  return { id: `M${module}-${id}`, module, level, kind: "choose", q, options, answer, why }
}

function drag(module: number, level: number, id: number, q: string, options: string[], answer: number, why: string): Question {
  return { id: `M${module}-${id}`, module, level, kind: "drag", q, options, answer, why }
}

function order(module: number, level: number, id: number, q: string, options: string[], answer: number, why: string): Question {
  return { id: `M${module}-${id}`, module, level, kind: "order", q, options, answer, why }
}

export const QUESTIONS: Question[] = [
  // M1 - El piano - 10 preguntas interactivas
  play(1, 1, 1, "Toca un grupo de 2 negras", "grupo-2", "Grupo de 2 negras: 2 negras juntas."),
  play(1, 1, 2, "Toca un grupo de 3 negras", "grupo-3", "Grupo de 3 negras: 3 negras juntas."),
  listen(1, 1, 3, "Escucha 2 notas. Cual sono mas aguda?", ["La primera", "La segunda"], 1, "La aguda suena a la derecha."),
  play(1, 1, 4, "Toca una nota grave, a la izquierda", "grave", "Grave es a la izquierda."),
  play(1, 1, 5, "Toca una nota aguda, a la derecha", "agudo", "Agudo es a la derecha."),
  choose(1, 1, 6, "Donde estan los graves?", ["A la izquierda", "A la derecha", "En el centro", "En las negras"], 0, "Graves a la izquierda."),
  choose(1, 1, 7, "Cuantas negras tiene el grupo chiquito?", ["2", "3", "5", "7"], 0, "Grupo chiquito tiene 2."),
  listen(1, 1, 8, "Escucha. Es grave o agudo?", ["Grave", "Agudo"], 0, "Escucha, grave suena bajo."),
  play(1, 1, 9, "Toca 3 grupos de 2 negras en orden", "grupo-2-x3", "Busca 3 grupos de 2 en orden."),
  drag(1, 1, 10, "Arrastra: grupo de 2 y grupo de 3 en orden 2-3", ["2", "3"], 0, "Primero 2, despues 3, se repite 2-3-2-3."),

  // M2 - Las notas y Do y Fa
  play(2, 1, 1, "Toca Do", "C", "Do esta antes del grupo de 2 negras."),
  play(2, 1, 2, "Toca Fa", "F", "Fa esta antes del grupo de 3 negras."),
  order(2, 1, 3, "Ordena las 7 notas", ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"], 0, "Orden: Do Re Mi Fa Sol La Si."),
  play(2, 1, 4, "Toca Do, despues Fa, despues Do", "C-F-C", "Do antes de 2, Fa antes de 3."),
  choose(2, 1, 5, "Cuantas notas naturales hay?", ["7", "5", "8", "12"], 0, "Son 7: Do Re Mi Fa Sol La Si."),
  listen(2, 1, 6, "Escucha. Es Do o Fa?", ["Do", "Fa"], 0, "Do esta antes de 2, Fa antes de 3."),
  drag(2, 1, 7, "Arrastra Do a su lugar antes del grupo de 2", ["Do"], 0, "Do va antes del grupo de 2."),
  play(2, 1, 8, "Toca Do-Re-Mi en orden", "C-D-E", "Toca en orden."),
  choose(2, 1, 9, "Que nota esta antes del grupo de 3 negras?", ["Fa", "Do", "Mi", "Sol"], 0, "Fa antes de 3."),
  play(2, 1, 10, "Encuentra 3 Do en el piano", "C-x3", "Todos los Do estan antes de un grupo de 2."),

  // M3 - Cifrado
  play(3, 1, 1, "Te dicen C. Toca su nota", "C", "C es Do."),
  play(3, 1, 2, "Te dicen G. Toca su nota", "G", "G es Sol."),
  choose(3, 1, 3, "En cifrado, que nota es D?", ["Re", "Do", "Mi", "Fa"], 0, "D es Re."),
  choose(3, 1, 4, "En cifrado, que nota es A?", ["La", "Si", "Do", "Sol"], 0, "A es La."),
  play(3, 1, 5, "Te dicen E. Toca su nota", "E", "E es Mi."),
  drag(3, 1, 6, "Arrastra: C a Do, F a Fa", ["C-Do", "F-Fa"], 0, "C es Do, F es Fa."),
  listen(3, 1, 7, "Suena Mi. Que letra es?", ["E", "F", "D", "G"], 0, "Mi es E."),
  choose(3, 1, 8, "Que letra es Si?", ["B", "A", "C", "D"], 0, "Si es B."),
  play(3, 1, 9, "Te dicen B. Toca su nota", "B", "B es Si."),
  order(3, 1, 10, "Ordena: C-D-E-F-G-A-B", ["C", "D", "E", "F", "G", "A", "B"], 0, "C-D-E-F-G-A-B es Do-Re-Mi-Fa-Sol-La-Si."),

  // M4 - Dedos y postura
  play(4, 1, 1, "Toca Do con el dedo 1 pulgar", "C-1", "1 es pulgar."),
  play(4, 1, 2, "Toca Re con el dedo 2 indice", "D-2", "2 es indice."),
  choose(4, 1, 3, "Que dedo es el 3?", ["Medio", "Pulgar", "Menique", "Anular"], 0, "3 es medio."),
  choose(4, 1, 4, "Que dedo es el 5?", ["Menique", "Pulgar", "Indice", "Anular"], 0, "5 es menique."),
  play(4, 1, 5, "Toca 1-2-3-4-5 con la derecha", "1-2-3-4-5", "1 pulgar a 5 menique."),
  choose(4, 1, 6, "Como deben estar los dedos?", ["Curvos, como agarrando una pelota", "Planos y rectos", "Tensos y duros", "Con la una"], 0, "Curvos dan control."),
  play(4, 1, 7, "Toca 5-4-3-2-1 con la izquierda", "5-4-3-2-1", "5 menique a 1 pulgar."),
  choose(4, 1, 8, "En la izquierda, que dedo es el 1?", ["Pulgar", "Menique", "Indice", "Anular"], 0, "En las 2 manos 1 es pulgar."),
  listen(4, 1, 9, "Toca con dedos curvos. Suena limpio o sucio?", ["Limpio", "Sucio"], 0, "Curvo suena limpio."),
  play(4, 1, 10, "Toca Do con 1, Re con 2, Mi con 3", "C1-D2-E3", "Dedos correctos."),

  // M5 - Pulso y primera melodia
  play(5, 1, 1, "Con metronomo, toca Do en cada tic, 4 veces", "C-x4-tiempo", "A tiempo, sin acelerar."),
  choose(5, 1, 2, "Que es el pulso?", ["El latido de la musica", "Un acorde", "Una nota", "Un dedo"], 0, "Pulso es latido."),
  play(5, 1, 3, "Toca Do-Re-Mi-Re-Do contando 1-2-3-4-5", "C-D-E-D-C", "Cuenta en voz alta."),
  listen(5, 1, 4, "Escucha. Va a tiempo o se acelera?", ["A tiempo", "Se acelera"], 0, "Si se acelera, no va a tiempo."),
  play(5, 1, 5, "Toca Do 1 tiempo, Do 2 tiempos", "C1-C2", "Siente cuanto dura."),
  choose(5, 1, 6, "Por que contar en voz alta?", ["Te obliga a estar a tiempo", "Para cansarte", "Para sonar fuerte", "No sirve"], 0, "Contar te obliga a estar a tiempo."),
  play(5, 1, 7, "Toca la melodia Do-Re-Mi-Re-Do sin fallar", "C-D-E-D-C", "Lento primero."),
  listen(5, 1, 8, "Escucha 2 melodias. Cual va a tiempo?", ["La primera", "La segunda"], 0, "La que no se acelera."),
  choose(5, 1, 9, "Cual es el error mas comun en ritmo?", ["Acelerarse", "Tocar lento", "Contar", "Usar metronomo"], 0, "Casi todos se aceleran."),
  play(5, 1, 10, "Toca Do-Re-Mi con metr�nomo a 60", "C-D-E-60", "Lento es rapido."),

  // M6 - 2 manos y oido
  play(6, 1, 1, "Derecha melodia, izquierda Do grave en el 1", "melodia-mas-bajo", "Juntas lento."),
  listen(6, 1, 2, "Escucha. Es mayor alegre o menor triste?", ["Alegre", "Triste"], 0, "Mayor alegre."),
  listen(6, 1, 3, "Escucha. Es mayor o menor?", ["Mayor", "Menor"], 1, "Menor triste."),
  play(6, 1, 4, "Toca C con 2 manos: izquierda Do, derecha Do-Mi-Sol", "C-2manos", "Izquierda bajo, derecha acorde."),
  choose(6, 1, 5, "Que mano toca el bajo?", ["Izquierda", "Derecha", "Ninguna", "Las 2 siempre"], 0, "Izquierda toca bajo."),
  listen(6, 1, 6, "Escucha 2 acordes. Cual es menor?", ["El primero", "El segundo"], 1, "Menor suena triste."),
  play(6, 1, 7, "Toca con 2 manos juntas sin parar", "2manos", "Primero separadas, luego juntas."),
  choose(6, 1, 8, "Como se practica con 2 manos?", ["Primero cada mano sola, luego juntas lento", "Juntas rapido", "Solo derecha", "Sin practicar"], 0, "Primero separadas, luego juntas."),
  play(6, 1, 9, "Toca Do grave con izquierda y Do agudo con derecha", "grave-agudo", "Izquierda grave, derecha agudo."),
  listen(6, 1, 10, "Escucha. Suena alegre o triste?", ["Alegre", "Triste"], 1, "Triste es menor."),

  // M7 - Tono y semitono
  choose(7, 2, 1, "Cuantos semitonos tiene 1 tono?", ["2", "1", "3", "4"], 0, "1 tono son 2 semitonos."),
  play(7, 2, 2, "Toca Do a Re. Es tono o semitono?", "C-D-tono", "Do a Re es tono."),
  play(7, 2, 3, "Toca Mi a Fa. Es tono o semitono?", "E-F-semitono", "Mi a Fa es semitono, no hay negra en medio."),
  choose(7, 2, 4, "De Mi a Fa hay?", ["1 semitono", "1 tono", "2 tonos", "0"], 0, "Mi-Fa es semitono."),
  choose(7, 2, 5, "De Si a Do hay?", ["1 semitono", "1 tono", "2 tonos", "0"], 0, "Si-Do es semitono."),
  choose(7, 2, 6, "De Do a Mi hay cuantos semitonos?", ["4", "3", "2", "5"], 0, "Do a Mi son 4 semitonos."),
  choose(7, 2, 7, "De Do a Sol hay cuantos semitonos?", ["7", "5", "6", "8"], 0, "Do a Sol son 7."),
  play(7, 2, 8, "Toca Do a Mi contando semitonos", "C-E-4", "Cuenta 4 teclas."),
  drag(7, 2, 9, "Ordena de mas chiquito a mas grande: semitono, tono", ["Semitono", "Tono"], 0, "Semitono es 1 tecla, tono es 2."),
  listen(7, 2, 10, "Escucha 2 notas. Es tono o semitono?", ["Tono", "Semitono"], 1, "Escucha la distancia."),

  // M8 - Sostenidos y bemoles
  play(8, 2, 1, "Toca Do sostenido", "C#", "Sostenido sube 1 tecla."),
  play(8, 2, 2, "Toca Mi bemol", "Eb", "Bemol baja 1 tecla."),
  choose(8, 2, 3, "Que hace el sostenido?", ["Sube medio tono", "Baja medio tono", "Sube un tono", "Alarga"], 0, "Sube medio tono."),
  choose(8, 2, 4, "Que hace el bemol?", ["Baja medio tono", "Sube medio tono", "Baja un tono", "Silencia"], 0, "Baja medio tono."),
  play(8, 2, 5, "Toca Fa sostenido", "F#", "Fa a Fa sostenido es 1 tecla."),
  play(8, 2, 6, "Toca Si bemol", "Bb", "Si a Si bemol es 1 tecla abajo."),
  choose(8, 2, 7, "Do sostenido es la negra a la... de Do", ["Derecha", "Izquierda", "Arriba", "Abajo"], 0, "Sostenido es a la derecha."),
  choose(8, 2, 8, "Re bemol es la negra a la... de Re", ["Izquierda", "Derecha", "Arriba", "Abajo"], 0, "Bemol es a la izquierda."),
  play(8, 2, 9, "Toca Do sostenido y despues Do natural con becuadro", "C#-C", "Becuadro cancela."),
  listen(8, 2, 10, "Escucha. Subio o bajo?", ["Subio", "Bajo"], 0, "Sostenido sube."),

  // M9 - Enarmonia
  choose(9, 2, 1, "Que otro nombre tiene Do sostenido?", ["Re bemol", "Mi bemol", "Fa sostenido", "Sol bemol"], 0, "Do sostenido es Re bemol, misma tecla."),
  choose(9, 2, 2, "Que otro nombre tiene La sostenido?", ["Si bemol", "Do sostenido", "Re bemol", "Sol sostenido"], 0, "La sostenido es Si bemol."),
  play(9, 2, 3, "Toca Re bemol. Es la misma que Do sostenido?", "Db-C#", "Misma tecla."),
  choose(9, 2, 4, "Mi sostenido es?", ["Fa", "Sol", "Mi", "Fa sostenido"], 0, "Mi sostenido es Fa, es blanca."),
  choose(9, 2, 5, "Fa bemol es?", ["Mi", "Fa", "Sol", "Re"], 0, "Fa bemol es Mi."),
  play(9, 2, 6, "Toca Si sostenido", "B#-C", "Si sostenido es Do."),
  choose(9, 2, 7, "Cuantos nombres tiene una negra?", ["2", "1", "3", "4"], 0, "2 nombres, enarmonia."),
  drag(9, 2, 8, "Une: Do sostenido con Re bemol", ["C#-Db"], 0, "Misma tecla."),
  listen(9, 2, 9, "Escucha Do sostenido y Re bemol. Suenan igual o diferente?", ["Igual", "Diferente"], 0, "Suenan igual, misma tecla."),
  play(9, 2, 10, "Toca la negra entre Sol y La y di sus 2 nombres", "G#-Ab", "Sol sostenido es La bemol."),

  // M10 - Escala mayor de Do
  play(10, 2, 1, "Toca la escala de Do completa subiendo", "C-mayor", "Do-Re-Mi-Fa-Sol-La-Si-Do."),
  choose(10, 2, 2, "Cual es la formula de la escala mayor?", ["T-T-S-T-T-T-S", "T-S-T-T-S-T-T", "T-T-T-S-T-T-S", "S-T-T-T-S-T-T"], 0, "Mayor es T-T-S-T-T-T-S."),
  play(10, 2, 3, "Toca escala de Do con dedos 1-2-3-1-2-3-4-5", "C-dedos", "Pulgar pasa por debajo despues del 3."),
  choose(10, 2, 4, "Despues de que dedo pasa el pulgar?", ["Despues del 3", "Despues del 5", "Despues del 2", "Despues del 4"], 0, "Pulgar pasa despues del 3."),
  play(10, 2, 5, "Toca escala de Do bajando", "C-mayor-baja", "Bajando inviertes."),
  choose(10, 2, 6, "Cuantas notas tiene la escala mayor?", ["7", "5", "8", "6"], 0, "7 notas, mas el Do final son 8 teclas."),
  listen(10, 2, 7, "Escucha. Es escala mayor o menor?", ["Mayor", "Menor"], 0, "Mayor suena alegre."),
  play(10, 2, 8, "Toca escala de Do con izquierda 5-4-3-2-1-3-2-1", "C-izq", "Izquierda empieza con 5."),
  drag(10, 2, 9, "Ordena: Do-Re-Mi-Fa-Sol-La-Si-Do", ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si", "Do"], 0, "En orden."),
  choose(10, 2, 10, "Que notas son semitono en Do mayor?", ["Mi-Fa y Si-Do", "Do-Re y Re-Mi", "Fa-Sol y Sol-La", "La-Si y Si-Do"], 0, "Mi-Fa y Si-Do son semitonos."),

  // M11 - Otras escalas mayores
  play(11, 2, 1, "Toca escala de Sol mayor", "G-mayor", "Sol-La-Si-Do-Re-Mi-Fa sostenido-Sol."),
  choose(11, 2, 2, "Que nota con sostenido tiene Sol mayor?", ["Fa sostenido", "Do sostenido", "Sol sostenido", "Re sostenido"], 0, "Sol mayor tiene Fa sostenido."),
  play(11, 2, 3, "Toca escala de Fa mayor", "F-mayor", "Fa-Sol-La-Si bemol-Do-Re-Mi-Fa."),
  choose(11, 2, 4, "Que nota con bemol tiene Fa mayor?", ["Si bemol", "Mi bemol", "La bemol", "Re bemol"], 0, "Fa mayor tiene Si bemol."),
  play(11, 2, 5, "Toca escala de Re mayor", "D-mayor", "Re-Mi-Fa sostenido-Sol-La-Si-Do sostenido-Re."),
  choose(11, 2, 6, "Cuantos sostenidos tiene Re mayor?", ["2", "1", "3", "0"], 0, "2: Fa sostenido y Do sostenido."),
  listen(11, 2, 7, "Escucha. Es Sol mayor o Fa mayor?", ["Sol mayor", "Fa mayor"], 0, "Sol mayor tiene Fa sostenido."),
  play(11, 2, 8, "Toca Sol mayor y marca el Fa sostenido", "G-F#", "Marca Fa sostenido."),
  choose(11, 2, 9, "Por que Sol mayor tiene Fa sostenido?", ["Para que Mi a Fa sea tono", "Para que suene feo", "Para que sea menor", "No tiene"], 0, "Para cumplir T-T-S-T-T-T-S."),
  drag(11, 2, 10, "Ordena Sol mayor", ["Sol", "La", "Si", "Do", "Re", "Mi", "Fa#", "Sol"], 0, "En orden."),

  // M12 - Acordes mayor y menor
  play(12, 2, 1, "Arma C mayor: Do-Mi-Sol", "C", "4 mas 3."),
  play(12, 2, 2, "Arma Am: La-Do-Mi", "Am", "3 mas 4."),
  choose(12, 2, 3, "Que regla forma un acorde mayor?", ["4 mas 3", "3 mas 4", "3 mas 3", "4 mas 4"], 0, "Mayor 4 mas 3."),
  choose(12, 2, 4, "Que regla forma un acorde menor?", ["3 mas 4", "4 mas 3", "3 mas 3", "4 mas 4"], 0, "Menor 3 mas 4."),
  choose(12, 2, 5, "Cuantas notas tiene un acorde basico?", ["3", "2", "4", "5"], 0, "Triada tiene 3."),
  listen(12, 2, 6, "Escucha. Es mayor o menor?", ["Mayor", "Menor"], 0, "Mayor alegre."),
  play(12, 2, 7, "Arma F mayor", "F", "Fa-La-Do."),
  play(12, 2, 8, "Arma Dm", "Dm", "Re-Fa-La."),
  choose(12, 2, 9, "Que cambia entre C y Cm?", ["La nota del medio baja medio tono", "La nota de abajo sube", "Se agrega una nota", "Todo baja"], 0, "Mayor a menor: baja la 3ra."),
  drag(12, 2, 10, "Arma C: arrastra Do-Mi-Sol", ["Do", "Mi", "Sol"], 0, "Do-Mi-Sol."),

  // M13 - Disminuido, aumentado y todos
  play(13, 2, 1, "Arma Bdim: Si-Re-Fa", "Bdim", "3 mas 3."),
  play(13, 2, 2, "Arma C aumentado: Do-Mi-Sol sostenido", "C+", "4 mas 4."),
  choose(13, 2, 3, "Disminuido es?", ["3 mas 3", "4 mas 3", "3 mas 4", "4 mas 4"], 0, "Disminuido 3 mas 3."),
  choose(13, 2, 4, "Aumentado es?", ["4 mas 4", "4 mas 3", "3 mas 4", "3 mas 3"], 0, "Aumentado 4 mas 4."),
  listen(13, 2, 5, "Escucha. Es disminuido o mayor?", ["Disminuido", "Mayor"], 0, "Disminuido suena tenso."),
  play(13, 2, 6, "Arma D mayor", "D", "Re-Fa sostenido-La."),
  play(13, 2, 7, "Arma Em", "Em", "Mi-Sol-Si."),
  choose(13, 2, 8, "Como suena disminuido?", ["Tenso", "Alegre", "Triste suave", "Sin sonido"], 0, "Tenso."),
  choose(13, 2, 9, "Como suena aumentado?", ["Misterioso", "Alegre", "Triste", "Sin sonido"], 0, "Misterioso."),
  drag(13, 2, 10, "Arma Bdim: arrastra Si-Re-Fa", ["Si", "Re", "Fa"], 0, "Si-Re-Fa."),

  // M14 - Acordes con 2 manos
  play(14, 3, 1, "Toca C con 2 manos: izquierda Do, derecha Do-Mi-Sol", "C-2manos", "Izquierda bajo, derecha acorde."),
  play(14, 3, 2, "Toca C con bajo en octava", "C-octava", "Izquierda 5 y 1."),
  play(14, 3, 3, "Toca C en arpegio: Do-Mi-Sol uno por uno", "C-arpegio", "Arpegio es desarmado."),
  choose(14, 3, 4, "Que es un arpegio?", ["Tocar las notas del acorde una por una", "Tocar muy fuerte", "Tocar sin pedal", "Tocar 2 acordes juntos"], 0, "Arpegio es desarmado."),
  choose(14, 3, 5, "Que toca la izquierda al acompanar?", ["El bajo, la raiz", "La melodia", "Nada", "El pedal"], 0, "Izquierda bajo."),
  listen(14, 3, 6, "Escucha. Es acorde junto o arpegio?", ["Junto", "Arpegio"], 1, "Arpegio suena una por una."),
  play(14, 3, 7, "Toca F con 2 manos", "F-2manos", "Izquierda Fa, derecha Fa-La-Do."),
  play(14, 3, 8, "Toca G con bajo en octava", "G-octava", "Izquierda Sol grave y agudo."),
  choose(14, 3, 9, "Que dedos tocan octava en izquierda?", ["5 y 1", "1 y 2", "2 y 3", "3 y 4"], 0, "5 y 1."),
  drag(14, 3, 10, "Arma C con 2 manos: izquierda Do, derecha Do-Mi-Sol", ["Izq-Do", "Der-Do-Mi-Sol"], 0, "Reparte."),

  // M15 - Numeros
  play(15, 3, 1, "En Do, toca el 1", "1-C", "1 es Do."),
  play(15, 3, 2, "En Do, toca el 4", "4-F", "4 es Fa."),
  play(15, 3, 3, "En Do, toca el 5", "5-G", "5 es Sol."),
  choose(15, 3, 4, "En Do, que acorde es el 6?", ["La menor", "Fa", "Sol", "Do"], 0, "6 es La menor."),
  choose(15, 3, 5, "En Do, que acorde es el 2?", ["Re menor", "Re mayor", "Mi menor", "Fa"], 0, "2 es Re menor."),
  choose(15, 3, 6, "En Do, que acorde es el 7?", ["Si disminuido", "Si mayor", "Do", "Sol"], 0, "7 es Si disminuido."),
  choose(15, 3, 7, "Por que aprender con numeros?", ["Para tocar en cualquier tono", "Para memorizar letras", "Para no tocar", "Para sonar fuerte"], 0, "Con numeros cambias de tono."),
  play(15, 3, 8, "Toca 1-4-5 en Do", "1-4-5-C", "C-F-G."),
  play(15, 3, 9, "Toca 1-4-5 en Sol", "1-4-5-G", "G-C-D."),
  listen(15, 3, 10, "Escucha 1-4-5. Cual es el 4?", ["Fa", "Sol", "Do"], 0, "4 es Fa en Do."),

  // M16 - Progresiones
  play(16, 3, 1, "Toca 1-4-5 en Do: C-F-G", "1-4-5", "C-F-G."),
  play(16, 3, 2, "Toca 1-5-6-4 en Do: C-G-Am-F", "1-5-6-4", "Pop."),
  choose(16, 3, 3, "Que progresion es tipica del pop?", ["1-5-6-4", "2-5-1", "1-1-1-1", "7-3-6"], 0, "Pop usa 1-5-6-4."),
  play(16, 3, 4, "Toca 1-6-4-5 en Do: C-Am-F-G", "1-6-4-5", "Balada."),
  play(16, 3, 5, "Toca 2-5-1 en Do: Dm-G-C", "2-5-1", "Jazz."),
  choose(16, 3, 6, "Que progresion es clave en jazz?", ["2-5-1", "1-5-6-4", "1-4-1", "6-4-1"], 0, "Jazz es 2-5-1."),
  listen(16, 3, 7, "Escucha. Es 1-5-6-4 o 1-6-4-5?", ["1-5-6-4", "1-6-4-5"], 0, "Escucha el orden."),
  play(16, 3, 8, "Toca 1-5-6-4 en Sol", "1-5-6-4-G", "G-D-Em-C."),
  choose(16, 3, 9, "En Sol, 1-4-5 es?", ["G-C-D", "C-F-G", "D-G-A", "A-D-E"], 0, "En Sol: G-C-D."),
  drag(16, 3, 10, "Ordena 1-5-6-4: C-G-Am-F", ["C", "G", "Am", "F"], 0, "En orden."),

  // M17 - Escala menor
  play(17, 3, 1, "Toca La menor natural", "Am-escala", "La-Si-Do-Re-Mi-Fa-Sol-La."),
  choose(17, 3, 2, "Cual es la formula de menor natural?", ["T-S-T-T-S-T-T", "T-T-S-T-T-T-S", "T-T-T-S-T-T-S", "S-T-T-T-S-T-T"], 0, "Menor natural T-S-T-T-S-T-T."),
  choose(17, 3, 3, "Cual es el relativo menor de Do mayor?", ["La menor", "Mi menor", "Re menor", "Do menor"], 0, "Do mayor y La menor comparten notas."),
  play(17, 3, 4, "Toca La menor armonica", "Am-armonica", "Sol sube a Sol sostenido."),
  choose(17, 3, 5, "Que nota cambia en La menor armonica?", ["Sol sube a Sol sostenido", "Fa sube a Fa sostenido", "Do baja a Si", "Mi baja a Mi bemol"], 0, "Sube la 7ma: Sol sostenido."),
  choose(17, 3, 6, "Cual es el relativo menor de Sol mayor?", ["Mi menor", "La menor", "Si menor", "Sol menor"], 0, "Bajas 3 semitonos desde Sol: Mi menor."),
  listen(17, 3, 7, "Escucha. Es mayor o menor?", ["Mayor", "Menor"], 1, "Menor triste."),
  play(17, 3, 8, "Toca Do mayor y despues La menor", "C-Am", "Mismas notas."),
  drag(17, 3, 9, "Ordena La menor: La-Si-Do-Re-Mi-Fa-Sol-La", ["La", "Si", "Do", "Re", "Mi", "Fa", "Sol", "La"], 0, "En orden."),
  choose(17, 3, 10, "Cuantos semitonos bajas de Do para llegar a su relativo menor?", ["3", "4", "2", "5"], 0, "Bajas 3: La menor."),

  // M18 - Pentatonica y blues
  play(18, 3, 1, "Toca pentatonica mayor de Do: Do-Re-Mi-Sol-La", "C-penta", "Sin Fa ni Si."),
  play(18, 3, 2, "Toca pentatonica menor de La: La-Do-Re-Mi-Sol", "Am-penta", "5 notas."),
  choose(18, 3, 3, "Cuantas notas tiene la pentatonica?", ["5", "7", "6", "4"], 0, "Penta es 5."),
  play(18, 3, 4, "Toca escala de blues de La", "A-blues", "La-Do-Re-Mi bemol-Mi-Sol."),
  choose(18, 3, 4, "Cual es la nota blues de La?", ["Mi bemol", "Fa", "Sol", "Si"], 0, "Mi bemol es nota blues."),
  choose(18, 3, 5, "Cual es la escala de blues de Do?", ["Do-Mi bemol-Fa-Fa sostenido-Sol-Si bemol", "Do-Re-Mi-Sol-La", "Do-Mi-Sol-Si", "Do-Re-Mi bemol-Fa-Sol"], 0, "Do blues: Do-Mib-Fa-Fa#-Sol-Sib."),
  play(18, 3, 6, "Improvisa 4 notas con pentatonica de Do", "impro-penta", "Con 5 notas no suena mal."),
  listen(18, 3, 7, "Escucha. Es pentatonica o escala mayor?", ["Pentatonica", "Mayor"], 0, "Pentatonica tiene 5."),
  drag(18, 3, 8, "Ordena pentatonica mayor de Do", ["Do", "Re", "Mi", "Sol", "La"], 0, "Sin Fa ni Si."),
  choose(18, 3, 9, "Para improvisar en Do, que pentatonica usas?", ["Do-Re-Mi-Sol-La", "Re-Mi-Fa-La-Si", "Fa-Sol-La-Do-Re", "Sol-La-Si-Re-Mi"], 0, "Pentatonica de Do."),
  play(18, 3, 10, "Toca pentatonica menor de La y agrega Mi bemol", "A-blues-2", "Blues."),

  // M19 - Inversiones
  play(19, 4, 1, "Toca 1ra inversion de C: Mi-Sol-Do", "C-1ra", "Empieza en la 3ra."),
  play(19, 4, 2, "Toca 2da inversion de C: Sol-Do-Mi", "C-2da", "Empieza en la 5ta."),
  choose(19, 4, 3, "Cual es la 1ra inversion de C?", ["Mi-Sol-Do", "Sol-Do-Mi", "Do-Mi-Sol", "Do-Sol-Mi"], 0, "1ra empieza en 3ra: Mi-Sol-Do."),
  choose(19, 4, 4, "Para que sirven las inversiones?", ["Para no saltar con la mano", "Para cambiar de cancion", "Para tocar mas fuerte", "Para afinar"], 0, "Usas la inversion mas cercana."),
  play(19, 4, 5, "Toca C-F sin saltar usando inversion", "C-F-sin-salto", "Usa inversion cercana."),
  choose(19, 4, 6, "Cual es la 2da inversion de C?", ["Sol-Do-Mi", "Mi-Sol-Do", "Do-Mi-Sol", "Mi-Do-Sol"], 0, "2da empieza en 5ta: Sol-Do-Mi."),
  drag(19, 4, 7, "Ordena 1ra inversion de C: Mi-Sol-Do", ["Mi", "Sol", "Do"], 0, "En orden."),
  play(19, 4, 8, "Toca F en inversion cercana a C", "F-cercana", "No saltes."),
  listen(19, 4, 9, "Escucha. Es C normal o C en inversion?", ["Normal", "Inversion"], 1, "Mismo acorde, otra posicion."),
  choose(19, 4, 10, "Que es un voicing?", ["Como acomodas las notas del acorde", "Un ritmo", "Un pedal", "Una escala"], 0, "Mismo acorde puede sonar distinto."),

  // M20 - Acordes con color
  play(20, 4, 1, "Arma Cmaj7: Do-Mi-Sol-Si", "Cmaj7", "Maj7 agrega 7ma mayor."),
  play(20, 4, 2, "Arma C7: Do-Mi-Sol-Si bemol", "C7", "7 tiene Si bemol."),
  play(20, 4, 3, "Arma Cm7: Do-Mi bemol-Sol-Si bemol", "Cm7", "Menor con 7ma menor."),
  play(20, 4, 4, "Arma Csus4: Do-Fa-Sol", "Csus4", "Cambias 3ra por 4ta."),
  play(20, 4, 5, "Arma Csus2: Do-Re-Sol", "Csus2", "Cambias 3ra por 2da."),
  play(20, 4, 6, "Arma Cadd9: Do-Mi-Sol-Re", "Cadd9", "Agregas 9na."),
  choose(20, 4, 7, "Que son las tensiones?", ["Notas extra 9, 11, 13 que dan color", "Acordes sin color", "Ritmos", "Pedales"], 0, "No cambian el acorde, solo lo decoran."),
  choose(20, 4, 8, "Cual es el error con acordes modernos?", ["Usar muchos colores sin sentido", "Usar uno por frase", "Usar voicings", "Usar sus"], 0, "Menos es mas, un color por frase."),
  listen(20, 4, 9, "Escucha. Es C o Cmaj7?", ["C", "Cmaj7"], 1, "Maj7 suena mas dulce."),
  drag(20, 4, 10, "Arma Cadd9: arrastra Do-Mi-Sol-Re", ["Do", "Mi", "Sol", "Re"], 0, "Do-Mi-Sol-Re."),

  // M21 - Notas guia y cadencias
  play(21, 4, 1, "Toca cadencia perfecta: G-C", "G-C", "5-1."),
  play(21, 4, 2, "Toca cadencia amen: F-C", "F-C", "4-1."),
  play(21, 4, 3, "Toca 2-5-1: Dm-G-C", "Dm-G-C", "2-5-1."),
  choose(21, 4, 4, "Que cadencia es G-C?", ["Perfecta 5-1", "Amen 4-1", "Rota", "Ninguna"], 0, "G-C es 5-1."),
  choose(21, 4, 5, "Que cadencia es F-C?", ["Amen 4-1", "Perfecta 5-1", "Jazz", "Rota"], 0, "F-C es 4-1."),
  choose(21, 4, 6, "Que notas definen un acorde de septima?", ["La 3ra y la 7ma", "La raiz y la 5ta", "Solo la raiz", "La 5ta y la 9na"], 0, "Notas guia son 3ra y 7ma."),
  listen(21, 4, 7, "Escucha. Es cadencia perfecta o amen?", ["Perfecta", "Amen"], 0, "Perfecta suena a final fuerte."),
  play(21, 4, 8, "Toca 3ra y 7ma de C7", "C7-guias", "Mi y Si bemol."),
  drag(21, 4, 9, "Ordena 2-5-1: Dm-G-C", ["Dm", "G", "C"], 0, "En orden."),
  choose(21, 4, 10, "Para terminar una cancion, terminas en?", ["1", "5", "2", "4"], 0, "Terminas en 1."),

  // M22 - Acompanar y estructura
  choose(22, 4, 1, "Al acompanar, como debe sonar el acompanamiento?", ["Mas suave que la voz", "Mas fuerte que la voz", "Igual que la voz", "Sin ritmo"], 0, "Si tapas la voz, no estas acompanando."),
  play(22, 4, 2, "Acompana suave: izquierda bajo, derecha acorde suave", "acompana-suave", "Suave."),
  choose(22, 4, 3, "Cual es el orden tipico de una cancion?", ["Intro, verso, coro, puente, final", "Final, coro, intro", "Coro, coro, coro", "Puente, intro, verso"], 0, "Esa es la estructura mas comun."),
  play(22, 4, 4, "Toca intro con progresion del coro suave", "intro", "Usar el coro prepara la cancion."),
  choose(22, 4, 5, "Que es un relleno?", ["Notas en las pausas de la voz", "Notas encima de la voz", "Un acorde fuerte", "Un error"], 0, "Nunca encima de la voz, solo en los huecos."),
  play(22, 4, 6, "Toca verso suave y coro fuerte", "verso-coro", "Dinamica."),
  choose(22, 4, 7, "Al acompanar a un cantante, que haces?", ["Dejas espacios y lo sigues", "Tocas encima de la voz", "Aceleras", "Tocas solo"], 0, "Escucha mas de lo que tocas."),
  play(22, 4, 8, "Toca un final claro: deja sonar el ultimo acorde", "final", "No lo cortes."),
  listen(22, 4, 9, "Escucha. Tapa la voz o la acompana?", ["La tapa", "La acompana"], 1, "Acompanar es suave."),
  drag(22, 4, 10, "Ordena una cancion: Intro-Verso-Coro-Final", ["Intro", "Verso", "Coro", "Final"], 0, "En orden."),

  // M23 - Trucos avanzados
  play(23, 5, 1, "Toca A7 y despues Dm: dominante secundario", "A7-Dm", "A7 es el 5 de Dm."),
  choose(23, 5, 2, "Que dominante secundario lleva a Dm?", ["A7", "B7", "C7", "G7"], 0, "A7 es el 5 de Dm."),
  choose(23, 5, 3, "Cual es el sustituto tritonal de G7?", ["Db7", "Ab7", "Eb7", "Bb7"], 0, "Db7 esta a 6 semitonos de G7."),
  play(23, 5, 4, "Toca G7-C y despues Db7-C", "G7-Db7", "Suenan parecido."),
  choose(23, 5, 4, "Que es el intercambio modal?", ["Tomar acordes del tono menor paralelo", "Cambiar de instrumento", "Tocar sin bajo", "Subir la velocidad"], 0, "Ej: Fm prestado en Do mayor."),
  play(23, 5, 5, "Toca C-F-Fm-C: intercambio modal", "C-F-Fm-C", "Fm prestado."),
  choose(23, 5, 6, "Que acorde ayuda a modular de Do a Re?", ["A7", "F", "Em", "Bdim"], 0, "A7 es el 5 de Re."),
  choose(23, 5, 7, "Que es un acorde alterado?", ["Dominante con 5ta o 9na alteradas", "Acorde simple", "Un ritmo", "Una escala"], 0, "G7 sostenido 5 suena con mucha tension."),
  play(23, 5, 8, "Toca sincopa: acentua entre los tiempos", "sincopa", "Entre tiempos."),
  listen(23, 5, 9, "Escucha. Es a tiempo o sincopado?", ["A tiempo", "Sincopado"], 1, "Sincopado acentua entre tiempos."),
  choose(23, 5, 10, "Que es un acorde de paso?", ["Acorde breve entre dos principales", "Acorde largo", "Un ritmo", "Un pedal"], 0, "Suaviza el cambio, como C-C/E-F."),

  // M24 - Estilos, en vivo y crear
  choose(24, 5, 1, "Cuantos compases tiene el blues clasico?", ["12", "8", "16", "4"], 0, "Es el blues de 12 compases."),
  play(24, 5, 2, "Toca blues de 12: C7-F7-G7", "blues12", "C7-F7-G7."),
  choose(24, 5, 3, "Que acordes usa mucho el worship?", ["Add9 y sus", "Disminuidos", "Solo triadas graves", "Aumentados"], 0, "Worship suena abierto con add9 y sus."),
  choose(24, 5, 4, "Que ritmo es latino?", ["Montuno", "Swing", "Vals", "Marcha"], 0, "Montuno es latin sincopado."),
  choose(24, 5, 5, "Si fallas en vivo, que haces?", ["Sigues sin parar", "Te detienes", "Empiezas de nuevo", "Haces caras"], 0, "Nadie lo nota si no paras."),
  play(24, 5, 6, "Toca una cancion con 4 acordes y una melodia: crea", "crea-4", "Simple funciona mejor."),
  choose(24, 5, 7, "Que es MIDI?", ["Informacion: que nota, cuanto duro, con que fuerza", "Sonido grabado", "Un acorde", "Un ritmo"], 0, "Con MIDI puedes cambiar el sonido despues."),
  choose(24, 5, 8, "Cuantas canciones debe tener tu repertorio dominado?", ["10 perfectas, no 50 a medias", "50 a medias", "0", "1"], 0, "Mejor 10 perfectas."),
  play(24, 5, 9, "Toca verso suave, coro fuerte", "verso-coro-2", "Dinamica hace crecer."),
  listen(24, 5, 10, "Escucha. Es blues, worship o balada?", ["Blues", "Worship", "Balada"], 0, "Blues usa 7ma.")
]

export function questionsForModule(moduleId: number): Question[] {
  return QUESTIONS.filter((q) => q.module === moduleId)
}

export function shuffle<T>(arr: T[], r: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    const tmp = a[i]
    a[i] = a[j]
    a[j] = tmp
  }
  return a
}

export function examForModule(moduleId: number): Question[] {
  const pool = questionsForModule(moduleId)
  // 10 preguntas, mezcladas. Si hay mas de 10, toma 10 al azar. Si hay menos, toma todas.
  return shuffle(pool).slice(0, 10)
}

export const PASS_SCORE = 8 // apruebas con 8 de 10, no con 7
