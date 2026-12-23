export type Concept = {
  title: string
  what: string
  example: string
  howToUse: string
  mistake?: string
  play?: string
  check?: string
}

export type Module = {
  id: number
  title: string
  level: number
  concepts: Concept[]
}

export const LEVELS: { id: number; title: string }[] = []

export const MODULES: Module[] = []
