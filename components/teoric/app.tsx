'use client'

import { useEffect, useState } from 'react'
import { BookOpen,Dices,Home, LayoutGrid, Music, Piano } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href, useRoute } from '@/lib/router'
import { touchStreak } from '@/lib/progress'
import { HomeScreen } from './screens/home'
import { LearnScreen } from './screens/learn'
import { ModuleScreen } from './screens/module'
import { ExamScreen } from './screens/exam'
import { ChordLibrary } from './screens/chord-library'
import { ChordDetail } from './screens/chord-detail'
import { PianoHub } from './screens/piano-hub'
import { CircleScreen } from './screens/circle'
import { TricksScreen } from './screens/tricks'
import { FaqScreen } from './screens/faq'
import { MoreScreen } from './screens/more'
import { ModosScreen } from './screens/ModosScreen'
import { TeoriaProScreen } from './screens/teoria-pro'

const NAV = [
  { to: 'inicio', label: 'Inicio', icon: Home, match: ['inicio'] },
  { to: 'aprender', label: 'Aprender', icon: BookOpen, match: ['aprender', 'modulo', 'examen'] },
  { to: 'acordes', label: 'Acordes', icon: Music, match: ['acordes', 'acorde'] },
  { to: 'piano', label: 'Piano', icon: Piano, match: ['piano', 'hoja'] },
  { to: 'modos', label: 'Modos', icon: Dices, match: ['modos'] },
  { to: 'mas', label: 'Más', icon: LayoutGrid, match: ['mas', 'circulo', 'trucos', 'preguntas'] },
]

export function TeoricApp() {
  const { segments, params } = useRoute()
  const [section = 'inicio', arg] = segments

  useEffect(() => {
    touchStreak()
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  let screen: React.ReactNode
  switch (section
