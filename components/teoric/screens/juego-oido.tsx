'use client'
import { useState } from 'react'
import { href } from '@/lib/router'

type Modo = 'acordes' | 'notas'
type Nivel = 'facil' | 'medio' | 'dificil'
type Sistema = 'americano' | 'latino'

const NOTAS_TODAS = ['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si']

const A_AMERICANO: any = {
  'Do':'C', 'Do#':'C#', 'Re':'D', 'Re#':'D#', 'Mi':'E', 'Fa':'F',
  'Fa#':'F#', 'Sol':'G', 'Sol#':'G#', 'La':'A', 'Sib':'Bb', 'Si':'B'
}
const A_LATINO: any = {
  'C':'Do', 'C#':'Do#', 'D':'Re', 'D#':'Re#', 'E':'Mi', 'F':'Fa',
  'F#':'Fa#', 'G':'Sol', 'G#':'Sol#', 'A':'La', 'Bb':'Sib', 'B':'Si',
  'A#':'Sib', 'DB':'Re#', 'EB':'Re#', 'GB':'Sol#', 'AB':'Sib'
}

const MAPA_NOTAS: any = {
  'Do': 'C4', 'Do#': 'Cs4', 'Re': 'D4', 'Re#': 'Ds4',
  'Mi': 'E4', 'Fa': 'F4', 'Fa#': 'Fs4', 'Sol': 'G4',
  'Sol#': 'Gs4', 'La': 'A4', 'Sib': 'As4', 'Si': 'B4'
}
const cacheAudio: any = {}
let audioCtx: AudioContext | null = null

async function sonar(notas: string[]) {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
  if (audioCtx.state === 'suspended') await audioCtx.resume()
  const master = audioCtx.createGain()
  master.gain.value = 0.9
  const comp = audioCtx.createDynamicsCompressor()
  comp.threshold.value = -18
  comp.ratio.value = 6
  master.connect(comp); comp.connect(audioCtx.destination)
  for (const n of notas) {
    const archivo = MAPA_NOTAS[n]
    if (!archivo) continue
    if (!cacheAudio[archivo]) {
      const res = await fetch(`https://tonejs.github.io/audio/salamander/${archivo}.mp3`)
      const buf = await res.arrayBuffer()
      cacheAudio[archivo] = await audioCtx.decodeAudioData(buf)
    }
    const src = audioCtx.createBufferSource()
    src.buffer = cacheAudio[archivo]
    const g = audioCtx.createGain()
    g.gain.setValueAtTime(1, audioCtx.currentTime)
    g.gain.setValueAtTime(1, audioCtx.currentTime + 0.9)
    g.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 1.3)
    src.connect(g); g.connect(master)
    src.start()
    src.stop(audioCtx.currentTime + 1
