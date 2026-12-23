export type PracticeItem = {
  id: string
  category: string // Escalas, Acordes, Intervalos, Inversiones, Progresiones, Jazz
  title: string
  steps: string[] // lo que tiene que tocar, en orden
  hint: string
}

export const PRACTICE: PracticeItem[] = [
  // ESCALAS
  { id: 'esc-do', category: 'Escalas', title: 'Escala Do mayor', steps: ['C','D','E','F','G','A','B','C2'], hint: 'T-T-S-T-T-T-S' },
  { id: 'esc-sol', category: 'Escalas', title: 'Escala Sol mayor', steps: ['G','A','B','C2','D','E','F#','G2'], hint: 'Lleva Fa#' },
  { id: 'esc-fa', category: 'Escalas', title: 'Escala Fa mayor', steps: ['F','G','A','Bb','C2','D','E','F2'], hint: 'Lleva Sib' },
  { id: 'esc-lam', category: 'Escalas', title: 'Escala La menor', steps: ['A','B','C2','D','E','F','G','A2'], hint: 'Relativa de Do' },

  // ACORDES - tocas nota por nota del acorde
  { id: 'ac-c', category: 'Acordes', title: 'Acorde C mayor', steps: ['C','E','G'], hint: '1-3-5' },
  { id: 'ac-am', category: 'Acordes', title: 'Acorde Am', steps: ['A','C2','E'], hint: '1-b3-5' },
  { id: 'ac-f', category: 'Acordes', title: 'Acorde F mayor', steps: ['F','A','C2'], hint: '1-3-5' },
  { id: 'ac-g', category: 'Acordes', title: 'Acorde G mayor', steps: ['G','B','D'], hint: '1-3-5' },
  { id: 'ac-cmaj7', category: 'Acordes', title: 'Acorde Cmaj7', steps: ['C','E','G','B'], hint: 'Agrega la 7ma mayor' },
  { id: 'ac-g7', category: 'Acordes', title: 'Acorde G7', steps: ['G','B','D','F'], hint: '7ma menor' },

  // INTERVALOS
  { id: 'int-3', category: 'Intervalos', title: 'Tercera mayor Do-Mi', steps: ['C','E'], hint: '4 semitonos' },
  { id: 'int-5', category: 'Intervalos', title: 'Quinta justa Do-Sol', steps: ['C','G'], hint: '7 semitonos' },
  { id: 'int-8', category: 'Intervalos', title: 'Octava Do-Do', steps: ['C','C2'], hint: 'Mismo nombre, más agudo' },

  // INVERSIONES
  { id: 'inv-1', category: 'Inversiones', title: 'C 1ra inversión', steps: ['E','G','C2'], hint: 'Empieza en la 3ra' },
  { id: 'inv-2', category: 'Inversiones', title: 'C 2da inversión', steps: ['G','C2','E'], hint: 'Empieza en la 5ta' },

  // PROGRESIONES - tocas el bajo / fundamental de cada acorde
  { id: 'prog-pop', category: 'Progresiones', title: 'Progresión C-G-Am-F', steps: ['C','G','A','F'], hint: 'I-V-vi-IV' },
  { id: 'prog-251', category: 'Progresiones', title: 'II-V-I en Do', steps: ['D','G','C'], hint: 'Dm7-G7-Cmaj7, toca la fundamental' },
  { id: 'prog-145', category: 'Progresiones', title: 'I-IV-V en Do', steps: ['C','F','G'], hint: 'C-F-G' },
]
