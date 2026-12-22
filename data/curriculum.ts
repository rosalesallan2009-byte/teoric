// UN SOLO ARCHIVO: src/data/curriculum.ts - NO lo partas en carpeta
export type Concept = { title: string; what: string; example: string; howToUse: string; play: string; mistake: string; check: string }
export type Module = { id: number; level: number; title: string; subtitle: string; concepts: Concept[] }
export const LEVELS = [
  { id: 1, title: 'Nivel 1 - Principiante', subtitle: 'El piano, notas, cifrado, dedos, pulso' },
  { id: 2, title: 'Nivel 2 - Basico', subtitle: 'Tono, sostenidos, escalas, acordes' },
  { id: 3, title: 'Nivel 3 - Intermedio', subtitle: 'Numeros, progresiones, menor, pentatonica' },
  { id: 4, title: 'Nivel 4 - Avanzado', subtitle: 'Inversiones, color, cadencias, acompanar' },
  { id: 5, title: 'Nivel 5 - Pro', subtitle: 'Trucos, estilos, en vivo, crear' },
]
// c = titulo, que es (corto), ejemplo, como emplearlo (corto), que tocar, error comun, mini check
const c = (title: string, what: string, example: string, howToUse: string, play: string, mistake: string, check: string): Concept => ({ title, what, example, howToUse, play, mistake, check })
export const MODULES: Module[] = [
  { id: 1, level: 1, title: 'Conoce tu piano', subtitle: 'Blancas, negras, grave y agudo', concepts: [
    c('Blancas y negras','El piano tiene grupos de 2 negras y 3 negras que se repiten.','Busca el grupo de 2 negras, luego el de 3.','Para encontrar cualquier nota sin perderte, siempre busca el grupo de 2.','grupo-2','Confundir los grupos.','¿Cuantas negras tiene el grupo chiquito? 2'),
    c('Grave y agudo','Grave = izquierda, abajo. Agudo = derecha, arriba.','Toca una tecla de la izquierda y una de la derecha.','Si una canción te dice grave, vas a la izquierda.','grave','Tocar grave arriba.','¿Donde suena grave? Izquierda'),
    c('Do central','Do es la blanca antes del grupo de 2 negras. El central esta en el medio.','Busca el grupo de 2 del centro, la blanca antes es Do.','Todo empieza en Do central, es tu punto de inicio.','C','Creer que cualquier Do es el central.','Toca Do central.'),
  ]},
  // ... aqui siguen M2 hasta M24, en el mismo archivo, en orden, mismo formato corto
]
